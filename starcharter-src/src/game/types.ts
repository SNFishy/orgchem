import type { Tier, TraitId } from "../gen/catalog";
import type { Contract, UpId } from "./economy";

export const SAVE_VERSION = 3;

export interface Spec {
  pid: string;
  grade: number;
  traits: TraitId[];
  tier: Tier;
  at: number;
  /** variant of the specimen planet (0 normal … 7 shiny rainbow) */
  v: number;
}

export interface SysRecord {
  t: number; // first scanned
  last: number;
  sc: number; // scanner level at last scan
  df: number; // deep-field level at last scan
  best: number; // best tier found (-1 none)
  seen: Record<number, number>; // planet index -> trait bitmask detected
  scans: number;
  ph?: string[]; // phenomena seen
}

export interface WorldMeta {
  name?: string;
  note?: string;
  fav?: boolean;
}

export interface Lead {
  g: number;
  s: number;
  kind: "tier" | "codex" | "cat";
  label: string;
  at: number;
}

/** [time, pid, codexId, tier, grade, outcome(0 new entry, 1 new specimen, 2 to vault, 3 trait update), dust, traitMask, quality%, scanId, variant] */
export type FindEv = [number, string, string, number, number, number, number, number, number, number, number?];
/** [time, galaxy, system, detected, perfect, good, miss, mode(0 minigame,1 quick,2 probe,3 rescan), durationMs, bestTier, newEntries] */
export type ScanEv = [number, number, number, number, number, number, number, number, number, number, number];
/** [time, amount (signed), source] */
export type DustEv = [number, number, string];

export interface Session {
  start: number;
  end: number;
  scans: number;
  finds: number;
  dust: number;
}

export interface PendingFind {
  pid: string;
  /** variant forced to Gold by the pity counter */
  pity?: boolean;
  quality: number;
  grade: number;
  traits: TraitId[];
  tier: Tier;
  isNew: boolean;
  newTraits: TraitId[]; // anomalies newly found on a rescan of a known planet
  keep: boolean; // becomes the specimen
  variant: number;
  newVariant: boolean;
  colossal: boolean;
  prevGrade: number | null;
  rescanOnly: boolean; // planet already catalogued, only new traits
}

export interface PendingScan {
  id: number;
  at: number;
  systems: { g: number; s: number }[];
  mode: number;
  perfect: number;
  good: number;
  miss: number;
  duration: number;
  finds: PendingFind[];
}

export interface Settings {
  autoKeep: boolean;
  sound: boolean;
  reducedMotion: boolean;
  quality: "auto" | "high" | "low";
  showOrbits: boolean;
  scanMode: "minigame" | "quick";
  /** normal copies kept per entry before extras are recycled automatically */
  keepCopies: number;
  autopilot: boolean;
  volume: number;
}

export interface Expedition {
  id: number;
  g: number;
  start: number;
  end: number;
  dur: number; // index into EXPEDITIONS
}

/** A unique collectible copy: mutated, sized, Void, first edition or mint. */
export interface Special {
  id: number;
  kind: "planet" | "mini";
  /** codex id for planets, "seed-idx" for minis */
  ref: string;
  pid?: string;
  v: number;
  mut: number;
  size: number;
  void?: 1;
  fe?: 1;
  /** colour form of a planet special */
  st?: number;
  mint?: 1;
  grade?: number;
  at: number;
  /** placed on a museum pedestal */
  shown?: 1;
}

export interface Plot {
  seed: number;
  mutated: boolean;
  /** variant and mutation of the planted seed (passed on to the mini) */
  v?: number;
  mut?: number;
  start: number;
  end: number;
  watered: boolean;
}

export interface CollectState {
  mutsSeen: Record<number, number>;
  specials: Special[];
  nextSpecial: number;
  /** legacy seed bags, moved into sbag on load */
  seeds: Record<number, number>;
  mseeds: Record<number, number>;
  /** seeds held, keyed "seedId:variant:mutation" */
  sbag: Record<string, number>;
  /** every variant x mutation combo ever owned. "p:<codexId>" -> (strain*8+v)*M+mut, "s:<seed>" and "m:<seed>-<idx>" -> v*M+mut (M = mutations+1) */
  combos: Record<string, number[]>;
  combosInit?: number;
  /** museum hall tiers already announced, per galaxy */
  hallTier: Record<number, number>;
  /** pinned collectibles (detail refs), shown first in every list */
  pins?: string[];
  plots: (Plot | null)[];
  /** seed id -> 32 words of bits for its 1000 minis */
  minis: Record<number, number[]>;
  miniInv: Record<string, number>;
  harvests: number;
  moons: Record<number, number>;
  creatures: Record<number, number>;
  minerals: Record<number, number>;
  rings: Record<number, number>;
  consts: Record<number, number>;
  constNames: Record<number, string>;
  mythClues: Record<number, number>;
  mythLoc: Record<number, [number, number]>;
  myths: Record<number, number>;
  seasonal: Record<number, number>;
  hybrids: Record<number, number>;
  lore: number;
  frames: Record<string, number>;
  cardFrame: Record<string, string>;
  badges: string[];
  orrery: { star: string; items: string[] };
  /** pedestal slot -> item ref ("copy:cid:v", "sp:id", "mini:seed-idx", "myth:id", "season:id", "hybrid:id") */
  museum: (string | null)[];
  museumLast: number;
  museumEarned: number;
  collectors: { day: string; done: number[] };
  auction: { block: number; bids: Record<number, number> };
  auctionsWon: number;
  fusions: number;
}

export interface SaveData {
  col: CollectState;
  v: number;
  seed: number;
  slot: number;
  name: string;
  created: number;
  updated: number;
  playMs: number;
  stardust: number;
  fragments: number[];
  up: Record<UpId, number>;
  unlocked: number[];
  galaxy: number;
  scanned: Record<string, SysRecord>;
  specimens: Record<string, Spec>;
  found: Record<string, number>;
  /** codexId -> bitmask of variants ever owned */
  vars: Record<string, number>;
  /** codexId -> copies held per variant (length 8) */
  inv: Record<string, number[]>;
  /** pid -> variant, for planets that rolled anything but normal */
  pv: Record<string, number>;
  /** new planets charted since the last Gold-or-better (Gold is guaranteed at PITY_GOLD) */
  pity?: number;
  /** scan crate: systems charted toward the next crate, and crates opened from it */
  crate?: { n: number; got: number };
  /** consumables: boosts, crates, shards */
  items: Record<string, number>;
  /** active boosts -> scans left */
  boosts: Record<string, number>;
  xp: number;
  rankPaid: number;
  daily: { last: string; streak: number; total: number };
  trader: { day: string; bought: number[] };
  expeditions: Expedition[];
  sets: Record<string, number>;
  index: Record<string, number>;
  wish: string[];
  showcase: string[];
  title: string;
  theme: string;
  worlds: Record<string, WorldMeta>;
  leads: Lead[];
  contracts: { day: string; items: Contract[]; week: string; bounty: Contract | null };
  ach: Record<string, number>;
  log: { finds: FindEv[]; scans: ScanEv[]; dust: DustEv[] };
  sessions: Session[];
  settings: Settings;
  counters: {
    perfect: number;
    good: number;
    miss: number;
    streak: number;
    bestStreak: number;
    probes: number;
    leadsUsed: number;
    contracts: number;
    scanId: number;
    rescans: number;
    warps: number;
    forged: number;
    infused: number;
    recycled: number;
    crates: number;
    expeditions: number;
    autoScans: number;
    traderBuys: number;
    boostsUsed: number;
    vfinds: number[];
  };
  pending: PendingScan | null;
  tutorial: number;
  /** page tours already seen */
  tours?: string[];
  /** when the save was last exported, and when the backup reminder may show again */
  backup?: { last: number; snooze: number };
  /** the universe this save is in right now (0 Prime, 1 Verdant, 2 Ember, 3 Abyss) */
  realm?: number;
  /** universes you're not in right now, packed away until you return */
  realms?: Record<number, Partial<SaveData>>;
  /** universes ever entered */
  visited?: number[];
  /** shared across universes: multiverse milestones claimed, rift worlds, weekly limited mutations, companions */
  mv?: { claimed: string[]; rifts: Record<number, number>; limited: Record<number, number>; pets: Record<number, number>; pet?: number; petsFound: number };
  /** frontier waves opened per galaxy (each adds more systems) */
  frontier?: Record<number, number>;
  /** Ember: heat from scanning (0..100) */
  heat?: number;
  /** this universe's outposts, terraforming, sky events, rival race and card binder */
  ops?: import("./opscore").OpsState;
  /** shared across universes: crew, ship looks and wormhole records */
  fleet?: import("./opscore").FleetState;
}
