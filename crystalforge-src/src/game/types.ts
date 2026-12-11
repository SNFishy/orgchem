import type { UpId } from "./defs";

export const SAVE_VERSION = 1;

/** One forged crystal: [time, crystalId, variant, clarity, carats×100, salt, outcome(0 new entry, 1 new variant, 2 copy, 3 melted), heat, batchId] */
export type FindEv = [number, number, number, number, number, number, number, number, number];

export interface Session {
  start: number;
  end: number;
  forges: number;
  crystals: number;
  newEntries: number;
  shards: number;
}

export interface Recipe {
  a: number;
  b: number;
  trace: number;
  heat: number;
  batch: number;
}

export interface Find {
  id: number;
  variant: number;
  clarity: number;
  carats: number; // ×100
  salt: number;
  outcome: number; // 0 new entry, 1 new variant, 2 copy kept, 3 melted
  shards: number;
  fusion: boolean;
  best: boolean; // became the specimen for its entry
}

export interface ForgeResult {
  id: number;
  at: number;
  recipe: Recipe;
  temper: number; // 0..1
  finds: Find[];
  newMineral: number | null;
  shards: number;
  xp: number;
  auto: boolean;
}

export interface Commission {
  id: string;
  kind: string;
  label: string;
  target: number;
  progress: number;
  param?: number;
  reward: { shards?: number; items?: Record<string, number>; xp?: number };
  done: boolean;
  claimed: boolean;
}

export interface Settings {
  sound: boolean;
  volume: number;
  reducedMotion: boolean;
  quality: "auto" | "high" | "low";
  temper: "minigame" | "quick";
  /** normal copies kept per crystal before extras melt into shards */
  keepCopies: number;
  autoKiln: boolean;
  compact: boolean;
}

export interface Agg {
  tier: number[]; // 6
  variant: number[]; // 8
  heat: number[]; // 4 (forges)
  trace: number[]; // 8 (crystals)
  habit: number[]; // 20
  tint: number[]; // 40
  family: number[]; // 11
  hourWeek: number[]; // 168 crystals forged by weekday×hour
  days: Record<string, [number, number, number, number]>; // day -> forges, crystals, new entries, shards earned
  temper: [number, number, number]; // perfect, good, miss
  shardsIn: Record<string, number>;
  shardsOut: Record<string, number>;
  fusions: number;
  bestCarats: number;
  bestClarity: number;
}

export interface SaveData {
  v: number;
  slot: number;
  name: string;
  seed: number;
  created: number;
  updated: number;
  playMs: number;
  shards: number;
  ores: number[];
  oreMined: number[];
  oreSpent: number[];
  traces: number[];
  traceSpent: number[];
  layers: number; // number of layers open
  drills: number[];
  lastTick: number;
  tapCount: number;
  up: Record<UpId, number>;
  /** crystal id -> bitmask of variants ever owned (a set bit 0 means the normal one) */
  own: Record<number, number>;
  /** crystal id -> copies held per variant (length 8) */
  inv: Record<number, number[]>;
  /** crystal id -> best specimen [clarity, carats×100, salt, variant, time] */
  best: Record<number, [number, number, number, number, number]>;
  /** crystal id -> times forged */
  cnt: Record<number, number>;
  /** mineral id -> first discovered */
  minerals: Record<number, number>;
  /** pairKey -> times forged */
  recipes: Record<string, number>;
  items: Record<string, number>;
  boosts: Record<string, number>;
  xp: number;
  rankPaid: number;
  title: string;
  daily: { last: string; streak: number; total: number };
  market: { day: string; bought: number[] };
  commissions: { day: string; items: Commission[]; week: string; weekly: Commission | null };
  sets: Record<string, number>;
  ach: Record<string, number>;
  wish: number[];
  favs: number[];
  showcase: [number, number][]; // [crystalId, variant]
  gallery: ([number, number] | null)[];
  halls: number;
  last: Recipe;
  focus: { habit: number; tint: number }; // -1 none; set by moulds / lenses for the next forge
  kiln: { acc: number; made: number };
  log: FindEv[];
  forgeLog: [number, number, number, number, number, number, number, number][]; // time, a, b, trace, heat, batch, temper×100, auto
  agg: Agg;
  sessions: Session[];
  settings: Settings;
  counters: {
    forges: number;
    crystals: number;
    melted: number;
    fused: number;
    geodes: number;
    marketBuys: number;
    commissions: number;
    perfectStreak: number;
    bestPerfectStreak: number;
    autoForges: number;
    shiny: number;
    shardsEarned: number;
    shardsSpent: number;
    taps: number;
    offlineMs: number;
  };
  tutorial: number;
}
