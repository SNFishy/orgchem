import type { Tier, TraitId } from "../gen/catalog";
import type { Contract, UpId } from "./economy";

export const SAVE_VERSION = 2;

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

export interface SaveData {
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
}
