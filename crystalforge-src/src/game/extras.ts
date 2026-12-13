// The newer systems: mutations, seeds and the growth chamber, gem cutting, the museum, expeditions,
// boulders, the Crystal of the Day, customers, the trading post, alchemy, prestige, pets, cosmetics,
// the radar and the weekly challenge. State lives in `save.x`.
import { realmBonus, type BonusKey } from "./realms-data";
import { Rng, hash32 } from "../gen/rng";
import {
  CODEX_SIZE, FAMILIES, PER_MINERAL, HABITS, HEATS, LAYERS, MINERALS, ORES, TIERS, COLOURS, TRACES, VARIANTS, crystal, crystalId, decode, pairKey, pairsFor, recipeOf,
  type Habit,
} from "../gen/catalog";
import { ITEM_BY_ID, drillRate, layerOres, layerTraces, rankOf, rollVariant, tapPower } from "./defs";
import {
  ALCHEMY_TIER_POINTS, CHALLENGE_SIZE, CHAMBER_MAX, COSMETICS, CREW_MAX, CUSTOMER_NAMES, CUTS, EXPEDITIONS, GRADES, MUTATIONS, MUT_BASE,
  MUT_TIER_W, ORDER_EVERY_MIN, ORDER_SLOTS, OVERGROW, PET_MAX, REFORGE_RANK, REP_LEVELS, SEEDS, SEED_TOKEN_COST, TOKEN_IN, TOKEN_OUT,
  WINGS, boulderHp, challengeFor, challengeMedal, chamberCost, crewCost, emberBonus, embersFor, eventOf, petBonus, petXpNeed,
  seasonOf, type Cosmetic, type Seed,
} from "./extras-data";
import {
  addCopy, addShards, addXp, isLocked, isSpecLocked, afterChange, bumpCol, bumpMf, commitCrystal, crystalOdds, dayKey, derived, give, guard, habitWeights, luckOf, rollTint, toneWeights, newSave,
  oddsCtx, potionMult, progress, store, take, tintWeights, weekKey, type OddsCtx,
} from "./store";
import type { CutStats, Extras, MutSpec, Order, SaveData } from "./types";
import { MASTERY, hallTiers, tierOf } from "./museum";
import { lootPotion } from "./potions";
import { setBonusPct } from "./quests";

export function newExtras(): Extras {
  return {
    first: {}, mut: {}, mutFirst: {}, mutSpecs: [],
    seeds: {}, seedFirst: {}, chambers: [null], harvests: [], planted: 0, cracked: 0,
    gems: [], cutTotal: 0, gemsSold: 0, cuts: newCutStats(),
    museum: {}, donations: 0,
    crews: 1, exps: [null], expDone: 0, expLog: [],
    boulder: { day: "", layer: 0, hp: 0, max: 0, beaten: 0, dmg: 0 },
    cotd: { day: "", id: -1, found: false }, cotdFound: 0,
    orders: [], orderAt: 0, orderSeq: 0, rep: 0, served: 0,
    tokens: 0, tokensIn: 0, tokensOut: 0, traded: 0,
    quint: 0, quintForges: 0, alchemy: 0,
    embers: 0, reforges: 0, reforgeCodex: 0, reforgeLog: [],
    pet: null, petFed: 0,
    look: { accent: "ac_violet", pedestal: "pd_basalt", frame: "fr_none" },
    chal: null, chalBest: {}, medals: [0, 0, 0],
    radarUses: 0,
    mf: {}, mseeds: {}, vseeds: {}, sf: {}, fc: {}, mfc: {}, sfc: {}, mastery: FAMILIES.map(() => -1),
    potions: {}, dyeTint: -1, brewed: 0, drunk: 0, locked: {}, lockedSpecs: {}, views: [], potionLog: {}, goals: [], goalsDone: 0, records: {}, recordLog: [],
  };
}

/** Count one more of a form. */
export function bump(rec: Record<number, Record<number, number>>, key: number, code: number, n = 1) {
  const r = rec[key] ?? (rec[key] = {});
  r[code] = (r[code] ?? 0) + n;
}
/** Older saves didn't count finds per variant: rebuild a best guess from the find log and the totals. */
export function backfillFound(s: SaveData) {
  if (Object.keys(s.x.fc).length) return;
  for (const e of s.log) {
    const a = s.x.fc[e[1]] ?? (s.x.fc[e[1]] = [0, 0, 0, 0, 0, 0, 0, 0]);
    a[e[2]]++;
  }
  for (const k in s.own) {
    const id = +k, mk = s.own[id];
    if (!mk) continue;
    const a = s.x.fc[id] ?? (s.x.fc[id] = [0, 0, 0, 0, 0, 0, 0, 0]);
    for (let v = 0; v < 8; v++) if (mk & (1 << v) && !a[v]) a[v] = 1;
    const sum = a.reduce((x, y) => x + y, 0);
    if ((s.cnt[id] ?? 0) > sum) a[0] += s.cnt[id] - sum;
  }
}
/** Times a crystal (or one of its forms) has been found. */
export const foundOf = (s: SaveData, id: number) => s.x.fc[id] ?? [0, 0, 0, 0, 0, 0, 0, 0];

/** Remember one form (variant, mutation) of a crystal or seed. Returns true if it is new. */
export function addForm(rec: Record<number, number[]>, key: number, code: number): boolean {
  const a = rec[key] ?? (rec[key] = []);
  if (a.includes(code)) return false;
  a.push(code);
  return true;
}
export const FORMS_PER = 8 * 51; // 8 variants × (no mutation + 50 mutations)
/** Forms found of one crystal: its plain variants plus every mutated form. */
export const crystalForms = (s: SaveData, id: number) => {
  const mk = s.own[id] ?? 0;
  let n = 0;
  for (let v = 0; v < 8; v++) if (mk & (1 << v)) n++;
  const codes = s.x.mf[id] ?? [];
  n += codes.length;
  return n;
};

export function newCutStats(): CutStats { return { spent: 0, earned: 0, byCut: CUTS.map(() => 0), byGrade: GRADES.map(() => 0), byVariant: new Array(8).fill(0), byTier: new Array(6).fill(0), mutated: 0, carats: 0, best: null, log: [] }; }
/** Older saves: rebuild what we can of the cutting record from the gems still held. */
function backfillCuts(x: Extras): CutStats {
  const c = newCutStats();
  for (const g of x.gems ?? []) {
    const [, id, v, cut, grade, car, mut] = g;
    c.byCut[cut]++; c.byGrade[grade]++; c.byVariant[v]++; c.byTier[Math.min(5, crystal(id).tier)]++;
    if (mut >= 0) c.mutated++;
    c.carats += car;
  }
  return c;
}

/** Fill any missing fields of an older save's extras. */
export function migrateExtras(x: Partial<Extras> | undefined): Extras {
  const b = newExtras();
  const out: Extras = { ...b, ...(x ?? {}) } as Extras;
  out.boulder = { ...b.boulder, ...(x?.boulder ?? {}) };
  out.cotd = { ...b.cotd, ...(x?.cotd ?? {}) };
  out.look = { ...b.look, ...(x?.look ?? {}) };
  while (out.chambers.length < 1) out.chambers.push(null);
  while (out.exps.length < out.crews) out.exps.push(null);
  if (!x?.mf) { out.mf = {}; for (const sp of out.mutSpecs) addForm(out.mf, sp[1], sp[3] * 8 + sp[2]); }
  if (x && !x.mastery) out.mastery = [];
  if (!x?.mfc) { out.mfc = {}; for (const sp of out.mutSpecs) bump(out.mfc, sp[1], sp[3] * 8 + sp[2]); }
  if (!x?.sfc) { out.sfc = {}; for (const h of out.harvests) bump(out.sfc, h[1], (h[4] + 1) * 8 + h[3]); }
  if (!x?.fc) out.fc = {}; // filled from the save's own records in backfillFound() // filled in quietly on the first check
  if (!x?.sf) { out.sf = {}; for (const h of out.harvests) addForm(out.sf, h[1], (h[4] + 1) * 8 + h[3]); }
  // seeds you own (or have owned) count in the seed index, mutated seeds as their mutation
  for (const k in out.seedFirst ?? {}) addForm(out.sf, +k, 0);
  for (const k in out.mseeds ?? {}) for (const m in out.mseeds[+k]) addForm(out.sf, +k, (+m + 1) * 8);
  if (!out.vseeds) out.vseeds = {};
  if (!x?.cuts) out.cuts = backfillCuts(out);
  for (const k in out.vseeds) for (const c in out.vseeds[+k]) addForm(out.sf, +k, +c);
  return out;
}

const now = () => Date.now();
const rngFor = (s: SaveData, tag: string, n: number) => new Rng(hash32(s.seed, tag, n, now(), Math.random() * 1e9));
const known = (s: SaveData) => Object.keys(s.minerals).map(Number);

// ---------- bonuses ----------
export interface Bonuses {
  shards: number;
  ore: number;
  attune: number;
  melt: number;
  variant: number;
  growth: number;
  mut: number;
  newShard: number;
  exp: number;
  cust: number;
  boulder: number;
  /** each hall's mastery tier + 1 (0 = not started, 10 = Prismatic) */
  wingLevels: number[];
}
let bCache: { key: string; b: Bonuses } | null = null;
export function bonuses(s: SaveData): Bonuses {
  const x = s.x;
  if (!x.mastery?.length) x.mastery = hallTiers(derived(s).perMineral);
  const sb = 1 + setBonusPct(Object.keys(s.sets).length) / 100;
  const key = `${s.seed}:${x.mastery.join(",")}:${x.embers}:${x.pet?.lvl ?? 0}:${sb}:${s.realm?.bv ?? 0}:${s.realm?.research.length ?? 0}`;
  if (bCache && bCache.key === key) return bCache.b;
  const wingLevels = FAMILIES.map((_, f) => (x.mastery[f] ?? -1) + 1);
  const e = emberBonus(x.embers);
  const p = petBonus(x.pet?.lvl ?? 0);
  const L = wingLevels;
  const rb = s.realm ? realmBonus(s.realm) : null;
  const R = (k: BonusKey) => 1 + (rb ? rb[k] / 100 : 0);
  const b: Bonuses = {
    shards: e.shards * p.shards * (1 + L[0] * 0.02) * sb * R("shards"),
    ore: e.ore * (1 + L[1] * 0.03) * R("ore"),
    attune: L[2] * 0.17,
    melt: (1 + L[3] * 0.03) * R("melt"),
    variant: e.variant * (1 + L[4] * 0.02) * sb * R("variant"),
    growth: (1 + L[5] * 0.04) * R("growth"),
    mut: e.mut * p.mut * (1 + L[6] * 0.03) * R("mut"),
    newShard: 1 + L[7] * 0.02,
    exp: (1 + L[8] * 0.03) * R("exp"),
    cust: 1 + L[9] * 0.02,
    boulder: (1 + L[10] * 0.03) * R("boulder"),
    wingLevels,
  };
  bCache = { key, b };
  return b;
}
export const invalidateBonuses = () => (bCache = null);

/** Multiplier on ore from taps and drills in this layer. */
export function oreMul(s: SaveData, layer: number) {
  return bonuses(s).ore * (seasonOf().layer === layer ? 1.5 : 1) * (eventOf().key === "ore" ? 2 : 1);
}

// ---------- mutations ----------
export function mutChance(s: SaveData, boost = 1) {
  const ev = eventOf().key === "mutation" ? 2 : 1;
  const q = s.x.quintForges > 0 ? 10 : 1;
  return Math.min(0.9, MUT_BASE * bonuses(s).mut * ev * q * boost * potionMult(s, "mutation"));
}
/** Mutations that can appear from a source right now. */
export function eligibleMutations(s: SaveData, src: string) {
  const season = `season:${seasonOf().key}`;
  return MUTATIONS.filter((m) => !m.only || m.only === src || m.only === season || (m.only === "alchemy" && s.x.quintForges > 0 && src === "forge"));
}
export function pickMutation(s: SaveData, r: Rng, src: string): number {
  const list = eligibleMutations(s, src);
  // source-only mutations get a nudge so they are reachable
  return r.weighted(list, (m: (typeof list)[number]) => MUT_TIER_W[m.tier] * (m.only && m.only === src ? 6 : 1)).id;
}
export function rollMutation(s: SaveData, r: Rng, src: string, boost = 1): number {
  return r.chance(mutChance(s, boost)) ? pickMutation(s, r, src) : -1;
}
/** Keep a mutated specimen and count the mutation. */
export function keepMutation(s: SaveData, mut: number, id: number, v: number, clarity: number, carats: number, salt: number) {
  const x = s.x;
  const t = now();
  const isNew = !x.mut[mut];
  x.mut[mut] = (x.mut[mut] ?? 0) + 1;
  if (isNew) x.mutFirst[mut] = t;
  x.mutSpecs.push([t, id, v, mut, clarity, carats, salt]);
  if (addForm(x.mf, id, mut * 8 + v)) bumpMf();
  bump(x.mfc, id, mut * 8 + v);
  if (x.mutSpecs.length > 3000) x.mutSpecs.splice(0, x.mutSpecs.length - 3000);
  const m = MUTATIONS[mut];
  store.toast({ kind: "variant", title: isNew ? `New mutation: ${m.name}!` : `${m.name} mutation`, body: crystal(id).name, tier: m.tier, ...(isNew ? {} : { group: "mut", groupTitle: "{n} mutations" }) });
  if (isNew) addXp(s, 40 + m.tier * 60);
}
export function removeMutSpec(s: SaveData, spec: MutSpec) {
  const i = s.x.mutSpecs.indexOf(spec);
  if (i >= 0) s.x.mutSpecs.splice(i, 1);
}

// ---------- crystal of the day ----------
export function ensureCotd(s: SaveData) {
  const today = dayKey();
  if (s.x.cotd.day === today && s.x.cotd.id >= 0) return s.x.cotd;
  const ks = known(s).sort((a, b) => a - b);
  if (s.x.cotd.day === today && !ks.length) return s.x.cotd;
  const r = new Rng(hash32(s.seed, "cotd", today));
  let id = -1;
  if (ks.length) {
    for (let tries = 0; tries < 40; tries++) {
      const m = r.pick(ks);
      const traces = TRACES.filter((t) => t.layer < s.layers);
      const tr = r.pick(traces).id;
      const cid = crystalId(m, r.int(0, HABITS.length - 1), tr * 25 + r.int(0, 24));
      id = cid;
      if (!s.own[cid]) break;
    }
  }
  s.x.cotd = { day: today, id, found: false };
  return s.x.cotd;
}
/** Chance per crystal that a matching forge lands on today's featured crystal. */
export const COTD_PULL = 0.1;

// ---------- seeds and the growth chamber ----------
export function grantSeed(s: SaveData, id: number, n = 1) {
  s.x.seeds[id] = (s.x.seeds[id] ?? 0) + n;
  if (!s.x.seedFirst[id]) s.x.seedFirst[id] = now();
  addForm(s.x.sf, id, 0); // owning a seed puts its plain Normal form in the seed index
}
/** A random seed suitable for a drop (no expedition-only seeds unless asked). */
export function randomSeed(s: SaveData, r: Rng, maxTier: number, allowOnly = false): Seed {
  const pool = SEEDS.filter((x) => x.tier <= maxTier && (allowOnly || !x.only) && (x.kind !== "fusion" || s.layers >= 6));
  return r.weighted(pool, (x: Seed) => [10, 6, 3, 1.2, 0.5, 0.2][x.tier]);
}
export function seedGrowMs(s: SaveData, seed: Seed) {
  const ev = eventOf().key === "growth" ? 1.5 : 1;
  return (seed.grow * 60_000) / (bonuses(s).growth * ev);
}
export function chamberState(s: SaveData, i: number, t = now()) {
  const c = s.x.chambers[i];
  if (!c) return null;
  const seed = SEEDS[c.seed];
  const ms = seedGrowMs(s, seed);
  const f = (t - c.at) / ms;
  return { seed, mut: c.mut ?? -1, v: c.v ?? 0, frac: Math.min(1, f), over: Math.min(OVERGROW, f), ready: f >= 1, msLeft: Math.max(0, ms - (t - c.at)), msFull: ms };
}
const sumRec = (r: Record<number, number> | undefined) => { let n = 0; for (const k in r ?? {}) n += r![+k]; return n; };
/** Seeds of one kind in the bag: plain, mutated and variant. */
export const seedsHeld = (s: SaveData, seed: number) => (s.x.seeds[seed] ?? 0) + sumRec(s.x.mseeds[seed]) + sumRec(s.x.vseeds?.[seed]);
export const mutSeedCount = (s: SaveData) => { let n = 0; for (const k in s.x.mseeds) n += sumRec(s.x.mseeds[+k]); return n; };
export const varSeedCount = (s: SaveData) => { let n = 0; for (const k in s.x.vseeds ?? {}) n += sumRec(s.x.vseeds[+k]); return n; };
/** Every special seed of one kind in the bag (mutated and/or a variant), best first. */
export interface SpecialSeed { seed: number; mut: number; v: number; n: number }
export function specialSeeds(s: SaveData, seed?: number): SpecialSeed[] {
  const out: SpecialSeed[] = [];
  const add = (k: number) => {
    for (const m in s.x.mseeds[k] ?? {}) if (s.x.mseeds[k][+m] > 0) out.push({ seed: k, mut: +m, v: 0, n: s.x.mseeds[k][+m] });
    for (const c in s.x.vseeds?.[k] ?? {}) if (s.x.vseeds[k][+c] > 0) out.push({ seed: k, mut: Math.floor(+c / 8) - 1, v: +c % 8, n: s.x.vseeds[k][+c] });
  };
  if (seed !== undefined) add(seed);
  else for (const k of new Set([...Object.keys(s.x.mseeds), ...Object.keys(s.x.vseeds ?? {})].map(Number))) add(k);
  const vRank = (v: number) => (v & 3) * 2 + (v >= 4 ? 1 : 0);
  return out.sort((a, b) => vRank(b.v) - vRank(a.v) || (b.mut >= 0 ? MUTATIONS[b.mut].tier : -1) - (a.mut >= 0 ? MUTATIONS[a.mut].tier : -1) || a.seed - b.seed);
}
/** A variant seed (v ≥ 1), optionally mutated too. It always grows at least its variant. */
export function grantVarSeed(s: SaveData, seed: number, v: number, mut = -1, n = 1) {
  if (!v) { if (mut >= 0) grantMutSeed(s, seed, mut, n); else grantSeed(s, seed, n); return; }
  if (!s.x.vseeds) s.x.vseeds = {};
  const r = s.x.vseeds[seed] ?? (s.x.vseeds[seed] = {});
  const code = (mut + 1) * 8 + v;
  r[code] = (r[code] ?? 0) + n;
  if (!s.x.seedFirst[seed]) s.x.seedFirst[seed] = now();
  addForm(s.x.sf, seed, code); // owning a variant seed puts that form in the seed index
}
export function grantMutSeed(s: SaveData, seed: number, mut: number, n = 1) {
  const r = s.x.mseeds[seed] ?? (s.x.mseeds[seed] = {});
  r[mut] = (r[mut] ?? 0) + n;
  if (!s.x.seedFirst[seed]) s.x.seedFirst[seed] = now();
  addForm(s.x.sf, seed, (mut + 1) * 8); // owning a mutated seed puts that mutation (Normal) in the seed index
}
/** Plant a seed. A mutated seed (mut ≥ 0) always grows a crystal with its mutation; a variant seed (v ≥ 1) always grows at least its variant. */
export function plantSeed(chamber: number, seed: number, mut = -1, v = 0): boolean {
  if (!guard()) return false;
  const s = store.save;
  if (s.x.chambers[chamber]) return false;
  if (v > 0) {
    const r = s.x.vseeds?.[seed];
    const code = (mut + 1) * 8 + v;
    if (!r || (r[code] ?? 0) < 1) return false;
    if (!--r[code]) delete r[code];
    if (!Object.keys(r).length) delete s.x.vseeds[seed];
  } else if (mut >= 0) {
    const r = s.x.mseeds[seed];
    if (!r || (r[mut] ?? 0) < 1) return false;
    if (!--r[mut]) delete r[mut];
    if (!Object.keys(r).length) delete s.x.mseeds[seed];
  } else {
    if ((s.x.seeds[seed] ?? 0) < 1) return false;
    s.x.seeds[seed]--;
    if (!s.x.seeds[seed]) delete s.x.seeds[seed];
  }
  s.x.chambers[chamber] = { seed, at: now(), ...(mut >= 0 ? { mut } : {}), ...(v > 0 ? { v } : {}) };
  s.x.planted++;
  store.emit();
  return true;
}
export function buyChamber(): string | null {
  if (!guard()) return null;
  const s = store.save;
  const n = s.x.chambers.length;
  if (n >= CHAMBER_MAX) return null;
  const c = chamberCost(n);
  if (s.shards < c) return "Not enough shards.";
  addShards(s, -c, "chamber");
  s.x.chambers.push(null);
  store.emit();
  return null;
}
export interface Harvest {
  id: number;
  v: number;
  mut: number;
  carats: number;
  clarity: number;
  salt: number;
  cracked: boolean;
  isNew: boolean;
  seed: number;
}
/** Pick a crystal for a seed. Seeds only grow minerals you know, except family and fusion seeds. */
function seedCrystal(s: SaveData, seed: Seed, r: Rng): number {
  const ctx: OddsCtx = { heat: 2, attune: s.up.attune + 4, heatBoost: false };
  let mid: number;
  if (seed.mineral !== undefined) mid = seed.mineral;
  else if (seed.family !== undefined) mid = r.pick(MINERALS.filter((m) => m.family === seed.family)).id;
  else {
    const ks = known(s);
    mid = ks.length ? r.pick(ks) : 0;
  }
  const m = MINERALS[mid];
  const habit = seed.habit ?? r.weighted(HABITS, (h: Habit) => habitWeights(m, ctx)[h.id]).id;
  const trace = seed.trace ?? r.pick(TRACES.filter((t) => t.layer < s.layers)).id;
  return crystalId(mid, habit, rollTint(r, trace, ctx));
}
/** Seeds mutate far more often than forged crystals: this multiplies every seed's own mutation boost. */
export const SEED_MUT_MULT = 5;
/** Chance a harvest mutates, given how far past ready the seed has grown (0 to OVERGROW). */
export function seedMutChance(s: SaveData, seed: (typeof SEEDS)[number], over: number) {
  return mutChance(s, seed.mutBoost * SEED_MUT_MULT * (0.6 + over * 0.5));
}
/** When a seed mutates, mutations it hasn't produced yet are 4× as likely, so its forms fill in steadily. */
export function pickSeedMutation(s: SaveData, r: Rng, seedId: number): number {
  const have = new Set((s.x.sf[seedId] ?? []).map((c: number) => Math.floor(c / 8) - 1));
  const list = eligibleMutations(s, "chamber");
  return r.weighted(list, (m: (typeof list)[number]) => MUT_TIER_W[m.tier] * (m.only === "chamber" ? 6 : 1) * (have.has(m.id) ? 1 : 4)).id;
}
export function harvest(chamber: number): Harvest | null {
  if (!guard()) return null;
  const s = store.save;
  const st = chamberState(s, chamber);
  if (!st || !st.ready) return null;
  const seed = st.seed;
  const r = rngFor(s, "harvest", s.x.planted);
  const id = seedCrystal(s, seed, r);
  const L = luckOf(s);
  let v = rollVariant(r, { ...L, variant: L.variant * seed.variantBoost * 1.5 });
  // a variant seed grows at least its own metal, and keeps any shine it has (or rolls)
  if (st.v) v = Math.max(st.v & 3, v & 3) | ((st.v | v) & 4);
  const cracked = st.over >= OVERGROW * 0.8 && r.chance(0.3);
  let mut = cracked ? MUTATIONS.find((m) => m.key === "chambertwin")!.id : r.chance(seedMutChance(s, seed, st.over)) ? pickSeedMutation(s, r, seed.id) : -1;
  if (mut < 0 && cracked) mut = MUTATIONS.find((m) => m.key === "twinned")!.id;
  if (st.mut >= 0) mut = st.mut; // a mutated seed always passes its mutation on
  const carats = Math.round((0.8 + st.over * 1.2) * seed.sizeBoost * Math.exp(r.normal() * 0.25) * 100);
  const clarity = Math.max(10, Math.min(100, Math.round(55 + st.over * 10 + seed.clarityBoost + r.range(-8, 12))));
  const salt = r.int(1, 9999);
  const isNew = !s.own[id];
  const f = commitCrystal(s, id, v, clarity, carats, salt, -2, -2, now(), mut);
  if (!s.minerals[crystal(id).mineral.id]) s.minerals[crystal(id).mineral.id] = now();
  addShards(s, f.shards, "chamber");
  addXp(s, 10 + seed.tier * 15);
  s.x.chambers[chamber] = null;
  if (cracked) s.x.cracked++;
  s.x.harvests.push([now(), seed.id, id, v, mut, carats, clarity]);
  addForm(s.x.sf, seed.id, (mut + 1) * 8 + v);
  bump(s.x.sfc, seed.id, (mut + 1) * 8 + v);
  if (s.x.harvests.length > 400) s.x.harvests.splice(0, s.x.harvests.length - 400);
  if (isNew) progress(s, "new", 1);
  petXp(s, 8);
  afterChange(s);
  store.emit();
  return { id, v, mut, carats, clarity, salt, cracked, isNew, seed: seed.id };
}

// ---------- gem cutting ----------
const gemBase = (id: number, v: number) => TIERS[crystal(id).tier].shards * [1, 3, 10, 40][v & 3] * (v >= 4 ? 3 : 1);
/** Cutting costs scale with what the rough crystal is worth, so every cut can turn a profit if it polishes well. */
export function cutCost(_s: SaveData, id: number, cut: number, v = 0) {
  return Math.max(10, Math.round((gemBase(id, v) * CUTS[cut].cost) / 40));
}
/** Cut a copy (or a mutated specimen) into a gem. */
export function cutGem(id: number, v: number, cut: number, spec?: MutSpec): number | null {
  if (!guard()) return null;
  const s = store.save;
  const c = cutCost(s, id, cut, spec ? spec[2] : v);
  if (s.shards < c) return null;
  let clarity = s.best[id]?.[0] ?? 60, carats = s.best[id]?.[1] ?? 100, mut = -1, salt = s.best[id]?.[2] ?? 1;
  if (spec ? isSpecLocked(s, spec) : isLocked(s, id, v)) return null;
  if (spec) {
    if (!s.x.mutSpecs.includes(spec)) return null;
    removeMutSpec(s, spec);
    [, , v, mut, clarity, carats, salt] = spec;
  } else {
    if ((s.inv[id]?.[v] ?? 0) < 1) return null;
    addCopy(s, id, v, -1);
  }
  addShards(s, -c, "cutting");
  const r = rngFor(s, "cut", s.x.cutTotal);
  const grade = Math.max(0, Math.min(4, Math.floor((clarity / 100) * 3.2 + r.range(-0.6, 1.6))));
  // cutting loses weight: brilliant cuts keep about 45%, cabochons 70%
  const keep = cut === 7 ? 0.7 : cut === 4 ? 0.6 : 0.45;
  const gem: SaveData["x"]["gems"][number] = [now(), id, v, cut, grade, Math.max(10, Math.round(carats * keep)), mut, salt];
  s.x.gems.push(gem);
  s.x.cutTotal++;
  const cs = s.x.cuts ?? (s.x.cuts = newCutStats());
  const val = gemValue(s, gem);
  cs.spent += c; cs.byCut[cut]++; cs.byGrade[grade]++; cs.byVariant[v]++; cs.byTier[Math.min(5, crystal(id).tier)]++;
  if (mut >= 0) cs.mutated++;
  cs.carats += gem[5];
  if (!cs.best || val > cs.best[0]) cs.best = [val, id, v, cut, grade, gem[5], mut, gem[0]];
  cs.log.push([gem[0], id, v, cut, grade, gem[5], mut, c, val]);
  if (cs.log.length > 300) cs.log.splice(0, cs.log.length - 300);
  addXp(s, 5 + grade * 3);
  afterChange(s);
  store.emit();
  return grade;
}
export function gemValue(s: SaveData, g: SaveData["x"]["gems"][number]) {
  const [, id, v, cut, grade, carats, mut] = g;
  return Math.round(gemBase(id, v) * CUTS[cut].value * 6 * (0.7 + grade * 0.2) * (0.5 + carats / 200) * (mut >= 0 ? 2 + MUTATIONS[mut].tier : 1));
}
export function sellGem(i: number): number {
  if (!guard()) return 0;
  const s = store.save;
  const g = s.x.gems[i];
  if (!g) return 0;
  const val = gemValue(s, g);
  s.x.gems.splice(i, 1);
  s.x.gemsSold++;
  if (s.x.cuts) s.x.cuts.earned += val;
  addShards(s, val, "gems");
  store.emit();
  return val;
}

/** Sell several gems at once, by index. */
export function sellGems(idx: number[]): number {
  if (!guard()) return 0;
  const s = store.save;
  let val = 0;
  for (const i of [...new Set(idx)].sort((a, b) => b - a)) {
    const g = s.x.gems[i];
    if (!g) continue;
    val += gemValue(s, g);
    s.x.gems.splice(i, 1);
    s.x.gemsSold++;
  }
  if (val) { if (s.x.cuts) s.x.cuts.earned += val; addShards(s, val, "gems"); store.emit(); }
  return val;
}

// ---------- museum mastery ----------
/** Toast when a hall reaches a new mastery tier. Called after anything that adds crystals. */
export function checkMastery(s: SaveData) {
  const now = hallTiers(derived(s).perMineral);
  const was = s.x.mastery ?? [];
  if (was.length) now.forEach((t, f) => {
    if (t > (was[f] ?? -1) && t >= 0) store.toast({ kind: "rank", title: `${FAMILIES[f].name} Hall: ${MASTERY[t].name}`, body: `Mastery tier ${t + 1} of ${MASTERY.length}. Its hall bonus grew.`, group: "mastery", groupTitle: "{n} halls levelled up" });
  });
  s.x.mastery = now;
  invalidateBonuses();
}

// ---------- expeditions ----------
export function buyCrew(): string | null {
  if (!guard()) return null;
  const s = store.save;
  if (s.x.crews >= CREW_MAX) return null;
  const c = crewCost(s.x.crews);
  if (s.shards < c) return "Not enough shards.";
  addShards(s, -c, "crew");
  s.x.crews++;
  s.x.exps.push(null);
  store.emit();
  return null;
}
export function startExpedition(slot: number, layer: number, kind: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  if (slot >= s.x.crews || s.x.exps[slot] || layer >= s.layers) return false;
  s.x.exps[slot] = { layer, kind, at: now() };
  store.emit();
  return true;
}
export const expEnds = (e: { kind: number; at: number }) => e.at + EXPEDITIONS[e.kind].minutes * 60_000;
export interface ExpLoot {
  ores: [number, number][];
  traces: [number, number][];
  items: string[];
  seeds: number[];
  shards: number;
  crystal?: { id: number; v: number; mut: number; isNew: boolean };
}
export function claimExpedition(slot: number): ExpLoot | null {
  if (!guard()) return null;
  const s = store.save;
  const e = s.x.exps[slot];
  if (!e || now() < expEnds(e)) return null;
  const r = rngFor(s, "exp", s.x.expDone);
  const mins = EXPEDITIONS[e.kind].minutes;
  const mul = (eventOf().key === "expedition" ? 2 : 1) * bonuses(s).exp;
  const loot: ExpLoot = { ores: [], traces: [], items: [], seeds: [], shards: 0 };
  const rate = Math.max(6, drillRate(Math.max(3, s.drills[e.layer])));
  for (const o of layerOres(e.layer)) {
    const n = Math.round(rate * mins * 0.6 * mul * r.range(0.7, 1.3));
    s.ores[o.id] += n;
    s.oreMined[o.id] += n;
    s.agg.oreSrc[2] += n;
    loot.ores.push([o.id, n]);
  }
  for (const t of layerTraces(e.layer)) {
    const n = Math.round((2 + mins / 20) * mul * r.range(0.6, 1.4));
    s.traces[t.id] += n;
    loot.traces.push([t.id, n]);
  }
  const geodeP = [0.15, 0.5, 0.9][e.kind];
  if (r.chance(Math.min(1, geodeP * mul))) {
    const g = e.layer >= 4 && r.chance(0.3) ? "g_royal" : e.layer >= 2 ? "g_fine" : "g_rough";
    give(s, g);
    loot.items.push(g);
  }
  const seedN = [0, 1, 2][e.kind] + (r.chance(0.4 * mul) ? 1 : 0);
  for (let i = 0; i < seedN; i++) {
    // long expeditions can bring back seeds found nowhere else
    const special = r.chance([0, 0.05, 0.14][e.kind] * mul);
    const sd = special ? r.pick(SEEDS.filter((x) => x.only === "expedition")) : randomSeed(s, r, Math.min(4, 1 + e.layer));
    grantSeed(s, sd.id);
    loot.seeds.push(sd.id);
  }
  loot.shards = Math.round((20 + mins * 2.5) * (1 + e.layer * 0.6) * mul);
  addShards(s, loot.shards, "expedition");
  if (r.chance([0.02, 0.08, 0.2][e.kind]) && known(s).length) {
    const ks = known(s);
    const mid = r.pick(ks);
    const m = MINERALS[mid];
    const ctx: OddsCtx = { heat: 3, attune: s.up.attune + 6, heatBoost: true };
    const habit = r.weighted(HABITS, (h: Habit) => habitWeights(m, ctx)[h.id]).id;
    const tr = r.pick(TRACES.filter((t) => t.layer < s.layers)).id;
    const id = crystalId(mid, habit, tr * 25 + r.int(0, 24));
    const v = rollVariant(r, { ...luckOf(s), variant: luckOf(s).variant * 3 });
    const pool = MUTATIONS.filter((x) => x.only === "expedition");
    const mut = r.pick(pool).id;
    const isNew = !s.own[id];
    commitCrystal(s, id, v, Math.round(r.range(60, 95)), Math.round(r.range(150, 500)), r.int(1, 9999), -3, -3, now(), mut);
    loot.crystal = { id, v, mut, isNew };
  }
  s.x.exps[slot] = null;
  s.x.expDone++;
  const sum = `${loot.ores.reduce((a, b) => a + b[1], 0).toLocaleString()} ore, ${loot.seeds.length} seed${loot.seeds.length === 1 ? "" : "s"}${loot.items.length ? `, ${loot.items.length} geode` : ""}${loot.crystal ? `, ${crystal(loot.crystal.id).name}` : ""}`;
  s.x.expLog.push([now(), e.layer, e.kind, sum]);
  if (s.x.expLog.length > 100) s.x.expLog.splice(0, s.x.expLog.length - 100);
  addXp(s, 10 + e.kind * 20);
  afterChange(s);
  store.emit();
  return loot;
}

// ---------- boulders ----------
export function ensureBoulder(s: SaveData) {
  const today = dayKey();
  const b = s.x.boulder;
  if (b.day === today) return b;
  const layer = Math.max(0, s.layers - 1);
  const max = boulderHp(layer, b.beaten);
  s.x.boulder = { ...b, day: today, layer, hp: max, max };
  return s.x.boulder;
}
export interface BoulderLoot {
  id: number;
  v: number;
  mut: number;
  isNew: boolean;
  seed: number;
  item: string;
  potion: string;
  shards: number;
}
export function hitBoulder(dmg?: number): BoulderLoot | null {
  if (!guard()) return null;
  const s = store.save;
  const b = ensureBoulder(s);
  if (b.hp <= 0) return null;
  const d = Math.max(1, Math.round((dmg ?? tapPower(s.up.hammer) * 2) * bonuses(s).boulder));
  b.hp = Math.max(0, b.hp - d);
  b.dmg += d;
  if (b.hp > 0) {
    store.emit();
    return null;
  }
  return breakBoulder(s);
}
/** Drills chip away at the boulder too, slowly. */
export function boulderTick(s: SaveData, dtMs: number) {
  const b = s.x.boulder;
  if (b.day !== dayKey() || b.hp <= 0) return;
  const rate = s.drills.slice(0, s.layers).reduce((a, l) => a + drillRate(l), 0);
  const d = (rate / 60) * (dtMs / 1000) * 0.25 * bonuses(s).boulder;
  b.hp = Math.max(1, b.hp - d); // drills never land the final blow
}
function breakBoulder(s: SaveData): BoulderLoot {
  const b = s.x.boulder;
  const r = rngFor(s, "boulder", b.beaten);
  b.beaten++;
  const ks = known(s);
  // a guaranteed Rare or better crystal from a mineral you know
  let id = 0;
  for (let i = 0; i < 400; i++) {
    const mid = ks.length ? r.pick(ks) : 0;
    const traces = TRACES.filter((t) => t.layer < s.layers);
    const cand = crystalId(mid, r.int(0, HABITS.length - 1), r.pick(traces).id * 25 + r.int(0, 24));
    id = cand;
    if (crystal(cand).tier >= 2 && (i > 200 || !s.own[cand])) break;
  }
  const v = rollVariant(r, { ...luckOf(s), variant: luckOf(s).variant * 4 });
  const mut = r.chance(0.15) ? MUTATIONS.find((m) => m.key === "bouldersoul")!.id : rollMutation(s, r, "boulder", 3);
  const isNew = !s.own[id];
  commitCrystal(s, id, v, Math.round(r.range(65, 98)), Math.round(r.range(200, 700)), r.int(1, 9999), -4, -4, now(), mut);
  const seed = randomSeed(s, r, Math.min(4, 2 + b.layer)).id;
  grantSeed(s, seed);
  const item = b.layer >= 3 ? "g_royal" : "g_fine";
  give(s, item);
  const potion = lootPotion(r, b.layer >= 3 ? 2 : 1);
  give(s, potion);
  const shards = Math.round(b.max / 4);
  addShards(s, shards, "boulder");
  addXp(s, 80 + b.layer * 30);
  store.toast({ kind: "good", title: `${["Granite", "Ironstone", "Geode", "Vein", "Magma", "Meteor"][b.layer]} Boulder broken!`, body: crystal(id).name });
  afterChange(s);
  store.emit();
  return { id, v, mut, isNew, seed, item, potion, shards };
}

// ---------- customers ----------
const ORDER_KINDS = ["habit", "tint", "family", "tier", "variant", "trace", "mineral", "size"] as const;
function newOrder(s: SaveData, r: Rng): Order {
  const rep = repLevel(s.x.rep);
  const kinds = ORDER_KINDS.filter((k) => (k === "variant" ? rep >= 1 : k === "size" ? rep >= 2 : true));
  const kind = r.pick([...kinds]);
  const ks = known(s);
  let param = 0, label = "", value = 1;
  if (kind === "habit") { const h = r.pick(HABITS.filter((x) => x.rar <= 1 + rep)); param = h.id; label = `any ${h.name}`; value = 1 + h.rar; }
  else if (kind === "tint") { const t = r.pick(COLOURS.filter((x) => TRACES[x.trace].layer < s.layers)); param = t.id; label = `any ${t.name} crystal`; value = 1.5 + t.rar; }
  else if (kind === "family") { const mid = ks.length ? r.pick(ks) : 0; param = MINERALS[mid].family; label = `a crystal from the ${["silica", "feldspar", "carbonate", "oxide", "halide", "sulfur", "ring silicate", "island silicate", "borate", "native element", "fusion"][param]} family`; value = 1; }
  else if (kind === "tier") { param = Math.min(5, 1 + r.int(0, 1 + rep)); label = `a ${TIERS[param].name} or rarer crystal`; value = 1 + param * 1.5; }
  else if (kind === "variant") { param = r.chance(0.8) ? 1 : 2; label = `a ${VARIANTS[param].name} crystal of any kind`; value = param === 1 ? 4 : 12; }
  else if (kind === "trace") { const t = r.pick(TRACES.filter((x) => x.layer < s.layers)); param = t.id; label = `a crystal grown with ${t.name}`; value = 1 + t.layer * 0.5; }
  else if (kind === "mineral") { const mid = ks.length ? r.pick(ks) : 0; param = mid; label = `any ${MINERALS[mid].name}`; value = 1.5 + MINERALS[mid].rar * 0.5; }
  else { const h = r.pick(HABITS.filter((x) => x.rar <= 2)); const ct = [2, 3, 4][r.int(0, Math.min(2, rep - 1))]; param = h.id * 100 + ct; label = `a ${h.name} of ${ct} carats or more`; value = 3 + ct; }
  const reward = Math.round(60 * value * (1 + rep * 0.35) * bonuses(s).cust);
  const o: Order = { id: ++s.x.orderSeq, who: r.pick(CUSTOMER_NAMES), kind, param, label, reward, rep: Math.round(3 + value * 2), at: now() };
  if (r.chance(0.3)) o.seed = randomSeed(s, r, Math.min(3, 1 + rep)).id;
  else if (r.chance(0.2)) o.item = r.chance(0.5) ? lootPotion(r, Math.min(2, rep >> 1)) : r.pick(["t_radar", "b_lucky", "t_lens", "t_mould", "g_fine"]);
  return o;
}
export const repLevel = (rep: number) => REP_LEVELS.filter((n) => rep >= n).length - 1;
export function ensureOrders(s: SaveData) {
  const x = s.x;
  const t = now();
  if (!x.orderAt) x.orderAt = t - ORDER_EVERY_MIN * 60_000 * ORDER_SLOTS;
  let made = false;
  while (x.orders.length < ORDER_SLOTS && t - x.orderAt >= ORDER_EVERY_MIN * 60_000) {
    x.orderAt += ORDER_EVERY_MIN * 60_000;
    x.orders.push(newOrder(s, rngFor(s, "order", x.orderSeq)));
    made = true;
  }
  if (x.orders.length >= ORDER_SLOTS) x.orderAt = Math.max(x.orderAt, t - ORDER_EVERY_MIN * 60_000);
  return made;
}
export const nextOrderIn = (s: SaveData) => Math.max(0, s.x.orderAt + ORDER_EVERY_MIN * 60_000 - now());
/** Does crystal `id` in variant `v` satisfy an order? */
export function fits(s: SaveData, o: Order, id: number, v: number): boolean {
  const c = crystal(id);
  switch (o.kind) {
    case "habit": return c.habit.id === o.param;
    case "tint": return c.tint.colour === o.param;
    case "family": return c.mineral.family === o.param;
    case "tier": return c.tier >= o.param;
    case "variant": return (v & 3) >= o.param;
    case "trace": return c.tint.trace === o.param;
    case "mineral": return c.mineral.id === o.param;
    case "size": return c.habit.id === Math.floor(o.param / 100) && (s.best[id]?.[1] ?? 0) >= (o.param % 100) * 100;
  }
  return false;
}
/** Whether any copy could be handed over: stops at the first one instead of listing and sorting them all. */
export function canServe(s: SaveData, o: Order): boolean {
  for (const k in s.inv) {
    const inv = s.inv[k];
    for (let v = 0; v < 8; v++) if (inv[v] > 0 && !isLocked(s, +k, v) && fits(s, o, +k, v)) return true;
  }
  return false;
}
/** Copies you could hand over, spares first. */
export function candidates(s: SaveData, o: Order, limit = 40): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (const k in s.inv) {
    const inv = s.inv[k];
    for (let v = 0; v < 8; v++) if (inv[v] > 0 && !isLocked(s, +k, v) && fits(s, o, +k, v)) out.push([+k, v, inv[v]]);
  }
  out.sort((a, b) => b[2] - a[2] || crystal(a[0]).tier - crystal(b[0]).tier);
  return out.slice(0, limit);
}
export function fulfil(orderId: number, id: number, v: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  const i = s.x.orders.findIndex((o) => o.id === orderId);
  const o = s.x.orders[i];
  if (!o || (s.inv[id]?.[v] ?? 0) < 1 || isLocked(s, id, v) || !fits(s, o, id, v)) return false;
  addCopy(s, id, v, -1);
  addShards(s, o.reward, "customers");
  s.x.rep += o.rep;
  s.x.served++;
  if (o.seed !== undefined) grantSeed(s, o.seed);
  if (o.item) give(s, o.item);
  s.x.orders.splice(i, 1);
  addXp(s, 15);
  store.toast({ kind: "good", title: `${o.who} is delighted`, body: `+${o.reward} shards${o.seed !== undefined ? ` and a ${SEEDS[o.seed].name}` : ""}${o.item ? ` and a ${ITEM_BY_ID[o.item].name}` : ""}` });
  afterChange(s);
  store.emit();
  return true;
}
export function dismissOrder(orderId: number) {
  const s = store.save;
  s.x.orders = s.x.orders.filter((o) => o.id !== orderId);
  store.emit();
}

// ---------- trading post ----------
export function spareTokens(s: SaveData, keep: number) {
  let n = 0, copies = 0;
  for (const k in s.inv) {
    const extra = isLocked(s, +k, 0) ? 0 : s.inv[k][0] - keep;
    if (extra > 0) {
      n += extra * TOKEN_IN[crystal(+k).tier];
      copies += extra;
    }
  }
  return { tokens: n, copies };
}
export function tradeInSpares(keep: number): number {
  if (!guard()) return 0;
  const s = store.save;
  let n = 0;
  for (const k in s.inv) {
    const extra = isLocked(s, +k, 0) ? 0 : s.inv[k][0] - keep;
    if (extra > 0) {
      s.inv[k][0] -= extra;
      n += extra * TOKEN_IN[crystal(+k).tier];
    }
  }
  bumpCol();
  s.x.tokens += n;
  s.x.tokensIn += n;
  store.emit();
  return n;
}
export const tokenPrice = (id: number) => TOKEN_OUT[crystal(id).tier];
/** Chance a crystal bought at the trading post arrives mutated (without paying for a guaranteed one). */
export const TRADE_MUT_CHANCE = 0.2;
/** Paying this many times the price guarantees a mutation. */
export const TRADE_MUT_PRICE = 3;
/** Buy a missing crystal with tokens. It may arrive mutated; `sure` pays extra to guarantee a mutation. Returns the mutation (−1 for none), or null if it couldn't be bought. */
export function buyWithTokens(id: number, sure = false): number | null {
  if (!guard()) return null;
  const s = store.save;
  const c = tokenPrice(id) * (sure ? TRADE_MUT_PRICE : 1);
  if (s.x.tokens < c || s.own[id] || !s.minerals[crystal(id).mineral.id]) return null;
  s.x.tokens -= c;
  s.x.tokensOut += c;
  s.x.traded++;
  const r = rngFor(s, "trade", s.x.traded);
  const mut = sure || r.chance(TRADE_MUT_CHANCE) ? pickMutation(s, r, "market") : -1;
  commitCrystal(s, id, 0, 60, 120, 1 + (id % 997), -5, -5, now(), mut);
  afterChange(s);
  store.emit();
  return mut;
}
/** Buy a seed with tokens. It may come mutated (TRADE_MUT_CHANCE); `sure` pays TRADE_MUT_PRICE× to guarantee it.
 * Mutations this seed hasn't grown yet are favoured. Returns the seed's mutation (−1 for none), or null if it couldn't be bought. */
export function buySeedWithTokens(seed: number, sure = false): number | null {
  return buySeed(seed, sure)?.mut ?? null;
}
/** Chances a seed bought at the trading post comes as a variant: Silver, Gold, Rainbow, and (separately) Shiny. */
export const TRADE_SEED_VARIANT = { silver: 0.15, gold: 0.05, rainbow: 0.015, shiny: 0.04 };
/** Roll the variant of a bought seed (0 = Normal). */
export function rollSeedVariant(r: Rng): number {
  const x = r.next();
  const T = TRADE_SEED_VARIANT;
  const metal = x < T.rainbow ? 3 : x < T.rainbow + T.gold ? 2 : x < T.rainbow + T.gold + T.silver ? 1 : 0;
  return metal | (r.chance(T.shiny) ? 4 : 0);
}
/** Buy a seed with tokens: it may come mutated and/or as a variant (Silver, Gold, Rainbow, Shiny). */
export function buySeed(seed: number, sure = false): { mut: number; v: number } | null {
  if (!guard()) return null;
  const s = store.save;
  const sd = SEEDS[seed];
  const c = SEED_TOKEN_COST(sd.tier) * (sure ? TRADE_MUT_PRICE : 1);
  if (sd.only || s.x.tokens < c) return null;
  s.x.tokens -= c;
  s.x.tokensOut += c;
  s.x.traded++;
  const r = rngFor(s, "tradeseed", s.x.traded);
  const mut = sure || r.chance(TRADE_MUT_CHANCE) ? pickSeedMutation(s, r, seed) : -1;
  const v = rollSeedVariant(r);
  if (v) grantVarSeed(s, seed, v, mut);
  else if (mut >= 0) grantMutSeed(s, seed, mut);
  else grantSeed(s, seed);
  store.emit();
  return { mut, v };
}

// ---------- alchemy ----------
export interface AlchemyResult {
  traces: [number, number][];
  quint: number;
  seed: number | null;
}
export function transmute(parts: [number, number][]): AlchemyResult | null {
  if (!guard()) return null;
  const s = store.save;
  if (parts.length !== 3 || new Set(parts.map((p) => p[0])).size !== 3) return null;
  for (const [id, v] of parts) if ((s.inv[id]?.[v] ?? 0) < 1 || isLocked(s, id, v)) return null;
  for (const [id, v] of parts) addCopy(s, id, v, -1);
  const r = rngFor(s, "alchemy", s.x.alchemy);
  const pts = parts.reduce((a, [id, v]) => a + ALCHEMY_TIER_POINTS[crystal(id).tier] * [1, 4, 15, 60][v & 3] * (v >= 4 ? 3 : 1), 0);
  const res: AlchemyResult = { traces: [], quint: 0, seed: null };
  const deep = TRACES.filter((t) => t.id >= 4);
  for (let i = 0; i < 2; i++) {
    const t = r.pick(deep);
    const n = Math.round(3 + pts * r.range(0.6, 1.4));
    s.traces[t.id] += n;
    res.traces.push([t.id, n]);
  }
  if (r.chance(Math.min(0.95, pts / 30))) {
    res.quint = 1 + (pts > 60 ? 1 : 0);
    s.x.quint += res.quint;
  }
  if (r.chance(Math.min(0.5, pts / 80))) {
    const sd = randomSeed(s, r, Math.min(4, 1 + Math.floor(pts / 20)));
    grantSeed(s, sd.id);
    res.seed = sd.id;
  }
  s.x.alchemy++;
  addXp(s, 10);
  afterChange(s);
  store.emit();
  return res;
}
/** Feed the forge Quintessence: ten forges with ten times the mutation odds. */
export function useQuint(): boolean {
  if (!guard()) return false;
  const s = store.save;
  if (s.x.quint < 1) return false;
  s.x.quint--;
  s.x.quintForges += 10;
  store.emit();
  return true;
}

// ---------- prestige ----------
export function reforgePreview(s: SaveData) {
  const d = derived(s);
  const rank = rankOf(s.xp).rank;
  return { embers: embersFor(Math.max(0, d.codex - s.x.reforgeCodex), rank), rank, ok: rank >= REFORGE_RANK };
}
/** Reset upgrades, mine, ore and shards for permanent Embers. The Codex, museum, seeds and items stay. */
export function reforge(): number {
  if (!guard()) return 0;
  const s = store.save;
  const p = reforgePreview(s);
  if (!p.ok || p.embers <= 0) return 0;
  const fresh = newSave(s.slot, s.name);
  s.up = { ...fresh.up };
  s.drills = [...fresh.drills];
  s.layers = 1;
  s.ores = [...fresh.ores];
  s.traces = [...fresh.traces];
  s.shards = 0;
  s.xp = 0;
  s.kiln = { acc: 0, made: s.kiln.made };
  s.x.embers += p.embers;
  s.x.reforges++;
  s.x.reforgeCodex = derived(s).codex;
  s.x.reforgeLog.push([now(), p.embers, s.x.reforgeCodex]);
  s.x.exps = s.x.exps.map(() => null);
  invalidateBonuses();
  store.toast({ kind: "rank", title: "Reforged", body: `+${p.embers} Embers. Your forge burns brighter for good.` });
  afterChange(s);
  store.emit();
  return p.embers;
}

// ---------- pets ----------
export function setPet(id: number, v: number, mut = -1, salt = 1) {
  const s = store.save;
  const old = s.x.pet;
  s.x.pet = { id, v, mut, salt, name: old?.name ?? crystal(id).mineral.name, lvl: old?.lvl ?? 0, xp: old?.xp ?? 0, since: old?.since ?? now() };
  invalidateBonuses();
  store.emit();
}
export function renamePet(name: string) {
  const s = store.save;
  if (s.x.pet) s.x.pet.name = name.slice(0, 24) || s.x.pet.name;
  store.emit();
}
export function petXp(s: SaveData, n: number) {
  const p = s.x.pet;
  if (!p || p.lvl >= PET_MAX) return;
  p.xp += n;
  while (p.lvl < PET_MAX && p.xp >= petXpNeed(p.lvl)) {
    p.xp -= petXpNeed(p.lvl);
    p.lvl++;
    invalidateBonuses();
    store.toast({ kind: "good", title: `${p.name} reached level ${p.lvl}`, body: "Your pet crystal's bonus grew." });
  }
}
/** Feed spare copies to your pet for experience. */
export function feedPet(id: number, v: number, n: number): number {
  if (!guard()) return 0;
  const s = store.save;
  if (!s.x.pet) return 0;
  n = isLocked(s, id, v) ? 0 : Math.min(n, s.inv[id]?.[v] ?? 0);
  if (n <= 0) return 0;
  addCopy(s, id, v, -n);
  const xp = n * (2 + crystal(id).tier * 3) * [1, 4, 15, 50][v & 3];
  petXp(s, xp);
  s.x.petFed += n;
  store.emit();
  return xp;
}

// ---------- cosmetics ----------
export function cosmeticUnlocked(s: SaveData, c: Cosmetic) {
  const n = c.need;
  if (n.ach && Object.keys(s.ach).length < n.ach) return false;
  if (n.codex && derived(s).codex < n.codex) return false;
  if (n.prestige && s.x.reforges < n.prestige) return false;
  if (n.museum && tierOf(derived(s).codex, CODEX_SIZE) + 1 < n.museum) return false;
  if (n.challenge && s.x.medals.reduce((a, b) => a + b, 0) < n.challenge) return false;
  return true;
}
export function setLook(kind: "accent" | "pedestal" | "frame", id: string) {
  const s = store.save;
  const c = COSMETICS.find((x) => x.id === id);
  if (!c || c.kind !== kind || !cosmeticUnlocked(s, c)) return;
  s.x.look = { ...s.x.look, [kind]: id };
  store.emit();
}
export const lookColor = (s: SaveData, kind: "accent" | "pedestal" | "frame") => COSMETICS.find((c) => c.id === s.x.look[kind])?.color ?? COSMETICS.find((c) => c.kind === kind)!.color;

// ---------- radar ----------
export interface RadarHit {
  id: number;
  a: number;
  b: number;
  heat: number;
  p: number;
  deep: boolean;
}
/** The missing crystals you're most likely to grow, with the recipe and heat that give the best odds. */
export function radarScan(s: SaveData, n = 12): RadarHit[] {
  const hits: RadarHit[] = [];
  const openHeats = HEATS.filter((h) => h.id < (s.up.bellows >= 2 ? 4 : s.up.bellows >= 1 ? 3 : 2));
  const nrm = (w: number[]) => { const t = w.reduce((x, y) => x + y, 0); return w.map((x) => x / t); };
  for (const mid of known(s)) {
    const pairs = pairsFor(mid).filter(([a, b]) => s.recipes[pairKey(a, b)] && ORES[a].layer < s.layers && ORES[b].layer < s.layers);
    if (!pairs.length) continue;
    const [a, b] = pairs[0];
    const deep = MINERALS[mid].deep;
    // the best open heat for each crystal, from the habit, colour and tone odds at that heat
    const per = openHeats.map((ht) => {
      const ctx = oddsCtx(s, ht.id);
      return { heat: ht.id, hw: nrm(habitWeights(MINERALS[mid], ctx)), nw: nrm(toneWeights(ctx)), ctx };
    });
    for (let tr = 0; tr < TRACES.length; tr++) {
      if (TRACES[tr].layer >= s.layers) continue;
      const cws = per.map((x) => nrm(tintWeights(tr, x.ctx)));
      for (let h = 0; h < HABITS.length; h++) for (let t = 0; t < 25; t++) {
        const id = crystalId(mid, h, tr * 25 + t);
        if (s.own[id]) continue;
        let best = 0, heat = 0;
        per.forEach((x, i) => {
          const p = x.hw[h] * cws[i][Math.floor(t / 5)] * x.nw[t % 5];
          if (p > best) { best = p; heat = x.heat; }
        });
        if (best > 0) hits.push({ id, a, b, heat, p: best, deep });
      }
    }
  }
  hits.sort((x, y) => y.p - x.p);
  return hits.slice(0, n);
}
export function useRadar(): RadarHit[] | null {
  if (!guard()) return null;
  const s = store.save;
  if (!take(s, "t_radar")) return null;
  s.x.radarUses++;
  store.emit();
  return radarScan(s);
}

// ---------- weekly challenge ----------
export interface Challenge {
  week: string;
  ores: number[];
  pairs: [number, number][];
  targets: number[];
}
const chalCache = new Map<string, Challenge>();
/** This week's challenge. Everyone gets the same ores, targets and dice. */
export function challenge(week = weekKey()): Challenge {
  const hit = chalCache.get(week);
  if (hit) return hit;
  const def = challengeFor(week);
  const pairs: [number, number][] = [];
  for (let i = 0; i < 4; i++) for (let j = i; j < 4; j++) pairs.push([def.ores[i], def.ores[j]]);
  const r = new Rng(hash32("chal-targets", week));
  const mins = [...new Set(pairs.map(([a, b]) => recipeOf(a, b)))];
  const picked: number[] = [];
  const goalMinerals = [r.pick(mins), r.pick(mins), r.pick(mins)];
  for (let i = 0; i < CHALLENGE_SIZE; i++) {
    const mid = goalMinerals[i % 3];
    let id: number;
    do id = crystalId(mid, r.int(0, 7), r.int(0, 4) * 5);
    while (picked.includes(id));
    picked.push(id);
  }
  const c = { week, ores: def.ores, pairs, targets: picked };
  chalCache.set(week, c);
  return c;
}
export const CHAL_BATCH = 6;
export const CHAL_FOCUS = 2;
export const CHAL_MAX_FORGES = 150;
export function chalState(s: SaveData) {
  const wk = weekKey();
  if (!s.x.chal || s.x.chal.week !== wk) s.x.chal = { week: wk, forges: 0, got: [], focus: CHAL_FOCUS, done: false, at: now() };
  return s.x.chal;
}
/** One challenge forge: six crystals from the chosen pair with fixed, shared odds. */
export function chalForge(pair: number, focusHabit = -1): number[] | null {
  if (!guard()) return null;
  const s = store.save;
  const st = chalState(s);
  const c = challenge(st.week);
  if (st.done || st.forges >= CHAL_MAX_FORGES) return null;
  if (focusHabit >= 0 && st.focus <= 0) return null;
  const [a, b] = c.pairs[pair];
  const mid = recipeOf(a, b);
  const m = MINERALS[mid];
  const ctx: OddsCtx = { heat: 1, attune: 0, heatBoost: false };
  // the same dice for everyone: seeded by the week, the forge number and the pair
  const r = new Rng(hash32("chal", st.week, st.forges, pair));
  const hw = habitWeights(m, ctx).slice(0, 8);
  const tw = tintWeights(0, ctx);
  const out: number[] = [];
  for (let i = 0; i < CHAL_BATCH; i++) {
    const h = focusHabit >= 0 ? focusHabit : r.weighted([0, 1, 2, 3, 4, 5, 6, 7], (k: number) => hw[k]);
    const t = r.weighted([0, 1, 2, 3, 4], (k: number) => tw[k]);
    const id = crystalId(mid, h, t * 5);
    out.push(id);
    if (c.targets.includes(id) && !st.got.includes(id)) st.got.push(id);
  }
  if (focusHabit >= 0) st.focus--;
  st.forges++;
  if (st.got.length >= c.targets.length) {
    st.done = true;
    const prev = s.x.chalBest[st.week];
    if (!prev || st.forges < prev) s.x.chalBest[st.week] = st.forges;
    const medal = challengeMedal(st.forges);
    if (medal > 0) s.x.medals[medal - 1]++;
    const reward = [400, 1200, 3000, 8000][medal];
    addShards(s, reward, "challenge");
    const sd = randomSeed(s, new Rng(hash32(s.seed, "chal-reward", st.week)), 2 + medal);
    grantSeed(s, sd.id);
    store.toast({ kind: "rank", title: `Challenge complete in ${st.forges} forges`, body: `${["Finished", "Bronze", "Silver", "Gold"][medal]} · +${reward} shards and a ${sd.name}` });
    afterChange(s);
  }
  store.emit();
  return out;
}

// ---------- the forge hooks ----------
/** Called once per forge: seed drops, pet experience and Quintessence. */
export function afterForge(s: SaveData, r: Rng, n: number) {
  petXp(s, n);
  if (s.x.quintForges > 0) s.x.quintForges--;
  if (r.chance(1 / 45)) {
    const sd = randomSeed(s, r, Math.min(3, s.layers - 1));
    grantSeed(s, sd.id);
    store.toast({ kind: "good", title: `Found a ${sd.name}`, body: "It was in the ash. Plant it in the Lab." });
  }
}
/** The game loop calls this every second. */
export function extrasTick(s: SaveData, dtMs: number) {
  boulderTick(s, dtMs);
  ensureOrders(s);
}

/** Stats helpers. */
export function seedsOwned(s: SaveData) {
  return Object.values(s.x.seeds).reduce((a, b) => a + b, 0) + mutSeedCount(s);
}
export const CODEX_TOTAL = CODEX_SIZE;
export { decode };
