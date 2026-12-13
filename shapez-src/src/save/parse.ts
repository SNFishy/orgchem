// Reads a shapez 2 savegame (.spz2, which is a zip archive) entirely in the browser.
// The format inside isn't publicly documented, so this reader:
//   1. lists every file in the archive and decodes what it can (JSON, gzip'd JSON, text),
//   2. hunts for shape codes, levels and counts by key name,
//   3. hands everything to the Save Inspector so the mapping can be checked and corrected.
// All the field-name guesses live in MAPPING below, so a game update only needs this one place fixed.

import JSZip from "jszip";
import { SHAPE_CODE_RE, parse } from "../shape/code";

export const MAPPING = {
  operatorLevel: [/operator.?level/i, /^playerlevel$/i],
  level: [/^level$/i, /currentlevel/i, /^lvl$/i],
  progress: [/^progress$/i, /delivered/i, /^amount$/i, /^count$/i, /^current$/i, /stored/i],
  version: [/^version$/i, /gameversion/i, /^v$/i],
  seed: [/seed/i],
  scenario: [/scenario/i, /preset/i],
  milestone: [/milestone/i, /currentlevelindex/i],
  name: [/^name$/i, /savegamename/i, /displayname/i],
};

export interface SaveFile { path: string; size: number; kind: "json" | "text" | "binary"; gz: boolean; json?: unknown; text?: string }
export interface Found { path: string; key: string; value: unknown }
export interface ShapeHit { code: string; path: string; numbers: Record<string, number> }
export interface ParsedSave {
  name: string; lastModified: number; files: SaveFile[];
  version?: string; seed?: string; scenario?: string; operatorLevel?: number; milestone?: number;
  shapeHits: ShapeHit[]; levelHits: Found[]; interesting: Found[]; numbers: Found[];
}

const isGzip = (b: Uint8Array) => b.length > 2 && b[0] === 0x1f && b[1] === 0x8b;

async function gunzip(b: Uint8Array): Promise<Uint8Array> {
  const ds = new DecompressionStream("gzip");
  const stream = new Blob([b as BlobPart]).stream().pipeThrough(ds);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

function looksText(b: Uint8Array) {
  const n = Math.min(b.length, 2000);
  let bad = 0;
  for (let i = 0; i < n; i++) { const c = b[i]; if (c < 9 || (c > 13 && c < 32)) bad++; }
  return bad / Math.max(1, n) < 0.02;
}

/** Pull readable strings out of binary data (UTF-8 runs and UTF-16 runs), to find shape codes and names. */
function binaryStrings(b: Uint8Array, limit = 4000): string[] {
  const out: string[] = [];
  let cur = "";
  for (let i = 0; i < b.length && out.length < limit; i++) {
    const c = b[i];
    if (c >= 32 && c < 127) cur += String.fromCharCode(c);
    else { if (cur.length >= 8) out.push(cur); cur = ""; }
  }
  if (cur.length >= 8) out.push(cur);
  cur = "";
  for (let i = 0; i + 1 < b.length && out.length < limit; i += 2) {
    const c = b[i], z = b[i + 1];
    if (z === 0 && c >= 32 && c < 127) cur += String.fromCharCode(c);
    else { if (cur.length >= 8) out.push(cur); cur = ""; }
  }
  return out;
}

export async function readSave(file: Blob & { name?: string; lastModified?: number }): Promise<ParsedSave> {
  const head = new Uint8Array(await file.slice(0, 4).arrayBuffer());
  if (!(head[0] === 0x50 && head[1] === 0x4b)) {
    // Not a zip: maybe a bare (gzipped) JSON file.
    let bytes: Uint8Array = new Uint8Array(await file.arrayBuffer());
    if (isGzip(bytes)) bytes = await gunzip(bytes);
    const f: SaveFile = { path: file.name ?? "file", size: bytes.length, kind: "binary", gz: false };
    if (looksText(bytes)) { const t = new TextDecoder().decode(bytes); try { f.json = JSON.parse(t); f.kind = "json"; } catch { f.kind = "text"; f.text = t.slice(0, 200000); } }
    else f.text = binaryStrings(bytes).join("\n");
    if (f.kind === "binary" && !f.text) throw new Error("this doesn't look like a shapez 2 save (it isn't a zip archive)");
    return analyse(file.name ?? "savegame", file.lastModified ?? Date.now(), [f]);
  }
  const zip = await JSZip.loadAsync(file);
  const files: SaveFile[] = [];
  for (const [path, entry] of Object.entries(zip.files)) {
    if (entry.dir) continue;
    let bytes = await entry.async("uint8array");
    let gz = false;
    if (isGzip(bytes)) { try { bytes = await gunzip(bytes); gz = true; } catch { /* leave as binary */ } }
    const f: SaveFile = { path, size: bytes.length, kind: "binary", gz };
    if (looksText(bytes)) {
      const text = new TextDecoder().decode(bytes);
      try { f.json = JSON.parse(text); f.kind = "json"; } catch { f.kind = "text"; f.text = text.slice(0, 200000); }
    } else if (bytes.length < 8e6) {
      f.text = binaryStrings(bytes).join("\n");
    }
    files.push(f);
  }
  files.sort((a, b) => (a.kind === "json" ? 0 : 1) - (b.kind === "json" ? 0 : 1) || a.path.localeCompare(b.path));
  return analyse(file.name ?? "savegame.spz2", file.lastModified ?? Date.now(), files);
}

const match = (key: string, res: RegExp[]) => res.some(r => r.test(key));

export function analyse(name: string, lastModified: number, files: SaveFile[]): ParsedSave {
  const out: ParsedSave = { name, lastModified, files, shapeHits: [], levelHits: [], interesting: [], numbers: [] };
  const fullCode = (v: string) => { const m = v.match(SHAPE_CODE_RE); return m && m[0] === v && parse(v).ok ? v : null; };
  const walk = (v: unknown, path: string, parent?: Record<string, unknown>) => {
    if (out.interesting.length > 4000) return;
    if (Array.isArray(v)) { v.forEach((x, i) => walk(x, `${path}[${i}]`, parent)); return; }
    if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      for (const [k, x] of Object.entries(o)) {
        const p = `${path}.${k}`;
        if (typeof x === "number" && out.numbers.length < 20000) out.numbers.push({ path: p, key: k, value: x });
        if (typeof x === "number" || typeof x === "string" || typeof x === "boolean") {
          if (match(k, MAPPING.operatorLevel) && typeof x === "number") { out.operatorLevel ??= x; out.levelHits.push({ path: p, key: k, value: x }); }
          else if (match(k, MAPPING.level) && typeof x === "number") out.levelHits.push({ path: p, key: k, value: x });
          if (match(k, MAPPING.version) && out.version === undefined && (typeof x === "string" || typeof x === "number")) out.version = String(x);
          if (match(k, MAPPING.seed) && out.seed === undefined) out.seed = String(x);
          if (match(k, MAPPING.scenario) && out.scenario === undefined && typeof x === "string") out.scenario = x;
          if (match(k, MAPPING.milestone) && out.milestone === undefined && typeof x === "number") out.milestone = x;
          if (Object.values(MAPPING).some(r => match(k, r))) out.interesting.push({ path: p, key: k, value: x });
        }
        if (typeof x === "string") {
          const code = fullCode(x);
          if (code) {
            const numbers: Record<string, number> = {};
            for (const [k2, y] of Object.entries(o)) if (typeof y === "number") numbers[k2] = y;
            out.shapeHits.push({ code, path: p, numbers });
          }
        }
        // Dictionaries keyed by shape code, e.g. { "CuCuCuCu": 1234 }
        if (fullCode(k) && typeof x === "number") out.shapeHits.push({ code: k, path: p, numbers: { value: x } });
        walk(x, p, o);
      }
      return;
    }
    if (typeof v === "string" && parent === undefined) {
      const code = fullCode(v);
      if (code) out.shapeHits.push({ code, path, numbers: {} });
    }
  };
  for (const f of files) {
    if (f.kind === "json") walk(f.json, f.path);
    else if (f.text) for (const m of f.text.matchAll(SHAPE_CODE_RE)) if (parse(m[0]).ok) out.shapeHits.push({ code: m[0], path: f.path, numbers: {} });
  }
  return out;
}

/** Best guess of a count per shape: the largest "progress-like" number found next to each code. */
export function guessCounts(p: ParsedSave): Record<string, number> {
  const out: Record<string, number> = {};
  for (const h of p.shapeHits) {
    let best: number | undefined;
    for (const [k, v] of Object.entries(h.numbers)) if (k === "value" || match(k, MAPPING.progress)) best = Math.max(best ?? 0, v);
    if (best !== undefined) out[h.code] = Math.max(out[h.code] ?? 0, best);
  }
  return out;
}

// ---------- Folder access (Chrome / Edge on a laptop) ----------
type DirHandle = FileSystemDirectoryHandle & { values(): AsyncIterable<FileSystemHandle>; requestPermission?(o: object): Promise<string>; queryPermission?(o: object): Promise<string> };

const DB = "s2-handles";
function idb<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("h");
    r.onerror = () => rej(r.error);
    r.onsuccess = () => { const tx = r.result.transaction("h", mode); const q = fn(tx.objectStore("h")); q.onsuccess = () => res(q.result as T); q.onerror = () => rej(q.error); };
  });
}

export const folderSupported = () => typeof (window as unknown as { showDirectoryPicker?: unknown }).showDirectoryPicker === "function";

export async function pickFolder(): Promise<DirHandle> {
  const h = await (window as unknown as { showDirectoryPicker(o?: object): Promise<DirHandle> }).showDirectoryPicker({ id: "shapez2-saves", mode: "read" });
  await idb("readwrite", s => s.put(h, "saves"));
  return h;
}

export async function savedFolder(): Promise<DirHandle | undefined> {
  try { return await idb<DirHandle | undefined>("readonly", s => s.get("saves")); } catch { return undefined; }
}

export async function listSaves(dir: DirHandle, ask = false): Promise<File[]> {
  const perm = (await dir.queryPermission?.({ mode: "read" })) ?? "granted";
  if (perm !== "granted") {
    if (!ask) throw new Error("permission");
    if ((await dir.requestPermission?.({ mode: "read" })) !== "granted") throw new Error("permission");
  }
  const files: File[] = [];
  for await (const h of dir.values()) if (h.kind === "file" && h.name.toLowerCase().endsWith(".spz2")) files.push(await (h as FileSystemFileHandle).getFile());
  return files.sort((a, b) => b.lastModified - a.lastModified);
}

/** Guess game stats (see data/stats.ts) from number fields whose key names match. */
export function guessStats(p: ParsedSave, defs: { id: string; save?: RegExp[] }[]): Record<string, { value: number; path: string }> {
  const out: Record<string, { value: number; path: string }> = {};
  for (const d of defs) {
    if (!d.save) continue;
    const hit = p.numbers.find(n => d.save!.some(r => r.test(n.key)));
    if (hit) out[d.id] = { value: hit.value as number, path: hit.path };
  }
  const islands = p.files.filter(f => /islands\/[^/]+\.bin$/i.test(f.path)).length;
  if (islands) out.islands = { value: islands, path: "maps/*/islands/*.bin (file count)" };
  return out;
}
