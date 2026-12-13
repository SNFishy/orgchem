import type { ModeId } from "./modes";

export interface Placed { uid: number; id: string; x: number; y: number; rot: 0 | 1 | 2 | 3 }

/** Counters kept for each scope (this life, this prestige, this ascension, this reincarnation, all time). */
export interface Counters {
  cash: string;         // Decimal: cash earned
  spent: string;        // Decimal: cash spent in the shop
  dropped: number; sold: number; lost: number; capped: number;
  upgrades: number; tagsGiven: number; tagBonus: number; rewinds: number;
  bought: number; placed: number; removed: number;
  crates: number; crafts: number; tempers: number; rewards: number;
  rebirths: number; lives: number; skipped: number;
  prestiges: number; ascensions: number; reincarnations: number;
  playMs: number; offlineMs: number; offlineCash: string;
  taps: number; tiles: number; // ore distance travelled, in tiles
  bestOreLog: number;   // best single ore sale (log10 of cash)
  bestRateLog: number;  // best cash per second (log10)
  boosts: number;
}
export type Scope = "life" | "prestige" | "ascension" | "reinc" | "all";
export const SCOPES: Scope[] = ["life", "prestige", "ascension", "reinc", "all"];
export const SCOPE_NAME: Record<Scope, string> = { life: "This life", prestige: "This prestige", ascension: "This ascension", reinc: "This reincarnation", all: "All time" };

export interface ItemStat { bought: number; got: number; dropped: number; sold: number; ups: number; earnedLog: number; maxPlaced: number }
export interface RebirthRec { at: number; from: number; to: number; ms: number; cashLog: number; rewards: string[]; auto: boolean }
export interface LayerRec { at: number; kind: "prestige" | "ascension" | "reinc"; gain: number; currency: number; ms: number; from: number; total: number }

export interface SaveData {
  v: number;
  mode: ModeId;
  created: number; updated: number; lastTick: number;
  cash: string;
  life: number; prestiges: number; ascensions: number; reincarnations: number;
  pp: number; shards: number; karma: number;
  lv: Record<string, number>;
  inv: Record<string, number>;   // items not on the floor
  placed: Placed[];
  nextUid: number;
  blueprint: { id: string; x: number; y: number; rot: 0 | 1 | 2 | 3 }[];
  discovered: Record<string, number>; // first time each item was owned
  c: Record<Scope, Counters>;
  items: Record<string, ItemStat>;
  history: { rebirths: RebirthRec[]; layers: LayerRec[]; lifeMs: number[]; rate: number[] };
  rec: { fastestLifeMs: number; mostLives: number; fastestPrestigeMs: number; fastestAscMs: number; longestSessionMs: number; bestCrate: number };
  starts: { life: number; prestige: number; ascension: number; reinc: number };
  ach: Record<string, number>;
  boost: { until: number; log: number };
  crate: { x: number; y: number; tier: number; at: number } | null;
  nextCrateAt: number;
  settings: { autoRebirth: boolean; rebirthLives: number; autoPrestige: boolean; prestigeAt: number; autoAscend: boolean; autoBuild: boolean };
}
export const blankCounters = (): Counters => ({
  cash: "0", spent: "0", dropped: 0, sold: 0, lost: 0, capped: 0, upgrades: 0, tagsGiven: 0, tagBonus: 0, rewinds: 0, bought: 0, placed: 0, removed: 0,
  crates: 0, crafts: 0, tempers: 0, rewards: 0, rebirths: 0, lives: 0, skipped: 0, prestiges: 0, ascensions: 0, reincarnations: 0,
  playMs: 0, offlineMs: 0, offlineCash: "0", taps: 0, tiles: 0, bestOreLog: -999, bestRateLog: -999, boosts: 0,
});
