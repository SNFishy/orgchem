// Online play through the same Supabase project as the other sites (OrgChem, the shapez tracker).
// Signing in on any of them signs you in here too: they share the login storage key.
// Tables (see supabase/starcharter.sql): sc_saves, sc_players, sc_trades, sc_sky.
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { store, codexCount, checkAchievements } from "../game/store";
import { rankOf } from "../game/defs";
import { weekKey } from "../game/economy";
import { cardsOwned, ensureFleet, ensureOps, FINISHES, opsHooks, skyWindow } from "../game/opscore";
import { exportText, parseImport, applyImport } from "../game/persist";
import { REALM } from "../gen/realms";
import type { SaveData } from "../game/types";

const URL = "https://iptvwnhminvoeakzgpmk.supabase.co";
const KEY = "sb_publishable_NI0galbsXFzD0JV_918HWA_TfpnvCGQ";

export interface Player {
  user_id: string; name: string; rank: number; codex: number; planets: number; systems: number; cards: number; outposts: number; sky: number; wins: number;
  worm_depth: number; week: string; week_pts: number; worm_week: string; worm_haul: number; realm: number; look: Record<string, string>; showcase: string[]; title: string | null; t: string;
}
export interface Trade {
  id: number; from_user: string; from_name: string; to_name: string; give_card: string; give_finish: number; want_card: string | null; want_finish: number | null;
  note: string | null; status: "sent" | "accepted" | "declined" | "done" | "cancelled"; t: string;
}
export interface CloudSave { slot: number; code: string; name: string | null; rank: number; codex: number; t: number; updated_at: string }
type State = "off" | "busy" | "ok" | "err";
export interface NetStatus { state: State; msg: string; user: User | null; me: Player | null; tables: boolean | null; cloud: CloudSave | null; conflict: CloudSave | null; lastPush: number }

let status: NetStatus = { state: "off", msg: "Not signed in", user: null, me: null, tables: null, cloud: null, conflict: null, lastPush: 0 };
const subs = new Set<() => void>();
const set = (p: Partial<NetStatus>) => { status = { ...status, ...p }; subs.forEach((f) => f()); };
export const netStatus = () => status;
export const onNet = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

let client: SupabaseClient | null = null;
export async function sb() {
  if (client) return client;
  const { createClient } = await import("@supabase/supabase-js");
  client = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "sb-orgchem-auth" } });
  return client;
}
const missing = (e: { code?: string; message?: string } | null) => !!e && (e.code === "PGRST205" || e.code === "42P01" || /schema cache|does not exist/.test(e.message ?? ""));
function fail(e: unknown) {
  const err = e as { code?: string; message?: string };
  if (missing(err)) { set({ state: "err", msg: "Online tables aren't set up yet", tables: false }); return; }
  set({ state: "err", msg: err?.message ?? String(e) });
}

// ---------------------------------------------------------------- start up and sign in
let started = false;
export async function initOnline() {
  if (started) return;
  started = true;
  try {
    const c = await sb();
    const { data } = await c.auth.getSession();
    if (data.session?.user) await afterSignIn(data.session.user);
    c.auth.onAuthStateChange((_e, sess) => { if (!sess?.user && status.user) set({ user: null, me: null, state: "off", msg: "Signed out" }); });
  } catch (e) { fail(e); }
  // keep the cloud copy fresh while you play: upload changes every 20 s, and look for
  // progress from other devices whenever you come back to this one
  let slot = store.save?.slot;
  let ticks = 0;
  setInterval(() => {
    if (!status.user || !status.tables || status.conflict || store.readOnly || document.hidden) return;
    if (store.save.slot !== slot) { slot = store.save.slot; void checkCloud(); return; }
    void pushIfChanged();
    if (++ticks % 3 === 0 && status.me) void publish();
    if (ticks % 6 === 0) void settleTrades();
  }, 20_000);
  const back = () => { if (!document.hidden && status.user && status.tables && !status.conflict) void checkCloud(); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) { if (status.user && status.tables && !status.conflict) void pushIfChanged(); } else back(); });
  addEventListener("focus", back);
  addEventListener("pagehide", () => { if (status.user && status.tables && !status.conflict) void pushIfChanged(); });
}

export async function signIn(email: string, password: string, create = false) {
  const c = await sb();
  set({ state: "busy", msg: create ? "Creating account…" : "Signing in…" });
  const r = create ? await c.auth.signUp({ email, password }) : await c.auth.signInWithPassword({ email, password });
  if (r.error) { set({ state: "err", msg: r.error.message }); throw r.error; }
  if (!r.data.user || !r.data.session) { set({ state: "off", msg: "Check your email to confirm, then sign in." }); return; }
  await afterSignIn(r.data.user);
}
export async function signOut() {
  const c = await sb();
  await c.auth.signOut();
  set({ user: null, me: null, cloud: null, conflict: null, state: "off", msg: "Signed out" });
}

async function afterSignIn(user: User) {
  set({ user, state: "busy", msg: "Connecting…" });
  const c = await sb();
  const me = await c.from("sc_players").select("*").eq("user_id", user.id).maybeSingle();
  if (me.error) { fail(me.error); return; }
  set({ me: (me.data as Player) ?? null, tables: true });
  await checkCloud();
  if (status.me) await publish();
  await settleTrades();
  set({ state: "ok", msg: "Online" });
}

// ---------------------------------------------------------------- cloud saves
// Sync works without any buttons. Each device remembers which cloud copy it last matched ("mark").
// - cloud unchanged since then, this device changed: upload.
// - cloud changed (played on another device), this device didn't: download it automatically.
// - both changed: the only case that asks, so nothing is ever overwritten silently.
const markKey = (slot: number) => `sc-sync:${status.user?.id ?? ""}:${slot}`;
const getMark = (slot: number) => Number(localStorage.getItem(markKey(slot)) || 0);
const setMark = (slot: number, t: number) => localStorage.setItem(markKey(slot), String(t));
const isFresh = (s: SaveData) => s.playMs < 3 * 60_000 && codexCount(s) < 3;
/** What to do with this slot. Pure, so it can be tested. */
export function syncDecision(cloudT: number | null, mark: number, local: number, fresh: boolean): "push" | "pull" | "ask" | "none" {
  if (cloudT === null) return "push";
  if (cloudT <= mark + 1000) return local > mark + 1000 ? "push" : "none";
  // the cloud copy moved on since this device last synced
  return local <= mark + 1000 || fresh ? "pull" : "ask";
}
let checking = false;
export async function checkCloud() {
  if (!status.user || checking || store.readOnly) return;
  checking = true;
  try {
    const c = await sb();
    const s = store.save;
    const r = await c.from("sc_saves").select("slot,code,name,rank,codex,t,updated_at").eq("slot", s.slot).maybeSingle();
    if (r.error) { fail(r.error); return; }
    const cloud = (r.data as CloudSave) ?? null;
    set({ cloud });
    const mark = getMark(s.slot);
    const local = s.updated || 0;
    const d = syncDecision(cloud?.t ?? null, mark, local, isFresh(s));
    if (d === "push") await pushSave();
    else if (d === "pull") await pullCloud(cloud!, true);
    else if (d === "ask") set({ conflict: cloud });
  } finally { checking = false; }
}
async function pullCloud(cl: CloudSave, auto: boolean) {
  const p = parseImport(cl.code);
  await applyImport(p); // keeps a backup of this device's save first
  setMark(store.save.slot, store.save.updated || Date.now());
  set({ conflict: null, cloud: cl });
  store.toast({ kind: "good", title: auto ? "Synced from your other device" : "Loaded your cloud save", body: `${p.name} · ${p.codex} codex entries`, icon: "g:refresh" });
}
let pushing = false;
export async function pushSave() {
  if (!status.user || status.conflict || pushing || store.readOnly) return;
  pushing = true;
  try {
    const s = store.save;
    if (!s.updated) s.updated = Date.now();
    const row = { user_id: status.user.id, slot: s.slot, code: exportText(s), name: s.name, rank: rankOf(s.xp).rank, codex: codexCount(s), t: s.updated };
    const c = await sb();
    const { error } = await c.from("sc_saves").upsert(row, { onConflict: "user_id,slot" });
    if (error) { fail(error); return; }
    setMark(s.slot, row.t);
    set({ cloud: { ...row, updated_at: new Date().toISOString() }, lastPush: Date.now() });
  } finally { pushing = false; }
}
/** Upload only if this device has changes the cloud doesn't. */
async function pushIfChanged() {
  const s = store.save;
  if ((s.updated || 0) > getMark(s.slot) + 1000) await pushSave();
}
/** Replace this device's save with the cloud one (a backup of this device's save is kept first). */
export async function useCloud() {
  const cl = status.conflict ?? status.cloud;
  if (cl) await pullCloud(cl, false);
}
export async function keepLocal() {
  set({ conflict: null });
  await pushSave();
  store.toast({ kind: "info", title: "Kept this device's save", body: "It's now the cloud copy too" });
}
/** True when this save is safely in the cloud, so the "download a backup" reminder can rest. */
export const cloudSafe = () => !!status.user && !!status.tables && Date.now() - (status.lastPush || status.cloud?.t || 0) < 2 * 86400_000;

// ---------------------------------------------------------------- public profile
export function profileRow(s: SaveData, name: string) {
  const o = ensureOps(s), f = ensureFleet(s);
  const wk = weekKey();
  return {
    name, rank: rankOf(s.xp).rank, codex: codexCount(s), planets: Object.keys(s.specimens).length, systems: Object.keys(s.scanned).length,
    cards: cardsOwned(o), outposts: o.outposts.length, sky: Object.values(o.sky).reduce((a, b) => a + b, 0), wins: o.rival.wins, worm_depth: f.worm.bestDepth,
    week: o.rival.week === wk ? wk : "", week_pts: o.rival.week === wk ? o.rival.pts : 0, worm_week: f.worm.week, worm_haul: f.worm.week === wk ? f.worm.weekBest : 0,
    realm: REALM, look: { ...f.look }, showcase: (s.showcase ?? []).slice(0, 4), title: s.title ?? null, t: new Date().toISOString(),
  };
}
/** Claim a captain name (first time) and publish your stats. */
export async function publish(name?: string) {
  if (!status.user) return false;
  const nm = (name ?? status.me?.name ?? "").trim();
  if (nm.length < 2) return false;
  const c = await sb();
  const row = { user_id: status.user.id, ...profileRow(store.save, nm) };
  const { data, error } = await c.from("sc_players").upsert(row, { onConflict: "user_id" }).select("*").maybeSingle();
  if (error) {
    if (error.code === "23505") { set({ state: "err", msg: "That captain name is taken" }); return false; }
    fail(error); return false;
  }
  set({ me: data as Player, state: "ok", msg: "Online" });
  return true;
}
async function pushAll() { await pushIfChanged(); if (status.me) await publish(); await settleTrades(); }
export async function syncNow() { set({ state: "busy", msg: "Syncing…" }); await pushAll(); if (status.state === "busy") set({ state: "ok", msg: "Online" }); }

// ---------------------------------------------------------------- boards
export type BoardKind = "rank" | "codex" | "cards" | "week" | "worm" | "sky";
export async function board(kind: BoardKind, limit = 50): Promise<Player[]> {
  const c = await sb();
  const wk = weekKey();
  let q = c.from("sc_players").select("*");
  if (kind === "week") q = q.eq("week", wk).order("week_pts", { ascending: false });
  else if (kind === "worm") q = q.eq("worm_week", wk).order("worm_haul", { ascending: false });
  else q = q.order(kind === "rank" ? "rank" : kind, { ascending: false }).order("codex", { ascending: false });
  const { data, error } = await q.limit(limit);
  if (error) { fail(error); return []; }
  return (data as Player[]) ?? [];
}
export async function playerByName(name: string): Promise<Player | null> {
  const c = await sb();
  const { data } = await c.from("sc_players").select("*").eq("name", name).maybeSingle();
  return (data as Player) ?? null;
}

// ---------------------------------------------------------------- card trades
export async function myTrades(): Promise<Trade[]> {
  if (!status.user) return [];
  const c = await sb();
  const { data, error } = await c.from("sc_trades").select("*").order("t", { ascending: false }).limit(60);
  if (error) { fail(error); return []; }
  return (data as Trade[]) ?? [];
}
const has = (s: SaveData, cid: string, fin: number) => !!((ensureOps(s).cards[cid] ?? 0) & (1 << fin));
const take = (s: SaveData, cid: string, fin: number) => { const o = ensureOps(s); o.cards[cid] = (o.cards[cid] ?? 0) & ~(1 << fin); if (!o.cards[cid]) delete o.cards[cid]; };
const give = (s: SaveData, cid: string, fin: number) => { const o = ensureOps(s); o.cards[cid] = (o.cards[cid] ?? 0) | (1 << fin); };
/** Offer a card. It leaves your binder now and comes back if they say no. */
export async function sendTrade(to: string, giveCard: string, giveFin: number, want?: { cid: string; fin: number } | null, note?: string) {
  if (!status.me) throw new Error("Pick a captain name first");
  const s = store.save;
  if (!has(s, giveCard, giveFin)) throw new Error("You don't have that card any more");
  const target = await playerByName(to.trim());
  if (!target) throw new Error("No captain by that name");
  if (target.user_id === status.user?.id) throw new Error("That's you");
  const c = await sb();
  const { error } = await c.from("sc_trades").insert({ from_name: status.me.name, to_name: target.name, give_card: giveCard, give_finish: giveFin, want_card: want?.cid ?? null, want_finish: want?.fin ?? null, note: note || null });
  if (error) { fail(error); throw error; }
  take(s, giveCard, giveFin);
  store.dirty = true;
  store.emit();
  await pushSave();
}
export async function answerTrade(t: Trade, accept: boolean) {
  const s = store.save;
  if (accept && t.want_card != null && t.want_finish != null && !has(s, t.want_card, t.want_finish)) throw new Error(`You need their ask: ${FINISHES[t.want_finish].name} ${t.want_card}`);
  const c = await sb();
  const { error } = await c.from("sc_trades").update({ status: accept ? "accepted" : "declined" }).eq("id", t.id).eq("status", "sent");
  if (error) { fail(error); throw error; }
  if (accept) {
    give(s, t.give_card, t.give_finish);
    if (t.want_card != null && t.want_finish != null) take(s, t.want_card, t.want_finish);
    store.toast({ kind: "good", title: "Trade done", body: `${t.from_name}'s card is in your binder` });
  }
  store.dirty = true;
  store.emit();
  await pushSave();
}
export async function cancelTrade(t: Trade) {
  const c = await sb();
  const { error } = await c.from("sc_trades").update({ status: "cancelled" }).eq("id", t.id).eq("status", "sent");
  if (error) { fail(error); throw error; }
  give(store.save, t.give_card, t.give_finish);
  store.dirty = true;
  store.emit();
  await pushSave();
}
/** Trades you sent that were answered: collect what came back (their card, or your own if they said no). */
export async function settleTrades() {
  if (!status.user) return;
  const c = await sb();
  const { data, error } = await c.from("sc_trades").select("*").eq("from_user", status.user.id).in("status", ["accepted", "declined"]);
  if (error || !data?.length) return;
  const s = store.save;
  for (const t of data as Trade[]) {
    const { error: e2 } = await c.from("sc_trades").update({ status: "done" }).eq("id", t.id).eq("status", t.status);
    if (e2) continue;
    if (t.status === "accepted") {
      if (t.want_card != null && t.want_finish != null) give(s, t.want_card, t.want_finish);
      store.toast({ kind: "good", title: `${t.to_name} took your trade`, body: t.want_card ? "Their card is in your binder" : "Your gift arrived" });
    } else {
      give(s, t.give_card, t.give_finish);
      store.toast({ kind: "info", title: `${t.to_name} said no thanks`, body: "Your card is back in the binder" });
    }
  }
  store.dirty = true;
  checkAchievements();
  store.emit();
}

// ---------------------------------------------------------------- sky events seen together
export const skyKey = (type: string, t = Date.now()) => `${skyWindow(t)}:${type}`;
opsHooks.sky = (type) => { void markSky(type); };
export async function markSky(type: string) {
  if (!status.user || !status.tables) return;
  const c = await sb();
  await c.from("sc_sky").upsert({ event: skyKey(type), user_id: status.user.id }, { onConflict: "event,user_id", ignoreDuplicates: true });
}
export async function skyCounts(types: string[]): Promise<Record<string, number>> {
  if (status.tables === false) return {};
  const c = await sb();
  const out: Record<string, number> = {};
  await Promise.all(types.map(async (ty) => {
    const { count } = await c.from("sc_sky").select("user_id", { count: "exact", head: true }).eq("event", skyKey(ty));
    out[ty] = count ?? 0;
  }));
  return out;
}
