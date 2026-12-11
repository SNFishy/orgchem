// The four mines. Mine 0 is the original; mines 1 to 3 each have their own ores, trace elements, colours,
// shapes, families, minerals, mutations and seed names, with the same structure so every system works in each.
// The active mine is chosen before anything else loads (see activeWorld), so all the tables built from it agree.

import type { CrystalSystem, Lustre } from "./catalog";

export interface WorldMeta {
  id: number;
  key: string;
  name: string;
  short: string;
  color: string;
  blurb: string;
  /** rank and shards to open it (mine 0 is always open) */
  rank: number;
  cost: number;
}
export const WORLDS: WorldMeta[] = [
  { id: 0, key: "home", name: "Greystone Mine", short: "Greystone", color: "#a99bff", blurb: "Where it all began: quartz, feldspar, ruby and diamond under ordinary rock.", rank: 1, cost: 0 },
  { id: 1, key: "frost", name: "Frostdeep Glacier", short: "Frostdeep", color: "#8fd8ff", blurb: "Blue ice a mile thick, with frozen minerals that only grow in the cold.", rank: 20, cost: 250_000 },
  { id: 2, key: "ember", name: "Ember Rift", short: "Ember Rift", color: "#ff7a3d", blurb: "A volcanic rift of lava tubes, magma glass and crystals born in fire.", rank: 40, cost: 2_500_000 },
  { id: 3, key: "abyss", name: "Abyssal Trench", short: "Abyssal", color: "#3ad0c0", blurb: "The deepest sea floor: pearly shells, vent chimneys and crystals that glow in the dark.", rank: 60, cost: 25_000_000 },
];
export const WORLD_KEY = "cf:world";
/** The mine this page was loaded for. Switching mines saves and reloads the page. */
export function activeWorld(): number {
  try {
    const v = Number(globalThis.localStorage?.getItem(WORLD_KEY) ?? 0);
    return v >= 0 && v < WORLDS.length ? v : 0;
  } catch {
    return 0;
  }
}

// ---------- shape warps: each new shape is an existing generator, bent, twisted, stretched or repeated ----------
export type BaseKind =
  | "prism" | "point" | "cluster" | "druze" | "geode" | "cube" | "octa" | "dodeca" | "tablet" | "needles"
  | "blades" | "sceptre" | "double" | "hopper" | "twin" | "star" | "botryoid" | "phantom" | "cathedral" | "crown"
  | "column" | "pyramid" | "spindle" | "plates" | "rhombo" | "bipyramid" | "barrel" | "fan" | "radiating" | "scaleno"
  | "rosette" | "stalactite" | "trapezo" | "fishtail" | "tower" | "obelisk" | "skeletal" | "japan" | "dendrite" | "halo";
export interface Warp {
  /** twist around the vertical axis, radians from bottom to top */
  tw?: number;
  /** bend sideways, as a fraction of the height */
  bd?: number;
  /** scale of the top relative to the bottom */
  tp?: number;
  /** stretch: x, y, z */
  sc?: [number, number, number];
  /** lean the top over (shear), fraction of the height */
  sh?: number;
  /** repeat the whole shape: in a ring, a spiral, a vertical stack, mirrored, or as a pair */
  arr?: "ring" | "spiral" | "stack" | "mirror" | "pair" | "cross";
  n?: number;
  /** ripple the surface outwards */
  wv?: number;
}
export interface HabitDef { name: string; base: BaseKind; warp?: Warp; blurb: string }

// ---------- mineral name parts ----------
export interface FamilyGen {
  name: string;
  short: string;
  color: string;
  blurb: string;
  /** name stems for this family, the first ones are the commonest */
  stems: string[];
  /** endings for normal and Deep Press minerals */
  ends: string[];
  deepEnds: string[];
  /** made-up element symbols for formulas */
  els: string[];
  systems: CrystalSystem[];
  lustres: Lustre[];
  /** what these minerals are like, for the blurbs */
  looks: string[];
}

export interface WorldData {
  layers: [string, string, string, string][]; // name, depth, colour, blurb
  ores: [string, string, string, string, string][]; // key, name, formula, colour, blurb
  traces: [string, string, string, string, string][]; // key, name, symbol, colour, blurb
  /** 8 trace groups of 5 colours: name, hex, then optional extras */
  tints: [string, string, { glow?: string; shift?: string; opaque?: boolean }?][][];
  habits: HabitDef[];
  families: FamilyGen[];
  fusions: { names: string[]; deep: string[]; blurbs: string[] };
  /** 41 ordinary mutations, then 9 from special places, in the same order and kinds as mine 0 */
  muts: [string, string, string][]; // name, colour, blurb
  /** special seed names and blurbs, keyed like mine 0 */
  seeds: Record<"mutagen" | "giant" | "clear" | "lucky" | "abyss" | "ancient" | "star", [string, string]>;
  /** words used in a few texts */
  words: { fuser: string; tool: string };
}

let loaded: WorldData | null = null;
/** The data of the mine this page plays, set before the catalogue loads (mine 0 has none). */
export function setWorldData(d: WorldData | null) { loaded = d; }
export function worldData(): WorldData | null { return activeWorld() ? loaded : null; }
/** Loads the current mine's data. Call before importing anything built from the catalogue. */
export async function loadWorldData(w = activeWorld()) {
  const mods = [null, () => import("./world-frost"), () => import("./world-ember"), () => import("./world-abyss")];
  const f = mods[w];
  setWorldData(f ? (await f()).default : null);
}

