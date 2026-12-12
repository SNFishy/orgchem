// The game state and every action that changes it. Components read `store.save` and re-render
// when `store.rev` changes (see useGame).
import { realmProgress } from "./realms";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Rng, hash32, newUniverseSeed } from "../gen/rng";
import {
  CODEX_SIZE, COLOURS, FAMILIES, FUSION_IDS, PER_MINERAL, HABITS, HEATS, LAYERS, MINERALS, ORES, STARSTONE, TIERS, TINTS, TONES, TRACES, VARIANTS, VARIANT_VALUE, tintOf,
  crystal, crystalId, decode, tierOfId, pairKey, recipeOf, type Habit, type Mineral,
} from "../gen/catalog";
import {
  BATCH, COM_TEMPLATES, DAILY, GEODE_PRICE, GEODE_RANK, ITEM_BY_ID, SETS, TITLES, XP, drillCost, drillRate, heatsOpen, kilnSeconds,
  layerOres, layerTraces, marketOffers, offlineHours, oreCap, rankOf, rankReward, rollVariant, setProgress, pinOwnIndex, unpinOwnIndex, ownIndexAdd, tapPower, upgradeCost,
  POTION_BY_KIND, STRENGTHS, variantOdds, type Luck, type PotionKind, type UpId,
} from "./defs";
import { ACHIEVEMENTS, type AchCtx } from "./achievements";
import { questProgress } from "./quests";
import { COTD_PULL, afterForge, bonuses, checkMastery, ensureCotd, grantSeed, keepMutation, migrateExtras, newExtras, oreMul, rollMutation } from "./extras";
import { MUT_BASE, MUT_COUNT, MUT_TIER_W, MUTATIONS, eventOf } from "./extras-data";
import { logPotions, lootPotion } from "./potions";
import { checkGoals } from "./goals";
import { checkRecords } from "./records";
import { BLOCKS, BLOCK_SIZE, mineralTiers, sweptArr, sweptCount } from "./sweep-core";
import { SAVE_VERSION, type Agg, type Commission, type Find, type ForgeResult, type MutSpec, type Recipe, type SaveData } from "./types";

const zeros = (n: number) => new Array<number>(n).fill(0);
export const HALL_SIZE = 12;
export const MAX_HALLS = 8;
export const hallCost = (k: number) => Math.round(2000 * Math.pow(3, k - 1));

/** Carat bucket edges (×100): under 0.5, 0.5–1, 1–1.5, 1.5–2, 2–3, 3–4, 4–6, 6+ */
export const CARAT_EDGES = [50, 100, 150, 200, 300, 400, 600];
export const CARAT_LABELS = ["<0.5", "0.5–1", "1–1.5", "1.5–2", "2–3", "3–4", "4–6", "6+"];
const caratBucket = (c: number) => { let i = 0; while (i < CARAT_EDGES.length && c >= CARAT_EDGES[i]) i++; return i; };
/** Probability of each variant for one forged crystal at these odds. */
export function variantProbs(L: Luck): number[] {
  const [ps, pg, pr] = variantOdds(L);
  const mat = [1 - pr - pg - ps, ps, pg, pr];
  const sh = Math.min(1, L.shiny / 300);
  return [...mat.map((m) => m * (1 - sh)), ...mat.map((m) => m * sh)];
}
/** Probability of each rarity tier for one crystal of mineral `mid` at this heat and focus. */
export function tierProbs(s: SaveData, mid: number, trace: number, ctx: OddsCtx): number[] {
  const out = [0, 0, 0, 0, 0, 0];
  const hw = s.focus.habit >= 0 ? HABITS.map((h) => (h.id === s.focus.habit ? 1 : 0)) : norm(habitWeights(MINERALS[mid], ctx));
  const tw = colourProbs(s, trace, ctx);
  const nw = norm(toneWeights(ctx));
  for (let h = 0; h < HABITS.length; h++) {
    if (!hw[h]) continue;
    for (let k = 0; k < 5; k++) {
      if (!tw[k]) continue;
      for (let n = 0; n < 5; n++) out[crystal(crystalId(mid, h, tintOf(trace * 5 + k, n))).tier] += hw[h] * tw[k] * nw[n];
    }
  }
  return out;
}
/** Record a milestone the first time it is reached. */
function mark(s: SaveData, key: string, now = Date.now()) {
  if (!s.agg.ms[key]) s.agg.ms[key] = now;
}
export const CODEX_MILESTONES = [1, 10, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000, 2000000];
export const MINERAL_MILESTONES = [1, 10, 25, 50, 75, 100, 125];
export function recordMilestones(s: SaveData) {
  const d = derived(s);
  for (const m of CODEX_MILESTONES) if (d.codex >= m) mark(s, `codex:${m}`);
  for (const m of MINERAL_MILESTONES) if (d.minerals >= m) mark(s, `minerals:${m}`);
  for (let t = 0; t < 6; t++) if (d.tiers[t]) mark(s, `tier:${t}`);
  for (let v = 1; v < 8; v++) if (d.variantsOwned[v]) mark(s, `var:${v}`);
  const k = dayKey();
  s.agg.snap[k] = [d.codex, s.shards, s.xp, d.minerals];
}

export function newAgg(): Agg {
  return {
    tier: zeros(6), variant: zeros(8), heat: zeros(4), trace: zeros(8), habit: zeros(HABITS.length), tint: zeros(TINTS.length), family: zeros(11),
    hourWeek: zeros(168), days: {}, temper: [0, 0, 0], shardsIn: {}, shardsOut: {}, fusions: 0, bestCarats: 0, bestClarity: 0,
    forgeVar: zeros(8), expVar: zeros(8), expTier: zeros(6), since: zeros(4), dry: zeros(4), clarity: zeros(10), carats: zeros(8),
    batch: {}, outcome: zeros(6), oreSrc: zeros(3), ms: {}, snap: {}, buys: [],
  };
}

export function newSave(slot: number, name = "My Forge"): SaveData {
  const now = Date.now();
  const ores = zeros(ORES.length);
  ores[0] = ores[1] = ores[2] = 80;
  const traces = zeros(TRACES.length);
  traces[1] = 15;
  return {
    v: SAVE_VERSION, slot, name, seed: newUniverseSeed(), created: now, updated: now, playMs: 0,
    shards: 0, ores, oreMined: zeros(ORES.length), oreSpent: zeros(ORES.length), traces, traceSpent: zeros(TRACES.length),
    layers: 1, drills: [1, 0, 0, 0, 0, 0], lastTick: now, tapCount: 0,
    up: { crucible: 0, bellows: 0, attune: 0, resonator: 0, hammer: 0, cart: 0, polish: 0, kiln: 0, assay: 0 },
    own: {}, inv: {}, best: {}, cnt: {}, minerals: {}, recipes: {},
    items: { g_rough: 1, b_lucky: 1 }, boosts: {}, xp: 0, rankPaid: 1, title: "apprentice",
    daily: { last: "", streak: 0, total: 0 }, market: { day: "", bought: [] },
    commissions: { day: "", items: [], week: "", weekly: null },
    sets: {}, ach: {}, wish: [], favs: [], showcase: [], gallery: new Array(HALL_SIZE).fill(null), halls: 1,
    last: { a: 0, b: 0, trace: 0, heat: 1, batch: 1 }, focus: { habit: -1, tint: -1 }, kiln: { acc: 0, made: 0 },
    log: [], forgeLog: [], agg: newAgg(), sessions: [],
    settings: { sound: true, volume: 0.6, reducedMotion: false, quality: "auto", temper: "minigame", keepCopies: 5, autoKiln: true, compact: false, extras: "melt", music: false, musicVolume: 0.35 },
    counters: {
      forges: 0, crystals: 0, melted: 0, fused: 0, geodes: 0, marketBuys: 0, commissions: 0, perfectStreak: 0, bestPerfectStreak: 0,
      autoForges: 0, shiny: 0, shardsEarned: 0, shardsSpent: 0, taps: 0, offlineMs: 0,
    },
    tutorial: 0,
    x: newExtras(),
  };
}

// ---------- store ----------
export interface Toast {
  id: number;
  kind: "info" | "good" | "ach" | "warn" | "rank" | "variant" | "mineral";
  title: string;
  body?: string;
  tier?: number;
  variant?: number;
  /** Toasts with the same group merge into one, e.g. "3 halls levelled up". */
  group?: string;
  /** Title for a merged toast; {n} is replaced with the count. */
  groupTitle?: string;
  n?: number;
}
type Listener = () => void;
class Store {
  save: SaveData = newSave(0);
  rev = 0;
  loaded = false;
  readOnly = false;
  savedAt = 0;
  dirty = false;
  toasts: Toast[] = [];
  reveal: ForgeResult | null = null;
  away: AwayReport | null = null;
  private listeners = new Set<Listener>();
  private savedListeners = new Set<Listener>();
  /** For the save indicator only: fires after a save without re-rendering the whole game. */
  subscribeSaved = (l: Listener) => {
    this.savedListeners.add(l);
    return () => this.savedListeners.delete(l);
  };
  emitSaved() {
    for (const l of this.savedListeners) l();
  }
  toastListeners = new Set<(t: Omit<Toast, "id">) => void>();
  private toastId = 0;
  subscribe = (l: Listener) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
  emit(dirty = true) {
    this.rev++;
    if (dirty) {
      this.dirty = true;
      this.save.updated = Date.now();
    }
    for (const l of this.listeners) l();
  }
  private toastTimers = new Map<number, ReturnType<typeof setTimeout>>();
  toast(t: Omit<Toast, "id">) {
    const life = t.kind === "ach" || t.kind === "rank" || t.kind === "variant" || t.kind === "mineral" ? 5200 : 3400;
    const same = t.group ? this.toasts.find((x) => x.group === t.group) : undefined;
    let id: number;
    if (same) {
      id = same.id;
      const n = (same.n ?? 1) + 1;
      const merged = { ...same, n, title: (t.groupTitle ?? "{n} updates").replace("{n}", String(n)), body: t.kind === "rank" || t.kind === "ach" || !t.body ? t.title : `${t.title.replace(/!$/, "")} · ${t.body}`, tier: t.tier ?? same.tier, variant: t.variant ?? same.variant };
      this.toasts = [...this.toasts.filter((x) => x.id !== id), merged];
      clearTimeout(this.toastTimers.get(id));
    } else {
      id = ++this.toastId;
      this.toasts = [...this.toasts.slice(-2), { ...t, id, n: 1 }];
    }
    this.emitToasts();
    this.toastTimers.set(id, setTimeout(() => {
      this.toastTimers.delete(id);
      // a toast pushed out by newer ones is already gone, so there is nothing to redraw
      if (!this.toasts.some((x) => x.id === id)) return;
      this.toasts = this.toasts.filter((x) => x.id !== id);
      this.emitToasts();
    }, life));
    for (const l of this.toastListeners) l(t);
  }
  dismiss(id: number) {
    this.toasts = this.toasts.filter((x) => x.id !== id);
    this.emitToasts();
  }
  /** Toasts redraw only the toast stack, not every screen. */
  toastRev = 0;
  private toastSubs = new Set<Listener>();
  subscribeToasts = (l: Listener) => {
    this.toastSubs.add(l);
    return () => this.toastSubs.delete(l);
  };
  private emitToasts() {
    this.toastRev++;
    for (const l of this.toastSubs) l();
  }
}
export const store = new Store();

export function useGame(): SaveData {
  useSyncExternalStore(store.subscribe, () => store.rev);
  return store.save;
}
/** Changes only when the Codex itself changes (new crystals or variants, mutated forms, sweeps, sets), not on every crystal grown. */
export const codexRev = (s: SaveData) => `${colRev}|${mfRev}|${sweptCount(s)}|${Object.keys(s.sets).length}|${s.seed}`;
/**
 * A number that follows `key` but changes at most once every `ms`, for heavy stats that would otherwise
 * be recounted on every crystal grown. The last change always shows (a timer catches it up).
 */
export function useSlowKey(key: unknown, ms = 2000): number {
  const ref = useRef({ key, at: 0, out: 0, pending: false });
  const [, force] = useState(0);
  const now = Date.now();
  const r = ref.current;
  if (key !== r.key) {
    if (now - r.at >= ms) { r.key = key; r.at = now; r.out++; r.pending = false; }
    else r.pending = true;
  }
  useEffect(() => {
    if (!r.pending) return;
    const id = setTimeout(() => force((n) => n + 1), Math.max(50, ms - (Date.now() - r.at)));
    return () => clearTimeout(id);
  });
  return r.out;
}
export function useStoreRev(): number {
  return useSyncExternalStore(store.subscribe, () => store.rev);
}
export function guard(): boolean {
  if (store.readOnly) {
    store.toast({ kind: "warn", title: "Read-only", body: "Crystal Forge is open in another tab. Use it there, or take over here." });
    return false;
  }
  return true;
}

// ---------- derived numbers (memoised per revision) ----------
export interface Derived {
  codex: number;
  tiers: number[]; // owned entries per tier
  variantsOwned: number[]; // entries owning each variant
  perMineral: number[]; // owned entries per mineral (a swept plain block counts as all 8,000)
  rawPerMineral: number[]; // crystals actually found per mineral, sweeps aside
  minerals: number;
  shiny: number;
  rainbow: number;
  copies: number;
  setsDone: number;
  setsClaimable: number;
}
let colRev = 0;
/** Bumped whenever a new mutated form is recorded, so mutation stats only recount when something changed. */
let mfRev = 0;
export const bumpMf = () => mfRev++;
/** Call whenever the collection (owned crystals, copies or sets) changes. */
export const bumpCol = () => colRev++;
let invRev = 0;
let dRev = -1, dInv = -1, dSets = -1, dSw = -1;
let dSave: SaveData | null = null, dOwn: unknown = null;
let dCore: Omit<Derived, "copies"> | null = null;
let dCopies = 0;
let dCache: Derived | null = null;
let dNormalIn: number[] = [];
/**
 * A crystal's variant mask went from `before` to `after`. Updates the cached Codex numbers in place
 * (a forge in a big collection would otherwise recount every crystal you own).
 */
function noteOwn(s: SaveData, id: number, before: number, after: number) {
  if (before === after) return;
  const ok = dCore && dRev === colRev && dSave === s && dOwn === s.own && dSw === sweptCount(s) && dSets === Object.keys(s.sets).length;
  if (!ok) { colRev++; return; }
  const c = dCore!;
  const m = Math.floor(id / PER_MINERAL), swept = sweptArr(s)[m * BLOCKS] === 1;
  const tiers = [...c.tiers], vo = [...c.variantsOwned], pm = [...c.perMineral], raw = [...c.rawPerMineral];
  let codex = c.codex;
  if (!before) {
    raw[m]++;
    if (!swept) { codex++; tiers[tierOfId(id)]++; pm[m]++; }
    ownIndexAdd(s.own, id);
  }
  for (let v = 0; v < 8; v++) {
    if (!(after & (1 << v)) || before & (1 << v)) continue;
    if (v === 0 && swept) dNormalIn[m]++; // already counted as charted by the sweep
    else vo[v]++;
  }
  let setsDone = 0, setsClaimable = 0;
  pinOwnIndex(s.own, false);
  try {
    for (const st of SETS) {
      if (s.sets[st.id]) setsDone++;
      else if (setProgress(st, s.own) >= st.need) setsClaimable++;
    }
  } finally { unpinOwnIndex(); }
  dCore = { ...c, codex, tiers, variantsOwned: vo, perMineral: pm, rawPerMineral: raw, shiny: vo[4] + vo[5] + vo[6] + vo[7], rainbow: vo[3] + vo[7], setsDone, setsClaimable };
  dCache = null;
}
/**
 * Codex numbers worked out from the collection. The heavy pass over every owned crystal only runs when
 * the Codex itself changes (a new crystal or variant, a sweep, a set): growing another copy of something
 * you already have only recounts copies.
 */
export function derived(s: SaveData = store.save): Derived {
  const nSets = Object.keys(s.sets).length;
  const nSw = sweptCount(s);
  const coreOk = dCore && dRev === colRev && dSave === s && dOwn === s.own && dSets === nSets && dSw === nSw;
  if (coreOk && dInv === invRev && dCache) return dCache;
  if (coreOk && dInv === invRev && !dCache) { dCache = { ...dCore!, copies: dCopies }; return dCache; }
  if (!coreOk) {
    const tiers = zeros(6), vo = zeros(8), pm = zeros(MINERALS.length), raw = zeros(MINERALS.length), normalIn = zeros(MINERALS.length);
    const sw = sweptArr(s);
    let codex = 0;
    for (const k in s.own) {
      const id = +k;
      const mask = s.own[id];
      if (!mask) continue;
      const m = Math.floor(id / PER_MINERAL);
      raw[m]++;
      for (let v = 0; v < 8; v++) if (mask & (1 << v)) vo[v]++;
      if (mask & 1) normalIn[m]++;
      if (sw[m * BLOCKS]) continue; // counted as a whole block below
      codex++;
      tiers[tierOfId(id)]++;
      pm[m]++;
    }
    for (let m = 0; m < MINERALS.length; m++) {
      if (!sw[m * BLOCKS]) continue;
      codex += BLOCK_SIZE; pm[m] = BLOCK_SIZE;
      vo[0] += BLOCK_SIZE - normalIn[m]; // a swept block charts the Normal form of every crystal
      const mt = mineralTiers(m);
      for (let t = 0; t < 6; t++) tiers[t] += mt[t];
    }
    const minerals = Object.keys(s.minerals).length;
    let setsDone = 0, setsClaimable = 0;
    pinOwnIndex(s.own);
    try {
      for (const st of SETS) {
        if (s.sets[st.id]) setsDone++;
        else if (setProgress(st, s.own) >= st.need) setsClaimable++;
      }
    } finally { unpinOwnIndex(); }
    dCore = { codex, tiers, variantsOwned: vo, perMineral: pm, rawPerMineral: raw, minerals, shiny: vo[4] + vo[5] + vo[6] + vo[7], rainbow: vo[3] + vo[7], setsDone, setsClaimable };
    dNormalIn = normalIn;
    dRev = colRev; dSets = nSets; dSave = s; dOwn = s.own; dSw = nSw;
  }
  if (dInv !== invRev || !coreOk) {
    let copies = 0;
    for (const k in s.inv) for (const n of s.inv[+k]) copies += n;
    dCopies = copies; dInv = invRev;
  }
  dCache = { ...dCore!, copies: dCopies };
  return dCache;
}
export const codexCount = (s: SaveData) => derived(s).codex;
/** Each crystal can be found plain or with any one of the mutations: 51 forms per crystal. */
export const FORM_MULT = MUT_COUNT + 1;
/** Every form there is to find in a mine: 2,000,000 crystals × 51 = 102,000,000. */
export const ALL_FORMS = CODEX_SIZE * FORM_MULT;
/** Mutated forms found (distinct crystal × mutation), split the same ways as the Codex. */
export interface MutIndex { total: number; mineral: number[]; habit: number[]; tint: number[]; tier: number[]; family: number[]; /** crystals actually found per mineral × mutation (mineral × 50 + mutation), sweeps aside */ raw: Int32Array }
let miKey = "", miRef: unknown = null, miVal: MutIndex | null = null;
export function mutIndex(s: SaveData): MutIndex {
  const mf = s.x?.mf ?? {};
  const key = `${mfRev}|${s.seed}|${sweptCount(s)}`;
  if (key === miKey && miRef === mf && miVal) return miVal;
  const o: MutIndex = { total: 0, mineral: new Array(MINERALS.length).fill(0), habit: new Array(HABITS.length).fill(0), tint: new Array(TINTS.length).fill(0), tier: new Array(TIERS.length).fill(0), family: new Array(FAMILIES.length).fill(0), raw: new Int32Array(MINERALS.length * MUT_COUNT) };
  const sw = sweptArr(s);
  for (const k in mf) {
    const list = mf[+k];
    if (!list?.length) continue;
    const id = +k, m = Math.floor(id / PER_MINERAL), r = id % PER_MINERAL;
    const seen = new Set<number>();
    for (const c of list) {
      const mu = Math.floor(c / 8);
      if (seen.has(mu) || seen.has(-1 - mu)) continue;
      o.raw[m * MUT_COUNT + mu]++;
      seen.add(sw[m * BLOCKS + mu + 1] ? -1 - mu : mu); // swept blocks are counted whole below
    }
    let n = 0;
    for (const mu of seen) if (mu >= 0) n++;
    if (!n) continue;
    o.total += n; o.mineral[m] += n; o.habit[Math.floor(r / TINTS.length)] += n; o.tint[r % TINTS.length] += n;
    o.tier[tierOfId(id)] += n; o.family[MINERALS[m].family] += n;
  }
  for (let m = 0; m < MINERALS.length; m++) {
    let nb = 0;
    for (let b = 1; b < BLOCKS; b++) if (sw[m * BLOCKS + b]) nb++;
    if (!nb) continue;
    const add = nb * BLOCK_SIZE;
    o.total += add; o.mineral[m] += add; o.family[MINERALS[m].family] += add;
    for (let h = 0; h < HABITS.length; h++) o.habit[h] += nb * TINTS.length;
    for (let t = 0; t < TINTS.length; t++) o.tint[t] += nb * HABITS.length;
    const mt = mineralTiers(m);
    for (let t = 0; t < 6; t++) o.tier[t] += nb * mt[t];
  }
  miKey = key; miRef = mf; miVal = o;
  return o;
}
/** Distinct mutated forms found (crystal × mutation). */
export const mutatedCount = (s: SaveData) => mutIndex(s).total;
/** Codex forms of each mutation in this mine: crystals found with it, plus whole swept blocks. */
let mfKey = "", mfRef: unknown = null, mfVal: number[] = [];
export function mutFormsBy(s: SaveData): number[] {
  const key = `${mfRev}|${s.seed}|${sweptCount(s)}`;
  if (key === mfKey && mfRef === s.x.mf) return mfVal;
  const out = new Array(MUT_COUNT).fill(0);
  const sw = sweptArr(s);
  for (const k in s.x.mf) {
    const m = Math.floor(+k / PER_MINERAL), seen = new Set<number>();
    for (const c of s.x.mf[+k]) seen.add(Math.floor(c / 8));
    for (const mu of seen) if (mu < MUT_COUNT && !sw[m * BLOCKS + mu + 1]) out[mu]++;
  }
  for (const k in s.x.swept) for (const b of s.x.swept[+k]) if (b > 0 && b <= MUT_COUNT) out[b - 1] += BLOCK_SIZE;
  mfKey = key; mfRef = s.x.mf; mfVal = out;
  return out;
}

// ---------- small helpers ----------
export const dayKey = (t = Date.now()) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export const weekKey = (t = Date.now()) => {
  const d = new Date(t);
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  return dayKey(d.getTime());
};
export const give = (s: SaveData, id: string, n = 1) => (s.items[id] = (s.items[id] ?? 0) + n);
export const take = (s: SaveData, id: string, n = 1) => {
  if ((s.items[id] ?? 0) < n) return false;
  s.items[id] -= n;
  if (!s.items[id]) delete s.items[id];
  return true;
};
function dayAgg(s: SaveData) {
  const k = dayKey();
  const d = (s.agg.days[k] ??= [0, 0, 0, 0, 0, 0]);
  while (d.length < 6) d.push(0);
  return d;
}
export function addShards(s: SaveData, n: number, src: string) {
  if (!n) return;
  if (n > 0) n *= bonuses(s).shards;
  n = Math.round(n);
  s.shards += n;
  if (n > 0) {
    s.counters.shardsEarned += n;
    s.agg.shardsIn[src] = (s.agg.shardsIn[src] ?? 0) + n;
    dayAgg(s)[3] += n;
    const sess = s.sessions[s.sessions.length - 1];
    if (sess) sess.shards += n;
  } else {
    s.counters.shardsSpent -= n;
    s.agg.shardsOut[src] = (s.agg.shardsOut[src] ?? 0) - n;
  }
}
function grantItems(s: SaveData, items?: Record<string, number>) {
  if (!items) return;
  for (const [k, n] of Object.entries(items)) give(s, k, n);
}
export function itemsLabel(items?: Record<string, number>) {
  if (!items) return "";
  return Object.entries(items).map(([k, n]) => `${n > 1 ? n + "× " : ""}${ITEM_BY_ID[k]?.name ?? k}`).join(", ");
}

export function addXp(s: SaveData, n: number) {
  s.xp += Math.round(n);
  payRanks(s);
}
export function payRanks(s: SaveData) {
  const r = rankOf(s.xp).rank;
  while (s.rankPaid < r) {
    s.rankPaid++;
    const rw = rankReward(s.rankPaid);
    addShards(s, rw.shards, "rank");
    grantItems(s, rw.items);
    store.toast({ kind: "rank", title: `Rank ${s.rankPaid}`, body: `+${rw.shards.toLocaleString()} shards, ${itemsLabel(rw.items)}` });
  }
}

// ---------- odds ----------
const HABIT_W = [10, 4, 1.7, 0.6];
const TINT_W = [10, 5, 2, 0.8];
const TONE_W = [10, 6, 3, 2.2, 0.9];
const HEAT_K = [0.7, 1, 1.4, 1.9];
const SYS_BIAS: Record<string, Partial<Record<string, number>>> = {
  cubic: { trapezo: 3, skeletal: 2, column: 0.4, spindle: 0.4, obelisk: 0.5, cube: 4, octa: 3, dodeca: 2.5, hopper: 3, prism: 0.4, point: 0.4, double: 0.5, needles: 0.4, blades: 0.4, phantom: 0.6, cathedral: 0.5 },
  hexagonal: { column: 1.8, barrel: 2, bipyramid: 1.5, tower: 1.5, prism: 1.8, point: 1.4, double: 1.4, sceptre: 1.6, phantom: 1.4, cathedral: 1.5, cube: 0.25, octa: 0.3, dodeca: 0.3, hopper: 0.4 },
  trigonal: { rhombo: 3, scaleno: 2.5, spindle: 1.4, prism: 1.8, point: 1.6, cluster: 1.4, double: 1.4, sceptre: 1.6, phantom: 1.5, cathedral: 1.5, cube: 0.25, octa: 0.3, dodeca: 0.3 },
  tetragonal: { bipyramid: 2.2, obelisk: 1.8, pyramid: 1.6, double: 1.8, prism: 1.4, octa: 1.6, twin: 1.4, cube: 0.6 },
  orthorhombic: { plates: 2, fan: 1.8, rosette: 1.8, fishtail: 1.6, blades: 2.5, tablet: 2.2, needles: 1.6, twin: 1.4, cube: 0.3, dodeca: 0.3 },
  monoclinic: { fishtail: 2.2, japan: 1.6, fan: 1.6, blades: 2, tablet: 2, twin: 2, needles: 1.4, cube: 0.3, octa: 0.4 },
  triclinic: { plates: 1.8, rosette: 1.4, tablet: 2, blades: 2, twin: 1.5, cube: 0.3, octa: 0.4 },
  amorphous: { stalactite: 3, radiating: 1.5, trapezo: 0.2, rhombo: 0.15, botryoid: 5, geode: 2.5, druze: 1.5, cube: 0.15, octa: 0.15, dodeca: 0.15, hopper: 0.15, needles: 0.3, blades: 0.3 },
};
/** Multiplier from an active potion of this kind (1 when none). */
export const potionMult = (s: SaveData, kind: PotionKind) => { const p = s.x.potions[kind]; return p ? STRENGTHS[p.lvl].mult : 1; };
const potionK = (s: SaveData, kind: PotionKind) => { const p = s.x.potions[kind]; return p ? STRENGTHS[p.lvl].k : 1; };
export interface OddsCtx {
  heat: number;
  attune: number;
  heatBoost: boolean;
  /** extra rare-shape and rare-colour factors from potions */
  shapeK?: number;
  colourK?: number;
}
export const oddsCtx = (s: SaveData, heat: number): OddsCtx => ({ heat, attune: s.up.attune + bonuses(s).attune, heatBoost: !!s.boosts.b_heat, shapeK: potionK(s, "shape"), colourK: potionK(s, "colour") });
const rareK = (c: OddsCtx) => HEAT_K[c.heat] * (1 + c.attune * 0.12) * (c.heatBoost ? 1.6 : 1);
export function habitWeights(m: Mineral, c: OddsCtx): number[] {
  const k = rareK(c) * (c.shapeK ?? 1);
  const bias = SYS_BIAS[m.system] ?? {};
  return HABITS.map((h) => HABIT_W[h.rar] * Math.pow(k, h.rar) * (bias[h.kind] ?? 1));
}
/** Weights of the 5 colours of a trace element. */
export function tintWeights(trace: number, c: OddsCtx): number[] {
  const k = rareK(c) * (c.colourK ?? 1);
  return COLOURS.filter((t) => t.trace === trace).map((t) => TINT_W[t.rar] * Math.pow(k, t.rar));
}
/** Weights of the 5 tones (Pure, Pale, Dusky, Misty, Vivid). Heat makes the rarer tones likelier. */
export function toneWeights(c: OddsCtx): number[] {
  const k = rareK(c) * (c.colourK ?? 1);
  return TONES.map((t) => TONE_W[t.id] * Math.pow(k, t.rar));
}
/** Probability of each of the trace's 5 colours, with the Colour Lens applied. */
export function colourProbs(s: SaveData, trace: number, ctx: OddsCtx): number[] {
  if (s.focus.tint >= 0 && Math.floor(s.focus.tint / 5) === trace) return [0, 1, 2, 3, 4].map((k) => (trace * 5 + k === s.focus.tint ? 1 : 0));
  return norm(tintWeights(trace, ctx));
}
/** Roll a tint (colour and tone) for a trace element. */
export function rollTint(rng: Rng, trace: number, ctx: OddsCtx, focus = -1): number {
  const colour = focus >= 0 && Math.floor(focus / 5) === trace ? focus : trace * 5 + rng.weighted([0, 1, 2, 3, 4], (k: number) => tintWeights(trace, ctx)[k]);
  const tone = rng.weighted([0, 1, 2, 3, 4], (k: number) => toneWeights(ctx)[k]);
  return tintOf(colour, tone);
}
const norm = (w: number[]) => {
  const t = w.reduce((a, b) => a + b, 0);
  return w.map((x) => x / t);
};
/** Probability that one crystal from this recipe is exactly `id` (ignoring wild fusions). */
export function crystalOdds(s: SaveData, r: Recipe, id: number): number {
  const { m, h, t } = decode(id);
  if (recipeOf(r.a, r.b, !!r.deep) !== m) return 0;
  if (Math.floor(t / 25) !== r.trace) return 0;
  const c = oddsCtx(s, r.heat);
  const ph = s.focus.habit >= 0 ? (s.focus.habit === h ? 1 : 0) : norm(habitWeights(MINERALS[m], c))[h];
  const pt = colourProbs(s, r.trace, c)[Math.floor(t / 5) % 5] * norm(toneWeights(c))[t % 5];
  return ph * pt;
}
/** Chance the next crystal from this recipe is one you don't own yet. Same maths as summing crystalOdds over every
 *  crystal of the recipe, but the shape, colour and tone odds are worked out once instead of a thousand times. */
export function newCrystalChance(s: SaveData, r: Recipe): number {
  const m = recipeOf(r.a, r.b, !!r.deep);
  const c = oddsCtx(s, r.heat);
  const hp = s.focus.habit >= 0 ? HABITS.map((_, h) => (h === s.focus.habit ? 1 : 0)) : norm(habitWeights(MINERALS[m], c));
  const cp = colourProbs(s, r.trace, c);
  const np = norm(toneWeights(c));
  let p = 0;
  for (let h = 0; h < HABITS.length; h++) {
    if (!hp[h]) continue;
    for (let t = 0; t < 25; t++) if (!s.own[crystalId(m, h, r.trace * 25 + t)]) p += hp[h] * cp[Math.floor(t / 5) % 5] * np[t % 5];
  }
  return p;
}
// ---------- rarity: "1 in N" ----------
// Standard odds: a fresh forge with no upgrades, potions or focus tools, at Warm heat, growing the crystal's own recipe.
let baseSave: SaveData | null = null;
const baseOddsCache = new Map<number, { hp: number[]; cp: number[]; np: number[] }>();
/** Chance that one crystal grown from this crystal's recipe is this exact crystal, at standard odds. */
export function crystalBaseOdds(id: number): number {
  const { m, h, t } = decode(id);
  const trace = Math.floor(t / 25);
  const key = m * 16 + trace;
  let c = baseOddsCache.get(key);
  if (!c) {
    baseSave ??= newSave(0);
    const ctx = oddsCtx(baseSave, 1);
    c = { hp: norm(habitWeights(MINERALS[m], ctx)), cp: colourProbs(baseSave, trace, ctx), np: norm(toneWeights(ctx)) };
    baseOddsCache.set(key, c);
  }
  return c.hp[h] * c.cp[Math.floor(t / 5) % 5] * c.np[t % 5];
}
const MUT_W_SUM = MUTATIONS.filter((m) => !m.only).reduce((a, m) => a + MUT_TIER_W[m.tier], 0);
/** Chance a grown crystal carries this mutation (−1 = no mutation), at standard odds. */
export function mutationBaseOdds(mut: number): number {
  if (mut < 0) return 1 - MUT_BASE;
  const m = MUTATIONS[mut];
  const w = MUT_TIER_W[m.tier] * (m.only ? 6 : 1);
  return MUT_BASE * (w / (MUT_W_SUM + (m.only ? w : 0)));
}
/** How rare a crystal form is: about 1 in this many crystals grown from its recipe. */
export function oneIn(id: number, v = 0, mut = -1): number {
  const p = crystalBaseOdds(id) * (1 / VARIANTS[v].odds) * (mut >= 0 ? mutationBaseOdds(mut) : 1);
  return p > 0 ? Math.round(1 / p) : Infinity;
}
/** Named bands for "1 in N", so a number reads at a glance. */
export const RARITY_BANDS = [
  { name: "Everyday", max: 500, color: "#a7b0bf" },
  { name: "Scarce", max: 5_000, color: "#6fd39c" },
  { name: "Elusive", max: 50_000, color: "#5aa9ff" },
  { name: "Very elusive", max: 1_000_000, color: "#b98cff" },
  { name: "Exceptional", max: 50_000_000, color: "#ffc451" },
  { name: "Fabled", max: 5_000_000_000, color: "#ff8a4a" },
  { name: "Impossible", max: Infinity, color: "#ff4a7a" },
];
export const rarityBand = (n: number) => RARITY_BANDS.findIndex((b) => n <= b.max);

export function luckOf(s: SaveData): Luck {
  const ev = eventOf().key;
  return {
    variant: (1 + s.up.resonator * 0.1) * (s.boosts.b_lucky ? 2 : 1) * bonuses(s).variant * (ev === "variant" ? 1.5 : 1) * potionMult(s, "luck"),
    shiny: (1 + s.up.resonator * 0.05) * potionMult(s, "shiny"),
    gold: (ev === "gold" ? 2 : 1) * potionMult(s, "gold"),
    silver: potionMult(s, "silver"),
    rainbow: potionMult(s, "rainbow"),
  };
}
export const wildFusionChance = (s: SaveData, r: Recipe, temper: number) =>
  r.heat === 3 && r.a !== r.b && r.a !== STARSTONE && r.b !== STARSTONE ? 0.003 + 0.006 * temper + s.up.attune * 0.0004 : 0;

// ---------- recipe cost ----------
export function recipeCost(r: Recipe): { ores: Record<number, number>; trace: number } {
  const per = HEATS[r.heat].cost * r.batch * (r.deep ? 2 : 1);
  const ores: Record<number, number> = {};
  ores[r.a] = (ores[r.a] ?? 0) + per;
  ores[r.b] = (ores[r.b] ?? 0) + per;
  return { ores, trace: r.trace ? r.batch : 0 };
}
export function canAfford(s: SaveData, r: Recipe): string | null {
  if (ORES[r.a].layer >= s.layers || ORES[r.b].layer >= s.layers) return "That ore's layer isn't open yet.";
  if (r.heat >= heatsOpen(s.up.bellows)) return "Upgrade the Bellows for that heat.";
  if (r.batch > BATCH[s.up.crucible]) return "Your crucible isn't that big yet.";
  if (r.deep && !deepOpen(s)) return `The Deep Press opens at rank ${DEEP_RANK}.`;
  const c = recipeCost(r);
  for (const [o, n] of Object.entries(c.ores)) if (s.ores[+o] < n) return `Not enough ${ORES[+o].name}.`;
  if (c.trace && s.traces[r.trace] < c.trace) return `Not enough ${TRACES[r.trace].name}.`;
  return null;
}
/** Largest batch you can afford right now (at most the crucible size). */
/** The Deep Press forges the high-pressure sister of each mineral, for twice the ore. */
export const DEEP_RANK = 6;
export const deepOpen = (s: SaveData) => rankOf(s.xp).rank >= DEEP_RANK || Object.keys(s.minerals).some((k) => +k >= 125);
export function maxBatch(s: SaveData, r: Omit<Recipe, "batch">): number {
  const cap = BATCH[s.up.crucible];
  const per = HEATS[r.heat].cost * (r.a === r.b ? 2 : 1) * (r.deep ? 2 : 1);
  let n = Math.min(cap, Math.floor(s.ores[r.a] / per), Math.floor(s.ores[r.b] / per));
  if (r.trace) n = Math.min(n, s.traces[r.trace]);
  return Math.max(0, n);
}

// ---------- forging ----------
let forgeSeq = 0;
export const meltValue = (s: SaveData, id: number, v: number) => Math.max(1, Math.round(TIERS[crystal(id).tier].shards * 0.5 * (1 + s.up.polish * 0.15) * VARIANT_VALUE[v] * bonuses(s).melt));
export const newValue = (id: number, v: number) => Math.round(TIERS[crystal(id).tier].shards * 2 * VARIANT_VALUE[v] * (eventOf().key === "newshards" ? 2 : 1) * bonuses(store.save).newShard);

/** Locked copies are never melted, fused, brewed, traded, cut, fed or handed over. */
export const isLocked = (s: SaveData, id: number, v: number) => (((s.x.locked[id] ?? 0) >> v) & 1) === 1;
export const specKey = (sp: MutSpec) => `${sp[0]}:${sp[1]}:${sp[3]}:${sp[6]}`;
export const isSpecLocked = (s: SaveData, sp: MutSpec) => !!s.x.lockedSpecs[specKey(sp)];
export function setLock(id: number, v: number, on: boolean) {
  const s = store.save;
  const m = (s.x.locked[id] ?? 0) & ~(1 << v);
  if (on || m) s.x.locked[id] = m | (on ? 1 << v : 0);
  else delete s.x.locked[id];
  colRev++;
  store.dirty = true;
  store.emit();
}
export function setSpecLock(sp: MutSpec, on: boolean) {
  const s = store.save;
  if (on) s.x.lockedSpecs[specKey(sp)] = 1;
  else delete s.x.lockedSpecs[specKey(sp)];
  colRev++;
  store.dirty = true;
  store.emit();
}

export function addCopy(s: SaveData, id: number, v: number, n = 1) {
  // a plain add keeps the cached copy count right; n = 0 means "copies changed elsewhere", so recount
  const keep = n !== 0 && dInv === invRev && dSave === s;
  invRev++;
  if (keep) { dCopies += n; dInv = invRev; dCache = null; }
  const inv = (s.inv[id] ??= zeros(8));
  inv[v] += n;
  if (!inv.some((x) => x > 0)) delete s.inv[id];
}

/** Grow the crystals for a recipe. `temper` is 0..1 from the minigame (0.6 for quick or auto forges). */
export function forge(r: Recipe, temper: number, auto = false): ForgeResult | null {
  if (!guard()) return null;
  const s = store.save;
  const err = canAfford(s, r);
  if (err) {
    if (!auto) store.toast({ kind: "warn", title: "Can't forge", body: err });
    return null;
  }
  const res = forgeCore(s, r, temper, auto);
  if (!auto) store.reveal = res;
  afterChange(s);
  store.emit();
  return res;
}

function forgeCore(s: SaveData, r: Recipe, temper: number, auto: boolean): ForgeResult {
  const now = Date.now();
  const cost = recipeCost(r);
  for (const [o, n] of Object.entries(cost.ores)) {
    s.ores[+o] -= n;
    s.oreSpent[+o] += n;
  }
  if (cost.trace) {
    s.traces[r.trace] -= cost.trace;
    s.traceSpent[r.trace] += cost.trace;
  }
  const rng = new Rng(hash32(s.seed, "forge", s.counters.forges, now, Math.random() * 1e9));
  const ctx = oddsCtx(s, r.heat);
  const L = luckOf(s);
  const baseMineral = recipeOf(r.a, r.b, !!r.deep);
  const n = r.batch + (s.boosts.b_twin ? 1 : 0);
  const batchId = ++forgeSeq + s.counters.forges;
  const finds: Find[] = [];
  let newMineral: number | null = null;
  let shards = 0;
  let xp = 0;
  const pk = pairKey(r.a, r.b);
  s.recipes[pk] = (s.recipes[pk] ?? 0) + 1;
  const wild = wildFusionChance(s, r, temper);
  const cotd = ensureCotd(s);
  const vp = variantProbs(L);
  const tp = tierProbs(s, baseMineral, r.trace, ctx);
  for (let v = 0; v < 8; v++) s.agg.expVar[v] += vp[v] * n;
  for (let t = 0; t < 6; t++) s.agg.expTier[t] += tp[t] * n;
  s.agg.batch[r.batch] = (s.agg.batch[r.batch] ?? 0) + 1;
  let varFound = 0;
  for (let i = 0; i < n; i++) {
    let mid = baseMineral;
    let fusion = false;
    if (wild && rng.chance(wild)) {
      mid = FUSION_IDS[rng.int(0, 3)] + (r.deep ? 125 : 0);
      fusion = true;
      s.agg.fusions++;
    }
    const m = MINERALS[mid];
    const habit = s.focus.habit >= 0 ? s.focus.habit : rng.weighted(HABITS, (h: Habit) => habitWeights(m, ctx)[h.id]).id;
    const tint = rollTint(rng, r.trace, ctx, s.focus.tint);
    let id = crystalId(mid, habit, tint);
    // today's featured crystal pulls matching forges towards it
    if (cotd.id >= 0 && !fusion && crystal(cotd.id).mineral.id === mid && crystal(cotd.id).tint.trace === r.trace && rng.chance(COTD_PULL)) id = cotd.id;
    const variant = rollVariant(rng, L);
    const clarity = Math.max(5, Math.min(100, Math.round(35 + temper * 45 + rng.range(-8, 20))));
    const carats = Math.round(Math.max(0.2, (0.6 + r.heat * 0.5) * Math.exp(rng.normal() * 0.45) * (1 + temper * 0.4)) * 100);
    const salt = rng.int(1, 9999);
    const mut = rollMutation(s, rng, "forge");
    const f = commitCrystal(s, id, variant, clarity, carats, salt, r.heat, batchId, now, mut);
    f.fusion = fusion;
    if (id === cotd.id && !cotd.found) {
      cotd.found = true;
      s.x.cotdFound++;
      const bonus = 150 * (1 + crystal(id).tier) * (1 + crystal(id).tier);
      f.shards += bonus;
      store.toast({ kind: "variant", title: "Crystal of the Day!", body: `${crystal(id).name} · +${bonus} shards`, tier: crystal(id).tier });
    }
    if (!s.minerals[mid]) {
      s.minerals[mid] = now;
      newMineral = mid;
      xp += XP.newMineral;
      store.toast({ kind: "mineral", title: `New mineral: ${m.name}`, body: m.blurb, tier: Math.min(5, m.rar), group: "mineral", groupTitle: "{n} new minerals" });
      progress(s, "mineral", 1);
    }
    shards += f.shards;
    xp += XP.crystal + (f.outcome === 0 ? XP.newEntry + XP.tier[crystal(id).tier] : 0) + (f.outcome <= 1 && variant ? XP.variant[variant] : 0);
    finds.push(f);
    // aggregates
    const d = crystal(id);
    s.agg.tier[d.tier]++;
    s.agg.variant[variant]++;
    s.agg.forgeVar[variant]++;
    if (variant) varFound++;
    const mat = variant & 3;
    const hit = [mat >= 1, mat >= 2, mat === 3, variant >= 4];
    for (let j = 0; j < 4; j++) {
      if (hit[j]) s.agg.since[j] = 0;
      else s.agg.dry[j] = Math.max(s.agg.dry[j], ++s.agg.since[j]);
    }
    s.agg.trace[r.trace]++;
    s.agg.habit[habit]++;
    s.agg.tint[tint]++;
    s.agg.family[m.family]++;
    const dt = new Date(now);
    s.agg.hourWeek[((dt.getDay() + 6) % 7) * 24 + dt.getHours()]++;
    if (variant >= 4) s.counters.shiny++;
    if (variant && f.outcome <= 2) store.toast({ kind: "variant", title: `${["", "Silver", "Gold", "Rainbow", "Shiny", "Shiny Silver", "Shiny Gold", "Shiny Rainbow"][variant]}!`, body: d.name, variant, group: "variant", groupTitle: "{n} special finds" });
    progress(s, "forge", 1);
    progress(s, "trace", 1, r.trace);
    progress(s, "habit", 1, habit);
    progress(s, "tier", 1, d.tier);
    progress(s, "family", 1, m.family);
    if (f.outcome === 0) progress(s, "new", 1);
    if (variant & 3) progress(s, "variant", 1);
  }
  s.agg.heat[r.heat]++;
  s.counters.forges++;
  s.counters.crystals += n;
  if (auto) s.counters.autoForges++;
  progress(s, "heat", 1, r.heat);
  const da = dayAgg(s);
  da[0]++;
  da[1] += n;
  da[2] += finds.filter((f) => f.outcome === 0).length;
  da[4] += varFound;
  const sess = s.sessions[s.sessions.length - 1];
  if (sess) {
    sess.forges++;
    sess.crystals += n;
    sess.newEntries += finds.filter((f) => f.outcome === 0).length;
  }
  s.forgeLog.push([now, r.a, r.b, r.trace, r.heat, r.batch, Math.round(temper * 100), auto ? 1 : 0]);
  if (s.forgeLog.length > 2000) s.forgeLog.splice(0, s.forgeLog.length - 2000);
  afterForge(s, rng, n);
  // boosts
  for (const b of ["b_lucky", "b_heat", "b_twin"]) if (s.boosts[b]) { s.boosts[b]--; if (!s.boosts[b]) delete s.boosts[b]; }
  logPotions(s, finds, L, ctx, baseMineral, r.trace);
  tickPotions(s);
  if (!auto) s.focus = { habit: -1, tint: -1 };
  s.last = { ...r };
  addShards(s, shards, "forge");
  addXp(s, xp);
  return { id: batchId, at: now, recipe: { ...r }, temper, finds, newMineral, shards, xp, auto };
}

/** One forge used up: every active potion has one forge less. */
export function tickPotions(s: SaveData) {
  for (const k in s.x.potions) {
    const p = s.x.potions[k];
    if (--p.left <= 0) {
      delete s.x.potions[k];
      store.toast({ kind: "info", title: `${STRENGTHS[p.lvl].name} ${POTION_BY_KIND[k as PotionKind].name} wore off` });
    }
  }
}

/** Record one crystal: Codex, copies, best specimen, auto-melt, log. */
export function commitCrystal(s: SaveData, id: number, v: number, clarity: number, carats: number, salt: number, heat: number, batchId: number, now: number, mut = -1): Find {
  const mask = s.own[id] ?? 0;
  const isNew = !mask;
  const newVar = !(mask & (1 << v));
  s.own[id] = mask | (1 << v);
  noteOwn(s, id, mask, s.own[id]);
  s.cnt[id] = (s.cnt[id] ?? 0) + 1;
  (s.x.fc[id] ?? (s.x.fc[id] = [0, 0, 0, 0, 0, 0, 0, 0]))[v]++;
  let outcome = isNew ? 0 : newVar ? 1 : 2;
  let shards = 0;
  if (isNew) {
    shards += newValue(id, v);
    s.x.first[id] = now;
  } else if (newVar) shards += Math.round(newValue(id, v) / 2);
  const held = s.inv[id]?.[v] ?? 0;
  if (mut >= 0) {
    // mutated crystals are kept as specimens of their own
    keepMutation(s, mut, id, v, clarity, carats, salt);
    outcome = outcome === 2 ? 5 : outcome;
  } else if (v === 0 && held >= s.settings.keepCopies && !isLocked(s, id, 0)) {
    outcome = outcome === 2 ? 3 : outcome;
    shards += meltValue(s, id, 0);
    s.counters.melted++;
    progress(s, "melt", 1);
  } else addCopy(s, id, v, 1);
  const b = s.best[id];
  const score = (c: number, k: number, vv: number) => vv * 1000 + c + k / 100;
  const best = !b || score(clarity, carats, v) > score(b[0], b[1], b[3]);
  if (best) s.best[id] = [clarity, carats, salt, v, now];
  if (carats > s.agg.bestCarats) s.agg.bestCarats = carats;
  if (clarity > s.agg.bestClarity) s.agg.bestClarity = clarity;
  s.agg.clarity[Math.min(9, Math.floor((clarity - 1) / 10))]++;
  s.agg.carats[caratBucket(carats)]++;
  s.agg.outcome[outcome]++;
  s.log.push(mut >= 0 ? [now, id, v, clarity, carats, salt, outcome, heat, batchId, mut] : [now, id, v, clarity, carats, salt, outcome, heat, batchId]);
  if (s.log.length > 4000) s.log.splice(0, s.log.length - 4000);
  return { id, variant: v, clarity, carats, salt, outcome, shards, fusion: false, best, mut };
}

export function recordTemper(results: ("p" | "g" | "m")[]) {
  const s = store.save;
  for (const r of results) {
    if (r === "p") {
      s.agg.temper[0]++;
      s.counters.perfectStreak++;
      s.counters.bestPerfectStreak = Math.max(s.counters.bestPerfectStreak, s.counters.perfectStreak);
      progress(s, "perfect", 1);
    } else {
      s.counters.perfectStreak = 0;
      s.agg.temper[r === "g" ? 1 : 2]++;
    }
  }
}

// ---------- focus tools ----------
export function setFocus(kind: "habit" | "tint", value: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  const item = kind === "habit" ? "t_mould" : "t_lens";
  const cur = kind === "habit" ? s.focus.habit : s.focus.tint;
  if (value < 0) {
    if (cur >= 0) give(s, item); // refund
    s.focus = { ...s.focus, [kind]: -1 };
    store.emit();
    return true;
  }
  if (cur < 0 && !take(s, item)) return false;
  s.focus = { ...s.focus, [kind]: value };
  store.emit();
  return true;
}

// ---------- vault ----------
export const FUSE_NEED = 5;
export function fuse(id: number, v: number, times = 1): boolean {
  if (!guard()) return false;
  const s = store.save;
  if ((v & 3) >= 3 || isLocked(s, id, v)) return false;
  let done = 0;
  for (let i = 0; i < times; i++) {
    if ((s.inv[id]?.[v] ?? 0) < FUSE_NEED) break;
    s.inv[id][v] -= FUSE_NEED;
    const nv = v + 1;
    const newVar = !((s.own[id] ?? 0) & (1 << nv));
    s.own[id] = (s.own[id] ?? 0) | (1 << nv);
    addCopy(s, id, nv, 1);
    if (newVar) addShards(s, Math.round(newValue(id, nv) / 2), "fuse");
    s.counters.fused++;
    addXp(s, XP.fuse);
    done++;
  }
  if (!done) return false;
  colRev++;
  addCopy(s, id, v, 0);
  const b = s.best[id];
  if (b && b[3] < v + 1) s.best[id] = [b[0], b[1], b[2], v + 1, Date.now()];
  store.toast({ kind: "variant", title: `Fused ${done > 1 ? done + "× " : ""}${["Silver", "Gold", "Rainbow"][(v & 3)]}${v >= 4 ? " (shiny)" : ""}`, body: crystal(id).name, variant: v + 1 });
  afterChange(s);
  store.emit();
  return true;
}
export function melt(id: number, v: number, n: number): number {
  if (!guard()) return 0;
  const s = store.save;
  const have = isLocked(s, id, v) ? 0 : s.inv[id]?.[v] ?? 0;
  n = Math.min(n, have);
  if (n <= 0) return 0;
  s.inv[id][v] -= n;
  addCopy(s, id, v, 0);
  const val = meltValue(s, id, v) * n;
  addShards(s, val, "melt");
  s.counters.melted += n;
  progress(s, "melt", n);
  afterChange(s);
  store.emit();
  return val;
}
/** Save a list's settings under a name, to bring back with one tap. */
export function saveView(where: string, name: string, state: Record<string, unknown>) {
  const s = store.save;
  const id = Math.max(0, ...s.x.views.map((v) => v.id)) + 1;
  s.x.views.push({ id, where, name: name.trim().slice(0, 40) || `View ${id}`, state: JSON.parse(JSON.stringify(state)) });
  store.dirty = true;
  store.emit();
}
export function deleteView(id: number) {
  const s = store.save;
  s.x.views = s.x.views.filter((v) => v.id !== id);
  store.dirty = true;
  store.emit();
}
/** Melt several stacks at once (locked ones are skipped). */
export function meltMany(list: [number, number, number][]): { n: number; shards: number } {
  if (!guard()) return { n: 0, shards: 0 };
  const s = store.save;
  let n = 0, shards = 0;
  for (const [id, v, want] of list) {
    if (isLocked(s, id, v)) continue;
    const k = Math.min(want, s.inv[id]?.[v] ?? 0);
    if (k <= 0) continue;
    s.inv[id][v] -= k;
    addCopy(s, id, v, 0);
    shards += meltValue(s, id, v) * k;
    n += k;
  }
  if (n) {
    addShards(s, shards, "melt");
    s.counters.melted += n;
    progress(s, "melt", n);
    afterChange(s);
    store.emit();
  }
  return { n, shards };
}
/** Melt every normal copy above `keep` for every crystal. */
export function meltSpares(keep: number): { n: number; shards: number } {
  if (!guard()) return { n: 0, shards: 0 };
  const s = store.save;
  let n = 0, shards = 0;
  for (const k in s.inv) {
    const id = +k;
    const extra = isLocked(s, id, 0) ? 0 : s.inv[id][0] - keep;
    if (extra > 0) {
      s.inv[id][0] -= extra;
      shards += meltValue(s, id, 0) * extra;
      n += extra;
      addCopy(s, id, 0, 0);
    }
  }
  if (n) {
    addShards(s, shards, "melt");
    s.counters.melted += n;
    progress(s, "melt", n);
    afterChange(s);
    store.emit();
  }
  return { n, shards };
}
export function starshine(id: number, v: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  if (v >= 4 || (s.inv[id]?.[v] ?? 0) < 1 || isLocked(s, id, v) || !take(s, "t_star")) return false;
  s.inv[id][v]--;
  const nv = v + 4;
  const was = s.own[id] ?? 0;
  s.own[id] = was | (1 << nv);
  noteOwn(s, id, was, s.own[id]);
  addCopy(s, id, nv, 1);
  s.counters.shiny++;
  s.agg.variant[nv]++;
  store.toast({ kind: "variant", title: "Shiny!", body: crystal(id).name, variant: nv });
  afterChange(s);
  store.emit();
  return true;
}

// ---------- geodes ----------
export interface Loot {
  kind: "crystal" | "ore" | "trace" | "item" | "shards";
  label: string;
  amount: number;
  id?: number;
  variant?: number;
  isNew?: boolean;
  color: string;
  icon: string;
}
export function buyGeode(id: string): string | null {
  if (!guard()) return null;
  const s = store.save;
  if (rankOf(s.xp).rank < GEODE_RANK[id]) return `Reach rank ${GEODE_RANK[id]} first.`;
  if (s.shards < GEODE_PRICE[id]) return "Not enough shards.";
  addShards(s, -GEODE_PRICE[id], "geode");
  give(s, id);
  store.emit();
  return null;
}
export function crackGeode(id: string): Loot[] | null {
  if (!guard()) return null;
  const s = store.save;
  if (!take(s, id)) return null;
  const lvl = id === "g_royal" ? 2 : id === "g_fine" ? 1 : 0;
  const r = new Rng(hash32(s.seed, "geode", s.counters.geodes, Date.now()));
  const out: Loot[] = [];
  const known = Object.keys(s.minerals).map(Number);
  const n = 3 + lvl;
  for (let i = 0; i < n; i++) {
    const roll = r.next();
    const last = i === n - 1;
    if ((last || roll < 0.45) && known.length) {
      // a crystal of a known mineral, rarer than forging and with better variant odds
      const mid = r.pick(known);
      const m = MINERALS[mid];
      const ctx: OddsCtx = { heat: Math.min(3, 1 + lvl), attune: s.up.attune + lvl * 4, heatBoost: lvl >= 2 };
      const habit = r.weighted(HABITS, (h: Habit) => habitWeights(m, ctx)[h.id]).id;
      const traces = TRACES.filter((t) => t.layer < s.layers);
      const tr = r.pick(traces).id;
      const tint = rollTint(r, tr, ctx);
      const cid = crystalId(mid, habit, tint);
      const L = luckOf(s);
      let v = rollVariant(r, { variant: L.variant * [3, 6, 12][lvl], shiny: L.shiny * [2, 3, 5][lvl] });
      if (lvl === 2 && last && !(v & 3)) v = v | 1;
      const f = commitCrystal(s, cid, v, Math.round(r.range(55, 95)), Math.round(r.range(80, 400)), r.int(1, 9999), -1, -1, Date.now());
      if (!s.minerals[mid]) s.minerals[mid] = Date.now();
      addShards(s, f.shards, "geode");
      if (v >= 4) s.counters.shiny++;
      s.agg.variant[v]++;
      out.push({ kind: "crystal", label: crystal(cid).name, amount: 1, id: cid, variant: v, isNew: f.outcome === 0, color: crystal(cid).tint.hex, icon: "shard" });
      if (f.outcome === 0) progress(s, "new", 1);
    } else if (roll < 0.65) {
      const ores = ORES.filter((o) => o.layer < s.layers);
      const o = r.pick(ores);
      const amt = Math.round((40 + r.next() * 80) * (1 + lvl * 1.5));
      s.ores[o.id] = Math.min(oreCap(s.up.cart) * 2, s.ores[o.id] + amt);
      out.push({ kind: "ore", label: o.name, amount: amt, color: o.color, icon: "ore" });
    } else if (roll < 0.82) {
      const trs = TRACES.filter((t) => t.id > 0 && t.layer < s.layers);
      const t = r.pick(trs);
      const amt = Math.round((5 + r.next() * 10) * (1 + lvl));
      s.traces[t.id] += amt;
      out.push({ kind: "trace", label: t.name, amount: amt, color: t.color, icon: "trace" });
    } else if (roll < 0.93) {
      const pool = lvl >= 1 ? ["b_lucky", "b_heat", "b_twin", "t_mould", "t_lens", "t_star", "b_drill"] : ["b_lucky", "t_mould", "t_lens", "b_drill"];
      // about two in five item finds are potions
      const it = r.chance(0.4) ? lootPotion(r, lvl) : r.pick(pool);
      give(s, it);
      out.push({ kind: "item", label: ITEM_BY_ID[it].name, amount: 1, color: ITEM_BY_ID[it].color, icon: ITEM_BY_ID[it].icon });
    } else {
      const amt = Math.round((100 + r.next() * 200) * Math.pow(4, lvl));
      addShards(s, amt, "geode");
      out.push({ kind: "shards", label: "Shards", amount: amt, color: "#ffc451", icon: "shard" });
    }
  }
  s.counters.geodes++;
  afterChange(s);
  store.emit();
  return out;
}

// ---------- items ----------
export function useBoost(id: string): boolean {
  if (!guard()) return false;
  const s = store.save;
  const def = ITEM_BY_ID[id];
  if (!def || def.kind !== "boost" || !take(s, id)) return false;
  if (id === "b_drill") {
    tickMine(s, Date.now(), false);
    s.boosts.b_drill = Math.max(Date.now(), s.boosts.b_drill ?? 0) + 30 * 60_000;
  } else s.boosts[id] = (s.boosts[id] ?? 0) + (def.forges ?? 20);
  store.toast({ kind: "good", title: `${def.name} active`, body: id === "b_drill" ? "Drills at triple speed for 30 minutes" : `${s.boosts[id]} forges left` });
  store.emit();
  return true;
}

// ---------- mining ----------
export const drillActive = (s: SaveData, now = Date.now()) => (s.boosts.b_drill ?? 0) > now;
/** Credit drill output since the last tick. Returns ore gained per ore id. */
export function tickMine(s: SaveData, now: number, capOffline = true, away = false): number[] {
  const gained = zeros(ORES.length);
  let dt = Math.max(0, now - s.lastTick);
  if (capOffline) dt = Math.min(dt, offlineHours(s.up.cart) * 3600_000);
  s.lastTick = now;
  if (dt <= 0) return gained;
  const cap = oreCap(s.up.cart);
  const od = s.boosts.b_drill ?? 0;
  for (let L = 0; L < s.layers; L++) {
    const rate = drillRate(s.drills[L]);
    if (!rate) continue;
    for (const o of layerOres(L)) {
      // overdrive triples output while active
      const boosted = Math.max(0, Math.min(now, od) - (now - dt));
      const amt = ((rate * (dt + boosted * 2)) / 60_000) * oreMul(s, L);
      const before = s.ores[o.id];
      if (before >= cap) continue;
      const add = Math.min(cap - before, amt);
      s.ores[o.id] = before + add;
      s.oreMined[o.id] += add;
      gained[o.id] += add;
      s.agg.oreSrc[away ? 2 : 1] += add;
    }
  }
  if (od && od <= now) delete s.boosts.b_drill;
  return gained;
}
export interface TapResult {
  ore: number;
  amount: number;
  trace?: number;
  geode?: boolean;
}
export function tapRock(layer: number): TapResult | null {
  if (!guard()) return null;
  const s = store.save;
  if (layer >= s.layers) return null;
  const r = new Rng(hash32(s.seed, "tap", s.counters.taps, Date.now()));
  const ores = layerOres(layer);
  const o = r.pick(ores);
  const amount = Math.round(tapPower(s.up.hammer) * oreMul(s, layer));
  const cap = oreCap(s.up.cart);
  const add = Math.max(0, Math.min(amount, cap - s.ores[o.id]));
  s.ores[o.id] += add;
  s.oreMined[o.id] += add;
  s.agg.oreSrc[0] += add;
  s.counters.taps++;
  progress(s, "mine", amount);
  const res: TapResult = { ore: o.id, amount };
  const trs = layerTraces(layer);
  if (trs.length && r.chance(0.06)) {
    const t = r.pick(trs);
    const n = 1 + r.int(0, 2);
    s.traces[t.id] += n;
    res.trace = t.id;
  } else if (layer === 0 && r.chance(0.05)) {
    s.traces[1] += 1;
    res.trace = 1;
  }
  if (r.chance(0.0025 + layer * 0.001)) {
    give(s, layer >= 3 ? "g_fine" : "g_rough");
    res.geode = true;
    store.toast({ kind: "good", title: "You found a geode!", body: "It's in your Inventory, ready to crack." });
  }
  store.emit();
  return res;
}
export function buyDrill(layer: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  const c = drillCost(layer, s.drills[layer]);
  if (c === null || s.shards < c || layer >= s.layers) return false;
  tickMine(s, Date.now(), false);
  addShards(s, -c, "drills");
  s.drills[layer]++;
  buyLog(s, `drill:${layer}`, s.drills[layer], c);
  store.emit();
  return true;
}
export function openLayer(layer: number): string | null {
  if (!guard()) return null;
  const s = store.save;
  const L = LAYERS[layer];
  if (layer !== s.layers) return "Open the layers above first.";
  if (rankOf(s.xp).rank < L.rank) return `Reach rank ${L.rank} first.`;
  if (s.shards < L.cost) return "Not enough shards.";
  tickMine(s, Date.now(), false);
  addShards(s, -L.cost, "layers");
  s.layers++;
  s.drills[layer] = Math.max(1, s.drills[layer]);
  buyLog(s, `layer:${layer}`, 1, L.cost);
  for (const o of layerOres(layer)) s.ores[o.id] += 40;
  for (const t of layerTraces(layer)) s.traces[t.id] += 10;
  store.toast({ kind: "good", title: `${L.name} open`, body: `New ore: ${layerOres(layer).map((o) => o.name).join(", ")}` });
  afterChange(s);
  store.emit();
  return null;
}

function buyLog(s: SaveData, what: string, level: number, cost: number) {
  s.agg.buys.push([Date.now(), what, level, cost]);
  if (s.agg.buys.length > 500) s.agg.buys.splice(0, s.agg.buys.length - 500);
}

// ---------- upgrades ----------
export function buyUpgrade(id: UpId): boolean {
  if (!guard()) return false;
  const s = store.save;
  const c = upgradeCost(id, s.up[id]);
  if (c === null || s.shards < c) return false;
  if (id === "cart") tickMine(s, Date.now(), false);
  addShards(s, -c, `up:${id}`);
  s.up[id]++;
  buyLog(s, `up:${id}`, s.up[id], c);
  store.emit();
  return true;
}

// ---------- kiln (auto-forge) ----------
export interface AwayReport {
  ms: number;
  ores: number[];
  forges: number;
  crystals: number;
  newEntries: number;
  shards: number;
  best: { id: number; v: number } | null;
}
export function kilnTick(dtMs: number) {
  const s = store.save;
  const sec = kilnSeconds(s.up.kiln);
  if (!sec || !s.settings.autoKiln || store.readOnly) return;
  s.kiln.acc += dtMs;
  const period = sec * 1000;
  let did = false;
  while (s.kiln.acc >= period) {
    s.kiln.acc -= period;
    if (canAfford(s, s.last)) {
      s.kiln.acc = 0;
      break;
    }
    forgeCore(s, s.last, 0.55, true);
    s.kiln.made++;
    did = true;
  }
  if (did) {
    afterChange(s);
    store.emit();
  }
}
/** Credit time away: drill output, then any kiln forges that the ore could pay for. */
export function catchUp(now: number): AwayReport | null {
  const s = store.save;
  const away = now - s.lastTick;
  if (away < 60_000) {
    tickMine(s, now);
    return null;
  }
  const ores = tickMine(s, now, true, true);
  s.counters.offlineMs += away;
  const rep: AwayReport = { ms: away, ores, forges: 0, crystals: 0, newEntries: 0, shards: 0, best: null };
  const sec = kilnSeconds(s.up.kiln);
  if (sec && s.settings.autoKiln) {
    const capped = Math.min(away, offlineHours(s.up.cart) * 3600_000);
    const n = Math.min(400, Math.floor(capped / (sec * 1000)));
    const before = s.shards;
    let bestScore = -1;
    for (let i = 0; i < n; i++) {
      if (canAfford(s, s.last)) break;
      const res = forgeCore(s, s.last, 0.55, true);
      rep.forges++;
      rep.crystals += res.finds.length;
      for (const f of res.finds) {
        if (f.outcome === 0) rep.newEntries++;
        const sc = f.variant * 100 + crystal(f.id).points;
        if (sc > bestScore) {
          bestScore = sc;
          rep.best = { id: f.id, v: f.variant };
        }
      }
    }
    rep.shards = Math.max(0, s.shards - before);
  }
  afterChange(s);
  return rep;
}

// ---------- daily ----------
export function dailyState(s: SaveData) {
  const today = dayKey();
  const yest = dayKey(Date.now() - 86400_000);
  const claimable = s.daily.last !== today;
  const streak = s.daily.last === today || s.daily.last === yest ? s.daily.streak : 0;
  const idx = claimable ? streak % DAILY.length : (streak - 1 + DAILY.length) % DAILY.length;
  return { claimable, streak, idx };
}
export function claimDaily(): boolean {
  if (!guard()) return false;
  const s = store.save;
  const st = dailyState(s);
  if (!st.claimable) return false;
  const d = DAILY[st.idx];
  if (d.shards) addShards(s, d.shards, "daily");
  grantItems(s, d.items);
  s.daily = { last: dayKey(), streak: st.streak + 1, total: s.daily.total + 1 };
  afterChange(s);
  store.emit();
  return true;
}

// ---------- commissions ----------
export function ensureCommissions(s: SaveData) {
  const today = dayKey();
  const ctx = { layers: s.layers, rank: rankOf(s.xp).rank };
  const reward = (k: number, weekly: boolean): Commission["reward"] => {
    const base = 120 * Math.pow(ctx.rank, 1.25) * (weekly ? 6 : 1) * k;
    return { shards: Math.round(base / 10) * 10, xp: XP.commission * (weekly ? 5 : 1), items: weekly ? { g_fine: 1 } : k > 1.1 ? { g_rough: 1 } : undefined };
  };
  if (s.commissions.day !== today) {
    const r = new Rng(hash32(s.seed, "com", today));
    const pool = COM_TEMPLATES.filter((t) => !t.weekly);
    const items: Commission[] = [];
    const used = new Set<string>();
    while (items.length < 3) {
      const t = r.pick(pool);
      if (used.has(t.kind)) continue;
      used.add(t.kind);
      const m = t.make(r, ctx);
      items.push({ id: `${today}-${items.length}`, kind: t.kind, label: m.label, target: m.target, param: m.param, progress: 0, reward: reward(1 + items.length * 0.15, false), done: false, claimed: false });
    }
    s.commissions.day = today;
    s.commissions.items = items;
  }
  const wk = weekKey();
  if (s.commissions.week !== wk) {
    const r = new Rng(hash32(s.seed, "wk", wk));
    const t = r.pick(COM_TEMPLATES.filter((x) => x.weekly));
    const m = t.make(r, ctx);
    s.commissions.week = wk;
    s.commissions.weekly = { id: `w${wk}`, kind: t.kind, label: m.label, target: m.target, param: m.param, progress: 0, reward: reward(1, true), done: false, claimed: false };
  }
}
export function progress(s: SaveData, kind: string, n: number, param?: number) {
  questProgress(s, kind, n, param);
  realmProgress(s, kind, n);
  const all = [...s.commissions.items, ...(s.commissions.weekly ? [s.commissions.weekly] : [])];
  for (const c of all) {
    if (c.done || c.kind !== kind) continue;
    if (kind === "tier") {
      if ((param ?? 0) < (c.param ?? 0)) continue;
    } else if (c.param !== undefined && c.param !== param) continue;
    c.progress = Math.min(c.target, c.progress + n);
    if (c.progress >= c.target) {
      c.done = true;
      store.toast({ kind: "good", title: "Commission complete", body: c.label });
    }
  }
}
export function claimCommission(id: string) {
  if (!guard()) return;
  const s = store.save;
  const c = [...s.commissions.items, s.commissions.weekly].find((x) => x?.id === id);
  if (!c || !c.done || c.claimed) return;
  c.claimed = true;
  if (c.reward.shards) addShards(s, c.reward.shards, "commission");
  if (c.reward.xp) addXp(s, c.reward.xp);
  grantItems(s, c.reward.items);
  s.counters.commissions++;
  afterChange(s);
  store.emit();
}

// ---------- sets ----------
export function claimSet(id: string): boolean {
  if (!guard()) return false;
  const s = store.save;
  const def = SETS.find((x) => x.id === id);
  if (!def || s.sets[id] || setProgress(def, s.own) < def.need) return false;
  s.sets[id] = Date.now();
  addShards(s, def.reward.shards, "sets");
  grantItems(s, def.reward.items);
  addXp(s, XP.set);
  store.toast({ kind: "good", title: `Set complete: ${def.name}`, body: `+${def.reward.shards.toLocaleString()} shards${def.reward.items ? ", " + itemsLabel(def.reward.items) : ""}` });
  afterChange(s);
  store.emit();
  return true;
}

// ---------- market ----------
export function buyOffer(i: number): string | null {
  if (!guard()) return null;
  const s = store.save;
  const today = dayKey();
  if (s.market.day !== today) s.market = { day: today, bought: [] };
  const offers = marketOffers(today, s.layers, s.seed);
  const o = offers[i];
  if (!o) return null;
  if (s.market.bought.includes(i)) return "Already bought today.";
  if (s.shards < o.price) return "Not enough shards.";
  addShards(s, -o.price, "market");
  grantItems(s, o.give.items);
  for (const [t, n] of Object.entries(o.give.traces ?? {})) s.traces[+t] += n;
  for (const [t, n] of Object.entries(o.give.ores ?? {})) s.ores[+t] += n;
  if (o.give.seed !== undefined) grantSeed(s, o.give.seed);
  s.market.bought.push(i);
  s.counters.marketBuys++;
  store.emit();
  return null;
}

// ---------- gallery, wishlist, showcase ----------
export function placeInGallery(slot: number, item: [number, number] | null) {
  if (!guard()) return;
  const s = store.save;
  if (slot >= s.halls * HALL_SIZE) return;
  while (s.gallery.length < s.halls * HALL_SIZE) s.gallery.push(null);
  s.gallery[slot] = item;
  afterChange(s);
  store.emit();
}
/** Best owned crystals by rarity and variant, for auto-filling a hall. */
export function topCrystals(s: SaveData, n: number, exclude: Set<string> = new Set()): [number, number][] {
  const out: { id: number; v: number; sc: number }[] = [];
  for (const k in s.own) {
    const id = +k;
    const mask = s.own[id];
    let v = 0;
    for (let i = 7; i >= 0; i--) if (mask & (1 << i)) { v = i; break; }
    if (exclude.has(`${id}:${v}`)) continue;
    out.push({ id, v, sc: crystal(id).points * 10 + [0, 6, 14, 30, 10, 20, 36, 60][v] * 10 });
  }
  out.sort((a, b) => b.sc - a.sc);
  return out.slice(0, n).map((x) => [x.id, x.v]);
}
export function autoFillHall(hall: number) {
  if (!guard()) return;
  const s = store.save;
  while (s.gallery.length < s.halls * HALL_SIZE) s.gallery.push(null);
  const others = new Set(s.gallery.filter((g, i) => g && Math.floor(i / HALL_SIZE) !== hall).map((g) => `${g![0]}:${g![1]}`));
  const top = topCrystals(s, HALL_SIZE, others);
  for (let i = 0; i < HALL_SIZE; i++) s.gallery[hall * HALL_SIZE + i] = top[i] ?? null;
  afterChange(s);
  store.emit();
}
export function buyHall(): string | null {
  if (!guard()) return null;
  const s = store.save;
  if (s.halls >= MAX_HALLS) return null;
  const c = hallCost(s.halls);
  if (s.shards < c) return "Not enough shards.";
  addShards(s, -c, "gallery");
  s.halls++;
  buyLog(s, "hall", s.halls, c);
  while (s.gallery.length < s.halls * HALL_SIZE) s.gallery.push(null);
  store.emit();
  return null;
}
export function toggleWish(id: number) {
  const s = store.save;
  const i = s.wish.indexOf(id);
  if (i >= 0) s.wish.splice(i, 1);
  else if (s.wish.length < 40) s.wish.push(id);
  store.emit();
}
export function toggleFav(id: number) {
  const s = store.save;
  const i = s.favs.indexOf(id);
  if (i >= 0) s.favs.splice(i, 1);
  else s.favs.push(id);
  store.emit();
}
export function toggleShowcase(id: number, v: number) {
  const s = store.save;
  const i = s.showcase.findIndex(([a, b]) => a === id && b === v);
  if (i >= 0) s.showcase.splice(i, 1);
  else {
    if (s.showcase.length >= 6) s.showcase.shift();
    s.showcase.push([id, v]);
  }
  store.emit();
}
export function setTitle(id: string) {
  store.save.title = id;
  store.emit();
}
export function rename(name: string) {
  store.save.name = name.slice(0, 32) || "My Forge";
  store.emit();
}
export function updateSettings(patch: Partial<SaveData["settings"]>) {
  Object.assign(store.save.settings, patch);
  store.emit();
}
export function titleCtx(s: SaveData) {
  const d = derived(s);
  return { rank: rankOf(s.xp).rank, codex: d.codex, minerals: d.minerals, shiny: s.counters.shiny, mythic: d.tiers[5], sets: d.setsDone, rainbow: d.rainbow };
}
export const titlesUnlocked = (s: SaveData) => TITLES.filter((t) => t.test(titleCtx(s)));

// ---------- achievements ----------
export function achContext(s: SaveData): AchCtx {
  const d = derived(s);
  return {
    codex: d.codex, minerals: d.minerals, crystals: s.counters.crystals, forges: s.counters.forges, tiers: d.tiers,
    variants: s.agg.variant, shiny: s.counters.shiny, fused: s.counters.fused, melted: s.counters.melted, geodes: s.counters.geodes,
    layers: s.layers, oreMined: s.oreMined.reduce((a, b) => a + b, 0), taps: s.counters.taps, rank: rankOf(s.xp).rank, sets: d.setsDone,
    commissions: s.counters.commissions, bestPerfectStreak: s.counters.bestPerfectStreak, fusions: s.agg.fusions, dailyStreak: s.daily.streak,
    gallery: s.gallery.filter(Boolean).length, shardsEarned: s.counters.shardsEarned, autoForges: s.counters.autoForges, recipes: Object.keys(s.recipes).length,
    mutations: Object.keys(s.x.mutFirst ?? {}).length, gems: s.x.cutTotal ?? 0, seeds: Object.keys(s.x.seedFirst ?? {}).length, potions: s.x.brewed ?? 0,
    mines: (s.opened ?? [0]).length, bosses: Object.values(s.x.bossWins ?? {}).reduce((a, b) => a + b, 0), quests: s.x.quests?.done ?? 0, chests: s.x.quests?.chests ?? 0,
    records: s.x.recordLog?.length ?? 0,
  };
}
export function checkAchievements(s: SaveData = store.save) {
  const c = achContext(s);
  for (const a of ACHIEVEMENTS) {
    if (s.ach[a.id] || !a.test(c)) continue;
    s.ach[a.id] = Date.now();
    addShards(s, a.shards, "achievements");
    store.toast({ kind: "ach", title: a.name, body: `${a.desc} · +${a.shards.toLocaleString()} shards`, group: "ach", groupTitle: "{n} achievements unlocked" });
  }
}
let achTimer: ReturnType<typeof setTimeout> | null = null;
export function afterChange(s: SaveData) {
  if (achTimer) return;
  achTimer = setTimeout(() => {
    achTimer = null;
    if (store.save !== s) return;
    recordMilestones(s);
    checkAchievements(s);
    checkMastery(s);
    checkGoals(s);
    checkRecords(s);
    store.emit();
  }, 250);
}

// ---------- sessions ----------
export function startSession() {
  const s = store.save;
  const now = Date.now();
  s.sessions.push({ start: now, end: now, forges: 0, crystals: 0, newEntries: 0, shards: 0 });
  if (s.sessions.length > 120) s.sessions.splice(0, s.sessions.length - 120);
}
let lastPlayTick = Date.now();
export function tickPlay() {
  const s = store.save;
  const now = Date.now();
  const dt = Math.min(60_000, now - lastPlayTick);
  lastPlayTick = now;
  if (!document.hidden) {
    s.playMs += dt;
    dayAgg(s)[5] += dt;
  }
  const sess = s.sessions[s.sessions.length - 1];
  if (sess) sess.end = now;
}

export function codexPercent(s: SaveData) {
  return (derived(s).codex / CODEX_SIZE) * 100;
}
export { forgeCore as _forgeCore };
