// Sync through the same Supabase project and `progress` table as the OrgChem site.
// The tracker uses one row with key "s2:state" (OrgChem only reads keys starting "f:" and "k:", so they never clash),
// and the same login storage key, so signing in on one site signs you in on the other.
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { getState, setState, merge, onStateChange, State, currentDifficulty, keyFor, onDifficulty } from "./store";

const URL = "https://iptvwnhminvoeakzgpmk.supabase.co";
const KEY = "sb_publishable_NI0galbsXFzD0JV_918HWA_TfpnvCGQ";
/** One sync row per difficulty: "s2:state" (Regular), "s2:state:hard", and so on. */
const row = () => keyFor(currentDifficulty());

type Status = { state: "off" | "busy" | "ok" | "err"; msg: string; user: User | null; last: number };
let status: Status = { state: "off", msg: "Not signed in", user: null, last: 0 };
const subs = new Set<() => void>();
const set = (p: Partial<Status>) => { status = { ...status, ...p }; subs.forEach(f => f()); };
export const syncStatus = () => status;
export const onSync = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

let client: SupabaseClient | null = null;
async function sb() {
  if (client) return client;
  const { createClient } = await import("@supabase/supabase-js");
  client = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "sb-orgchem-auth" } });
  return client;
}

export async function initSync() {
  try {
    const c = await sb();
    const { data } = await c.auth.getSession();
    if (data.session?.user) { set({ user: data.session.user, state: "ok", msg: "Signed in" }); await pull(); }
  } catch (e) { set({ state: "err", msg: String((e as Error).message ?? e) }); }
  let timer: number | undefined;
  onStateChange(() => { if (!status.user) return; clearTimeout(timer); timer = window.setTimeout(push, 1500); });
  window.addEventListener("focus", () => { if (status.user) pull(); });
  onDifficulty(() => { if (status.user) pull(); });
}

export async function signIn(email: string, password: string, create = false) {
  const c = await sb();
  set({ state: "busy", msg: create ? "Creating account…" : "Signing in…" });
  const r = create ? await c.auth.signUp({ email, password }) : await c.auth.signInWithPassword({ email, password });
  if (r.error) { set({ state: "err", msg: r.error.message }); throw r.error; }
  if (!r.data.user || !r.data.session) { set({ state: "off", msg: "Check your email to confirm, then sign in." }); return; }
  set({ user: r.data.user, state: "ok", msg: "Signed in" });
  await pull();
  await push();
}

export async function signOut() {
  const c = await sb();
  await c.auth.signOut();
  set({ user: null, state: "off", msg: "Signed out" });
}

export async function pull() {
  if (!status.user) return;
  const c = await sb();
  set({ state: "busy", msg: "Syncing…" });
  const d = currentDifficulty();
  const { data, error } = await c.from("progress").select("value,t").eq("key", keyFor(d)).maybeSingle();
  if (error) { set({ state: "err", msg: error.message }); return; }
  if (data?.value) {
    try {
      const raw = JSON.parse(data.value) as State;
      const remote = { ...raw, scenario: d, snapshots: (raw.snapshots ?? []).filter(x => !x.scenario || x.scenario === d) };
      if (currentDifficulty() !== d) return; // switched while loading
      const mine = getState();
      const merged = merge(mine, remote);
      setState(() => merged, { touch: false });
      if (merged.snapshots.length !== remote.snapshots.length || merged.log.length !== remote.log.length) await push();
    } catch { /* bad row: overwrite on next push */ }
  }
  set({ state: "ok", msg: "Synced", last: Date.now() });
}

export async function push() {
  if (!status.user) return;
  const c = await sb();
  const s = getState();
  const { error } = await c.from("progress").upsert({ user_id: status.user.id, key: row(), value: JSON.stringify(s), t: s.t || Date.now() }, { onConflict: "user_id,key" });
  if (error) set({ state: "err", msg: error.message }); else set({ state: "ok", msg: "Synced", last: Date.now() });
}

/** Calls the steam-achievements Edge Function (needs you signed in, so only you can use your key). */
export async function steamAchievements(profile: string) {
  const c = await sb();
  const { data, error } = await c.functions.invoke("steam-achievements", { body: { profile } });
  if (error) {
    let msg = error.message;
    try { const body = await (error as { context?: Response }).context?.json(); if (body?.error) msg = body.error; } catch { /* keep message */ }
    throw new Error(msg);
  }
  return data as { steamid: string; achievements: { id: string; name: string; description: string; icon: string; iconGray: string; hidden: boolean; unlocked: boolean; unlockTime: number | null; globalPercent: number | null }[] };
}

/** Shared client for the opt-in social tables (leaderboard, community recipes). */
export async function client_() { return sb(); }
