// Saving: IndexedDB (localStorage fallback), checksums, migrations, rolling backups, export/import,
// and a guard so two open tabs can't overwrite each other.
import { catchUpFrontier } from "./store";
import { applyFrontier } from "../gen/universe";
import { clearRealmReloadFlag, syncRealmOnLoad } from "./multiverse";
import { ensureCollect } from "./collect";
import { hash32 } from "../gen/rng";
import { CODEX } from "../gen/catalog";
import { getPlanet } from "../gen/universe";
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
  if ((d.v ?? 1) < 2) migrateV1(d as unknown as Record<string, unknown>);
  const out: SaveData = {
    ...base,
    ...d,
    up: { ...base.up, ...(d.up ?? {}) },
    settings: { ...base.settings, ...(d.settings ?? {}) },
    counters: { ...base.counters, ...(d.counters ?? {}) },
    log: { ...base.log, ...(d.log ?? {}) },
    contracts: { ...base.contracts, ...(d.contracts ?? {}) },
    fragments: d.fragments && d.fragments.length === 6 ? d.fragments : base.fragments,
    daily: { ...base.daily, ...(d.daily ?? {}) },
    trader: { ...base.trader, ...(d.trader ?? {}) },
    v: SAVE_VERSION,
  } as SaveData;
  if (!Array.isArray(out.counters.vfinds) || out.counters.vfinds.length !== 8) out.counters.vfinds = [0, 0, 0, 0, 0, 0, 0, 0];
  const wasV3 = !!d.col;
  ensureCollect(out);
  if (!wasV3) {
    // welcome gift for the collection update
    out.col.seeds = { 0: 3, 3: 2, 12: 1, 22: 1 };
    out.items.fert = (out.items.fert ?? 0) + 2;
  }
  if (!out.unlocked?.length) out.unlocked = [0];
  if (!out.unlocked.includes(out.galaxy)) out.galaxy = out.unlocked[0];
  return out;
}

/** v1 -> v2: Codex planet ids gained a morph ("ocean.reef" -> "ocean.reef.stormy"), prismatic became rainbow. */
function migrateV1(d: Record<string, unknown>) {
  const seed = d.seed as number;
  const found = (d.found ?? {}) as Record<string, number>;
  const specs = (d.specimens ?? {}) as Record<string, Record<string, unknown>>;
  const log = (d.log ?? {}) as { finds?: unknown[][] };
  const prism = (d.prismatic ?? {}) as Record<string, string>;
  const isOld = (id: string) => !/^(star|anom|phen|colossal)\./.test(id) && id.split(".").length === 2;
  const nf: Record<string, number> = {};
  for (const [k, n] of Object.entries(found)) if (!isOld(k)) nf[k] = n;
  const vars: Record<string, number> = {};
  const inv: Record<string, number[]> = {};
  const pv: Record<string, number> = {};
  for (const f of log.finds ?? []) {
    const p = getPlanet(seed, f[1] as string);
    if (!p) continue;
    if (isOld(f[2] as string)) f[2] = p.codexId;
    if (f[5] !== 3) {
      nf[p.codexId] = (nf[p.codexId] ?? 0) + 1;
      vars[p.codexId] = (vars[p.codexId] ?? 0) | 1;
      (inv[p.codexId] ??= [0, 0, 0, 0, 0, 0, 0, 0])[0]++;
    }
    f[10] = 0;
  }
  const ns: Record<string, unknown> = {};
  for (const [k, sp] of Object.entries(specs)) {
    const { prismatic: _x, ...rest } = sp;
    void _x;
    if (!isOld(k)) { ns[k] = { ...rest, v: 0 }; continue; }
    const p = getPlanet(seed, sp.pid as string);
    if (!p) continue;
    if (!nf[p.codexId]) nf[p.codexId] = found[k] ?? 1;
    vars[p.codexId] = (vars[p.codexId] ?? 0) | 1;
    ns[p.codexId] = { ...rest, v: 0 };
  }
  for (const pid of Object.values(prism)) {
    const p = getPlanet(seed, pid);
    if (!p) continue;
    pv[pid] = 3;
    vars[p.codexId] = (vars[p.codexId] ?? 0) | 8;
    (inv[p.codexId] ??= [0, 0, 0, 0, 0, 0, 0, 0])[3]++;
  }
  for (const inv8 of Object.values(inv)) if (inv8[0] > 6) inv8[0] = 6;
  d.found = nf;
  d.specimens = ns;
  d.vars = vars;
  d.inv = inv;
  d.pv = pv;
  delete d.prismatic;
  // reward existing players for the update
  d.items = { c_basic: 2, b_lucky: 1, shard: 3 };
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
    store.save.updated = Date.now();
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
  if (syncRealmOnLoad(s)) return new Promise(() => {}); // reloading into the save's universe
  applyFrontier(s.seed, s.frontier);
  catchUpFrontier(s);
  clearRealmReloadFlag();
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
  // potions count down in play time; tick more often while any is active so timers stay smooth
  setInterval(() => {
    if (store.readOnly) return;
    const pot = (store.save as { pot?: { active: Record<string, unknown> } }).pot;
    if (!pot || !Object.keys(pot.active).length) return;
    tickPlay();
    store.emit(false);
  }, 5_000);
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
  if (s === store.save) s.backup = { last: Date.now(), snooze: 0 };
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

/** Remember that the player has a copy of their save, so the backup reminder can rest. */
export function markBackedUp() {
  const s = store.save;
  s.backup = { last: Date.now(), snooze: 0 };
  store.emit();
}
export const BACKUP_EVERY = 3 * 86400000;
/** Show the backup reminder? Only after 30 minutes of play, and at most every three days. */
export function backupDue(s = store.save, now = Date.now()): boolean {
  if (store.readOnly || s.playMs < 30 * 60000) return false;
  const b = (s.backup ??= { last: now, snooze: 0 });
  return now - b.last > BACKUP_EVERY && now > b.snooze;
}
export function snoozeBackup() {
  const s = store.save;
  (s.backup ??= { last: Date.now(), snooze: 0 }).snooze = Date.now() + BACKUP_EVERY;
  store.emit();
}

export function downloadSave() {
  markBackedUp();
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
