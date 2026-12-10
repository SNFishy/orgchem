import type { Tier, TraitId } from "../gen/catalog";
import type { Contract, UpId } from "./economy";

export const SAVE_VERSION = 1;

export interface Spec {
  pid: string;
  grade: number;
  traits: TraitId[];
  tier: Tier;
  at: number;
  prismatic: boolean;
}

export interface SysRecord {
  t: number; // first scanned
  last: number;
  sc: number; // scanner level at last scan
  df: number; // deep-field level at last scan
  best: number; // best tier found (-1 none)
  seen: Record<number, number>; // planet index -> trait bitmask detected
  scans: number;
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

/** [time, pid, codexId, tier, grade, outcome(0 new, 1 replaced specimen, 2 converted, 3 kept-lower(no-op)), dust, traitMask, quality%, scanId] */
export type FindEv = [number, string, string, number, number, number, number, number, number, number];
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
  keep: boolean; // decision for duplicates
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
  prismatic: Record<string, string>;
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
  };
  pending: PendingScan | null;
  tutorial: number;
}
