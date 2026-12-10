// Saving: IndexedDB (localStorage fallback), checksums, migrations, rolling backups, export/import,
// and a guard so two open tabs can't overwrite each other.
import { hash32 } from "../gen/rng";
import { CODEX } from "../gen/catalog";
import { SAVE_VERSION, type SaveData } from "./types";
import { newSave, store, startSession, tickPlay, ensureContracts, checkAchievements } from "./store";

const DB_NAME = "starcharter";
const STORE = "kv";
const MAX_BACKUPS = 5;
export const SLOTS = 3;

interface Wrapped {
  v: number;
  sum: number;
  json: string;
  at: number;
}
export interface Backup {
  at: number;
  json: string;
  sum: number;
  codex: number;
  systems: number;
  reason: string;
}
export interface SlotSummary {
  slot: number;
  exists: boolean;
  name?: string;
  codex?: number;
  systems?: number;
  updated?: number;
  playMs?: number;
  galaxies?: number;
}

// ---------- kv backend ----------
let dbp: Promise<IDBDatabase | null> | null = null;
function db(): Promise<IDBDatabase | null> {
  if (dbp) return dbp;
  dbp = new Promise((res) => {
    try {
      if (typeof indexedDB === "undefined") return res(null);
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE);
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
      r.onblocked = () => res(null);
    } catch {
      res(null);
    }
  });
  return dbp;
}
async function kvGet<T>(key: string): Promise<T | undefined> {
  const d = await db();
  if (!d) {
    const v = localStorage.getItem(`sc:${key}`);
    return v ? (JSON.parse(v) as T) : undefined;
  }
  return new Promise((res) => {
    const tx = d.transaction(STORE, "readonly");
    const r = tx.objectStore(STORE).get(key);
    r.onsuccess = () => res(r.result as T | undefined);
    r.onerror = () => res(undefined);
  });
}
async function kvSet(key: string, val: unknown): Promise<void> {
  const d = await db();
  if (!d) {
    localStorage.setItem(`sc:${key}`, JSON.stringify(val));
    return;
  }
  return new Promise((res, rej) => {
    const tx = d.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(val, key);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}
async function kvDel(key: string): Promise<void> {
  const d = await db();
  if (!d) {
    localStorage.removeItem(`sc:${key}`);
    return;
  }
  return new Promise((res) => {
    const tx = d.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(key);
    tx.oncomplete = () => res();
    tx.onerror = () => res();
  });
}

// ---------- encode / decode ----------
const checksum = (json: string) => hash32(json);

function wrap(s: SaveData): Wrapped {
  const json = JSON.stringify(s);
  return { v: s.v, sum: checksum(json), json, at: Date.now() };
}

/** Bring any older or partial save up to the current shape. */
export function migrate(raw: unknown): SaveData {
  const d = raw as Partial<SaveData> & { v?: number };
  if (!d || typeof d !== "object" || typeof d.seed !== "number") throw new Error("Not a Star Charter save");
  const base = newSave(d.slot ?? 0, d.name ?? "Survey Ship", d.seed);
  // v1 is the first version. Future migrations go here: if (d.v < 2) { ... }
  const out: SaveData = {
    ...base,
    ...d,
    up: { ...base.up, ...(d.up ?? {}) },
    settings: { ...base.settings, ...(d.settings ?? {}) },
    counters: { ...base.counters, ...(d.counters ?? {}) },
    log: { ...base.log, ...(d.log ?? {}) },
    contracts: { ...base.contracts, ...(d.contracts ?? {}) },
    fragments: d.fragments && d.fragments.length === 6 ? d.fragments : base.fragments,
    v: SAVE_VERSION,
  } as SaveData;
  if (!out.unlocked?.length) out.unlocked = [0];
  if (!out.unlocked.includes(out.galaxy)) out.galaxy = out.unlocked[0];
  return out;
}

function unwrap(w: Wrapped | undefined): SaveData | null {
  if (!w || typeof w.json !== "string") return null;
  if (checksum(w.json) !== w.sum) return null;
  try {
    return migrate(JSON.parse(w.json));
  } catch {
    return null;
  }
}

const codexOf = (s: SaveData) => CODEX.filter((c) => (s.found[c.id] ?? 0) > 0).length;

// ---------- slots ----------
export async function getActiveSlot(): Promise<number> {
  return (await kvGet<number>("active")) ?? 0;
}
export async function slotSummaries(): Promise<SlotSummary[]> {
  const out: SlotSummary[] = [];
  for (let i = 0; i < SLOTS; i++) {
    const s = unwrap(await kvGet<Wrapped>(`slot${i}`));
    out.push(
      s
        ? { slot: i, exists: true, name: s.name, codex: codexOf(s), systems: Object.keys(s.scanned).length, updated: s.updated, playMs: s.playMs, galaxies: s.unlocked.length }
        : { slot: i, exists: false },
    );
  }
  return out;
}

export async function listBackups(slot: number): Promise<Backup[]> {
  return (await kvGet<Backup[]>(`backups${slot}`)) ?? [];
}
async function pushBackup(s: SaveData, reason: string) {
  const list = await listBackups(s.slot);
  const w = wrap(s);
  list.unshift({ at: Date.now(), json: w.json, sum: w.sum, codex: codexOf(s), systems: Object.keys(s.scanned).length, reason });
  await kvSet(`backups${s.slot}`, list.slice(0, MAX_BACKUPS));
}

// ---------- save loop ----------
let timer: ReturnType<typeof setTimeout> | null = null;
let saving = false;
export async function saveNow(): Promise<void> {
  if (store.readOnly || saving) return;
  saving = true;
  try {
    tickPlay();
    await kvSet(`slot${store.save.slot}`, wrap(store.save));
    store.dirty = false;
    store.savedAt = Date.now();
    store.emit(false);
  } catch (e) {
    console.error("Save failed", e);
    store.toast({ kind: "warn", title: "Couldn't save", body: "Your browser refused to store data. Export a backup from Settings." });
  } finally {
    saving = false;
  }
}
function scheduleSave() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    if (store.dirty) void saveNow();
  }, 500);
}

// ---------- tab guard ----------
const TAB_ID = Math.random().toString(36).slice(2);
let channel: BroadcastChannel | null = null;
function setupTabGuard() {
  if (typeof BroadcastChannel === "undefined") return;
  channel = new BroadcastChannel("starcharter");
  channel.onmessage = (e) => {
    const m = e.data as { type: string; id: string };
    if (m.id === TAB_ID) return;
    if (m.type === "claim") {
      // another tab took over: stop writing
      if (store.dirty && !store.readOnly) void saveNow();
      store.readOnly = true;
      store.emit(false);
    }
  };
}
export function claimTab() {
  channel?.postMessage({ type: "claim", id: TAB_ID });
}
export async function takeOver() {
  await loadSlot(store.save.slot, false);
  store.readOnly = false;
  claimTab();
  store.emit(false);
}

// ---------- boot ----------
export async function loadSlot(slot: number, newSession = true): Promise<{ restored: boolean }> {
  const w = await kvGet<Wrapped>(`slot${slot}`);
  let s = unwrap(w);
  let restored = false;
  if (!s && w) {
    // corrupt: fall back to newest good backup
    for (const b of await listBackups(slot)) {
      if (checksum(b.json) !== b.sum) continue;
      try {
        s = migrate(JSON.parse(b.json));
        restored = true;
        break;
      } catch {
        /* try next */
      }
    }
  }
  if (!s) s = newSave(slot);
  s.slot = slot;
  store.save = s;
  await kvSet("active", slot);
  if (newSession) {
    // one snapshot per play session, taken from the state as loaded
    const list = await listBackups(slot);
    if (w && (!list[0] || Date.now() - list[0].at > 10 * 60_000)) await pushBackup(s, "Session start");
    startSession();
  }
  ensureContracts(s);
  checkAchievements();
  store.loaded = true;
  store.dirty = true;
  store.emit();
  if (restored) store.toast({ kind: "warn", title: "Save restored from backup", body: "The latest save was damaged, so the newest good backup was loaded." });
  return { restored };
}

export async function boot() {
  setupTabGuard();
  const slot = await getActiveSlot();
  await loadSlot(slot);
  claimTab();
  store.subscribe(() => {
    if (store.dirty && !store.readOnly) scheduleSave();
  });
  setInterval(() => {
    if (store.readOnly) return;
    tickPlay();
    store.dirty = true;
    scheduleSave();
  }, 15_000);
  const flush = () => {
    if (!store.readOnly) {
      tickPlay();
      void kvSet(`slot${store.save.slot}`, wrap(store.save));
    }
  };
  addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flush();
  });
}

export async function switchSlot(slot: number) {
  await saveNow();
  await loadSlot(slot);
  claimTab();
}

export async function newGameInSlot(slot: number, name: string) {
  await saveNow();
  const existing = unwrap(await kvGet<Wrapped>(`slot${slot}`));
  if (existing) await pushBackup(existing, "Before new game");
  const s = newSave(slot, name);
  await kvSet(`slot${slot}`, wrap(s));
  await loadSlot(slot);
  claimTab();
}

export async function deleteSlot(slot: number) {
  const existing = unwrap(await kvGet<Wrapped>(`slot${slot}`));
  if (existing) await pushBackup(existing, "Before delete");
  await kvDel(`slot${slot}`);
  if (store.save.slot === slot) await loadSlot(slot);
}

export async function restoreBackup(b: Backup) {
  await pushBackup(store.save, "Before restore");
  const s = migrate(JSON.parse(b.json));
  s.slot = store.save.slot;
  store.save = s;
  await saveNow();
  await loadSlot(s.slot, false);
}

// ---------- export / import ----------
export function exportText(s: SaveData = store.save): string {
  const w = wrap(s);
  const payload = JSON.stringify({ app: "starcharter", v: w.v, sum: w.sum, data: w.json });
  return "SC1:" + btoa(unescape(encodeURIComponent(payload)));
}

export interface ImportPreview {
  data: SaveData;
  codex: number;
  systems: number;
  galaxies: number;
  playMs: number;
  name: string;
}
export function parseImport(text: string): ImportPreview {
  let t = text.trim();
  let json: string;
  if (t.startsWith("SC1:")) {
    t = t.slice(4);
    const payload = JSON.parse(decodeURIComponent(escape(atob(t)))) as { app: string; sum: number; data: string };
    if (payload.app !== "starcharter") throw new Error("This isn't a Star Charter save.");
    if (checksum(payload.data) !== payload.sum) throw new Error("This save is damaged (checksum mismatch).");
    json = payload.data;
  } else if (t.startsWith("{")) {
    const obj = JSON.parse(t);
    if (obj.app === "starcharter" && typeof obj.data === "string") {
      if (checksum(obj.data) !== obj.sum) throw new Error("This save is damaged (checksum mismatch).");
      json = obj.data;
    } else json = t;
  } else throw new Error("That doesn't look like a save code or file.");
  const data = migrate(JSON.parse(json));
  return { data, codex: codexOf(data), systems: Object.keys(data.scanned).length, galaxies: data.unlocked.length, playMs: data.playMs, name: data.name };
}

export async function applyImport(p: ImportPreview) {
  await pushBackup(store.save, "Before import");
  const s = p.data;
  s.slot = store.save.slot;
  store.save = s;
  await saveNow();
  await loadSlot(s.slot, false);
}

export function downloadSave() {
  const s = store.save;
  const w = wrap(s);
  const blob = new Blob([JSON.stringify({ app: "starcharter", v: w.v, sum: w.sum, data: w.json, exported: new Date().toISOString() })], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const d = new Date();
  a.download = `${s.name.replace(/[^\w-]+/g, "-")}-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}.starcharter`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
