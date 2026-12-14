// Museum mastery: ten tiers, Bronze to Prismatic, earned by how much of a collection you've found.
// No donations: every crystal you discover counts the moment you grow it.
import { CODEX_SIZE, FAMILIES, HABITS, MINERALS, PER_MINERAL, TINTS } from "../gen/catalog";
import type { SaveData } from "./types";

export const MASTERY = [
  { name: "Bronze", color: "#c48a5a" },
  { name: "Silver", color: "#cfd6e2" },
  { name: "Gold", color: "#f2c55a" },
  { name: "Platinum", color: "#a9e2ef" },
  { name: "Jade", color: "#4fc78a" },
  { name: "Sapphire", color: "#4a78f0" },
  { name: "Ruby", color: "#e5405e" },
  { name: "Amethyst", color: "#a466f0" },
  { name: "Diamond", color: "#e9f6ff" },
  { name: "Prismatic", color: "#ff9ad0" },
] as const;
export const TIER_COUNT = MASTERY.length;

const tCache = new Map<number, number[]>();
/** The ten thresholds for a collection of size n: from 1 up to all n, each about n^(1/9) times the last. */
export function thresholds(n: number): number[] {
  const hit = tCache.get(n);
  if (hit) return hit;
  const out: number[] = [];
  for (let k = 0; k < TIER_COUNT; k++) {
    const t = k === TIER_COUNT - 1 ? n : Math.round(Math.pow(n, k / (TIER_COUNT - 1)));
    out.push(Math.min(n, Math.max(k ? out[k - 1] + 1 : 1, t)));
  }
  tCache.set(n, out);
  return out;
}
/** −1 = not started, 0 = Bronze … 9 = Prismatic. */
export function tierOf(found: number, size: number): number {
  const th = thresholds(size);
  let t = -1;
  for (let k = 0; k < th.length; k++) if (found >= th[k]) t = k;
  return t;
}
/** Progress inside the current tier towards the next one, 0..1, and how many more are needed. */
export function toNext(found: number, size: number): { tier: number; next: number | null; need: number; frac: number; from: number; to: number } {
  const th = thresholds(size);
  const tier = tierOf(found, size);
  if (tier >= TIER_COUNT - 1) return { tier, next: null, need: 0, frac: 1, from: th[TIER_COUNT - 1], to: th[TIER_COUNT - 1] };
  const from = tier < 0 ? 0 : th[tier];
  const to = th[tier + 1];
  return { tier, next: tier + 1, need: to - found, frac: (found - from) / Math.max(1, to - from), from, to };
}

// ---------- collections ----------
export const mineralsOf = (family: number) => MINERALS.filter((m) => m.family === family);
export const hallSize = (family: number) => mineralsOf(family).length * PER_MINERAL;
export const SHAPE_SIZE = TINTS.length;
export { CODEX_SIZE, FAMILIES, HABITS };

/** How many crystals of each shape you've found of one mineral. */
export function shapeCounts(s: SaveData, mid: number): number[] {
  const out = new Array(HABITS.length).fill(0);
  const lo = mid * PER_MINERAL, hi = lo + PER_MINERAL;
  for (const k in s.own) {
    const id = +k;
    if (id >= lo && id < hi && s.own[id]) out[Math.floor((id - lo) / TINTS.length)]++;
  }
  return out;
}
/** Crystals found per family, from the per-mineral counts. */
export function hallFound(perMineral: number[]): number[] {
  const out = new Array(FAMILIES.length).fill(0);
  MINERALS.forEach((m) => (out[m.family] += perMineral[m.id]));
  return out;
}
/** Every hall's mastery tier (−1 … 9). */
export function hallTiers(perMineral: number[]): number[] {
  return hallFound(perMineral).map((n, f) => tierOf(n, hallSize(f)));
}

/** Your best crystal in an id range (a mineral, or one shape of it): highest variant, then rarest. */
export function bestIn(s: SaveData, lo: number, hi: number, points: (id: number) => number): { id: number; v: number; salt: number } | null {
  let best: { id: number; v: number; salt: number; sc: number } | null = null;
  for (const k in s.own) {
    const id = +k;
    if (id < lo || id >= hi || !s.own[id]) continue;
    const b = s.best[id];
    const v = b ? b[3] : 0;
    const sc = (v & 3) * 1000 + (v >= 4 ? 500 : 0) + points(id);
    if (!best || sc > best.sc) best = { id, v, salt: b ? b[2] : 1, sc };
  }
  return best;
}

// ---------- index tracks ----------
// Besides the main tier (a crystal counts once you've found it in any variant), every variant and every
// mutation is a track of its own: Prismatic Silver on a mineral needs all 8,000 of its crystals in Silver,
// Prismatic Frosted needs all 8,000 with the Frosted mutation. Shapes work the same way out of 200.
export interface Tracks {
  /** crystals found in any variant: the main tier */
  any: number;
  /** crystals owned in each variant (8) */
  variant: number[];
  /** crystals found with each mutation */
  mut: number[];
  /** the same per shape: [shape][...] */
  shapeAny: number[];
  shapeVariant: number[][];
  shapeMut: number[][];
}
const trCache = new Map<number, { key: string; t: Tracks }>();
export function mineralTracks(s: SaveData, mid: number, mutCount: number, key: string): Tracks {
  const hit = trCache.get(mid);
  if (hit && hit.key === key) return hit.t;
  const H = HABITS.length;
  const t: Tracks = {
    any: 0, variant: new Array(8).fill(0), mut: new Array(mutCount).fill(0),
    shapeAny: new Array(H).fill(0), shapeVariant: Array.from({ length: H }, () => new Array(8).fill(0)), shapeMut: Array.from({ length: H }, () => new Array(mutCount).fill(0)),
  };
  const lo = mid * PER_MINERAL;
  for (let r = 0; r < PER_MINERAL; r++) {
    const id = lo + r, h = Math.floor(r / TINTS.length);
    const mk = s.own[id];
    if (mk) {
      t.any++; t.shapeAny[h]++;
      for (let v = 0; v < 8; v++) if (mk & (1 << v)) { t.variant[v]++; t.shapeVariant[h][v]++; }
    }
    const codes = s.x.mf[id];
    if (codes?.length) {
      const seen = new Set<number>();
      for (const c of codes) seen.add(Math.floor(c / 8));
      for (const mu of seen) if (mu < mutCount) { t.mut[mu]++; t.shapeMut[h][mu]++; }
    }
  }
  trCache.set(mid, { key, t });
  if (trCache.size > 300) trCache.clear();
  return t;
}
/** How many tracks a mineral has reached each tier on (for summaries). */
export const trackTiers = (t: Tracks, size: number) => [t.any, ...t.variant, ...t.mut].map((n) => tierOf(n, size));
