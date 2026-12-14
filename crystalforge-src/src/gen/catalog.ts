// Static game data: rarity tiers, ores and mine layers, trace elements and tints, crystal habits,
// minerals, the recipe table, variants, and the 2,000,000-entry Codex (decoded from an id, never stored).

import { activeWorld, worldData, WORLDS, type Warp, type FamilyGen } from "./worlds";
import { Rng, hash32 } from "./rng";

/** The mine this page was loaded for (0 = Greystone). */
export const WORLD = activeWorld();
const WD = worldData();

export const TIERS = [
  { id: 0, name: "Common", color: "#a7b0bf", shards: 2 },
  { id: 1, name: "Uncommon", color: "#6fd39c", shards: 5 },
  { id: 2, name: "Rare", color: "#5aa9ff", shards: 14 },
  { id: 3, name: "Epic", color: "#b88aff", shards: 40 },
  { id: 4, name: "Legendary", color: "#ffc451", shards: 120 },
  { id: 5, name: "Mythic", color: "#ff6b93", shards: 400 },
] as const;
export type Tier = 0 | 1 | 2 | 3 | 4 | 5;
export const tierName = (t: number) => TIERS[t].name;
export const tierColor = (t: number) => TIERS[t].color;

// ---------- Mine layers and ores ----------
export interface Layer {
  id: number;
  name: string;
  depth: string;
  cost: number; // shards to open
  rank: number; // forge rank needed
  color: string;
  blurb: string;
}
const HOME_LAYERS: Layer[] = [
  { id: 0, name: "Surface Quarry", depth: "0 m", cost: 0, rank: 1, color: "#b9a58a", blurb: "Sun-bleached rock and river gravel. Everyone starts here." },
  { id: 1, name: "Iron Gallery", depth: "120 m", cost: 250, rank: 2, color: "#a8604a", blurb: "Rust-red tunnels cut through banded iron and old salt beds." },
  { id: 2, name: "Echo Caverns", depth: "480 m", cost: 1500, rank: 4, color: "#4fa3a0", blurb: "Cathedral-sized caves dripping with copper-green and sulfur-yellow." },
  { id: 3, name: "Deep Vein", depth: "1.4 km", cost: 8000, rank: 7, color: "#7d7fd6", blurb: "Hot, narrow seams where boron and phosphate brines once flowed." },
  { id: 4, name: "Magma Chamber", depth: "6 km", cost: 40000, rank: 11, color: "#ff7a3d", blurb: "Pegmatite pockets beside living magma. Carbon turns to diamond here." },
  { id: 5, name: "Starfall Crater", depth: "Impact site", cost: 200000, rank: 16, color: "#c9a8ff", blurb: "A meteorite strike that left Starstone scattered through the ejecta." },
];

export interface Ore {
  id: number;
  key: string;
  name: string;
  formula: string;
  layer: number;
  color: string;
  family: number; // home mineral family (-1 for Starstone)
  blurb: string;
}
const HOME_ORES: Ore[] = [
  { id: 0, key: "silica", name: "Silica", formula: "SiO₂", layer: 0, color: "#d9d4c7", family: 0, blurb: "Quartz sand and chert. The backbone of most crystals." },
  { id: 1, key: "calcite", name: "Limestone", formula: "CaCO₃", layer: 0, color: "#e8dcc0", family: 2, blurb: "Pale sedimentary rock made of ancient shells." },
  { id: 2, key: "feldspar", name: "Feldspar", formula: "KAlSi₃O₈", layer: 0, color: "#e6b8a0", family: 1, blurb: "Pink and cream blocks from weathered granite." },
  { id: 3, key: "iron", name: "Haematite", formula: "Fe₂O₃", layer: 1, color: "#a3483a", family: 3, blurb: "Heavy red-grey iron ore that streaks blood red." },
  { id: 4, key: "halite", name: "Rock Salt", formula: "NaCl", layer: 1, color: "#f0e8ee", family: 4, blurb: "Cubic salt from a dried-up inland sea." },
  { id: 5, key: "bauxite", name: "Bauxite", formula: "Al(OH)₃", layer: 1, color: "#c4774a", family: 3, blurb: "Earthy aluminium ore, rusty and full of pebbles." },
  { id: 6, key: "fluor", name: "Fluorspar", formula: "CaF₂", layer: 2, color: "#9b7fe0", family: 4, blurb: "Glowing purple-green cubes that fluoresce under UV." },
  { id: 7, key: "sulfur", name: "Sulfur", formula: "S", layer: 2, color: "#f0d23a", family: 5, blurb: "Bright yellow crusts from volcanic vents." },
  { id: 8, key: "copper", name: "Malachite Ore", formula: "Cu₂CO₃(OH)₂", layer: 2, color: "#3fae7a", family: 9, blurb: "Banded green copper ore, prized since antiquity." },
  { id: 9, key: "borax", name: "Borax", formula: "Na₂B₄O₇", layer: 3, color: "#e0eef0", family: 8, blurb: "Soft white crystals from evaporated borate lakes." },
  { id: 10, key: "phosphate", name: "Phosphorite", formula: "Ca₅(PO₄)₃", layer: 3, color: "#8a9a6a", family: 8, blurb: "Dark nodules rich in phosphorus." },
  { id: 11, key: "zircon", name: "Zircon Sand", formula: "ZrSiO₄", layer: 3, color: "#c9a06a", family: 7, blurb: "Tiny, nearly indestructible grains older than continents." },
  { id: 12, key: "beryl", name: "Beryl Ore", formula: "Be₃Al₂Si₆O₁₈", layer: 4, color: "#7fd0c0", family: 6, blurb: "Pegmatite ore carrying beryllium, mother of emeralds." },
  { id: 13, key: "lithium", name: "Spodumene", formula: "LiAlSi₂O₆", layer: 4, color: "#e8b8d8", family: 8, blurb: "Pale lithium ore that splits into long laths." },
  { id: 14, key: "carbon", name: "Graphite", formula: "C", layer: 4, color: "#3a3d44", family: 9, blurb: "Soft black carbon. Squeeze it hard enough and it changes." },
  { id: 15, key: "starstone", name: "Starstone", formula: "?", layer: 5, color: "#c9a8ff", family: -1, blurb: "Meteoric glass that hums faintly. Fuses with anything." },
];
export const STARSTONE = 15;
export const LAYERS: Layer[] = WD ? HOME_LAYERS.map((l, i) => ({ ...l, name: WD.layers[i][0], depth: WD.layers[i][1], color: WD.layers[i][2], blurb: WD.layers[i][3] })) : HOME_LAYERS;
export const ORES: Ore[] = WD ? HOME_ORES.map((o, i) => ({ ...o, key: WD.ores[i][0], name: WD.ores[i][1], formula: WD.ores[i][2], color: WD.ores[i][3], blurb: WD.ores[i][4] })) : HOME_ORES;

// ---------- Trace elements and tints ----------
export interface Trace {
  id: number;
  key: string;
  name: string;
  symbol: string;
  layer: number;
  color: string;
  blurb: string;
}
const HOME_TRACES: Trace[] = [
  { id: 0, key: "pure", name: "Pure", symbol: "—", layer: 0, color: "#e8eef5", blurb: "No trace element. Clear, milky and smoky crystals. Free." },
  { id: 1, key: "fe", name: "Iron", symbol: "Fe", layer: 0, color: "#c9853a", blurb: "Iron gives yellows, ambers, purples and the blue of sapphire." },
  { id: 2, key: "cr", name: "Chromium", symbol: "Cr", layer: 1, color: "#e0315a", blurb: "Chromium makes rubies red and emeralds green." },
  { id: 3, key: "cu", name: "Copper", symbol: "Cu", layer: 2, color: "#2fc0b0", blurb: "Copper paints crystals turquoise, teal and sky blue." },
  { id: 4, key: "mn", name: "Manganese", symbol: "Mn", layer: 2, color: "#f07aa8", blurb: "Manganese gives the pinks and roses of rhodochrosite." },
  { id: 5, key: "co", name: "Cobalt", symbol: "Co", layer: 3, color: "#3a5ae8", blurb: "Cobalt gives deep blues and violets." },
  { id: 6, key: "v", name: "Vanadium", symbol: "V", layer: 4, color: "#8ee04a", blurb: "Vanadium gives limes, mints and jade greens." },
  { id: 7, key: "ae", name: "Aether", symbol: "Æ", layer: 5, color: "#b98cff", blurb: "Starstone dust. Crystals grown with it glow in the dark." },
];

export interface Tint {
  id: number;
  name: string;
  trace: number;
  hex: string;
  rar: number; // rarity points
  glow?: string; // emissive colour
  shift?: string; // colour-change partner (seen at grazing angles)
  opaque?: boolean;
  colour: number; // base colour 0..39
  tone: number; // 0..4
}
export const TRACES: Trace[] = WD ? HOME_TRACES.map((t, i) => ({ ...t, key: WD.traces[i][0], name: WD.traces[i][1], symbol: WD.traces[i][2], color: WD.traces[i][3], blurb: WD.traces[i][4] })) : HOME_TRACES;

const T = (name: string, hex: string, rar: number, x: Partial<Tint> = {}) => ({ name, hex, rar, ...x });
const HOME_TINT_GROUPS: Omit<Tint, "id" | "trace" | "colour" | "tone">[][] = [
  [T("Clear", "#eef5fb", 0), T("Milky", "#f1ece4", 0, { opaque: true }), T("Frosted", "#cfe3ef", 0), T("Smoky", "#7a6a5e", 1), T("Jet", "#25242c", 2, { opaque: true })],
  [T("Citrine", "#f2b632", 0), T("Olive", "#8f9e3c", 0), T("Amber", "#e3821c", 1), T("Amethyst", "#9b5cf0", 1), T("Sapphire", "#2f5fe0", 2)],
  [T("Viridian", "#2f8f78", 0), T("Crimson", "#d0203a", 1), T("Ruby", "#e0115f", 2), T("Emerald", "#16b06a", 2), T("Alexandrite", "#2f9f86", 3, { shift: "#b0306a" })],
  [T("Teal", "#1f8f9a", 0), T("Verdigris", "#4fb38a", 0), T("Turquoise", "#3fd0c8", 1), T("Azure", "#3fa4ff", 1), T("Cerulean", "#2370d0", 2)],
  [T("Rose", "#f08aa8", 0), T("Blush", "#f6bcc8", 0), T("Peach", "#f6a67a", 1), T("Raspberry", "#c02a64", 1), T("Magenta", "#e03aa8", 2)],
  [T("Periwinkle", "#8c9cf4", 0), T("Cobalt", "#2340d8", 1), T("Indigo", "#4030b0", 1), T("Violet", "#8a3cf0", 1), T("Midnight", "#1c2468", 2)],
  [T("Lime", "#9ee03a", 0), T("Mint", "#8af0c0", 0), T("Chartreuse", "#c8f03a", 1), T("Jade", "#2fa36a", 1), T("Spring", "#3ff08a", 2)],
  [T("Ember", "#ff6a2a", 2, { glow: "#ff5a1a" }), T("Aurora", "#5cffc8", 3, { glow: "#3affb0", shift: "#6a8cff" }), T("Nebula", "#c85cff", 3, { glow: "#b04aff", shift: "#ff6ab0" }), T("Starlight", "#fff2c0", 3, { glow: "#fff0b0" }), T("Void", "#2a1450", 3, { glow: "#7a3aff" })],
];
const TINT_GROUPS = WD ? HOME_TINT_GROUPS.map((g, gi) => g.map((t, i) => { const w = WD.tints[gi][i]; return { name: w[0], hex: w[1], rar: t.rar, ...(w[2] ?? {}) }; })) : HOME_TINT_GROUPS;
/** The 40 base colours, 5 per trace element. */
export const COLOURS: (Omit<Tint, "colour" | "tone">)[] = TINT_GROUPS.flatMap((g, trace) => g.map((t, i) => ({ ...t, id: trace * 5 + i, trace })));
/** Every colour comes in 5 tones, so there are 200 tints: tint id = colour × 5 + tone. */
export const TONES = [
  { id: 0, key: "pure", name: "Pure", prefix: "", rar: 0, l: 0, s: 0 },
  { id: 1, key: "pale", name: "Pale", prefix: "Pale ", rar: 0, l: 0.16, s: -0.12 },
  { id: 2, key: "deep", name: "Dusky", prefix: "Dusky ", rar: 1, l: -0.14, s: 0.06 },
  { id: 3, key: "misty", name: "Misty", prefix: "Misty ", rar: 1, l: 0.05, s: -0.35 },
  { id: 4, key: "vivid", name: "Vivid", prefix: "Vivid ", rar: 2, l: 0.02, s: 0.3 },
] as const;
function shade(hex: string, dl: number, ds: number): string {
  const n = parseInt(hex.slice(1), 16);
  let r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  let h = 0, sat = 0;
  const l = (mx + mn) / 2;
  if (mx !== mn) {
    const d = mx - mn;
    sat = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  const L = Math.max(0.04, Math.min(0.96, l + dl)), S = Math.max(0, Math.min(1, sat + ds));
  const q = L < 0.5 ? L * (1 + S) : L + S - L * S, pp = 2 * L - q;
  const f = (t: number) => { t = (t + 1) % 1; return t < 1 / 6 ? pp + (q - pp) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? pp + (q - pp) * (2 / 3 - t) * 6 : pp; };
  [r, g, b] = mx === mn ? [L, L, L] : [f(h + 1 / 3), f(h), f(h - 1 / 3)];
  return "#" + [r, g, b].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}
export const TINTS: Tint[] = COLOURS.flatMap((c) => TONES.map((tn) => ({
  ...c,
  id: c.id * 5 + tn.id,
  colour: c.id,
  tone: tn.id,
  name: tn.prefix + c.name,
  rar: c.rar + tn.rar,
  hex: tn.id ? shade(c.hex, tn.l, tn.s) : c.hex,
  glow: c.glow && tn.id ? shade(c.glow, tn.l * 0.5, tn.s) : c.glow,
})));
/** Tint id from a colour (0..39) and a tone (0..4). */
export const tintOf = (colour: number, tone: number) => colour * 5 + tone;
export const TINTS_PER_TRACE = TINTS.length / 8; // 25

// ---------- Habits (crystal shapes) ----------
export type HabitKind =
  | "prism" | "point" | "cluster" | "druze" | "geode" | "cube" | "octa" | "dodeca" | "tablet" | "needles"
  | "blades" | "sceptre" | "double" | "hopper" | "twin" | "star" | "botryoid" | "phantom" | "cathedral" | "crown"
  | "column" | "pyramid" | "spindle" | "plates" | "rhombo" | "bipyramid" | "barrel" | "fan" | "radiating" | "scaleno"
  | "rosette" | "stalactite" | "trapezo" | "fishtail" | "tower" | "obelisk" | "skeletal" | "japan" | "dendrite" | "halo";
export interface Habit {
  id: number;
  kind: HabitKind;
  name: string;
  rar: number;
  blurb: string;
  /** how a newer mine bends, twists or repeats the base shape */
  warp?: Warp;
}
const HOME_HABITS: Habit[] = [
  { id: 0, kind: "prism", name: "Prism", rar: 0, blurb: "A single six-sided column ending in a point." },
  { id: 1, kind: "point", name: "Point", rar: 0, blurb: "A tall, tapering tower crystal." },
  { id: 2, kind: "cluster", name: "Cluster", rar: 0, blurb: "A family of points grown together on a rock." },
  { id: 3, kind: "tablet", name: "Tablet", rar: 0, blurb: "A flat, plate-like crystal." },
  { id: 4, kind: "cube", name: "Cube", rar: 0, blurb: "Perfect right angles on every face." },
  { id: 5, kind: "druze", name: "Druze", rar: 1, blurb: "A glittering carpet of tiny crystals on a slab." },
  { id: 6, kind: "octa", name: "Octahedron", rar: 1, blurb: "Eight triangular faces, like two pyramids base to base." },
  { id: 7, kind: "blades", name: "Blades", rar: 1, blurb: "Flattened, knife-like crystals fanning out." },
  { id: 8, kind: "needles", name: "Needles", rar: 1, blurb: "A spray of hair-thin acicular crystals." },
  { id: 9, kind: "double", name: "Double Point", rar: 1, blurb: "Terminated at both ends, grown floating in clay." },
  { id: 10, kind: "botryoid", name: "Botryoid", rar: 1, blurb: "Rounded bubbles like a bunch of grapes." },
  { id: 11, kind: "geode", name: "Geode", rar: 2, blurb: "A hollow stone cracked open to show a crystal lining." },
  { id: 12, kind: "dodeca", name: "Dodecahedron", rar: 2, blurb: "Twelve rhombic faces, the classic garnet form." },
  { id: 13, kind: "sceptre", name: "Sceptre", rar: 2, blurb: "A slim stem crowned by a larger second growth." },
  { id: 14, kind: "twin", name: "Twin", rar: 2, blurb: "Two crystals sharing a plane, splayed in a V." },
  { id: 15, kind: "hopper", name: "Hopper", rar: 2, blurb: "Stepped, hollow faces from crystals grown too fast." },
  { id: 16, kind: "phantom", name: "Phantom", rar: 2, blurb: "A ghost of an earlier crystal trapped inside." },
  { id: 17, kind: "star", name: "Star", rar: 3, blurb: "Six arms radiating from one heart." },
  { id: 18, kind: "cathedral", name: "Cathedral", rar: 3, blurb: "Terraced spires stacked like a gothic tower." },
  { id: 19, kind: "crown", name: "Crown", rar: 3, blurb: "A ring of points around a great central crystal." },
  { id: 20, kind: "column", name: "Column", rar: 0, blurb: "A stout, flat-topped column like a stone pillar." },
  { id: 21, kind: "pyramid", name: "Pyramid", rar: 0, blurb: "Four sloping faces meeting at a single peak." },
  { id: 22, kind: "spindle", name: "Spindle", rar: 0, blurb: "Swollen in the middle and pointed at both ends." },
  { id: 23, kind: "plates", name: "Plates", rar: 0, blurb: "A loose stack of thin, overlapping plates." },
  { id: 24, kind: "rhombo", name: "Rhombohedron", rar: 1, blurb: "A cube pushed over at a slant, the calcite form." },
  { id: 25, kind: "bipyramid", name: "Bipyramid", rar: 1, blurb: "Two pyramids joined at the base with no body between." },
  { id: 26, kind: "barrel", name: "Barrel", rar: 1, blurb: "A short, bulging prism like a little cask." },
  { id: 27, kind: "fan", name: "Fan", rar: 1, blurb: "Thin crystals spread out like an open fan." },
  { id: 28, kind: "radiating", name: "Radiating Burst", rar: 1, blurb: "Slender rays bursting out in every direction." },
  { id: 29, kind: "scaleno", name: "Dogtooth", rar: 1, blurb: "A sharp scalenohedron, pointed like a canine tooth." },
  { id: 30, kind: "rosette", name: "Rosette", rar: 2, blurb: "Bladed plates opened like the petals of a rose." },
  { id: 31, kind: "stalactite", name: "Stalactite", rar: 2, blurb: "Icicle crystals hanging from a cave ceiling." },
  { id: 32, kind: "trapezo", name: "Trapezohedron", rar: 2, blurb: "Twenty-four kite-shaped faces, round as a ball." },
  { id: 33, kind: "fishtail", name: "Fishtail", rar: 2, blurb: "Two flat crystals twinned into a swallowtail." },
  { id: 34, kind: "tower", name: "Pagoda", rar: 2, blurb: "Tiers of shrinking crystals stacked into a tower." },
  { id: 35, kind: "obelisk", name: "Obelisk", rar: 2, blurb: "A tall, square, tapering needle with a pointed cap." },
  { id: 36, kind: "skeletal", name: "Skeletal", rar: 3, blurb: "Only the edges grew, leaving a glassy wireframe." },
  { id: 37, kind: "japan", name: "Heart Twin", rar: 3, blurb: "Two flat crystals joined at a near right angle, like a heart." },
  { id: 38, kind: "dendrite", name: "Dendrite", rar: 3, blurb: "Branching, fern-like growth in a single plane." },
  { id: 39, kind: "halo", name: "Halo", rar: 3, blurb: "A ring of crystals circling an empty heart." },
];
export const HABITS: Habit[] = WD ? HOME_HABITS.map((h, i) => ({ id: h.id, rar: h.rar, kind: WD.habits[i].base, name: WD.habits[i].name, blurb: WD.habits[i].blurb, warp: WD.habits[i].warp })) : HOME_HABITS;

// ---------- Minerals ----------
export type CrystalSystem = "cubic" | "hexagonal" | "trigonal" | "tetragonal" | "orthorhombic" | "monoclinic" | "triclinic" | "amorphous";
export type Lustre = "vitreous" | "adamantine" | "metallic" | "pearly" | "resinous" | "waxy" | "silky" | "opalescent";
export interface Family {
  id: number;
  name: string;
  short: string;
  color: string;
  blurb: string;
}
const HOME_FAMILIES: Family[] = [
  { id: 0, name: "Silica minerals", short: "Silica", color: "#d9d4c7", blurb: "Quartz and its many relatives, all SiO₂ at heart." },
  { id: 1, name: "Feldspars", short: "Feldspar", color: "#e6b8a0", blurb: "The most common minerals in Earth's crust, some with a lovely sheen." },
  { id: 2, name: "Carbonates", short: "Carbonate", color: "#e8dcc0", blurb: "Soft minerals built from the carbonate ion, often pastel." },
  { id: 3, name: "Oxides", short: "Oxide", color: "#c4774a", blurb: "Metal oxides, from humble rust to ruby and sapphire." },
  { id: 4, name: "Halides", short: "Halide", color: "#b49ce8", blurb: "Salts of chlorine and fluorine, often perfect cubes." },
  { id: 5, name: "Sulfides & sulfates", short: "Sulfur", color: "#e6c84a", blurb: "Metallic sulfides and the soft, clear sulfates." },
  { id: 6, name: "Ring silicates", short: "Ring", color: "#7fd0c0", blurb: "Beryl, tourmaline and other silicates built from rings of atoms." },
  { id: 7, name: "Island silicates", short: "Island", color: "#c9a06a", blurb: "Dense, hard gems: zircon, topaz, garnet and olivine." },
  { id: 8, name: "Borates & phosphates", short: "Borate", color: "#b8c8a0", blurb: "Desert-lake and pegmatite minerals with unusual colours." },
  { id: 9, name: "Native elements", short: "Native", color: "#9aa4b8", blurb: "Pure elements and carbon, including the hardest of all." },
  { id: 10, name: "Fusions", short: "Fusion", color: "#c9a8ff", blurb: "Minerals that do not exist anywhere else. Starstone forces them into being." },
];

export const FAMILIES: Family[] = WD ? WD.families.map((f, id) => ({ id, name: f.name, short: f.short, color: f.color, blurb: f.blurb })) : HOME_FAMILIES;

export interface Mineral {
  id: number;
  name: string;
  formula: string;
  family: number;
  system: CrystalSystem;
  lustre: Lustre;
  hardness: number;
  sg: number; // specific gravity
  rar: number; // rarity points
  blurb: string;
  /** made in the Deep Press */
  deep: boolean;
  /** the normal-pressure mineral of the same ore pair */
  base: number;
}
type MRow = [string, string, CrystalSystem, Lustre, number, number, string];
// Each family lists its 12 minerals from most to least common.
const MINERAL_ROWS: MRow[][] = [
  [
    ["Quartz", "SiO₂", "trigonal", "vitreous", 7, 2.65, "The most familiar crystal on Earth, clear as ice."],
    ["Chalcedony", "SiO₂", "trigonal", "waxy", 7, 2.6, "Microscopic quartz fibres with a soft, waxy glow."],
    ["Chert", "SiO₂", "trigonal", "waxy", 7, 2.6, "Dense flint-like quartz that early people knapped into tools."],
    ["Jasper", "SiO₂", "trigonal", "waxy", 7, 2.7, "Opaque quartz coloured by iron, often in swirls."],
    ["Agate", "SiO₂", "trigonal", "waxy", 7, 2.6, "Banded chalcedony that grows ring by ring inside cavities."],
    ["Moganite", "SiO₂", "monoclinic", "vitreous", 6, 2.5, "A quartz twin-sister that hides inside chert."],
    ["Tridymite", "SiO₂", "hexagonal", "vitreous", 7, 2.26, "A high-temperature silica found in volcanic rock."],
    ["Cristobalite", "SiO₂", "tetragonal", "vitreous", 6.5, 2.33, "Snowflake-like silica from cooling lava."],
    ["Opal", "SiO₂·nH₂O", "amorphous", "opalescent", 6, 2.1, "Stacked silica spheres that split light into fire."],
    ["Lechatelierite", "SiO₂", "amorphous", "vitreous", 6, 2.2, "Silica glass fused by lightning or impact."],
    ["Coesite", "SiO₂", "monoclinic", "vitreous", 7.5, 2.92, "Quartz squeezed by a meteorite strike."],
    ["Stishovite", "SiO₂", "tetragonal", "vitreous", 8, 4.29, "The densest silica, made only under immense pressure."],
  ],
  [
    ["Orthoclase", "KAlSi₃O₈", "monoclinic", "vitreous", 6, 2.56, "The pink feldspar that colours granite."],
    ["Albite", "NaAlSi₃O₈", "triclinic", "vitreous", 6, 2.62, "Snow-white sodium feldspar with platy crystals."],
    ["Microcline", "KAlSi₃O₈", "triclinic", "vitreous", 6, 2.56, "A cross-hatched feldspar that forms giant crystals."],
    ["Sanidine", "KAlSi₃O₈", "monoclinic", "vitreous", 6, 2.52, "Glassy feldspar from fast-cooled lavas."],
    ["Oligoclase", "(Na,Ca)AlSi₃O₈", "triclinic", "vitreous", 6, 2.64, "A plagioclase that sometimes glitters with copper."],
    ["Anorthite", "CaAl₂Si₂O₈", "triclinic", "vitreous", 6, 2.73, "Calcium feldspar, common on the Moon."],
    ["Andesine", "(Na,Ca)Al₂Si₂O₈", "triclinic", "vitreous", 6, 2.67, "Named after the Andes, where it fills volcanic rock."],
    ["Bytownite", "(Ca,Na)Al₂Si₂O₈", "triclinic", "vitreous", 6, 2.72, "A rare plagioclase named after a Canadian town."],
    ["Amazonite", "KAlSi₃O₈", "triclinic", "vitreous", 6, 2.56, "Microcline turned sea-green by traces of lead."],
    ["Moonstone", "KAlSi₃O₈", "monoclinic", "pearly", 6, 2.57, "Layered feldspar with a floating blue sheen."],
    ["Sunstone", "(Ca,Na)AlSi₃O₈", "triclinic", "vitreous", 6.5, 2.65, "Feldspar spangled with tiny copper mirrors."],
    ["Labradorite", "(Ca,Na)AlSi₃O₈", "triclinic", "opalescent", 6.5, 2.7, "Flashes peacock colours when it catches the light."],
  ],
  [
    ["Calcite", "CaCO₃", "trigonal", "vitreous", 3, 2.71, "Splits light in two: look through it and see double."],
    ["Aragonite", "CaCO₃", "orthorhombic", "vitreous", 3.5, 2.95, "The same chemistry as calcite, the mineral of pearls."],
    ["Dolomite", "CaMg(CO₃)₂", "trigonal", "pearly", 3.5, 2.85, "Curved, saddle-shaped rhombs with a pearly shine."],
    ["Magnesite", "MgCO₃", "trigonal", "vitreous", 4, 3.0, "Chalky white magnesium carbonate."],
    ["Siderite", "FeCO₃", "trigonal", "pearly", 4, 3.96, "Honey-brown iron carbonate in curved rhombs."],
    ["Ankerite", "Ca(Fe,Mg)(CO₃)₂", "trigonal", "pearly", 3.5, 3.0, "Iron-rich dolomite that weathers to rust."],
    ["Vaterite", "CaCO₃", "hexagonal", "vitreous", 3, 2.54, "The rarest form of calcium carbonate."],
    ["Strontianite", "SrCO₃", "orthorhombic", "vitreous", 3.5, 3.76, "Strontium carbonate that burns crimson in a flame."],
    ["Witherite", "BaCO₃", "orthorhombic", "vitreous", 3.5, 4.3, "Heavy barium carbonate that glows under UV."],
    ["Cerussite", "PbCO₃", "orthorhombic", "adamantine", 3, 6.5, "Lead carbonate with a diamond-like sparkle."],
    ["Smithsonite", "ZnCO₃", "trigonal", "pearly", 4.5, 4.4, "Grape-like zinc carbonate in pastel shades."],
    ["Rhodochrosite", "MnCO₃", "trigonal", "vitreous", 4, 3.7, "The raspberry-red jewel of the carbonates."],
  ],
  [
    ["Haematite", "Fe₂O₃", "trigonal", "metallic", 6, 5.26, "Silver-black iron oxide that bleeds red powder."],
    ["Magnetite", "Fe₃O₄", "cubic", "metallic", 6, 5.18, "Naturally magnetic. Lodestones are made of it."],
    ["Rutile", "TiO₂", "tetragonal", "adamantine", 6.5, 4.23, "Golden needles that grow through quartz."],
    ["Cassiterite", "SnO₂", "tetragonal", "adamantine", 6.5, 6.95, "The main ore of tin, glinting like dark diamond."],
    ["Hercynite", "FeAl₂O₄", "cubic", "vitreous", 7.5, 4.4, "An iron spinel, nearly black."],
    ["Zincite", "ZnO", "hexagonal", "adamantine", 4.5, 5.6, "Blood-orange zinc oxide, often from old furnaces."],
    ["Cuprite", "Cu₂O", "cubic", "adamantine", 3.5, 6.1, "Garnet-red copper oxide with a metallic glint."],
    ["Gahnite", "ZnAl₂O₄", "cubic", "vitreous", 8, 4.6, "A zinc spinel in sharp octahedra."],
    ["Spinel", "MgAl₂O₄", "cubic", "vitreous", 8, 3.6, "Long mistaken for ruby in royal crowns."],
    ["Chrysoberyl", "BeAl₂O₄", "orthorhombic", "vitreous", 8.5, 3.7, "Hard, bright and famous for cat's-eye gems."],
    ["Corundum", "Al₂O₃", "trigonal", "adamantine", 9, 4.0, "Ruby and sapphire are both corundum."],
    ["Taaffeite", "BeMg₃Al₈O₁₆", "hexagonal", "vitreous", 8, 3.6, "Discovered already cut, in a jeweller's tray."],
  ],
  [
    ["Halite", "NaCl", "cubic", "vitreous", 2.5, 2.17, "Rock salt, in perfect transparent cubes."],
    ["Sylvite", "KCl", "cubic", "vitreous", 2, 1.99, "Potassium salt with a sharper, bitter taste."],
    ["Fluorite", "CaF₂", "cubic", "vitreous", 4, 3.18, "Gives fluorescence its name. Glows under UV."],
    ["Carnallite", "KMgCl₃·6H₂O", "orthorhombic", "resinous", 2.5, 1.6, "A salt so thirsty it dissolves in damp air."],
    ["Bischofite", "MgCl₂·6H₂O", "monoclinic", "vitreous", 1.5, 1.59, "A soft, watery salt from evaporating seas."],
    ["Sellaite", "MgF₂", "tetragonal", "vitreous", 5, 3.15, "Magnesium fluoride in clear needles."],
    ["Cryolite", "Na₃AlF₆", "monoclinic", "vitreous", 2.5, 2.97, "Nearly invisible in water. Once mined only in Greenland."],
    ["Villiaumite", "NaF", "cubic", "vitreous", 2.5, 2.79, "Sodium fluoride that changes colour in light."],
    ["Atacamite", "Cu₂Cl(OH)₃", "orthorhombic", "adamantine", 3, 3.76, "Emerald-green copper chloride from desert mines."],
    ["Chlorargyrite", "AgCl", "cubic", "resinous", 1.5, 5.55, "Horn silver, soft enough to cut with a knife."],
    ["Creedite", "Ca₃Al₂(SO₄)(F,OH)₁₀", "monoclinic", "vitreous", 4, 2.7, "Purple starbursts from Mexican mines."],
    ["Boleite", "KPb₂₆Ag₉Cu₂₄Cl₆₂", "tetragonal", "pearly", 3, 5.05, "Indigo cubes of astonishing chemistry."],
  ],
  [
    ["Gypsum", "CaSO₄·2H₂O", "monoclinic", "pearly", 2, 2.31, "Soft enough to scratch with a fingernail."],
    ["Selenite", "CaSO₄·2H₂O", "monoclinic", "pearly", 2, 2.31, "Moon-clear gypsum blades, sometimes metres long."],
    ["Pyrite", "FeS₂", "cubic", "metallic", 6.3, 5.0, "Fool's gold, in impossibly perfect cubes."],
    ["Galena", "PbS", "cubic", "metallic", 2.5, 7.6, "Heavy lead ore in shining grey cubes."],
    ["Barite", "BaSO₄", "orthorhombic", "vitreous", 3.3, 4.48, "Surprisingly heavy, often in desert roses."],
    ["Anhydrite", "CaSO₄", "orthorhombic", "pearly", 3.5, 2.97, "Gypsum without its water."],
    ["Marcasite", "FeS₂", "orthorhombic", "metallic", 6.3, 4.9, "Pyrite's restless sister, in cockscomb blades."],
    ["Sphalerite", "ZnS", "cubic", "adamantine", 3.8, 4.05, "Zinc ore with more fire than diamond."],
    ["Celestine", "SrSO₄", "orthorhombic", "vitreous", 3.3, 3.97, "Sky-blue strontium sulfate."],
    ["Stibnite", "Sb₂S₃", "orthorhombic", "metallic", 2, 4.63, "Sword-like steel-grey crystals."],
    ["Realgar", "As₄S₄", "monoclinic", "resinous", 1.75, 3.56, "Ruby-red arsenic sulfide that crumbles in light."],
    ["Cinnabar", "HgS", "trigonal", "adamantine", 2.25, 8.1, "Scarlet mercury ore, the ancient vermilion."],
  ],
  [
    ["Beryl", "Be₃Al₂Si₆O₁₈", "hexagonal", "vitreous", 7.75, 2.76, "Emerald, aquamarine and morganite are all beryl."],
    ["Tourmaline", "(Na,Ca)(Li,Mg,Al)₃…", "trigonal", "vitreous", 7.25, 3.1, "Striated prisms that can be two colours at once."],
    ["Cordierite", "Mg₂Al₄Si₅O₁₈", "orthorhombic", "vitreous", 7, 2.6, "Iolite, the Vikings' sunstone. Changes colour as you turn it."],
    ["Dioptase", "CuSiO₃·H₂O", "trigonal", "vitreous", 5, 3.3, "Velvet-green copper silicate, richer than emerald."],
    ["Benitoite", "BaTiSi₃O₉", "hexagonal", "vitreous", 6.3, 3.65, "Blue triangles that glow under UV. California's state gem."],
    ["Eudialyte", "Na₄(Ca,Ce)₂(Fe,Mn)ZrSi₈O₂₂", "trigonal", "vitreous", 5.5, 2.9, "Raspberry-red, from alkaline volcanoes."],
    ["Sugilite", "KNa₂(Fe,Mn,Al)₂Li₃Si₁₂O₃₀", "hexagonal", "waxy", 6, 2.74, "Deep purple, found in only a few places."],
    ["Euclase", "BeAlSiO₄(OH)", "monoclinic", "vitreous", 7.5, 3.0, "Pale blue and so brittle it shatters if dropped."],
    ["Phenakite", "Be₂SiO₄", "trigonal", "vitreous", 7.75, 2.96, "Named 'deceiver' because it fools people into thinking it is quartz."],
    ["Bazzite", "Be₃Sc₂Si₆O₁₈", "hexagonal", "vitreous", 6.75, 2.8, "Blue scandium beryl in tiny hexagons."],
    ["Bertrandite", "Be₄Si₂O₇(OH)₂", "orthorhombic", "pearly", 6.5, 2.6, "Thin plates of beryllium silicate."],
    ["Pezzottaite", "Cs(Be₂Li)Al₂Si₆O₁₈", "trigonal", "vitreous", 8, 3.1, "Raspberry beryl, found only in 2002."],
  ],
  [
    ["Olivine", "(Mg,Fe)₂SiO₄", "orthorhombic", "vitreous", 6.75, 3.3, "Peridot. Whole beaches are made of it."],
    ["Almandine", "Fe₃Al₂(SiO₄)₃", "cubic", "vitreous", 7.75, 4.2, "The deep red garnet of old brooches."],
    ["Pyrope", "Mg₃Al₂(SiO₄)₃", "cubic", "vitreous", 7.25, 3.6, "Fire-red garnet from the mantle."],
    ["Grossular", "Ca₃Al₂(SiO₄)₃", "cubic", "vitreous", 7, 3.6, "Gooseberry garnet: green, orange or clear."],
    ["Andradite", "Ca₃Fe₂(SiO₄)₃", "cubic", "adamantine", 6.75, 3.9, "Includes demantoid, the most brilliant garnet."],
    ["Kyanite", "Al₂SiO₅", "triclinic", "vitreous", 5.5, 3.6, "Blue blades harder across than along their length."],
    ["Andalusite", "Al₂SiO₅", "orthorhombic", "vitreous", 7.25, 3.15, "Shows green, gold and red from different sides."],
    ["Staurolite", "Fe₂Al₉Si₄O₂₃(OH)", "monoclinic", "vitreous", 7.25, 3.75, "Fairy crosses: twins that grow at right angles."],
    ["Titanite", "CaTiSiO₅", "monoclinic", "adamantine", 5.25, 3.5, "Wedge-shaped crystals with more fire than diamond."],
    ["Willemite", "Zn₂SiO₄", "trigonal", "vitreous", 5.5, 4.0, "Glows a brilliant green under UV light."],
    ["Topaz", "Al₂SiO₄(F,OH)₂", "orthorhombic", "vitreous", 8, 3.55, "Hard, clear and sometimes imperial orange."],
    ["Zircon", "ZrSiO₄", "tetragonal", "adamantine", 7.5, 4.65, "The oldest minerals on Earth are zircons."],
  ],
  [
    ["Borax", "Na₂B₄O₇·10H₂O", "monoclinic", "vitreous", 2.25, 1.71, "Soft prisms from dry lake beds."],
    ["Apatite", "Ca₅(PO₄)₃(F,Cl,OH)", "hexagonal", "vitreous", 5, 3.2, "The mineral your teeth are made of."],
    ["Ulexite", "NaCaB₅O₉·8H₂O", "triclinic", "silky", 2.5, 1.95, "TV stone: fibres carry an image through the crystal."],
    ["Colemanite", "Ca₂B₆O₁₁·5H₂O", "monoclinic", "vitreous", 4.5, 2.42, "Clear borate prisms from Death Valley."],
    ["Kernite", "Na₂B₄O₆(OH)₂·3H₂O", "monoclinic", "vitreous", 2.5, 1.91, "Splinters into long, clear needles."],
    ["Vivianite", "Fe₃(PO₄)₂·8H₂O", "monoclinic", "pearly", 1.75, 2.68, "Clear when fresh, darkens to blue-green in light."],
    ["Variscite", "AlPO₄·2H₂O", "orthorhombic", "waxy", 4.25, 2.57, "Apple-green phosphate often mistaken for turquoise."],
    ["Spodumene", "LiAlSi₂O₆", "monoclinic", "vitreous", 6.75, 3.15, "Includes pink kunzite and green hiddenite."],
    ["Amblygonite", "LiAlPO₄F", "triclinic", "vitreous", 5.75, 3.05, "A pale lithium phosphate from pegmatites."],
    ["Turquoise", "CuAl₆(PO₄)₄(OH)₈·4H₂O", "triclinic", "waxy", 5.5, 2.7, "The sky-blue stone of deserts and pharaohs."],
    ["Brazilianite", "NaAl₃(PO₄)₂(OH)₄", "monoclinic", "vitreous", 5.5, 2.98, "Yellow-green gem named for Brazil."],
    ["Jeremejevite", "Al₆B₅O₁₅(F,OH)₃", "hexagonal", "vitreous", 7, 3.28, "One of the rarest gem minerals in the world."],
  ],
  [
    ["Graphite", "C", "hexagonal", "metallic", 1.5, 2.2, "Pencil lead: carbon in soft sheets."],
    ["Native Copper", "Cu", "cubic", "metallic", 2.75, 8.9, "Pure copper grown in branching crystals."],
    ["Native Sulfur", "S", "orthorhombic", "resinous", 2, 2.07, "Bright yellow crystals from volcanic vents."],
    ["Bismuth", "Bi", "trigonal", "metallic", 2.25, 9.8, "Iridescent staircases from a rainbow oxide skin."],
    ["Antimony", "Sb", "trigonal", "metallic", 3.25, 6.7, "Silvery and brittle, used by alchemists."],
    ["Tellurium", "Te", "trigonal", "metallic", 2.25, 6.24, "Rare silver-white element in tiny prisms."],
    ["Platinum", "Pt", "cubic", "metallic", 4.25, 21.5, "Heavier than gold and almost as rare."],
    ["Osmiridium", "(Os,Ir)", "hexagonal", "metallic", 6.5, 20, "The densest natural material known."],
    ["Moissanite", "SiC", "hexagonal", "adamantine", 9.25, 3.22, "Found first in a meteor crater. Sparkles more than diamond."],
    ["Fullerite", "C₆₀", "cubic", "adamantine", 4, 1.65, "Crystals of carbon footballs, each 60 atoms."],
    ["Lonsdaleite", "C", "hexagonal", "adamantine", 9.5, 3.52, "Hexagonal diamond, made when meteorites hit graphite."],
    ["Diamond", "C", "cubic", "adamantine", 10, 3.52, "The hardest natural substance. Pure carbon under pressure."],
  ],
  [
    ["Starglass", "Si★O₂", "amorphous", "adamantine", 8, 2.9, "Quartz that remembers the night sky."],
    ["Aurorite", "★AlSiO₅", "triclinic", "opalescent", 8.5, 3.1, "Curtains of light ripple inside it."],
    ["Emberheart", "Fe★C", "cubic", "adamantine", 9, 4.4, "Warm to the touch, forever."],
    ["Voidspar", "∅", "trigonal", "vitreous", 9.5, 0.1, "Lighter than air and darker than space."],
    ["Eternium", "★", "cubic", "adamantine", 10, 12, "Made only by fusing two Starstones. Nothing can scratch it."],
  ],
];

// High-pressure sisters: forging any ore pair in the Deep Press makes the sister of its usual mineral.
const DEEP_ROWS: MRow[][] = [
  [
    ["Chrysoprase", "SiO₂·Ni", "trigonal", "waxy", 7, 2.6, "Apple-green chalcedony coloured by nickel."],
    ["Carnelian", "SiO₂·Fe", "trigonal", "waxy", 7, 2.6, "Glowing orange chalcedony, a favourite of signet rings."],
    ["Onyx", "SiO₂", "trigonal", "waxy", 7, 2.6, "Straight black and white bands of chalcedony."],
    ["Bloodstone", "SiO₂·Fe", "trigonal", "waxy", 7, 2.6, "Dark green jasper flecked with red iron spots."],
    ["Aventurine", "SiO₂", "trigonal", "vitreous", 7, 2.65, "Quartz that glitters with tiny mica scales."],
    ["Prase", "SiO₂", "trigonal", "vitreous", 7, 2.65, "Leek-green quartz full of fine fibres."],
    ["Hyalite", "SiO₂·nH₂O", "amorphous", "vitreous", 6, 2.1, "Water-clear opal that glows green under UV."],
    ["Keatite", "SiO₂", "tetragonal", "vitreous", 7, 2.5, "A silica made under steam and pressure."],
    ["Melanophlogite", "SiO₂·gas", "cubic", "vitreous", 6.5, 2.0, "A silica cage that traps methane inside."],
    ["Quartzine", "SiO₂", "trigonal", "silky", 7, 2.6, "Silky silica fibres that twist as they grow."],
    ["Seifertite", "SiO₂", "orthorhombic", "vitreous", 8, 4.3, "Squeezed from silica in the hearts of Martian meteorites."],
    ["Shocked Quartz", "SiO₂", "trigonal", "vitreous", 7, 2.7, "Quartz scarred with lamellae from a meteor strike."],
  ],
  [
    ["Celsian", "BaAl₂Si₂O₈", "monoclinic", "vitreous", 6, 3.3, "A heavy barium feldspar from manganese deposits."],
    ["Hyalophane", "(K,Ba)Al(Si,Al)₃O₈", "monoclinic", "vitreous", 6, 2.8, "Water-clear crystals rich in barium."],
    ["Nepheline", "(Na,K)AlSiO₄", "hexagonal", "waxy", 6, 2.6, "A feldspathoid that forms where silica runs short."],
    ["Leucite", "KAlSi₂O₆", "tetragonal", "vitreous", 5.75, 2.47, "White ball-like crystals from Vesuvius lava."],
    ["Sodalite", "Na₈Al₆Si₆O₂₄Cl₂", "cubic", "vitreous", 5.75, 2.3, "Royal-blue stone veined with white."],
    ["Hauyne", "Na₃Ca(Si₃Al₃)O₁₂(SO₄)", "cubic", "vitreous", 5.75, 2.45, "Tiny, intensely blue grains in volcanic rock."],
    ["Nosean", "Na₈Al₆Si₆O₂₄(SO₄)", "cubic", "vitreous", 5.5, 2.3, "A grey-blue feldspathoid of the Eifel volcanoes."],
    ["Lazurite", "Na₇Ca(Al₆Si₆O₂₄)(SO₄)S", "cubic", "vitreous", 5.5, 2.4, "The blue heart of lapis lazuli and ultramarine paint."],
    ["Cancrinite", "Na₆Ca₂Al₆Si₆O₂₄(CO₃)₂", "hexagonal", "pearly", 5.5, 2.45, "Yellow feldspathoid with a carbonate core."],
    ["Banalsite", "Na₂BaAl₄Si₄O₁₆", "orthorhombic", "vitreous", 6, 3.06, "A rare barium-sodium feldspar from Wales."],
    ["Buddingtonite", "NH₄AlSi₃O₈", "monoclinic", "vitreous", 5.5, 2.32, "The only feldspar built around ammonium."],
    ["Reedmergnerite", "NaBSi₃O₈", "triclinic", "vitreous", 6, 2.78, "A feldspar where boron takes aluminium's place."],
  ],
  [
    ["Malachite", "Cu₂CO₃(OH)₂", "monoclinic", "silky", 3.75, 4.0, "Swirling green bands of copper carbonate."],
    ["Azurite", "Cu₃(CO₃)₂(OH)₂", "monoclinic", "vitreous", 3.75, 3.8, "Deep blue copper crystals, once ground for paint."],
    ["Aurichalcite", "(Zn,Cu)₅(CO₃)₂(OH)₆", "orthorhombic", "silky", 1.5, 3.9, "Feathery sky-blue tufts of zinc and copper."],
    ["Rosasite", "(Cu,Zn)₂CO₃(OH)₂", "monoclinic", "silky", 4, 4.1, "Blue-green velvet balls on desert rock."],
    ["Hydrozincite", "Zn₅(CO₃)₂(OH)₆", "monoclinic", "silky", 2.25, 3.5, "Chalk-white crusts that glow blue under UV."],
    ["Kutnohorite", "CaMn(CO₃)₂", "trigonal", "vitreous", 3.75, 3.1, "A pink manganese cousin of dolomite."],
    ["Gaylussite", "Na₂Ca(CO₃)₂·5H₂O", "monoclinic", "vitreous", 2.75, 1.99, "Wedge-shaped crystals from soda lakes."],
    ["Trona", "Na₃(CO₃)(HCO₃)·2H₂O", "monoclinic", "vitreous", 2.75, 2.13, "The soda ash of dried desert basins."],
    ["Phosgenite", "Pb₂CO₃Cl₂", "tetragonal", "adamantine", 2.75, 6.1, "A heavy lead carbonate with diamond-like lustre."],
    ["Natron", "Na₂CO₃·10H₂O", "monoclinic", "vitreous", 1.25, 1.44, "The salt Egyptians used to preserve mummies."],
    ["Bastnasite", "(Ce,La)CO₃F", "hexagonal", "vitreous", 4.25, 4.9, "The world's main ore of rare-earth metals."],
    ["Parisite", "CaCe₂(CO₃)₃F₂", "trigonal", "vitreous", 4.5, 4.36, "Brown rare-earth crystals from Colombian emerald mines."],
  ],
  [
    ["Ilmenite", "FeTiO₃", "trigonal", "metallic", 5.5, 4.7, "Black titanium-iron ore found in beach sands."],
    ["Chromite", "FeCr₂O₄", "cubic", "metallic", 5.5, 4.8, "The only ore of chromium."],
    ["Franklinite", "ZnFe₂O₄", "cubic", "metallic", 6, 5.1, "Black octahedra from the zinc mines of New Jersey."],
    ["Perovskite", "CaTiO₃", "orthorhombic", "adamantine", 5.5, 4.0, "A structure so useful it now names a family of solar cells."],
    ["Anatase", "TiO₂", "tetragonal", "adamantine", 5.75, 3.9, "Sharp blue-black bipyramids of titanium oxide."],
    ["Brookite", "TiO₂", "orthorhombic", "adamantine", 5.75, 4.1, "Thin red-brown plates, the rarest form of TiO₂."],
    ["Pyrolusite", "MnO₂", "tetragonal", "metallic", 6, 5.0, "Black manganese that draws fern-like dendrites on rock."],
    ["Tenorite", "CuO", "monoclinic", "metallic", 3.75, 6.5, "Black copper oxide from volcanic fumaroles."],
    ["Bixbyite", "(Mn,Fe)₂O₃", "cubic", "metallic", 6.25, 4.95, "Glossy black cubes from Utah rhyolite."],
    ["Periclase", "MgO", "cubic", "vitreous", 5.75, 3.6, "Clear magnesium oxide, common deep in the mantle."],
    ["Bridgmanite", "MgSiO₃", "orthorhombic", "vitreous", 7, 4.1, "The most abundant mineral on Earth, never seen at the surface."],
    ["Painite", "CaZrAl₉O₁₅(BO₃)", "hexagonal", "vitreous", 8, 4.0, "Once the rarest gem on Earth, with only three known crystals."],
  ],
  [
    ["Calomel", "Hg₂Cl₂", "tetragonal", "adamantine", 1.75, 7.2, "A soft mercury chloride that glows red under UV."],
    ["Iodargyrite", "AgI", "hexagonal", "resinous", 1.5, 5.7, "Yellow silver iodide from dry silver mines."],
    ["Bromargyrite", "AgBr", "cubic", "resinous", 1.75, 6.5, "Silver bromide that darkens in sunlight."],
    ["Neighborite", "NaMgF₃", "orthorhombic", "vitreous", 4.5, 3.0, "A pale fluoride from oil-shale beds."],
    ["Elpasolite", "K₂NaAlF₆", "cubic", "vitreous", 2.75, 3.0, "A rare fluoride first found near Pikes Peak."],
    ["Ralstonite", "NaₓMgₓAl₂₋ₓ(F,OH)₆·H₂O", "cubic", "vitreous", 4.5, 2.6, "Tiny white octahedra on cryolite."],
    ["Prosopite", "CaAl₂(F,OH)₈", "monoclinic", "vitreous", 4.5, 2.89, "Pale blue fluoride that looks like turquoise."],
    ["Pachnolite", "NaCaAlF₆·H₂O", "monoclinic", "vitreous", 3, 2.98, "Frosty prisms from Greenland's cryolite."],
    ["Thomsenolite", "NaCaAlF₆·H₂O", "monoclinic", "vitreous", 2, 2.98, "Square-section crystals, twin of pachnolite."],
    ["Gearksutite", "CaAl(OH)F₄·H₂O", "monoclinic", "waxy", 2, 2.77, "Chalky white fluoride crusts."],
    ["Matlockite", "PbFCl", "tetragonal", "adamantine", 2.75, 7.1, "Square yellow plates from the lead mines of Matlock."],
    ["Cotunnite", "PbCl₂", "orthorhombic", "adamantine", 2.25, 5.8, "Lead chloride born on the rim of Vesuvius."],
  ],
  [
    ["Chalcopyrite", "CuFeS₂", "tetragonal", "metallic", 3.75, 4.2, "Brassy copper ore that tarnishes to peacock colours."],
    ["Bornite", "Cu₅FeS₄", "orthorhombic", "metallic", 3, 5.1, "Peacock ore, iridescent purple and blue."],
    ["Covellite", "CuS", "hexagonal", "metallic", 1.75, 4.7, "Indigo-blue plates that flash purple."],
    ["Molybdenite", "MoS₂", "hexagonal", "metallic", 1.25, 5.0, "Soft, silvery hexagonal sheets, slippery as graphite."],
    ["Arsenopyrite", "FeAsS", "monoclinic", "metallic", 5.75, 6.1, "Silver-white wedges that smell of garlic when struck."],
    ["Orpiment", "As₂S₃", "monoclinic", "resinous", 1.75, 3.5, "Golden-yellow arsenic, a pigment of medieval painters."],
    ["Anglesite", "PbSO₄", "orthorhombic", "adamantine", 2.75, 6.3, "Bright, heavy lead sulfate crystals."],
    ["Brochantite", "Cu₄SO₄(OH)₆", "monoclinic", "vitreous", 3.75, 3.97, "Emerald-green needles in copper mines."],
    ["Chalcanthite", "CuSO₄·5H₂O", "triclinic", "vitreous", 2.5, 2.28, "Vivid blue copper sulfate that dissolves in water."],
    ["Acanthite", "Ag₂S", "monoclinic", "metallic", 2.25, 7.2, "The main ore of silver, black and soft."],
    ["Proustite", "Ag₃AsS₃", "trigonal", "adamantine", 2.25, 5.6, "Ruby silver: blood-red crystals that darken in light."],
    ["Pyrargyrite", "Ag₃SbS₃", "trigonal", "adamantine", 2.5, 5.85, "Dark ruby silver with a deep red glow."],
  ],
  [
    ["Axinite", "Ca₂(Fe,Mn)Al₂BSi₄O₁₅(OH)", "triclinic", "vitreous", 6.75, 3.3, "Brown crystals with edges sharp as an axe."],
    ["Milarite", "KCa₂AlBe₂Si₁₂O₃₀·H₂O", "hexagonal", "vitreous", 5.75, 2.5, "Pale green hexagons that glow under UV."],
    ["Osumilite", "KMg₂Al₃(Al₂Si₁₀)O₃₀", "hexagonal", "vitreous", 5.5, 2.6, "Dark blue ring silicate from volcanic rock."],
    ["Sekaninaite", "Fe₂Al₄Si₅O₁₈", "orthorhombic", "vitreous", 7.25, 2.77, "The iron twin of cordierite, deep violet."],
    ["Schorl", "NaFe₃Al₆(BO₃)₃Si₆O₁₈(OH)₄", "trigonal", "vitreous", 7.25, 3.2, "Jet-black tourmaline with striated sides."],
    ["Dravite", "NaMg₃Al₆(BO₃)₃Si₆O₁₈(OH)₄", "trigonal", "vitreous", 7.25, 3.1, "Brown tourmaline from the Drava river."],
    ["Elbaite", "Na(Li,Al)₃Al₆(BO₃)₃Si₆O₁₈(OH)₄", "trigonal", "vitreous", 7.25, 3.05, "The gem tourmaline, pink to green in one crystal."],
    ["Liddicoatite", "Ca(Li,Al)₃Al₆(BO₃)₃Si₆O₁₈(OH)₃F", "trigonal", "vitreous", 7.5, 3.05, "Tourmaline that shows triangles of colour when sliced."],
    ["Aquamarine", "Be₃Al₂Si₆O₁₈", "hexagonal", "vitreous", 7.75, 2.7, "Sea-blue beryl, clear as seawater."],
    ["Morganite", "Be₃Al₂Si₆O₁₈", "hexagonal", "vitreous", 7.75, 2.8, "Peach-pink beryl coloured by manganese."],
    ["Heliodor", "Be₃Al₂Si₆O₁₈", "hexagonal", "vitreous", 7.75, 2.7, "Golden beryl, the gift of the sun."],
    ["Goshenite", "Be₃Al₂Si₆O₁₈", "hexagonal", "vitreous", 7.75, 2.7, "Perfectly colourless beryl."],
  ],
  [
    ["Forsterite", "Mg₂SiO₄", "orthorhombic", "vitreous", 7, 3.27, "Pure magnesium olivine, found even in comet dust."],
    ["Fayalite", "Fe₂SiO₄", "orthorhombic", "vitreous", 6.5, 4.39, "Dark iron olivine from slags and lava."],
    ["Spessartine", "Mn₃Al₂(SiO₄)₃", "cubic", "vitreous", 7, 4.19, "Mandarin-orange manganese garnet."],
    ["Uvarovite", "Ca₃Cr₂(SiO₄)₃", "cubic", "vitreous", 7, 3.6, "Tiny emerald-green chromium garnets."],
    ["Sillimanite", "Al₂SiO₅", "orthorhombic", "silky", 7, 3.24, "Silky fibres that form at the highest heat."],
    ["Chondrodite", "(Mg,Fe)₅(SiO₄)₂(F,OH)₂", "monoclinic", "vitreous", 6.25, 3.16, "Orange-red grains in marble."],
    ["Datolite", "CaBSiO₄(OH)", "monoclinic", "vitreous", 5.25, 2.95, "Glassy green crystals in old copper lodes."],
    ["Epidote", "Ca₂(Al,Fe)₃(SiO₄)₃(OH)", "monoclinic", "vitreous", 6.5, 3.4, "Pistachio-green striated prisms."],
    ["Zoisite", "Ca₂Al₃(SiO₄)₃(OH)", "orthorhombic", "vitreous", 6.25, 3.3, "Green zoisite often studded with ruby."],
    ["Vesuvianite", "Ca₁₀(Mg,Fe)₂Al₄(SiO₄)₅(Si₂O₇)₂(OH)₄", "tetragonal", "vitreous", 6.5, 3.4, "Square green prisms from Vesuvius."],
    ["Tanzanite", "Ca₂Al₃(SiO₄)₃(OH)", "orthorhombic", "vitreous", 6.5, 3.35, "Violet-blue zoisite found in one valley in Tanzania."],
    ["Ringwoodite", "Mg₂SiO₄", "cubic", "vitreous", 7.5, 3.9, "Olivine crushed 500 km down, holding oceans of water."],
  ],
  [
    ["Inyoite", "CaB₃O₃(OH)₅·4H₂O", "monoclinic", "vitreous", 2, 1.87, "Colourless desert borate from Inyo County."],
    ["Hydroboracite", "CaMgB₆O₈(OH)₆·3H₂O", "monoclinic", "vitreous", 2.5, 2.17, "Fibrous white borate sprays."],
    ["Kurnakovite", "MgB₃O₃(OH)₅·5H₂O", "triclinic", "vitreous", 3, 1.85, "Big glassy borate crystals from Boron, California."],
    ["Wavellite", "Al₃(PO₄)₂(OH,F)₃·5H₂O", "orthorhombic", "vitreous", 3.5, 2.36, "Green starbursts that open like flowers on rock."],
    ["Lazulite", "MgAl₂(PO₄)₂(OH)₂", "monoclinic", "vitreous", 5.75, 3.1, "Azure-blue phosphate, the national gem of Yukon."],
    ["Pyromorphite", "Pb₅(PO₄)₃Cl", "hexagonal", "resinous", 3.75, 7.0, "Bright green barrel-shaped lead phosphate."],
    ["Mimetite", "Pb₅(AsO₄)₃Cl", "hexagonal", "resinous", 3.75, 7.2, "Orange-yellow arsenate that mimics pyromorphite."],
    ["Vanadinite", "Pb₅(VO₄)₃Cl", "hexagonal", "adamantine", 3, 6.9, "Blood-red hexagonal prisms from the Atlas mountains."],
    ["Scorzalite", "FeAl₂(PO₄)₂(OH)₂", "monoclinic", "vitreous", 5.75, 3.38, "Deep blue iron phosphate."],
    ["Sinhalite", "MgAlBO₄", "orthorhombic", "vitreous", 6.75, 3.48, "Honey-brown borate once mistaken for peridot."],
    ["Rhodizite", "(K,Cs)Al₄Be₄(B,Be)₁₂O₂₈", "cubic", "adamantine", 8, 3.44, "Tiny, hard dodecahedra from Madagascar."],
    ["Grandidierite", "MgAl₃(BO₃)(SiO₄)O₂", "orthorhombic", "vitreous", 7.25, 2.85, "Blue-green borosilicate, rarer than diamond."],
  ],
  [
    ["Native Silver", "Ag", "cubic", "metallic", 2.75, 10.5, "Wiry silver curls, bright when fresh."],
    ["Native Gold", "Au", "cubic", "metallic", 2.75, 19.3, "Nuggets, leaves and crystals of pure gold."],
    ["Electrum", "(Au,Ag)", "cubic", "metallic", 2.75, 15, "A natural pale alloy of gold and silver."],
    ["Native Arsenic", "As", "trigonal", "metallic", 3.5, 5.7, "Grey arsenic kidneys that tarnish black."],
    ["Native Selenium", "Se", "trigonal", "metallic", 2, 4.8, "Fine grey needles from burning coal heaps."],
    ["Kamacite", "(Fe,Ni)", "cubic", "metallic", 4, 7.9, "Meteoritic iron etched with crossing bands."],
    ["Taenite", "(Ni,Fe)", "cubic", "metallic", 5.25, 8.1, "Nickel-rich meteoritic iron."],
    ["Palladium", "Pd", "cubic", "metallic", 4.75, 12, "Silvery grains of a rare platinum metal."],
    ["Native Iridium", "Ir", "cubic", "metallic", 6.5, 22.6, "The element of the dinosaur-ending impact layer."],
    ["Hexaferrum", "(Fe,Os,Ru)", "hexagonal", "metallic", 6.5, 10, "Hexagonal iron alloy found in platinum placers."],
    ["Chaoite", "C", "hexagonal", "adamantine", 1.75, 3.4, "White carbon from shock-melted graphite."],
    ["Carbonado", "C", "amorphous", "adamantine", 10, 3.3, "Black diamond, a porous mass of tiny crystals."],
  ],
  [
    ["Nebulite", "★SiO₂", "amorphous", "opalescent", 8, 2.6, "A cloud of colour that never settles."],
    ["Chronoquartz", "Si★O₂", "trigonal", "vitreous", 8.5, 2.9, "Its growth rings run backwards in time."],
    ["Solarine", "Au★", "cubic", "adamantine", 9, 8.8, "Holds a fragment of noon inside it."],
    ["Abyssite", "∅★", "trigonal", "vitreous", 9.5, 0.05, "Light enters and does not come back."],
    ["Paradoxium", "★★", "cubic", "adamantine", 10, 14, "A crystal that should not be able to exist."],
  ],
];
const FAMILY_BONUS = [0, 0, 0, 1, 0, 0, 1, 1, 0, 1];
// ---------- minerals for the newer mines: built from each family's name parts with a fixed seed ----------
const SUBS = ["", "₂", "₃", "₄", "₅", "₆"];
function makeRows(): { base: MRow[][]; deep: MRow[][] } {
  const w = WD!;
  const r = new Rng(hash32("minerals", WORLD));
  const used = new Set<string>([...MINERAL_ROWS.flat(), ...DEEP_ROWS.flat()].map((x) => x[0]));
  const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
  const nameOf = (stem: string, ends: string[], alt: string[]) => {
    const tries = [...ends.map((e) => [r.next(), e] as [number, string]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), ...alt];
    for (const e of tries) {
      const n = cap(stem.endsWith(e[0]) && "aeiou".includes(e[0]) ? stem + e.slice(1) : stem + e);
      if (!used.has(n)) { used.add(n); return n; }
    }
    let k = 2;
    while (used.has(`${cap(stem)}ite ${k}`)) k++;
    used.add(`${cap(stem)}ite ${k}`);
    return `${cap(stem)}ite ${k}`;
  };
  const formula = (f: FamilyGen) => {
    const n = r.int(2, Math.min(3, f.els.length));
    const els = [...f.els].sort(() => r.next() - 0.5).slice(0, n);
    const water = els.filter((e) => e.includes("H₂O"));
    const body = els.filter((e) => !e.includes("H₂O")).map((e) => e + (/[₀-₉]/.test(e) ? "" : SUBS[r.int(0, 4)])).join("");
    return (body || "O") + (water.length ? `·${r.int(1, 8)}H₂O` : "");
  };
  const blurbs = [
    (f: FamilyGen, look: string) => `${"aeiou".includes(f.short[0].toLowerCase()) ? "An" : "A"} ${f.short.toLowerCase()} mineral, ${look}.`,
    (_f: FamilyGen, look: string, deep: boolean) => (deep ? `Pressed hard in the Deep Press, ${look}.` : `Common in its layer, ${look}.`),
    (_f: FamilyGen, look: string) => `Collectors like it ${look}.`,
    (f: FamilyGen, look: string) => `One of the ${f.name.toLowerCase()}, ${look}.`,
  ];
  const row = (f: FamilyGen, name: string, i: number, deep: boolean): MRow => [
    name, formula(f), f.systems[r.int(0, f.systems.length - 1)], f.lustres[r.int(0, f.lustres.length - 1)],
    Math.round((2 + i * 0.55 + (deep ? 1.2 : 0) + r.next()) * 4) / 4, Math.round((2 + r.next() * 3 + (deep ? 1 : 0)) * 100) / 100,
    blurbs[r.int(0, blurbs.length - 1)](f, f.looks[r.int(0, f.looks.length - 1)], deep),
  ];
  const base: MRow[][] = [], deep: MRow[][] = [];
  w.families.forEach((f, fi) => {
    if (fi === 10) {
      const fu = w.fusions;
      base.push(fu.names.map((n, i): MRow => { used.add(n); return [n, `${w.words.fuser.split(" ")[0][0]}★${i ? SUBS[i + 1] : ""}`, f.systems[i % f.systems.length], f.lustres[i % f.lustres.length], 8 + i * 0.5, 2.5 + i * 2, fu.blurbs[i]]; }));
      deep.push(fu.deep.map((n, i): MRow => { used.add(n); return [n, `★★${SUBS[i + 1]}`, f.systems[(i + 1) % f.systems.length], f.lustres[(i + 1) % f.lustres.length], 9 + i * 0.25, 4 + i * 2, `The Deep Press form of ${fu.names[i]}. ${fu.blurbs[i]}`]; }));
      return;
    }
    base.push(f.stems.map((st, i) => row(f, nameOf(st, f.ends, f.deepEnds), i, false)));
    deep.push(f.stems.map((st, i) => row(f, nameOf(st, f.deepEnds, f.ends), i, true)));
  });
  return { base, deep };
}
const WROWS = WD ? makeRows() : null;
/** Where a mine-0 mineral, shape or colour sits, so the curated sets have a twin in every mine. */
const HOME_MINERAL_NAMES = [...MINERAL_ROWS.flat(), ...DEEP_ROWS.flat()].map((r) => r[0]);
export const homeSlot = {
  mineral: (name: string): number => {
    let i = 0;
    for (let f = 0; f < MINERAL_ROWS.length; f++) for (const r of MINERAL_ROWS[f]) { if (r[0] === name) return i; i++; }
    const base = i;
    for (let f = 0; f < DEEP_ROWS.length; f++) {
      const k = DEEP_ROWS[f].findIndex((r) => r[0] === name);
      if (k >= 0) { let before = 0; for (let g = 0; g < f; g++) before += MINERAL_ROWS[g].length; return base + before + k; }
    }
    throw new Error("no mineral " + name + HOME_MINERAL_NAMES.length);
  },
  habit: (kind: string) => HOME_HABITS.findIndex((h) => h.kind === kind),
  colour: (name: string) => HOME_TINT_GROUPS.flat().findIndex((t) => t.name === name),
};
const BASE_MINERALS: Mineral[] = (WROWS ? WROWS.base : MINERAL_ROWS).flatMap((rows, fam) =>
  rows.map((r, i) => ({
    id: 0, deep: false, base: 0,
    name: r[0], formula: r[1], system: r[2], lustre: r[3], hardness: r[4], sg: r[5], blurb: r[6], family: fam,
    rar: fam === 10 ? (i < 3 ? 5 : 6) : Math.min(4, Math.floor(i / 3) + FAMILY_BONUS[fam]),
  })),
).map((m, i) => ({ ...m, id: i, base: i }));
/** How many minerals each ore pair can make at normal pressure. */
export const BASE_COUNT = BASE_MINERALS.length; // 125
const DEEP_MINERALS: Mineral[] = (WROWS ? WROWS.deep : DEEP_ROWS).flatMap((rows, fam) =>
  rows.map((r, i) => {
    const sister = BASE_MINERALS.filter((m) => m.family === fam)[i];
    return {
      id: BASE_COUNT + sister.id, deep: true, base: sister.id,
      name: r[0], formula: r[1], system: r[2], lustre: r[3], hardness: r[4], sg: r[5], blurb: r[6], family: fam,
      rar: fam === 10 ? 6 : Math.min(5, sister.rar + 1),
    };
  }),
).sort((a, b) => a.id - b.id);
export const MINERALS: Mineral[] = [...BASE_MINERALS, ...DEEP_MINERALS];
/** The other pressure form of a mineral. */
export const sisterOf = (m: number) => (m < BASE_COUNT ? m + BASE_COUNT : m - BASE_COUNT);
export const MINERAL_COUNT = MINERALS.length; // 250
export const FUSION_IDS = BASE_MINERALS.filter((m) => m.family === 10).map((m) => m.id);
export const mineralsOf = (fam: number) => MINERALS.filter((m) => m.family === fam);

// ---------- Recipes: every unordered pair of ores makes exactly one mineral ----------
export const pairKey = (a: number, b: number) => (a <= b ? `${a}+${b}` : `${b}+${a}`);
export const PAIRS: [number, number][] = [];
for (let a = 0; a < ORES.length; a++) for (let b = a; b < ORES.length; b++) PAIRS.push([a, b]);

/** pairKey -> mineral id. Built once: a bipartite matching gives every non-fusion mineral exactly one ore pair
 *  from its family's ores; within a family, deeper pairs go to rarer minerals. */
export const RECIPE: Record<string, number> = (() => {
  const out: Record<string, number> = {};
  const normal = PAIRS.filter(([a, b]) => a !== STARSTONE && b !== STARSTONE);
  const slots = BASE_MINERALS.filter((m) => m.family < 10);
  const fams = (p: [number, number]) => new Set([ORES[p[0]].family, ORES[p[1]].family]);
  const owner: number[] = slots.map(() => -1); // slot -> pair index
  const tryAssign = (pi: number, seen: Set<number>): boolean => {
    const fs = fams(normal[pi]);
    for (let si = 0; si < slots.length; si++) {
      if (!fs.has(slots[si].family) || seen.has(si)) continue;
      seen.add(si);
      if (owner[si] < 0 || tryAssign(owner[si], seen)) {
        owner[si] = pi;
        return true;
      }
    }
    return false;
  };
  // prefer same-family pairs first so doubles land on the family's first mineral
  const order = normal.map((_, i) => i).sort((x, y) => {
    const px = normal[x], py = normal[y];
    const sx = ORES[px[0]].family === ORES[px[1]].family ? 0 : 1;
    const sy = ORES[py[0]].family === ORES[py[1]].family ? 0 : 1;
    return sx - sy || x - y;
  });
  for (const pi of order) tryAssign(pi, new Set());
  const depth = (p: [number, number]) => ORES[p[0]].layer + ORES[p[1]].layer + (p[0] === p[1] ? -0.5 : 0);
  for (let fam = 0; fam < 10; fam++) {
    const sIdx = slots.map((m, i) => (m.family === fam ? i : -1)).filter((i) => i >= 0);
    const ps = sIdx.map((si) => normal[owner[si]]).sort((p, q) => depth(p) - depth(q) || p[0] - q[0] || p[1] - q[1]);
    sIdx.forEach((si, k) => (out[pairKey(ps[k][0], ps[k][1])] = slots[si].id));
  }
  // Starstone pairs: fusions, by the layer of the partner ore
  for (let o = 0; o < ORES.length; o++) {
    const L = ORES[o].layer;
    const f = o === STARSTONE ? 4 : L <= 1 ? (o % 2 ? 0 : 1) : L <= 3 ? (o % 2 ? 1 : 2) : 3;
    out[pairKey(o, STARSTONE)] = FUSION_IDS[f];
  }
  return out;
})();
/** The mineral an ore pair makes; the Deep Press makes its high-pressure sister. */
export const recipeOf = (a: number, b: number, deep = false) => RECIPE[pairKey(a, b)] + (deep ? BASE_COUNT : 0);
/** All ore pairs that make a mineral (in its own press). */
export const pairsFor = (mineral: number) => PAIRS.filter(([a, b]) => RECIPE[pairKey(a, b)] === MINERALS[mineral].base);

// ---------- Variants (silver / gold / rainbow, each also shiny) ----------
export const MATERIALS = [
  { key: "normal", name: "Normal", color: "#a7b0bf", odds: 1 },
  { key: "silver", name: "Silver", color: "#dfe4ec", odds: 30 },
  { key: "gold", name: "Gold", color: "#f2c55a", odds: 200 },
  { key: "rainbow", name: "Rainbow", color: "#ff8ad8", odds: 1200 },
] as const;
export const SHINY_ODDS = 300;
export interface Variant {
  id: number;
  key: string;
  name: string;
  color: string;
  odds: number;
}
export const VARIANTS: Variant[] = [0, 1, 2, 3, 4, 5, 6, 7].map((id) => {
  const m = MATERIALS[id & 3];
  const shiny = id >= 4;
  return {
    id,
    key: (shiny ? "shiny-" : "") + m.key,
    name: shiny ? (id === 4 ? "Shiny" : `Shiny ${m.name}`) : m.name,
    color: m.color,
    odds: (id & 3 ? m.odds : 1) * (shiny ? SHINY_ODDS : 1),
  };
});
export const variantName = (v: number) => VARIANTS[v].name;
export const isShiny = (v: number) => v >= 4;
export const VARIANT_VALUE = [1, 4, 15, 60, 20, 60, 200, 800];

// ---------- The Codex: 250 minerals × 40 habits × 200 tints = 2,000,000 crystals ----------
export const HABIT_COUNT = HABITS.length;
export const TINT_COUNT = TINTS.length;
export const PER_MINERAL = HABIT_COUNT * TINT_COUNT; // 8,000
export const CODEX_SIZE = MINERAL_COUNT * PER_MINERAL; // 2,000,000

export const crystalId = (mineral: number, habit: number, tint: number) => mineral * PER_MINERAL + habit * TINT_COUNT + tint;
export interface CrystalDef {
  id: number;
  mineral: Mineral;
  habit: Habit;
  tint: Tint;
  name: string;
  tier: Tier;
  points: number;
  no: string; // catalogue number, e.g. "CF-04217"
}
export function pointsToTier(p: number): Tier {
  if (p >= 10) return 5;
  if (p >= 8) return 4;
  if (p >= 6) return 3;
  if (p >= 4) return 2;
  if (p >= 2) return 1;
  return 0;
}
const CAT_PREFIX = ["CF", "FD", "ER", "AT", "CM", "SS", "WR", "SD", "BF", "QL", "CE", "WC"][WORLD] ?? "CF";
export const WORLD_META = WORLDS[WORLD];
const defCache = new Map<number, CrystalDef>();
/** A crystal's rarity tier without building its full description (cheap enough for loops over the whole Codex). */
export function tierOfId(id: number): number {
  const rest = id % PER_MINERAL;
  return pointsToTier(MINERALS[Math.floor(id / PER_MINERAL)].rar + HABITS[Math.floor(rest / TINT_COUNT)].rar + TINTS[rest % TINT_COUNT].rar);
}
export function crystal(id: number): CrystalDef {
  let d = defCache.get(id);
  if (d) return d;
  const mineral = MINERALS[Math.floor(id / PER_MINERAL)];
  const rest = id % PER_MINERAL;
  const habit = HABITS[Math.floor(rest / TINT_COUNT)];
  const tint = TINTS[rest % TINT_COUNT];
  const points = mineral.rar + habit.rar + tint.rar;
  d = { id, mineral, habit, tint, name: `${tint.name} ${mineral.name} ${habit.name}`, tier: pointsToTier(points), points, no: `${CAT_PREFIX}-${String(id).padStart(7, "0")}` };
  if (defCache.size > 40000) defCache.clear();
  defCache.set(id, d);
  return d;
}
export const decode = (id: number) => ({ m: Math.floor(id / PER_MINERAL), h: Math.floor((id % PER_MINERAL) / TINT_COUNT), t: id % TINT_COUNT });

/** Count of crystals per tier across the whole Codex (computed once). */
export const TIER_TOTALS: number[] = (() => {
  const out = [0, 0, 0, 0, 0, 0];
  for (const m of MINERALS) for (const h of HABITS) for (const t of TINTS) out[pointsToTier(m.rar + h.rar + t.rar)]++;
  return out;
})();
/** Crystals per tier within one mineral. */
export const tierTotalsOf = (m: number): number[] => {
  const out = [0, 0, 0, 0, 0, 0];
  const mr = MINERALS[m].rar;
  for (const h of HABITS) for (const t of TINTS) out[pointsToTier(mr + h.rar + t.rar)]++;
  return out;
};

// ---------- Heat ----------
export const HEATS = [
  { id: 0, name: "Cool", temp: "600 °C", cost: 1, color: "#7fb2ff", blurb: "Slow growth. Simple shapes and soft colours." },
  { id: 1, name: "Warm", temp: "900 °C", cost: 1, color: "#ffc070", blurb: "Balanced. A good all-rounder." },
  { id: 2, name: "Hot", temp: "1,300 °C", cost: 2, color: "#ff8a4a", blurb: "Rarer shapes and deeper colours. Uses twice the ore." },
  { id: 3, name: "Blazing", temp: "1,800 °C", cost: 3, color: "#ff4a5a", blurb: "Best odds for rare crystals, and a chance of a wild fusion." },
];
