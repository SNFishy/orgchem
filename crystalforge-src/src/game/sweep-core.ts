// Codex sweeps: a late-game machine that charts a whole block of the Codex at once.
// A block is one mineral in one form: plain (block 0) or with one mutation (block mutation + 1),
// so it holds 8,000 forms. A swept block is stored as one number, which keeps the save small
// even with every one of the 102,000,000 forms in a mine charted.
import { FAMILIES, HABITS, MINERALS, PER_MINERAL, TINTS, tierTotalsOf } from "../gen/catalog";
import { MUT_COUNT } from "./extras-data";
import type { SaveData } from "./types";

export const BLOCKS = MUT_COUNT + 1; // plain + 50 mutations
export const BLOCK_SIZE = PER_MINERAL; // 8,000

export interface SweepJob { m: number; b: number; start: number; end: number; cost: number }
export interface Bay { open: boolean; slots: (SweepJob | null)[]; speed: number; auto: boolean; done: number; spent: number }
export const newBay = (): Bay => ({ open: false, slots: [null], speed: 0, auto: false, done: 0, spent: 0 });

/** One-off cost to build the sweeper (shards). */
export const BAY_COST = 100_000;
/** Cost of the n-th slot (index = slots you'll have after buying, minus one). */
export const SLOT_COSTS = [0, 250_000, 600_000, 1_500_000, 3_500_000, 8_000_000, 18_000_000, 40_000_000];
export const MAX_SLOTS = SLOT_COSTS.length;
/** Minutes per sweep at each speed level, and the cost of reaching that level. */
export const SPEED_MIN = [60, 40, 25, 15, 10, 6];
export const SPEED_COST = [0, 300_000, 900_000, 2_500_000, 7_000_000, 20_000_000];
/** Shards per plain block in each mine; mutation blocks cost twice as much. */
export const WORLD_BASE = [400, 1_500, 5_000, 15_000, 30_000, 50_000, 80_000, 120_000, 180_000, 260_000, 380_000, 550_000];

export const sweepMs = (b: Bay) => SPEED_MIN[Math.min(b.speed, SPEED_MIN.length - 1)] * 60_000;

/** Swept flags for a save, as a flat array (mineral × BLOCKS + block). Cached per swept list. */
let swKey: unknown = null, swN = -1, swArr: Uint8Array = new Uint8Array(MINERALS.length * BLOCKS);
export function sweptArr(s: Pick<SaveData, "x">): Uint8Array {
  const sw = s.x?.swept ?? {};
  let n = 0;
  for (const k in sw) n += sw[+k].length;
  if (swKey === sw && swN === n) return swArr;
  const a = new Uint8Array(MINERALS.length * BLOCKS);
  for (const k in sw) for (const b of sw[+k]) a[+k * BLOCKS + b] = 1;
  swKey = sw; swN = n; swArr = a;
  return a;
}
export const sweptCount = (s: Pick<SaveData, "x">) => { let n = 0; for (const k in s.x?.swept ?? {}) n += s.x.swept[+k].length; return n; };
/** Minerals whose plain block is swept, so all 8,000 crystals count as found. */
export const plainSweptMinerals = (s: Pick<SaveData, "x">) => Object.keys(s.x?.swept ?? {}).map(Number).filter((m) => s.x.swept[m].includes(0));
export const isSwept = (s: SaveData, m: number, b: number) => sweptArr(s)[m * BLOCKS + b] === 1;
/** Plain form of a crystal charted by a sweep. */
export const plainSwept = (s: SaveData, id: number) => sweptArr(s)[Math.floor(id / PER_MINERAL) * BLOCKS] === 1;
/** A crystal's variant mask, counting a charted plain form as Normal. */
export const ownMask = (s: SaveData, id: number) => (s.own[id] ?? 0) || (plainSwept(s, id) ? 1 : 0);
/** Mutated form of a crystal charted by a sweep. */
export const mutSwept = (s: SaveData, id: number, mut: number) => sweptArr(s)[Math.floor(id / PER_MINERAL) * BLOCKS + mut + 1] === 1;

const ttCache = new Map<number, number[]>();
/** Crystals per tier within one mineral (cached). */
export const mineralTiers = (m: number) => {
  let t = ttCache.get(m);
  if (!t) ttCache.set(m, (t = tierTotalsOf(m)));
  return t;
};

/** Forms in a mine counting sweeps, for any mine's raw data (used for mines you aren't in). */
export function formsWithSweeps(own: Record<number, number> | undefined, mf: Record<number, number[]> | undefined, swept: Record<number, number[]> | undefined): number {
  const sw = new Uint8Array(MINERALS.length * BLOCKS);
  let n = 0;
  for (const k in swept ?? {}) for (const b of swept![+k]) { sw[+k * BLOCKS + b] = 1; n += BLOCK_SIZE; }
  for (const k in own ?? {}) if (own![+k] && !sw[Math.floor(+k / PER_MINERAL) * BLOCKS]) n++;
  for (const k in mf ?? {}) {
    const m = Math.floor(+k / PER_MINERAL);
    const seen = new Set<number>();
    for (const c of mf![+k]) { const mu = Math.floor(c / 8); if (!sw[m * BLOCKS + mu + 1]) seen.add(mu); }
    n += seen.size;
  }
  return n;
}

// ---- Sweeps counted as grown ----
// Each swept block charts 8,000 crystals, so stats count it as 8,000 crystals grown: one of each
// crystal in that mineral, and (for a mutation block) 8,000 of that mutation.

/** Blocks swept for one mineral. */
export const mineralBlocks = (s: Pick<SaveData, "x">, m: number) => s.x?.swept?.[m]?.length ?? 0;
/** Crystals charted by the sweeper in this mine. */
export const sweptCrystals = (s: Pick<SaveData, "x">) => sweptCount(s) * BLOCK_SIZE;
/** Crystals grown in this mine, counting sweeps. */
export const crystalsGrown = (s: Pick<SaveData, "x" | "counters">) => s.counters.crystals + sweptCrystals(s);
/** Times one crystal was grown, counting one for each swept block of its mineral. */
export const grownOf = (s: Pick<SaveData, "x" | "cnt">, id: number) => (s.cnt[id] ?? 0) + mineralBlocks(s, Math.floor(id / PER_MINERAL));
/** Crystals grown per mineral, counting sweeps. Cached per grow count and sweep count. */
let gpmKey = "", gpm: number[] = [];
export function grownPerMineral(s: Pick<SaveData, "x" | "cnt" | "counters" | "seed">): number[] {
  const key = `${s.seed}|${s.counters.crystals}|${sweptCount(s)}`;
  if (key === gpmKey) return gpm;
  const a = new Array(MINERALS.length).fill(0);
  for (const k in s.cnt) a[Math.floor(+k / PER_MINERAL)] += s.cnt[+k];
  for (const k in s.x?.swept ?? {}) a[+k] += s.x.swept[+k].length * BLOCK_SIZE;
  gpmKey = key; gpm = a;
  return a;
}
/** Crystals the sweeper charted with each mutation (8,000 per mineral swept for it). */
export function mutSweptBy(s: Pick<SaveData, "x">): number[] {
  const a = new Array(MUT_COUNT).fill(0);
  for (const k in s.x?.swept ?? {}) for (const b of s.x.swept[+k]) if (b > 0) a[b - 1] += BLOCK_SIZE;
  return a;
}
/** Times each mutation happened, counting sweeps, as an array by mutation id. */
export function mutTimesAll(s: Pick<SaveData, "x">): number[] {
  const a = mutSweptBy(s);
  for (const k in s.x?.mut ?? {}) a[+k] += s.x.mut[+k];
  return a;
}
/** Minerals swept with each mutation. */
export function mutSweptMinerals(s: Pick<SaveData, "x">): number[][] {
  const a: number[][] = Array.from({ length: MUT_COUNT }, () => []);
  for (const k in s.x?.swept ?? {}) for (const b of s.x.swept[+k]) if (b > 0) a[b - 1].push(+k);
  return a;
}
/** Crystals the sweeper charted in any mine's raw sweep list, and how many of them carried a mutation. */
export function sweptIn(swept: Record<number, number[]> | undefined): { crystals: number; mutated: number } {
  let all = 0, mut = 0;
  for (const k in swept ?? {}) for (const b of swept![+k]) { all++; if (b > 0) mut++; }
  return { crystals: all * BLOCK_SIZE, mutated: mut * BLOCK_SIZE };
}
/** What the sweeper added per family, shape, colour and tier (crystals grown). Cached per sweep count. */
let saKey = "", sa: { family: number[]; habit: number[]; tint: number[]; tier: number[] } | null = null;
export function sweptAgg(s: Pick<SaveData, "x" | "seed">) {
  const key = `${s.seed}|${sweptCount(s)}`;
  if (sa && key === saKey) return sa;
  const family = new Array(FAMILIES.length).fill(0), habit = new Array(HABITS.length).fill(0), tint = new Array(TINTS.length).fill(0), tier: number[] = [];
  for (const k in s.x?.swept ?? {}) {
    const m = +k, n = s.x.swept[m].length;
    if (!n) continue;
    family[MINERALS[m].family] += n * BLOCK_SIZE;
    for (let h = 0; h < HABITS.length; h++) habit[h] += n * TINTS.length;
    for (let t = 0; t < TINTS.length; t++) tint[t] += n * HABITS.length;
    mineralTiers(m).forEach((c, t) => (tier[t] = (tier[t] ?? 0) + c * n));
  }
  saKey = key; sa = { family, habit, tint, tier };
  return sa;
}
