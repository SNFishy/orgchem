// Saving: IndexedDB (localStorage fallback), checksums, migrations, rolling backups, export/import,
// and a guard so two open tabs can't overwrite each other.
import { migrateRealm } from "./realms-data";
import { hash32 } from "../gen/rng";
import { FAMILIES, HABITS, MINERALS, PER_MINERAL, TINTS, WORLD, tierOfId } from "../gen/catalog";
import { WORLD_KEY } from "../gen/worlds";
import { SAVE_VERSION, type SaveData } from "./types";
import { newSave, newAgg, store, startSession, tickPlay, ensureCommissions, checkAchievements, catchUp, HALL_SIZE } from "./store";
import { ensureBoss, ensureQuests } from "./quests";
import { backfillFound, migrateExtras } from "./extras";

const DB_NAME = "crystalforge";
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
  minerals: number;
  reason: string;
}
export interface SlotSummary {
  slot: number;
  exists: boolean;
  name?: string;
  codex?: number;
  minerals?: number;
  updated?: number;
  playMs?: number;
  rank?: number;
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
    const v = localStorage.getItem(`cf:${key}`);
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
    localStorage.setItem(`cf:${key}`, JSON.stringify(val));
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
    localStorage.removeItem(`cf:${key}`);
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

/** Version 1 saves numbered 100,000 crystals (800 per mineral, 40 colours). Version 2 numbers 2,000,000
 *  (8,000 per mineral, 200 colours = 40 colours × 5 tones); old colours become the Pure tone. */
export const remapV1 = (id: number) => {
  const m = Math.floor(id / 800), h = Math.floor((id % 800) / 40), t = id % 40;
  return m * 8000 + h * 200 + t * 5;
};
function remapKeys<T>(r: Record<number, T> | undefined): Record<number, T> {
  const out: Record<number, T> = {};
  for (const k in r ?? {}) out[remapV1(Number(k))] = (r as Record<number, T>)[k as unknown as number];
  return out;
}
function upgradeV1(d: any) {
  d.own = remapKeys(d.own); d.inv = remapKeys(d.inv); d.best = remapKeys(d.best); d.cnt = remapKeys(d.cnt);
  if (Array.isArray(d.log)) for (const e of d.log) e[1] = remapV1(e[1]);
  if (Array.isArray(d.wish)) d.wish = d.wish.map(remapV1);
  if (Array.isArray(d.favs)) d.favs = d.favs.map(remapV1);
  if (Array.isArray(d.showcase)) for (const e of d.showcase) e[0] = remapV1(e[0]);
  if (Array.isArray(d.gallery)) for (const e of d.gallery) if (e) e[0] = remapV1(e[0]);
  if (d.agg) {
    if (Array.isArray(d.agg.tint)) { const t = new Array(200).fill(0); d.agg.tint.forEach((n: number, i: number) => (t[i * 5] = n)); d.agg.tint = t; }
  }
  const x = d.x;
  if (x) {
    x.first = remapKeys(x.first); x.museum = remapKeys(x.museum);
    if (Array.isArray(x.mutSpecs)) for (const e of x.mutSpecs) e[1] = remapV1(e[1]);
    if (Array.isArray(x.gems)) for (const e of x.gems) e[1] = remapV1(e[1]);
    if (Array.isArray(x.harvests)) for (const e of x.harvests) e[2] = remapV1(e[2]);
    if (x.cotd) x.cotd.id = remapV1(x.cotd.id);
    if (x.pet) x.pet.id = remapV1(x.pet.id);
    if (x.chal?.got) x.chal.got = x.chal.got.map(remapV1);
  }
}

/** Bring any older or partial save up to the current shape. */
export function migrate(raw: unknown): SaveData {
  const d = raw as Partial<SaveData> & { v?: number };
  if (!d || typeof d !== "object" || typeof d.seed !== "number" || typeof d.own !== "object") throw new Error("Not a Crystal Forge save");
  if ((d.v ?? 1) < 2) upgradeV1(d);
  const base = newSave(d.slot ?? 0, d.name ?? "My Forge");
  const fit = (a: number[] | undefined, n: number) => (Array.isArray(a) ? [...a, ...new Array(Math.max(0, n - a.length)).fill(0)].slice(0, n) : new Array(n).fill(0));
  const out: SaveData = {
    ...base,
    ...d,
    up: { ...base.up, ...(d.up ?? {}) },
    settings: { ...base.settings, ...(d.settings ?? {}) },
    counters: { ...base.counters, ...(d.counters ?? {}) },
    agg: { ...newAgg(), ...(d.agg ?? {}) },
    x: migrateExtras(d.x),
    realm: migrateRealm(d.realm),
    daily: { ...base.daily, ...(d.daily ?? {}) },
    market: { ...base.market, ...(d.market ?? {}) },
    commissions: { ...base.commissions, ...(d.commissions ?? {}) },
    focus: { ...base.focus, ...(d.focus ?? {}) },
    kiln: { ...base.kiln, ...(d.kiln ?? {}) },
    last: { ...base.last, ...(d.last ?? {}) },
    ores: fit(d.ores, base.ores.length),
    oreMined: fit(d.oreMined, base.ores.length),
    oreSpent: fit(d.oreSpent, base.ores.length),
    traces: fit(d.traces, base.traces.length),
    traceSpent: fit(d.traceSpent, base.traces.length),
    drills: fit(d.drills, base.drills.length),
    v: SAVE_VERSION,
  } as SaveData;
  if (!d.realm) {
    // a one-off starting grant of Insight for everything discovered before the Clockwork Depths existed
    const ws = [d, ...Object.values(d.worlds ?? {})] as Partial<SaveData>[];
    const codex = ws.reduce((a, w) => a + Object.keys(w.own ?? {}).length, 0);
    const mins = ws.reduce((a, w) => a + Object.keys(w.minerals ?? {}).length, 0);
    const v = Math.min(3000, Math.round(codex * 0.05 + mins * 2));
    out.realm!.insight = out.realm!.insightEarned = v;
  }
  out.agg.outcome = fit(out.agg.outcome, newAgg().outcome.length);
  if ((out.settings.extras as string) === "donate") out.settings.extras = "melt";
  out.agg.habit = fit(out.agg.habit, newAgg().habit.length);
  out.agg.tint = fit(out.agg.tint, newAgg().tint.length);
  const g = out.gallery ?? [];
  while (g.length < out.halls * HALL_SIZE) g.push(null);
  out.gallery = g;
  backfillFound(out);
  removeSweeper(out, d);
  // tallies use this mine's catalogue, so other mines are rebuilt when you next go there
  if ((out.world ?? 0) === WORLD) reconcileCounts(out);
  return out;
}

/**
 * Crystals from geodes, harvests, chambers, expeditions and chests used to skip the grown totals and the
 * tier, shape, colour, family and variant tallies (only forged ones counted), so the stats didn't add up.
 * Now every crystal counts; this rebuilds older saves' tallies once from the per-crystal records.
 */
function reconcileCounts(s: SaveData) {
  if ((s.agg.fixed ?? 0) >= 2) return;
  // times grown and times found are one count: older saves filled in the per-variant records from what they owned
  for (const k in s.x?.fc ?? {}) { const id = +k, f = s.x.fc[id].reduce((a, b) => a + b, 0); if (f > (s.cnt[id] ?? 0)) s.cnt[id] = f; }
  const tier = new Array(6).fill(0), habit = new Array(HABITS.length).fill(0), tint = new Array(TINTS.length).fill(0), family = new Array(FAMILIES.length).fill(0);
  let total = 0;
  for (const k in s.cnt) {
    const id = +k, n = s.cnt[id];
    if (!n) continue;
    const r = id % PER_MINERAL;
    total += n;
    tier[tierOfId(id)] += n; habit[Math.floor(r / TINTS.length)] += n; tint[r % TINTS.length] += n; family[MINERALS[Math.floor(id / PER_MINERAL)].family] += n;
  }
  if (total > s.counters.crystals) {
    s.counters.crystals = total;
    s.agg.tier = tier; s.agg.habit = habit; s.agg.tint = tint; s.agg.family = family;
    // variants: the special ones from the per-variant records, the rest Normal
    const fv = new Array(8).fill(0);
    for (const k in s.x?.fc ?? {}) s.x.fc[+k].forEach((n, v) => (fv[v] += n));
    const variant = (s.agg.variant ?? []).slice(0, 8);
    while (variant.length < 8) variant.push(0);
    for (let v = 1; v < 8; v++) variant[v] = Math.max(variant[v], fv[v]);
    variant[0] = Math.max(0, total - variant.slice(1).reduce((a, b) => a + b, 0));
    s.agg.variant = variant;
  }
  s.agg.fixed = 2;
}

/**
 * The Codex sweeper was taken out of the game. Saves that used it lose every charted block, and get back
 * every shard spent on it (building it, slots, speed and each sweep), so the save is as it would have been
 * without it. Runs on every load, so cloud saves, backups and imports are cleaned the same way.
 */
const SWEEP_BUILD = 100_000;
const SWEEP_SLOTS = [0, 250_000, 600_000, 1_500_000, 3_500_000, 8_000_000, 18_000_000, 40_000_000];
const SWEEP_SPEED = [0, 300_000, 900_000, 2_500_000, 7_000_000, 20_000_000];
interface OldBay { open?: boolean; slots?: unknown[]; speed?: number; spent?: number }
/** Saves that were just cleaned, and what they got back (shown once, when that save is loaded). */
export const sweeperRefund = new WeakMap<SaveData, { shards: number; blocks: number }>();
function removeSweeper(out: SaveData, d: Partial<SaveData>) {
  let shards = 0, blocks = 0;
  const strip = (x: Record<string, unknown> | undefined, counters: { shardsSpent?: number } | undefined) => {
    if (!x || !("swept" in x || "bay" in x)) return;
    const bay = (x.bay ?? {}) as OldBay;
    let back = 0;
    if (bay.open) {
      back += SWEEP_BUILD;
      for (let i = 1; i < Math.min(SWEEP_SLOTS.length, bay.slots?.length ?? 1); i++) back += SWEEP_SLOTS[i];
      for (let i = 1; i <= Math.min(SWEEP_SPEED.length - 1, bay.speed ?? 0); i++) back += SWEEP_SPEED[i];
      back += Math.max(0, bay.spent ?? 0); // every sweep, running ones included
    }
    for (const k in (x.swept ?? {}) as Record<string, number[]>) blocks += ((x.swept as Record<string, number[]>)[k] ?? []).length;
    delete x.swept; delete x.bay;
    if (counters && back) counters.shardsSpent = Math.max(0, (counters.shardsSpent ?? 0) - back);
    shards += back;
  };
  strip(out.x as unknown as Record<string, unknown>, out.counters);
  for (const w of Object.values(out.worlds ?? {}) as Partial<SaveData>[]) strip(w?.x as unknown as Record<string, unknown>, w?.counters);
  if (shards || blocks) {
    out.shards += shards;
    sweeperRefund.set(out, { shards, blocks });
  }
  void d;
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

const codexOf = (s: SaveData) => Object.keys(s.own).length;
const mineralsOf = (s: SaveData) => Object.keys(s.minerals).length;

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
        ? { slot: i, exists: true, name: s.name, codex: codexOf(s), minerals: mineralsOf(s), updated: s.updated, playMs: s.playMs }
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
  list.unshift({ at: Date.now(), json: w.json, sum: w.sum, codex: codexOf(s), minerals: mineralsOf(s), reason });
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
    store.emitSaved();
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
  }, 1200); // batches a run of quick actions (forging, selling) into one save
}

// ---------- tab guard ----------
const TAB_ID = Math.random().toString(36).slice(2);
let channel: BroadcastChannel | null = null;
function setupTabGuard() {
  if (typeof BroadcastChannel === "undefined") return;
  channel = new BroadcastChannel("crystalforge");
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
  // each mine has its own catalogue, built when the page loads, so a save from another mine reloads the page
  if ((s.world ?? 0) !== WORLD) {
    await kvSet("active", slot);
    try { localStorage.setItem(WORLD_KEY, String(s.world ?? 0)); } catch { /* ignore */ }
    location.reload();
    return new Promise(() => {});
  }
  store.save = s;
  await kvSet("active", slot);
  if (newSession) {
    // one snapshot per play session, taken from the state as loaded
    const list = await listBackups(slot);
    if (w && (!list[0] || Date.now() - list[0].at > 10 * 60_000)) await pushBackup(s, "Session start");
    startSession();
  }
  if (newSession) store.away = catchUp(Date.now());
  ensureCommissions(s);
  ensureQuests(s);
  ensureBoss(s);
  checkAchievements();
  store.loaded = true;
  store.dirty = true;
  store.emit();
  const refund = sweeperRefund.get(s);
  if (refund) { store.toast({ kind: "info", title: "The Codex sweeper has been removed", body: `Everything it charted is gone${refund.shards ? `, and the ${refund.shards.toLocaleString()} shards you spent on it are back` : ""}.` }); store.dirty = true; }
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
  const payload = JSON.stringify({ app: "crystalforge", v: w.v, sum: w.sum, data: w.json });
  return "CF1:" + btoa(unescape(encodeURIComponent(payload)));
}

export interface ImportPreview {
  data: SaveData;
  codex: number;
  minerals: number;
  playMs: number;
  name: string;
}
export function parseImport(text: string): ImportPreview {
  let t = text.trim();
  let json: string;
  if (t.startsWith("CF1:")) {
    t = t.slice(4);
    const payload = JSON.parse(decodeURIComponent(escape(atob(t)))) as { app: string; sum: number; data: string };
    if (payload.app !== "crystalforge") throw new Error("This isn't a Crystal Forge save.");
    if (checksum(payload.data) !== payload.sum) throw new Error("This save is damaged (checksum mismatch).");
    json = payload.data;
  } else if (t.startsWith("{")) {
    const obj = JSON.parse(t);
    if (obj.app === "crystalforge" && typeof obj.data === "string") {
      if (checksum(obj.data) !== obj.sum) throw new Error("This save is damaged (checksum mismatch).");
      json = obj.data;
    } else json = t;
  } else throw new Error("That doesn't look like a save code or file.");
  const data = migrate(JSON.parse(json));
  return { data, codex: codexOf(data), minerals: mineralsOf(data), playMs: data.playMs, name: data.name };
}

/** Replace the active slot with another save (kept as a backup first). */
export async function applySave(s: SaveData, reason: string) {
  await pushBackup(store.save, reason);
  s.slot = store.save.slot;
  store.save = s;
  await saveNow();
  await loadSlot(s.slot, false);
}
export const codexCount = codexOf;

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
  const blob = new Blob([JSON.stringify({ app: "crystalforge", v: w.v, sum: w.sum, data: w.json, exported: new Date().toISOString() })], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const d = new Date();
  a.download = `${s.name.replace(/[^\w-]+/g, "-")}-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}.crystalforge`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
