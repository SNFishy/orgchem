import type { UpId } from "./defs";
import type { RealmState } from "./realms-data";

export const SAVE_VERSION = 2;

/** One forged crystal: [time, crystalId, variant, clarity, carats×100, salt, outcome(0 new entry, 1 new variant, 2 copy, 3 melted, 4 donated, 5 mutated), heat, batchId, mutation?] */
export type FindEv = [number, number, number, number, number, number, number, number, number, number?];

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
  /** forge in the Deep Press: the high-pressure sister mineral, for twice the ore */
  deep?: boolean;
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
  mut: number; // mutation id, -1 for none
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
  /** what happens to copies past keepCopies */
  extras: "melt";
  music: boolean;
  musicVolume: number;
}

export interface Agg {
  /** 2: counts rebuilt so every crystal from any source is in them (see reconcileCounts) */
  fixed?: number;
  tier: number[]; // 6
  variant: number[]; // 8
  heat: number[]; // 4 (forges)
  trace: number[]; // 8 (crystals)
  habit: number[]; // 40
  tint: number[]; // 200
  family: number[]; // 11
  hourWeek: number[]; // 168 crystals forged by weekday×hour
  /** day -> forges, crystals, new entries, shards earned, variants found, ms played */
  days: Record<string, number[]>;
  temper: [number, number, number]; // perfect, good, miss
  shardsIn: Record<string, number>;
  shardsOut: Record<string, number>;
  fusions: number;
  bestCarats: number;
  bestClarity: number;
  /** variants rolled by the forge only (geodes and Starshine excluded), for honest luck stats */
  forgeVar: number[]; // 8
  /** expected counts at the odds in force when each crystal was forged */
  expVar: number[]; // 8
  expTier: number[]; // 6
  /** crystals forged since the last Silver-or-better, Gold-or-better, Rainbow, Shiny; and the longest such droughts */
  since: number[]; // 4
  dry: number[]; // 4
  clarity: number[]; // 10 buckets of 10
  carats: number[]; // 8 buckets, see CARAT_BUCKETS
  batch: Record<number, number>; // batch size -> forges
  outcome: number[]; // 6: new entry, new variant, copy kept, melted, donated, mutated
  /** ore by source: taps, drills while playing, drills while away */
  oreSrc: number[]; // 3
  /** first time each milestone was reached (codex:100, minerals:10, tier:5, var:3 …) */
  ms: Record<string, number>;
  /** day -> end-of-day snapshot: codex, shard balance, xp, minerals */
  snap: Record<string, number[]>;
  /** purchases: time, what, level reached, cost */
  buys: [number, string, number, number][];
}

/** A mutated specimen, kept apart from ordinary copies: time, crystal id, variant, mutation, clarity, carats×100, salt */
export type MutSpec = [number, number, number, number, number, number, number];
/** A cut gem: time, crystal id, variant, cut, grade (0..4), carats×100, mutation (-1 none), salt */
export type Gem = [number, number, number, number, number, number, number, number];
export interface Order {
  id: number;
  who: string;
  kind: string;
  param: number;
  label: string;
  reward: number;
  rep: number;
  item?: string;
  seed?: number;
  at: number;
}
export interface Extras {
  /** crystal id -> first time it entered the Codex (for the timelapse) */
  first: Record<number, number>;
  // mutations
  mut: Record<number, number>;
  mutFirst: Record<number, number>;
  mutSpecs: MutSpec[];
  // seeds and the growth chamber
  seeds: Record<number, number>;
  seedFirst: Record<number, number>;
  chambers: ({ seed: number; at: number; /** mutation the seed carries, if any */ mut?: number; /** variant the seed carries, if any */ v?: number } | null)[];
  /** mutated seeds in the bag: seed id -> mutation -> count */
  mseeds: Record<number, Record<number, number>>;
  /** variant seeds in the bag (Silver, Gold, ...): seed id -> form code ((mutation+1)×8 + variant, variant ≥ 1) -> count */
  vseeds: Record<number, Record<number, number>>;
  harvests: [number, number, number, number, number, number, number][]; // time, seed, crystal, variant, mutation, carats, clarity
  planted: number;
  cracked: number;
  // gems
  gems: Gem[];
  cutTotal: number;
  gemsSold: number;
  /** lifetime cutting record (every gem ever cut, kept or sold) */
  cuts: CutStats;
  // museum
  museum: Record<number, number>; // crystal id -> donation weight
  donations: number;
  // expeditions
  crews: number;
  exps: ({ layer: number; kind: number; at: number } | null)[];
  expDone: number;
  expLog: [number, number, number, string][]; // time, layer, kind, summary
  // boulder
  boulder: { day: string; layer: number; hp: number; max: number; beaten: number; dmg: number };
  // crystal of the day
  cotd: { day: string; id: number; found: boolean };
  cotdFound: number;
  // customers
  orders: Order[];
  orderAt: number;
  orderSeq: number;
  rep: number;
  served: number;
  // trading post
  tokens: number;
  tokensIn: number;
  tokensOut: number;
  traded: number;
  // alchemy
  quint: number;
  quintForges: number;
  alchemy: number;
  // prestige
  embers: number;
  reforges: number;
  reforgeCodex: number;
  reforgeLog: [number, number, number][]; // time, embers gained, codex then
  // pet
  pet: { id: number; v: number; mut: number; salt: number; name: string; lvl: number; xp: number; since: number } | null;
  petFed: number;
  // cosmetics
  look: { accent: string; pedestal: string; frame: string };
  // challenge
  chal: { week: string; forges: number; got: number[]; focus: number; done: boolean; at: number } | null;
  chalBest: Record<string, number>;
  medals: number[]; // bronze, silver, gold counts
  // radar
  radarUses: number;
  /** crystal id -> mutated forms found, each coded mutation×8 + variant */
  mf: Record<number, number[]>;
  /** seed id -> forms harvested, each coded (mutation+1)×8 + variant (mutation −1 = none) */
  sf: Record<number, number[]>;
  /** crystal id -> total ever found per variant (8), mutated ones included */
  fc: Record<number, number[]>;
  /** crystal id -> mutated form code (mutation×8 + variant) -> times found */
  mfc: Record<number, Record<number, number>>;
  /** seed id -> form code ((mutation+1)×8 + variant) -> times harvested */
  sfc: Record<number, Record<number, number>>;
  /** last seen mastery tier of each hall, for tier-up notices */
  mastery: number[];
  /** potions being drunk: kind -> strength (0 Minor, 1 Strong, 2 Grand) and forges left */
  potions: Record<string, { lvl: number; left: number }>;
  /** the colour (tint id) a Colour Dye paints crystals, −1 if none picked */
  dyeTint: number;
  /** potions brewed and drunk, all time */
  brewed: number;
  drunk: number;
  /** crystal id -> bitmask of variants locked against melting, fusing, brewing, trading and so on */
  locked: Record<number, number>;
  /** locked mutated specimens, by specKey() */
  lockedSpecs: Record<string, 1>;
  /** saved searches: where they live, a name, and the list's settings */
  views: { id: number; where: string; name: string; state: Record<string, unknown> }[];
  /** per potion kind: forges, crystals, boosted outcomes seen, outcomes expected without the potion */
  potionLog: Record<string, [number, number, number, number]>;
  /** pinned collection goals: a mineral, shape or colour, aiming for the next mastery tier */
  goals: { kind: "mineral" | "shape" | "colour"; id: number; tier: number; at: number }[];
  goalsDone: number;
  /** personal bests: key -> [value, when set] */
  quests?: import("./quests").QuestState;
  boss?: import("./quests").BossState;
  /** boss wins per mine (shared across mines) */
  bossWins?: Record<number, number>;
  /** which period a running record was last cheered in */
  recordRun?: Record<string, string>;
  records: Record<string, [number, number]>;
  /** records beaten: time, key, new value, old value */
  recordLog: [number, string, number, number][];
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
  x: Extras;
  /** the mine this save is playing in (0 = Greystone) */
  world?: number;
  /** mines that have been unlocked */
  opened?: number[];
  /** the per-mine progress of every mine that is not the current one */
  worlds?: Record<number, Partial<SaveData>>;
  /** progress in Skyreach and Clockwork, plus the collections; shared by every mine */
  realm?: RealmState;
}

export interface CutStats {
  spent: number;
  /** shards earned selling gems */
  earned: number;
  byCut: number[];
  byGrade: number[];
  byVariant: number[];
  byTier: number[];
  mutated: number;
  /** total carats of gems cut (hundredths) */
  carats: number;
  /** most valuable gem ever cut: [value, id, v, cut, grade, carats, mut, time] */
  best: number[] | null;
  /** recent cuts: [time, id, v, cut, grade, carats, mut, cost, value] */
  log: number[][];
}
