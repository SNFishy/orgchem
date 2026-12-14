// Online: anonymous accounts, a public profile with your headline stats, friends and leaderboards.
// The Supabase client is loaded only when you go online, so offline players never download it.
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL, onlineConfigured } from "./config";
import { TITLES, rankOf } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import { mineSummaries, openedOf } from "../game/mines";
import { derived, store } from "../game/store";
import { WORLD } from "../gen/catalog";
import type { SaveData } from "../game/types";

export interface Profile {
  id: string; name: string; code: string; title: string; rank: number; codex: number; minerals: number; crystals: number; shiny: number; mythic: number;
  bosses: number; achievements: number; quests: number; mines: number; best_carats: number; showcase: [number, number][]; world: number; updated_at: string;
}
export interface Friendship { requester: string; addressee: string; status: "pending" | "accepted"; created_at: string }
export type Metric = "codex" | "crystals" | "rank" | "bosses" | "achievements" | "minerals" | "mythic" | "shiny" | "quests" | "best_carats";
export const METRICS: { id: Metric; label: string; unit: string }[] = [
  { id: "codex", label: "Codex", unit: "entries" },
  { id: "crystals", label: "Crystals grown", unit: "crystals" },
  { id: "rank", label: "Rank", unit: "" },
  { id: "bosses", label: "Bosses beaten", unit: "bosses" },
  { id: "achievements", label: "Achievements", unit: "" },
  { id: "minerals", label: "Minerals", unit: "minerals" },
  { id: "mythic", label: "Mythic crystals", unit: "Mythic" },
  { id: "shiny", label: "Shiny finds", unit: "shiny" },
  { id: "quests", label: "Quests", unit: "quests" },
  { id: "best_carats", label: "Biggest crystal", unit: "ct" },
];

const ON_KEY = "cf:online";
export const wantsOnline = () => localStorage.getItem(ON_KEY) === "1";

let client: SupabaseClient | null = null;
export async function sb(): Promise<SupabaseClient> {
  if (!onlineConfigured()) throw new Error("Online play isn't set up for this site yet.");
  if (!client) {
    const { createClient } = await import("@supabase/supabase-js");
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "sb-orgchem-auth" } });
  }
  return client;
}
const fail = (e: { message: string } | null) => { if (e) throw new Error(e.message); };

/** Sign in (anonymously the first time), make sure there's a profile, and push current stats. */
export async function goOnline(name?: string, auth?: { email: string; password: string; create: boolean } | "guest"): Promise<{ user: User; me: Profile } | { confirm: true }> {
  const c = await sb();
  let { data: { session } } = await c.auth.getSession();
  if (!session && auth === "guest") {
    const r = await c.auth.signInAnonymously();
    if (r.error) throw new Error(/disabled|not enabled|not allowed/i.test(r.error.message) ? "Playing without an account isn't switched on for this project. Use an email and password instead." : r.error.message);
    session = r.data.session;
  } else if (!session && auth && auth !== "guest") {
    const r = auth.create ? await c.auth.signUp({ email: auth.email, password: auth.password }) : await c.auth.signInWithPassword({ email: auth.email, password: auth.password });
    fail(r.error);
    if (!r.data.session) return { confirm: true };
    session = r.data.session;
  }
  if (!session) throw new Error("Not signed in");
  localStorage.setItem(ON_KEY, "1");
  const user = session!.user;
  const me = await pushStats(name);
  return { user, me };
}
/** Signed-in user, if any. The sign-in is shared with the other games on this site. */
export async function currentUser(): Promise<User | null> {
  if (!onlineConfigured()) return null;
  const c = await sb();
  const { data } = await c.auth.getSession();
  return data.session?.user ?? null;
}

/** Headline stats for your public profile, totalled across every mine. */
export function statsOf(s: SaveData) {
  const mines = mineSummaries(s);
  const d = derived(s);
  const quests = (s.x.quests?.done ?? 0) + Object.entries(s.worlds ?? {}).reduce((a, [w, x]) => a + (+w === WORLD ? 0 : ((x as Partial<SaveData>).x?.quests?.done ?? 0)), 0);
  return {
    title: TITLES.find((t) => t.id === s.title)?.name ?? "Apprentice",
    rank: rankOf(s.xp).rank,
    codex: mines.reduce((a, m) => a + m.codex, 0),
    minerals: mines.reduce((a, m) => a + m.minerals, 0),
    crystals: mines.reduce((a, m) => a + m.crystals, 0),
    shiny: s.counters.shiny,
    mythic: d.tiers[5] ?? 0,
    bosses: Object.values(s.x.bossWins ?? {}).reduce((a, n) => a + n, 0),
    achievements: Math.min(ACHIEVEMENTS.length, Object.keys(s.ach).length),
    quests,
    mines: openedOf(s).length,
    best_carats: Math.round(s.agg.bestCarats) / 100,
    showcase: s.showcase.slice(0, 6),
    world: WORLD,
  };
}

let lastPush = 0;
export async function pushStats(name?: string, force = true): Promise<Profile> {
  const c = await sb();
  const { data: { session } } = await c.auth.getSession();
  if (!session) throw new Error("Not signed in");
  if (!force && Date.now() - lastPush < 120_000) return myProfile();
  lastPush = Date.now();
  const row = { id: session.user.id, ...statsOf(store.save), ...(name ? { name: name.slice(0, 24) } : {}) };
  const { data, error } = await c.from("cf_profiles").upsert(row).select().single();
  fail(error);
  return data as Profile;
}
export async function myProfile(): Promise<Profile> {
  const c = await sb();
  const { data: { session } } = await c.auth.getSession();
  const { data, error } = await c.from("cf_profiles").select("*").eq("id", session!.user.id).single();
  fail(error);
  return data as Profile;
}
export async function rename(name: string) {
  const c = await sb();
  const { data: { session } } = await c.auth.getSession();
  const { error } = await c.from("cf_profiles").update({ name: name.trim().slice(0, 24) || "Forger" }).eq("id", session!.user.id);
  fail(error);
}

export async function leaderboard(metric: Metric, ids?: string[]): Promise<Profile[]> {
  const c = await sb();
  let q = c.from("cf_profiles").select("*").order(metric, { ascending: false }).order("updated_at", { ascending: true }).limit(100);
  if (ids) q = q.in("id", ids);
  const { data, error } = await q;
  fail(error);
  return (data ?? []) as Profile[];
}
/** Your place on the global board, even outside the top 100. */
export async function placeOf(metric: Metric, value: number): Promise<number> {
  const c = await sb();
  const { count, error } = await c.from("cf_profiles").select("id", { count: "exact", head: true }).gt(metric, value);
  fail(error);
  return (count ?? 0) + 1;
}

export async function friendships(): Promise<Friendship[]> {
  const c = await sb();
  const { data, error } = await c.from("cf_friendships").select("*");
  fail(error);
  return (data ?? []) as Friendship[];
}
export async function profilesById(ids: string[]): Promise<Profile[]> {
  if (!ids.length) return [];
  const c = await sb();
  const { data, error } = await c.from("cf_profiles").select("*").in("id", ids);
  fail(error);
  return (data ?? []) as Profile[];
}
export async function addFriend(code: string): Promise<Profile> {
  const c = await sb();
  const clean = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  const { data: { session } } = await c.auth.getSession();
  const { data: them, error } = await c.from("cf_profiles").select("*").eq("code", clean).maybeSingle();
  fail(error);
  if (!them) throw new Error("No forge has that friend code.");
  if (them.id === session!.user.id) throw new Error("That's your own code.");
  // if they already asked you, accept instead
  const { data: theirs } = await c.from("cf_friendships").select("*").eq("requester", them.id).eq("addressee", session!.user.id).maybeSingle();
  if (theirs) { await accept(them.id); return them as Profile; }
  const r = await c.from("cf_friendships").insert({ requester: session!.user.id, addressee: them.id });
  if (r.error && !/duplicate/i.test(r.error.message)) fail(r.error);
  return them as Profile;
}
export async function accept(requester: string) {
  const c = await sb();
  const { data: { session } } = await c.auth.getSession();
  const { error } = await c.from("cf_friendships").update({ status: "accepted" }).eq("requester", requester).eq("addressee", session!.user.id);
  fail(error);
}
export async function removeFriend(other: string) {
  const c = await sb();
  const { data: { session } } = await c.auth.getSession();
  const me = session!.user.id;
  const a = await c.from("cf_friendships").delete().eq("requester", me).eq("addressee", other);
  fail(a.error);
  const b = await c.from("cf_friendships").delete().eq("requester", other).eq("addressee", me);
  fail(b.error);
}

/** Attach an email so the account can be signed into on another device. */
export async function linkEmail(email: string) {
  const c = await sb();
  const { error } = await c.auth.updateUser({ email }, { emailRedirectTo: siteUrl() });
  fail(error);
}
/** Set a password (for guests who linked an email). */
export async function setPassword(password: string) {
  const c = await sb();
  const { error } = await c.auth.updateUser({ password });
  fail(error);
}
/** Sign out of the shared account (also signs out of the other games on this site). */
export async function signOut() {
  const c = await sb();
  await c.auth.signOut();
  localStorage.removeItem(ON_KEY);
}
/** Stop sharing: deletes your public profile and friendships, then signs out. */
export async function leaveOnline() {
  const c = await sb();
  const { data: { session } } = await c.auth.getSession();
  if (session) await c.from("cf_profiles").delete().eq("id", session.user.id);
  localStorage.removeItem(ON_KEY);
}
/** the website address, also from inside the desktop app (which runs from app://) */
const siteUrl = () => (location.protocol === "app:" ? "https://snfishy.github.io/orgchem/crystalforge/" : location.origin + location.pathname);
export const inviteLink = (code: string) => `${siteUrl()}#friend=${code}`;

/** Background sync: keep your public stats fresh while you play. */
export function startOnlineSync() {
  if (!onlineConfigured() || !wantsOnline()) return;
  const tick = () => { void pushStats(undefined, false).catch(() => {}); };
  setTimeout(tick, 15_000);
  setInterval(tick, 180_000);
  addEventListener("visibilitychange", () => { if (document.hidden) tick(); });
}

/** Sign in or create an account without joining the leaderboards (used by cloud save). */
export async function signInAccount(auth: { email: string; password: string; create: boolean } | "guest"): Promise<"ok" | "confirm"> {
  const c = await sb();
  if (auth === "guest") {
    const r = await c.auth.signInAnonymously();
    if (r.error) throw new Error(/disabled|not enabled|not allowed/i.test(r.error.message) ? "Guest accounts aren't switched on. Use an email and password instead." : r.error.message);
    return "ok";
  }
  const r = auth.create ? await c.auth.signUp({ email: auth.email, password: auth.password }) : await c.auth.signInWithPassword({ email: auth.email, password: auth.password });
  fail(r.error);
  return r.data.session ? "ok" : "confirm";
}
export const hasStoredSession = () => !!localStorage.getItem("sb-orgchem-auth");
