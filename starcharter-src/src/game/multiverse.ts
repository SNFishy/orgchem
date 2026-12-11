// The multiverse: moving between universes, what each one holds, and what you earn across all four.
// Each universe has its own map, Codex, museum, garden, mutations, seeds and minis. Stardust, rank,
// the Bag, potions, ingredients, companions and settings are shared.
import { REALMS, REALM, REALM_COUNT } from "../gen/realms";
import { RIFTS, RIFT_ODDS, LIMITED_ODDS, featuredLimited, PETS, PET_MULT, PET_ODDS, type Pet, type PetBoost } from "../gen/multi";
import type { Rng } from "../gen/rng";
import { rankOf } from "./defs";
import { addPotion } from "./potions";
import type { SaveData } from "./types";
import { addDust, guard, newSave, store } from "./store";
import { colStats } from "./collect";
import { saveNow } from "./persist";

/** Everything that belongs to one universe. The rest of the save is shared. */
export const REALM_KEYS = [
  "seed", "fragments", "unlocked", "galaxy", "scanned", "specimens", "found", "vars", "inv", "pv", "expeditions",
  "sets", "index", "wish", "showcase", "worlds", "leads", "contracts", "log", "col",
] as const satisfies readonly (keyof SaveData)[];

export type MV = NonNullable<SaveData["mv"]>;
export function ensureMv(s: SaveData): MV {
  return (s.mv ??= { claimed: [], rifts: {}, limited: {}, pets: {}, petsFound: 0 });
}
export const realmOf = (s: SaveData) => s.realm ?? 0;
export function visitedOf(s: SaveData): number[] {
  const v = (s.visited ??= [0]);
  if (!v.includes(realmOf(s))) v.push(realmOf(s));
  return v;
}

/** Why a universe is closed, or null if you can go there. Universes open in order. */
export function realmLock(s: SaveData, r: number): string | null {
  if (r === realmOf(s) || visitedOf(s).includes(r)) return null;
  const m = REALMS[r];
  if (r > 0 && !visitedOf(s).includes(r - 1)) return `Visit ${REALMS[r - 1].name} first`;
  if (rankOf(s.xp).rank < m.rank) return `Reach Charter Rank ${m.rank}`;
  return null;
}

/** One universe's own save data (the live save for the current one). */
export function realmData(s: SaveData, r: number): SaveData | null {
  if (r === realmOf(s)) return s;
  const d = s.realms?.[r];
  return d ? ({ ...s, ...d } as SaveData) : null;
}
export interface RealmSummary { r: number; visited: boolean; codex: number; systems: number; galaxies: number; muts: number; minis: number; seeds: number; forms: number; level: number }
export function realmSummary(s: SaveData, r: number): RealmSummary {
  const d = realmData(s, r);
  if (!d) return { r, visited: false, codex: 0, systems: 0, galaxies: 0, muts: 0, minis: 0, seeds: 0, forms: 0, level: 0 };
  const st = colStats(d);
  return { r, visited: true, codex: st.codex, systems: Object.keys(d.scanned).length, galaxies: d.unlocked.length, muts: st.muts, minis: st.minis, seeds: Object.keys(d.col.seeds ?? {}).length, forms: st.forms, level: st.level };
}
export function allSummaries(s: SaveData): RealmSummary[] {
  return REALMS.map((m) => realmSummary(s, m.id));
}
export function totalSummary(list: RealmSummary[]): RealmSummary {
  const t: RealmSummary = { r: -1, visited: true, codex: 0, systems: 0, galaxies: 0, muts: 0, minis: 0, seeds: 0, forms: 0, level: 0 };
  for (const x of list) for (const k of ["codex", "systems", "galaxies", "muts", "minis", "seeds", "forms", "level"] as const) t[k] += x[k];
  return t;
}

/** Pack the current universe away and unpack another. Pure, so it can be tested; enterRealm saves and reloads. */
export function swapRealm(s: SaveData, r: number) {
  const cur = realmOf(s);
  if (r === cur) return;
  const packed: Partial<SaveData> = {};
  for (const k of REALM_KEYS) (packed as Record<string, unknown>)[k] = s[k];
  (s.realms ??= {})[cur] = packed;
  let next = s.realms[r];
  if (!next) {
    const f = newSave(s.slot, s.name);
    next = {};
    for (const k of REALM_KEYS) (next as Record<string, unknown>)[k] = f[k];
  }
  Object.assign(s, next);
  delete s.realms[r];
  s.realm = r;
  s.pending = null;
  s.heat = 0;
  visitedOf(s);
}
export async function enterRealm(r: number): Promise<string | null> {
  if (!guard()) return "Read-only";
  const s = store.save;
  if (r < 0 || r >= REALM_COUNT) return "No such universe";
  if (s.pending) return "Finish your scan first";
  const why = realmLock(s, r);
  if (why) return why;
  swapRealm(s, r);
  await saveNow();
  setRealmFlag(r);
  location.reload();
  return null;
}
function setRealmFlag(r: number) {
  try { localStorage.setItem("sc.realm", String(r)); } catch { /* private mode */ }
}
/** After a save loads: if it belongs to another universe than the page was built for, reload into it. */
export function syncRealmOnLoad(s: SaveData): boolean {
  const r = realmOf(s);
  if (r === REALM || typeof location === "undefined") return false;
  setRealmFlag(r);
  try {
    if (localStorage.getItem("sc.realm") !== String(r)) return false; // storage blocked: stay put rather than loop
    if (sessionStorage.getItem("sc.realm.reload") === String(r)) return false;
    sessionStorage.setItem("sc.realm.reload", String(r));
  } catch { return false; }
  location.reload();
  return true;
}
export function clearRealmReloadFlag() {
  try { sessionStorage.removeItem("sc.realm.reload"); } catch { /* ignore */ }
}

// ---------------------------------------------------------------- Ember heat
export const HEAT_PER_SCAN = 12;
export const HEAT_MAX = 100;
export const VENT_COST = 400;
export const overheated = (s: SaveData) => REALM === 2 && (s.heat ?? 0) >= HEAT_MAX;
export function addHeat(s: SaveData, systems: number) {
  if (REALM !== 2) return;
  s.heat = Math.min(HEAT_MAX, (s.heat ?? 0) + HEAT_PER_SCAN * Math.max(1, systems));
  if (s.heat >= HEAT_MAX) store.toast({ kind: "warn", title: "Scanner overheated", body: "Let it cool, or vent the heat for Stardust" });
}
/** Heat bleeds away at 1 point every 2 seconds of play. */
export function coolHeat(s: SaveData, dt: number) {
  if (REALM !== 2 || !s.heat) return;
  s.heat = Math.max(0, s.heat - dt / 2000);
}
export function vent(): string | null {
  if (!guard()) return "Read-only";
  const s = store.save;
  if (!s.heat) return "Already cool";
  if (s.stardust < VENT_COST) return `Venting costs ✦ ${VENT_COST}`;
  s.stardust -= VENT_COST;
  s.log.dust.push([Date.now(), -VENT_COST, "vent"]);
  s.heat = 0;
  store.emit();
  return null;
}

// ---------------------------------------------------------------- universe twists in numbers
/** Garden growth time multiplier: Verdant grows twice as fast. */
export const realmGrowth = () => (REALM === 1 ? 0.5 : 1);
/** Extra luck by universe: Ember doubles Gold, Abyss doubles Shiny and Void. */
export const realmGold = () => (REALM === 2 ? 2 : 1);
export const realmShiny = () => (REALM === 3 ? 2 : 1);
export const realmVoid = () => (REALM === 3 ? 2 : 1);

// ---------------------------------------------------------------- companions
export function activePet(s: SaveData): Pet | null {
  const id = s.mv?.pet;
  return id !== undefined && s.mv?.pets[id] ? PETS[id] : null;
}
export function petMult(s: SaveData, boost: PetBoost): number {
  const p = activePet(s);
  return p && p.boost === boost ? PET_MULT[p.rarity] : 1;
}
export function setPet(id: number | undefined) {
  if (!guard()) return;
  const mv = ensureMv(store.save);
  mv.pet = id !== undefined && mv.pets[id] ? id : undefined;
  store.emit();
}
/** Called after a harvest: sometimes a companion from this universe turns up. */
export function rollPet(s: SaveData, r: Rng, luck: number): Pet | null {
  if (!r.chance(Math.min(0.3, luck / PET_ODDS))) return null;
  const pool = PETS.filter((p) => p.realm === REALM);
  const w = [10, 5, 2.5, 1, 0.4, 0.12];
  let x = r.next() * pool.reduce((a, p) => a + w[p.rarity], 0);
  let pet = pool[0];
  for (const p of pool) if ((x -= w[p.rarity]) < 0) { pet = p; break; }
  const mv = ensureMv(s);
  const isNew = !mv.pets[pet.id];
  mv.pets[pet.id] = (mv.pets[pet.id] ?? 0) + 1;
  mv.petsFound++;
  if (isNew && mv.pet === undefined) mv.pet = pet.id;
  return pet;
}

// ---------------------------------------------------------------- rift worlds and limited mutations
export const allVisited = (s: SaveData) => REALMS.every((m) => visitedOf(s).includes(m.id));
/** Called for each newly scanned system. */
export function rollRift(s: SaveData, r: Rng, luck: number): number | null {
  if (!allVisited(s) || !r.chance(Math.min(0.2, luck / RIFT_ODDS))) return null;
  const mv = ensureMv(s);
  const unfound = RIFTS.filter((x) => !mv.rifts[x.id]);
  const w = (unfound.length ? unfound : RIFTS)[Math.floor(r.next() * (unfound.length || RIFTS.length))];
  mv.rifts[w.id] = (mv.rifts[w.id] ?? 0) + 1;
  return w.id;
}
/** Called for each new find. Returns the limited mutation it carries this week, if any. */
export function rollLimited(s: SaveData, r: Rng, luck: number, now = Date.now()): number | null {
  if (!r.chance(Math.min(0.25, luck / LIMITED_ODDS))) return null;
  const f = featuredLimited(now);
  const m = f[r.next() < 0.6 ? 0 : 1];
  const mv = ensureMv(s);
  mv.limited[m.id] = (mv.limited[m.id] ?? 0) + 1;
  return m.id;
}

// ---------------------------------------------------------------- multiverse milestones
export interface MvGoal { id: string; text: string; target: number; progress: (s: SaveData, sum: RealmSummary[]) => number; reward: { dust: number; items?: Record<string, number>; potion?: [string, number] } }
const minOver = (sum: RealmSummary[], k: keyof RealmSummary) => Math.min(...sum.map((x) => Number(x[k])));
const total = (sum: RealmSummary[], k: keyof RealmSummary) => sum.reduce((a, x) => a + Number(x[k]), 0);
export const MV_GOALS: MvGoal[] = [
  { id: "visit1", text: "Open the way to Verdant", target: 1, progress: (s) => (visitedOf(s).includes(1) ? 1 : 0), reward: { dust: 2500, items: { c_deep: 1 } } },
  { id: "visit2", text: "Open the way to Ember", target: 1, progress: (s) => (visitedOf(s).includes(2) ? 1 : 0), reward: { dust: 6000, items: { c_deep: 2 } } },
  { id: "visit3", text: "Open the way to Abyss", target: 1, progress: (s) => (visitedOf(s).includes(3) ? 1 : 0), reward: { dust: 12000, items: { c_void: 1 } } },
  { id: "codex25", text: "Find 25 Codex entries in every universe", target: 25, progress: (_s, x) => minOver(x, "codex"), reward: { dust: 5000, potion: ["elixir", 0] } },
  { id: "codex100", text: "Find 100 Codex entries in every universe", target: 100, progress: (_s, x) => minOver(x, "codex"), reward: { dust: 20000, potion: ["elixir", 1] } },
  { id: "muts10", text: "Find 10 mutations in every universe", target: 10, progress: (_s, x) => minOver(x, "muts"), reward: { dust: 6000, potion: ["mutation", 1] } },
  { id: "minis50", text: "Grow 50 different minis across the multiverse", target: 50, progress: (_s, x) => total(x, "minis"), reward: { dust: 5000, items: { fert: 5 } } },
  { id: "seeds20", text: "Discover 20 kinds of seed across the multiverse", target: 20, progress: (_s, x) => total(x, "seeds"), reward: { dust: 4000, potion: ["seeds", 1] } },
  { id: "systems1000", text: "Scan 1,000 systems across the multiverse", target: 1000, progress: (_s, x) => total(x, "systems"), reward: { dust: 15000, items: { c_void: 1 } } },
  { id: "rift1", text: "Find a rift world", target: 1, progress: (s) => Object.keys(ensureMv(s).rifts).length, reward: { dust: 8000, potion: ["shiny", 1] } },
  { id: "rift12", text: "Find all 12 rift worlds", target: 12, progress: (s) => Object.keys(ensureMv(s).rifts).length, reward: { dust: 60000, potion: ["elixir", 2] } },
  { id: "limited5", text: "Collect 5 different limited mutations", target: 5, progress: (s) => Object.keys(ensureMv(s).limited).length, reward: { dust: 7000, potion: ["raremut", 1] } },
  { id: "pets6", text: "Befriend 6 companions", target: 6, progress: (s) => Object.keys(ensureMv(s).pets).length, reward: { dust: 6000, potion: ["growth", 1] } },
  { id: "pets24", text: "Befriend every companion in the multiverse", target: 24, progress: (s) => Object.keys(ensureMv(s).pets).length, reward: { dust: 50000, potion: ["elixir", 2] } },
];
export function claimMv(id: string): boolean {
  if (!guard()) return false;
  const s = store.save;
  const mv = ensureMv(s);
  const g = MV_GOALS.find((x) => x.id === id);
  if (!g || mv.claimed.includes(id) || g.progress(s, allSummaries(s)) < g.target) return false;
  mv.claimed.push(id);
  addDust(s, g.reward.dust, "multiverse");
  for (const [k, n] of Object.entries(g.reward.items ?? {})) s.items[k] = (s.items[k] ?? 0) + n;
  if (g.reward.potion) addPotion(s, g.reward.potion[0] as never, g.reward.potion[1]);
  store.toast({ kind: "good", title: "Multiverse milestone", body: `${g.text} · +${g.reward.dust.toLocaleString()} Stardust` });
  store.emit();
  return true;
}
export const mvClaimable = (s: SaveData) => { const sum = allSummaries(s); return MV_GOALS.filter((g) => !ensureMv(s).claimed.includes(g.id) && g.progress(s, sum) >= g.target).length; };
