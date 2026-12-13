// Online: sign in (as a guest or with email), cloud saves per mode, and leaderboards per mode.
// The Supabase client loads only when you go online. The sign-in is shared with the other games on this site.
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL, onlineConfigured } from "./config";
import { store, migrate } from "../game/store";
import { lg } from "../game/num";
import type { ModeId } from "../game/modes";
import type { SaveData } from "../game/types";

let client: SupabaseClient | null = null;
export async function sb(): Promise<SupabaseClient> {
  if (!onlineConfigured()) throw new Error("Online play isn't set up for this site.");
  if (!client) {
    const { createClient } = await import("@supabase/supabase-js");
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "sb-orgchem-auth" } });
  }
  return client;
}
const fail = (e: { message: string } | null) => {
  if (!e) return;
  if (/relation .*ss_|does not exist|schema cache/i.test(e.message)) throw new Error("The Smeltspire tables aren't set up yet: run supabase/setup.sql once in the Supabase SQL editor.");
  throw new Error(e.message);
};

export interface OnlineState { user: User | null; name: string; status: string; busy: boolean; lastSync: number; conflict: { mode: ModeId; remote: SaveData; at: number } | null }
let state: OnlineState = { user: null, name: localStorage.getItem("ss:name") || "Smelter", status: "", busy: false, lastSync: 0, conflict: null };
const subs = new Set<() => void>();
export const onlineState = () => state;
export const subscribeOnline = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
const set = (p: Partial<OnlineState>) => { state = { ...state, ...p }; subs.forEach((f) => f()); };
export const wantsOnline = () => localStorage.getItem("ss:online") === "1";

export async function signIn(how: "guest" | { email: string; password: string; create: boolean }) {
  set({ busy: true, status: "Signing in…" });
  try {
    const c = await sb();
    let { data: { session } } = await c.auth.getSession();
    if (!session) {
      const r = how === "guest" ? await c.auth.signInAnonymously() : how.create ? await c.auth.signUp({ email: how.email, password: how.password }) : await c.auth.signInWithPassword({ email: how.email, password: how.password });
      if (r.error) throw new Error(how === "guest" && /disabled|not enabled|not allowed/i.test(r.error.message) ? "Guest play isn't switched on for this project. Use an email and password instead." : r.error.message);
      session = r.data.session;
      if (!session) { set({ busy: false, status: "Check your email to confirm the account, then sign in." }); return; }
    }
    localStorage.setItem("ss:online", "1");
    set({ user: session.user, status: "Signed in", busy: false });
    await pullSave();
    await pushAll();
  } catch (e) { set({ busy: false, status: (e as Error).message }); }
}
export async function resume() {
  if (!wantsOnline() || !onlineConfigured()) return;
  try {
    const c = await sb();
    const { data } = await c.auth.getSession();
    if (data.session) { set({ user: data.session.user }); await pullSave(); }
  } catch (e) { set({ status: (e as Error).message }); }
}
export async function signOut() {
  const c = await sb();
  await c.auth.signOut();
  localStorage.removeItem("ss:online");
  set({ user: null, status: "Signed out" });
}
export function setName(n: string) { const v = n.trim().slice(0, 24) || "Smelter"; localStorage.setItem("ss:name", v); set({ name: v }); }

async function gzip(text: string): Promise<string> {
  const buf = await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
  const bytes = new Uint8Array(buf); let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return "gz:" + btoa(bin);
}
async function gunzip(data: string): Promise<string> {
  if (!data.startsWith("gz:")) return data;
  const bin = atob(data.slice(3)); const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}

/** Upload the current mode's save and its leaderboard row. */
export async function pushAll() {
  if (!state.user || store.readOnly) return;
  const c = await sb();
  store.flush();
  const s = store.save;
  const data = await gzip(JSON.stringify(s, (_k, v) => (v === Infinity ? 1e300 : v === -Infinity ? -999 : v)));
  const r1 = await c.from("ss_saves").upsert({ id: state.user.id, mode: s.mode, data, updated_ms: Math.round(s.updated), saved_at: new Date().toISOString() });
  fail(r1.error);
  const r2 = await c.from("ss_profiles").upsert({
    id: state.user.id, mode: s.mode, name: state.name, life: s.life, prestiges: s.c.all.prestiges, ascensions: s.c.all.ascensions, reincarnations: s.c.all.reincarnations,
    cash_log: Math.max(0, Math.round(lg(store.earned.all) * 100) / 100), play_ms: Math.round(s.c.all.playMs), awards: Object.keys(s.ach).length, rebirths: s.c.all.rebirths, updated_at: new Date().toISOString(),
  });
  fail(r2.error);
  set({ lastSync: Date.now(), status: "Saved to the cloud" });
}
/** Look for a newer cloud copy of the current mode. */
export async function pullSave() {
  if (!state.user) return;
  const c = await sb();
  const mode = store.save.mode;
  const { data, error } = await c.from("ss_saves").select("data, updated_ms").eq("id", state.user.id).eq("mode", mode).maybeSingle();
  fail(error);
  if (!data) return;
  const remote = migrate(JSON.parse(await gunzip(data.data)));
  if (!remote) return;
  const local = store.save;
  const localFresh = local.c.all.playMs < 60_000 && local.life === 0;
  if (remote.updated > local.updated + 5000) {
    if (localFresh) { useRemote(remote); return; }
    set({ conflict: { mode, remote, at: remote.updated } });
  }
}
export function useRemote(remote: SaveData) {
  localStorage.setItem(store.key(remote.mode), JSON.stringify(remote));
  store.load(remote.mode);
  set({ conflict: null, status: "Loaded your cloud save" });
}
export const keepLocal = () => { set({ conflict: null }); void pushAll(); };

export type Metric = "life" | "prestiges" | "ascensions" | "reincarnations" | "cash_log" | "play_ms" | "awards" | "rebirths";
export const METRICS: [Metric, string][] = [["prestiges", "Prestiges"], ["life", "Life"], ["ascensions", "Ascensions"], ["reincarnations", "Reincarnations"], ["cash_log", "Cash earned"], ["rebirths", "Rebirths"], ["awards", "Awards"], ["play_ms", "Time played"]];
export interface Row { id: string; name: string; life: number; prestiges: number; ascensions: number; reincarnations: number; cash_log: number; play_ms: number; awards: number; rebirths: number }
export async function leaderboard(mode: ModeId, metric: Metric): Promise<Row[]> {
  const c = await sb();
  const { data, error } = await c.from("ss_profiles").select("*").eq("mode", mode).order(metric, { ascending: false }).limit(50);
  fail(error);
  return (data ?? []) as Row[];
}

let timer = 0;
export function startSync() {
  if (timer) return;
  timer = window.setInterval(() => { if (state.user && !state.conflict) pushAll().catch((e) => set({ status: (e as Error).message })); }, 90_000);
  document.addEventListener("visibilitychange", () => { if (document.hidden && state.user && !state.conflict) pushAll().catch(() => {}); });
}
