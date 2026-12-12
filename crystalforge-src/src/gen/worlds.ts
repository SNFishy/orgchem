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
  /** which world (group of four mines) it belongs to: 0 Overworld, 1 Skyreach Isles, 2 Clockwork Depths */
  realm: number;
}
export interface RealmMeta { id: number; name: string; short: string; color: string; blurb: string; how: string; mines: number[] }
export const REALMS: RealmMeta[] = [
  { id: 0, name: "The Overworld", short: "Overworld", color: "#a99bff", blurb: "The four mines you know: rock, ice, fire and sea.", how: "Open each mine with rank and shards.", mines: [0, 1, 2, 3] },
  { id: 1, name: "Skyreach Isles", short: "Skyreach", color: "#9fe3ff", blurb: "Floating islands above the clouds, joined by bridges you build yourself.", how: "Send expeditions for bridge parts, then build a bridge to each island.", mines: [4, 5, 6, 7] },
  { id: 2, name: "Clockwork Depths", short: "Clockwork", color: "#e0b25a", blurb: "A buried machine city of brass, mercury and a crystal heart.", how: "Earn Insight from discoveries and research your way down.", mines: [8, 9, 10, 11] },
];
export const WORLDS: WorldMeta[] = [
  { id: 0, key: "home", name: "Greystone Mine", short: "Greystone", color: "#a99bff", blurb: "Where it all began: quartz, feldspar, ruby and diamond under ordinary rock.", rank: 1, cost: 0, realm: 0 },
  { id: 1, key: "frost", name: "Frostdeep Glacier", short: "Frostdeep", color: "#8fd8ff", blurb: "Blue ice a mile thick, with frozen minerals that only grow in the cold.", rank: 20, cost: 250_000, realm: 0 },
  { id: 2, key: "ember", name: "Ember Rift", short: "Ember Rift", color: "#ff7a3d", blurb: "A volcanic rift of lava tubes, magma glass and crystals born in fire.", rank: 40, cost: 2_500_000, realm: 0 },
  { id: 3, key: "abyss", name: "Abyssal Trench", short: "Abyssal", color: "#3ad0c0", blurb: "The deepest sea floor: pearly shells, vent chimneys and crystals that glow in the dark.", rank: 60, cost: 25_000_000, realm: 0 },
  { id: 4, key: "cloud", name: "Cloudtop Meadows", short: "Cloudtop", color: "#bfe9ff", blurb: "Grass and wildflowers on an island in the sky, with crystals that grow from the clouds.", rank: 0, cost: 0, realm: 1 },
  { id: 5, key: "storm", name: "Stormspire", short: "Stormspire", color: "#8a9cff", blurb: "A rock needle wrapped in thunderheads, where lightning makes glass.", rank: 0, cost: 0, realm: 1 },
  { id: 6, key: "ruins", name: "Windworn Ruins", short: "Ruins", color: "#d8c39a", blurb: "The broken temples of a lost sky people, carved with glowing glyphs.", rank: 0, cost: 0, realm: 1 },
  { id: 7, key: "stardust", name: "Stardust Isle", short: "Stardust", color: "#ffd6ff", blurb: "The highest island, close enough to the stars to catch their dust.", rank: 0, cost: 0, realm: 1 },
  { id: 8, key: "brass", name: "Brass Foundry", short: "Foundry", color: "#e0b25a", blurb: "The top floor of the machine city: furnaces, gears and oil-slick crystals.", rank: 0, cost: 0, realm: 2 },
  { id: 9, key: "mercury", name: "Quicksilver Lake", short: "Quicksilver", color: "#c9d3dc", blurb: "An underground lake of liquid metal with crystals floating on top.", rank: 0, cost: 0, realm: 2 },
  { id: 10, key: "engine", name: "Crystal Engine", short: "Engine", color: "#7ef0d0", blurb: "Giant humming machines powered by resonant crystal cores.", rank: 0, cost: 0, realm: 2 },
  { id: 11, key: "core", name: "World Core", short: "Core", color: "#ff5a7a", blurb: "The very centre of everything, where crystals form in core fire.", rank: 0, cost: 0, realm: 2 },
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
  const mods = [
    null, () => import("./world-frost"), () => import("./world-ember"), () => import("./world-abyss"),
    () => import("./world-cloud"), () => import("./world-storm"), () => import("./world-ruins"), () => import("./world-stardust"),
    () => import("./world-brass"), () => import("./world-mercury"), () => import("./world-engine"), () => import("./world-core"),
  ];
  const f = mods[w];
  setWorldData(f ? (await f()).default : null);
}

