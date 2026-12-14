// Cloud save: while you're signed in, your save uploads as you play and downloads when you open the game
// on another device. If both devices have new progress, you're asked which to keep (the other is backed up).
import { sb } from "./online";
import { onlineConfigured } from "./config";
import { applySave, codexCount, migrate, saveNow } from "../game/persist";
import { store } from "../game/store";
import type { SaveData } from "../game/types";

export interface CloudMeta { updated_ms: number; device: string; name: string; codex: number; crystals: number; play_ms: number; world: number; saved_at: string }
export interface CloudState {
  status: "off" | "idle" | "syncing" | "error" | "conflict";
  email: string | null;
  lastSync: number;
  msg: string;
  conflict: CloudMeta | null;
}
let state: CloudState = { status: "off", email: null, lastSync: 0, msg: "", conflict: null };
const subs = new Set<() => void>();
export const cloudState = () => state;
export const subscribeCloud = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
const set = (p: Partial<CloudState>) => { state = { ...state, ...p }; subs.forEach((f) => f()); };

const DEVICE_KEY = "cf:device";
const device = () => {
  let d = localStorage.getItem(DEVICE_KEY);
  if (!d) { d = Math.random().toString(36).slice(2, 10); localStorage.setItem(DEVICE_KEY, d); }
  return d;
};
const OFF_KEY = "cf:cloud-off";
export const cloudWanted = () => localStorage.getItem(OFF_KEY) !== "1";
const syncKey = (slot: number) => `cf:cloud-sync:${slot}`;
interface SyncMark { updated: number; fp: string }
const mark = (slot: number): SyncMark | null => { try { return JSON.parse(localStorage.getItem(syncKey(slot)) ?? "null"); } catch { return null; } };
const setMark = (slot: number, m: SyncMark) => localStorage.setItem(syncKey(slot), JSON.stringify(m));
/** A fingerprint of real progress, so passive ticking doesn't count as "new progress". */
const fp = (s: SaveData) => `${s.counters.forges}|${s.counters.taps}|${codexCount(s)}|${s.counters.shardsEarned}|${s.xp}|${s.world ?? 0}`;
/** A brand-new save with almost nothing done: safe to replace without asking. */
const isFresh = (s: SaveData) => s.counters.crystals < 30 && codexCount(s) < 30;

async function gzip(text: string): Promise<string> {
  const buf = await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return "gz:" + btoa(bin);
}
async function gunzip(data: string): Promise<string> {
  if (!data.startsWith("gz:")) return data;
  const bin = atob(data.slice(3));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}

async function session() {
  const c = await sb();
  const { data } = await c.auth.getSession();
  return { c, user: data.session?.user ?? null };
}

let pushing = false;
let again = false;
export async function pushNow(force = false): Promise<boolean> {
  if (!cloudWanted() || store.readOnly || !store.loaded) return false;
  if (state.status === "conflict" && !force) return false;
  if (pushing) { again = true; return false; }
  pushing = true;
  try {
    const { c, user } = await session();
    if (!user) { set({ status: "off", email: null }); return false; }
    const s = store.save;
    set({ status: "syncing", msg: "Uploading…" });
    const row = {
      id: user.id, slot: s.slot, data: await gzip(JSON.stringify(s)), updated_ms: Math.round(s.updated), device: device(), name: s.name,
      codex: codexCount(s), crystals: s.counters.crystals, play_ms: Math.round(s.playMs), world: s.world ?? 0, saved_at: new Date().toISOString(),
    };
    const { error } = await c.from("cf_saves").upsert(row);
    if (error) throw new Error(error.message);
    setMark(s.slot, { updated: s.updated, fp: fp(s) });
    set({ status: "idle", lastSync: Date.now(), msg: "Saved to the cloud", email: user.email ?? "guest account" });
    return true;
  } catch (e) {
    set({ status: "error", msg: (e as Error).message });
    return false;
  } finally {
    pushing = false;
    if (again) { again = false; void pushNow(); }
  }
}

async function fetchMeta(): Promise<CloudMeta | null> {
  const { c, user } = await session();
  if (!user) return null;
  const { data, error } = await c.from("cf_saves").select("updated_ms,device,name,codex,crystals,play_ms,world,saved_at").eq("id", user.id).eq("slot", store.save.slot).maybeSingle();
  if (error) throw new Error(error.message);
  return data as CloudMeta | null;
}
async function download(): Promise<SaveData> {
  const { c, user } = await session();
  const { data, error } = await c.from("cf_saves").select("data").eq("id", user!.id).eq("slot", store.save.slot).single();
  if (error) throw new Error(error.message);
  return migrate(JSON.parse(await gunzip((data as { data: string }).data)));
}

/** Use the cloud copy on this device. The current save is kept as a backup in Settings. */
export async function useCloud(): Promise<void> {
  set({ status: "syncing", msg: "Downloading…" });
  const s = await download();
  setMark(store.save.slot, { updated: s.updated, fp: fp(s) });
  set({ conflict: null, status: "idle", lastSync: Date.now(), msg: "Loaded your save from the cloud" });
  await applySave(s, "Before cloud download");
  store.toast({ kind: "good", title: "Progress loaded", body: "Your save from your other device is here." });
}
/** Keep this device's save and overwrite the cloud copy. */
export async function keepLocal() {
  set({ conflict: null, status: "idle" });
  await pushNow(true);
}

/** Compare with the cloud and pull, push or ask. */
export async function pullCheck(): Promise<void> {
  if (store.readOnly || !store.loaded || state.status === "conflict") return;
  try {
    const { user } = await session();
    if (!user) { set({ status: "off", email: null }); return; }
    set({ email: user.email ?? "guest account" });
    if (!cloudWanted()) { set({ status: "off", msg: "Cloud save is off on this device" }); return; }
    const meta = await fetchMeta();
    const s = store.save;
    if (!meta) { await pushNow(); return; }
    const m = mark(s.slot);
    const cloudNew = meta.device !== device() && (!m || meta.updated_ms > m.updated + 1000);
    const localNew = !m ? !isFresh(s) : fp(s) !== m.fp;
    if (!cloudNew) { if (localNew || !m) await pushNow(); else set({ status: "idle", lastSync: state.lastSync || Date.now(), msg: "Up to date" }); return; }
    if (!localNew || isFresh(s)) { await useCloud(); return; }
    set({ status: "conflict", conflict: meta, msg: "Both devices have new progress" });
  } catch (e) {
    set({ status: "error", msg: (e as Error).message });
  }
}

let started = false;
/** Start syncing if signed in. Safe to call more than once. */
export async function startCloud() {
  if (started || !onlineConfigured()) return;
  started = true;
  await pullCheck();
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastFp = fp(store.save);
  store.subscribe(() => {
    const f = fp(store.save);
    if (f === lastFp) return;
    lastFp = f;
    if (timer) return;
    timer = setTimeout(() => { timer = null; void pushNow(); }, 20_000);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (timer) { clearTimeout(timer); timer = null; } void saveNow().then(() => pushNow()); }
    else void pullCheck();
  });
  setInterval(() => { if (!document.hidden) void pullCheck(); }, 120_000);
}
export function setCloudWanted(on: boolean) {
  if (on) localStorage.removeItem(OFF_KEY); else localStorage.setItem(OFF_KEY, "1");
  if (on) void (started ? pullCheck() : startCloud()); else set({ status: "off", msg: "Cloud save is off on this device" });
}
