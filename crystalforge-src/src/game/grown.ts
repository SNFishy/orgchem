// Small shared counts for the stats screens.
import { MINERALS, PER_MINERAL, tierTotalsOf } from "../gen/catalog";
import { MUT_COUNT } from "./extras-data";
import type { SaveData } from "./types";

/** Crystals grown in this mine. */
export const crystalsGrown = (s: Pick<SaveData, "counters">) => s.counters.crystals;
/** Times one crystal was grown. */
export const grownOf = (s: Pick<SaveData, "cnt">, id: number) => s.cnt[id] ?? 0;
/** Crystals grown per mineral. Cached per grow count. */
let gpmKey = "", gpm: number[] = [];
export function grownPerMineral(s: Pick<SaveData, "cnt" | "counters" | "seed">): number[] {
  const key = `${s.seed}|${s.counters.crystals}|${Object.keys(s.cnt).length}`;
  if (key === gpmKey) return gpm;
  const a = new Array(MINERALS.length).fill(0);
  for (const k in s.cnt) a[Math.floor(+k / PER_MINERAL)] += s.cnt[+k];
  gpmKey = key; gpm = a;
  return a;
}
/** Times each mutation happened, as an array by mutation id. */
export function mutTimesAll(s: Pick<SaveData, "x">): number[] {
  const a = new Array(MUT_COUNT).fill(0);
  for (const k in s.x?.mut ?? {}) a[+k] += s.x.mut[+k];
  return a;
}
const ttCache = new Map<number, number[]>();
/** Crystals per tier within one mineral (cached). */
export const mineralTiers = (m: number) => {
  let t = ttCache.get(m);
  if (!t) ttCache.set(m, (t = tierTotalsOf(m)));
  return t;
};
