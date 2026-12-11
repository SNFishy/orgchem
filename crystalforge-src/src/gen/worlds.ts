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

const sys = (...x: CrystalSystem[]) => x;
const lus = (...x: Lustre[]) => x;

// =====================================================================================================
// Mine 1: Frostdeep Glacier
// =====================================================================================================
const FROST: WorldData = {
  layers: [
    ["Snowfield", "0 m", "#dbe8f2", "Wind-packed snow over the glacier's skin. Everyone starts here."],
    ["Crevasse Wall", "90 m", "#8fb8d8", "Blue walls of old ice, banded with dust from ancient storms."],
    ["Meltwater Caves", "400 m", "#4fa3c8", "Rivers carve tunnels under the ice, leaving frozen falls behind."],
    ["Permafrost Vault", "1.1 km", "#6a7fb0", "Ground frozen for a million years, packed with old salts."],
    ["Bedrock Shelf", "3 km", "#5a6278", "Where the glacier grinds the bedrock, minerals form under crushing ice."],
    ["Aurora Hollow", "Sky-lit cave", "#7affc8", "A cave lit from above by the aurora. Comet ice falls here."],
  ],
  ores: [
    ["rime", "Rime Ore", "H₂O·Si", "#e6f0f8", "Feathery frost rock that rings when struck."],
    ["chalk", "Glacier Chalk", "CaCO₃·H₂O", "#e8e4d8", "Powdery white rock ground fine by moving ice."],
    ["floe", "Floestone", "NaAlSi₃O₈", "#d8c8e0", "Pale slabs broken off the ice front."],
    ["iron", "Bog Iron", "FeO(OH)", "#8a5a48", "Rusty nodules from frozen peat."],
    ["salt", "Brine Salt", "NaCl·2H₂O", "#f2f0f8", "Salt that only crystallises below freezing."],
    ["clay", "Blue Clay", "Al₂Si₂O₅", "#7a9ab8", "Glacial clay, so fine it feels like soap."],
    ["fluor", "Frostfluor", "CaF₂", "#9ad0ff", "Ice-blue fluorite that glows under the aurora."],
    ["sulfur", "Ice Sulfur", "S₈", "#e8e07a", "Pale sulfur from frozen hot springs."],
    ["copper", "Glacier Copper", "Cu", "#5ab8a0", "Copper stained green by a thousand winters."],
    ["borax", "Tincal", "Na₂B₄O₇", "#e0f0f0", "Soft borax from dried glacial lakes."],
    ["phos", "Bone Phosphate", "Ca₅(PO₄)₃", "#c8c0a0", "Phosphate from the bones of frozen beasts."],
    ["zircon", "Moraine Sand", "ZrSiO₄", "#b8a080", "Heavy grains swept along by the ice."],
    ["beryl", "Polar Beryl", "Be₃Al₂Si₆O₁₈", "#9ae0e0", "Cold-loving beryllium ore."],
    ["lith", "Snow Lithia", "LiAlSi₂O₆", "#f0d8e8", "Lithium ore as soft as snow."],
    ["carbon", "Frozen Carbon", "C", "#40465a", "Black carbon locked in the deep ice."],
    ["comet", "Comet Ice", "?", "#7affc8", "Ice from a fallen comet. It fuses with anything."],
  ],
  traces: [
    ["pure", "Pure", "—", "#eef6fc", "No trace element. Clear, snowy and glacial crystals. Free."],
    ["n", "Nitre", "N", "#c8e8ff", "Nitre gives the pale blues of deep ice."],
    ["ba", "Barium", "Ba", "#a0f0c8", "Barium paints crystals the green of the aurora."],
    ["sr", "Strontium", "Sr", "#ff6a8a", "Strontium gives cold reds like frostbitten berries."],
    ["li", "Lithium", "Li", "#ff9ad8", "Lithium gives the pinks of an arctic dawn."],
    ["ni", "Nickel", "Ni", "#7ad8a0", "Nickel gives sea-glass greens."],
    ["ti", "Titanium", "Ti", "#5a7aff", "Titanium gives the deep blues of polar night."],
    ["au", "Aurorium", "Au*", "#7affc8", "Comet dust. Crystals grown with it shimmer like the aurora."],
  ],
  tints: [
    [["Ice", "#e8f4fc"], ["Snow", "#f6f8fa", { opaque: true }], ["Glacial", "#b8e0f0"], ["Slate", "#6a7888"], ["Obsidian Ice", "#1e2430", { opaque: true }]],
    [["Frost Blue", "#a8d8f8"], ["Sky", "#88c8f0"], ["Iceberg", "#6ab0e0"], ["Hoarfrost", "#d0e0f8"], ["Deep Ice", "#2a6ab8"]],
    [["Lichen", "#8ac8a0"], ["Spruce", "#2a6a5a"], ["Aurora Green", "#3af0a0"], ["Glacier Mint", "#a0f0d8"], ["Borealis", "#20d0a0", { shift: "#8a6aff" }]],
    [["Lingonberry", "#c82a4a"], ["Frostbite", "#e85a7a"], ["Cranberry", "#a01a3a"], ["Rosehip", "#f07a5a"], ["Winter Garnet", "#8a0a2a"]],
    [["Arctic Rose", "#f0a8c8"], ["Polar Dawn", "#ffc0d0"], ["Snow Orchid", "#e07ad8"], ["Ptarmigan Pink", "#f8d0e0"], ["Fuchsia Frost", "#d02aa0"]],
    [["Seaglass", "#8ad8c0"], ["Fjord", "#3a9a8a"], ["Kelp Ice", "#5aa070"], ["Pine Frost", "#4a8a6a"], ["Nordic Jade", "#1a8a5a"]],
    [["Twilight", "#6a7ae8"], ["Polar Night", "#2a3a9a"], ["Midwinter", "#4a2ab0"], ["Cold Violet", "#8a6af0"], ["Starless", "#141a50"]],
    [["Aurora", "#5cffc8", { glow: "#3affb0", shift: "#8a6aff" }], ["Moonfrost", "#dce8ff", { glow: "#c8d8ff" }], ["Polar Flame", "#7a9aff", { glow: "#5a7aff" }], ["Halo", "#fff8e0", { glow: "#fff0c0" }], ["Comet Tail", "#a0ffe8", { glow: "#5affd0", shift: "#ff8ad8" }]],
  ],
  habits: [
    { name: "Icicle", base: "point", warp: { sc: [0.7, 1.5, 0.7], tp: 0.35 }, blurb: "A long dripping point, thin at the tip." },
    { name: "Shard", base: "blades", warp: { sh: 0.25, sc: [1, 1.2, 0.6] }, blurb: "A sharp splinter, snapped off an ice wall." },
    { name: "Pack Ice", base: "tablet", warp: { sc: [1.4, 0.6, 1.2] }, blurb: "A broad, flat slab like pack ice." },
    { name: "Hailstone", base: "botryoid", warp: { sc: [1, 0.9, 1] }, blurb: "Round layered balls, frozen in a storm." },
    { name: "Block", base: "cube", warp: { sc: [1.2, 0.8, 1] }, blurb: "A squat block cut from a glacier." },
    { name: "Snowflake", base: "star", warp: { sc: [1.2, 0.25, 1.2] }, blurb: "Six flat arms, perfectly even." },
    { name: "Serac", base: "column", warp: { sh: 0.35, tp: 0.7 }, blurb: "A leaning ice tower about to topple." },
    { name: "Frost Fern", base: "dendrite", warp: { bd: 0.25 }, blurb: "Feathery fronds that grow on cold glass." },
    { name: "Rime Spray", base: "needles", warp: { tp: 1.6, sc: [1, 0.8, 1] }, blurb: "Needles of rime blown sideways by wind." },
    { name: "Twin Icicle", base: "double", warp: { arr: "pair", sc: [0.8, 1.3, 0.8] }, blurb: "Two icicles fused at the root." },
    { name: "Snowball", base: "trapezo", warp: { sc: [1, 1, 1], wv: 0.08 }, blurb: "A rounded mass of tiny frozen faces." },
    { name: "Ice Cave", base: "geode", warp: { sc: [1.3, 0.8, 1] }, blurb: "A hollow lined with blue ice crystals." },
    { name: "Glacier Drop", base: "spindle", warp: { tp: 0.4, sc: [1, 1.2, 1] }, blurb: "A teardrop of ice, round below and sharp above." },
    { name: "Spiral Spire", base: "obelisk", warp: { tw: 2.2 }, blurb: "A twisted spire, wrung like a towel." },
    { name: "Crossed Shards", base: "blades", warp: { arr: "cross" }, blurb: "Two shards crossed like swords." },
    { name: "Pressure Ridge", base: "plates", warp: { sh: 0.4, sc: [1.4, 0.8, 0.8] }, blurb: "Plates shoved up where two floes collided." },
    { name: "Frozen Wave", base: "fan", warp: { bd: 0.45 }, blurb: "A wave that froze as it broke." },
    { name: "Ice Crown", base: "crown", warp: { tp: 1.3, sc: [1.1, 0.8, 1.1] }, blurb: "A ring of icicles around a frozen heart." },
    { name: "Glacier Hall", base: "cathedral", warp: { tw: 0.8, sc: [1, 1.2, 1] }, blurb: "Stepped spires like a hall carved in ice." },
    { name: "Polar Star", base: "star", warp: { arr: "stack", n: 2, sc: [1, 0.5, 1] }, blurb: "Two snowflakes stacked and turned." },
    { name: "Pillar", base: "prism", warp: { sc: [1.2, 1, 1.2], tp: 0.9 }, blurb: "A thick, honest ice pillar." },
    { name: "Peak", base: "pyramid", warp: { sh: 0.15, sc: [1, 1.3, 1] }, blurb: "A tall frozen peak." },
    { name: "Frost Spindle", base: "spindle", warp: { tw: 1.2 }, blurb: "A spindle with a frost-spiral running round it." },
    { name: "Snow Stack", base: "plates", warp: { tw: 1.2, sc: [1, 1.3, 1] }, blurb: "Plates stacked like a snow tower." },
    { name: "Ice Lens", base: "bipyramid", warp: { sc: [1.3, 0.55, 1.3] }, blurb: "A flattened double pyramid, like a lens of ice." },
    { name: "Frozen Barrel", base: "barrel", warp: { wv: 0.1 }, blurb: "A rippled barrel of frozen layers." },
    { name: "Icefall", base: "stalactite", warp: { sc: [1.2, 1.1, 1] }, blurb: "A curtain of icicles over a frozen fall." },
    { name: "Ice Fang", base: "scaleno", warp: { bd: 0.3 }, blurb: "A curved fang of ice." },
    { name: "Blizzard Burst", base: "radiating", warp: { tw: 1.5 }, blurb: "Rays swept round in a frozen storm." },
    { name: "Frozen Rosette", base: "rosette", warp: { sc: [1.2, 0.7, 1.2] }, blurb: "Petals of ice opened flat." },
    { name: "Spiral Floe", base: "tablet", warp: { arr: "spiral", n: 5 }, blurb: "Slabs spiralling up like a frozen staircase." },
    { name: "Iceberg", base: "rhombo", warp: { sc: [1.2, 1.4, 1], sh: 0.2 }, blurb: "Mostly hidden, sharp-edged and heavy." },
    { name: "Glacier Tail", base: "fishtail", warp: { bd: 0.25 }, blurb: "A swallowtail of ice, bent by the flow." },
    { name: "Frost Pagoda", base: "tower", warp: { tw: 0.9 }, blurb: "Tiers of ice, each turned a little." },
    { name: "Ring of Rime", base: "point", warp: { arr: "ring", n: 7, sc: [0.6, 0.9, 0.6] }, blurb: "Rime points circling an empty centre." },
    { name: "Ice Skeleton", base: "skeletal", warp: { tw: 0.6 }, blurb: "Only the frozen edges remain." },
    { name: "Frost Heart", base: "japan", warp: { sc: [1, 1, 0.6] }, blurb: "Two flat crystals joined in a cold heart." },
    { name: "Hoarfrost Tree", base: "dendrite", warp: { arr: "cross" }, blurb: "Frost fronds grown in two crossed planes." },
    { name: "Aurora Ring", base: "halo", warp: { tw: 1, sc: [1.2, 1, 1.2] }, blurb: "A twisted ring of shimmering crystals." },
    { name: "Comet", base: "sceptre", warp: { sh: 0.5, tp: 1.6 }, blurb: "A swollen head trailing a long frozen tail." },
  ],
  families: [
    { name: "Ice silicates", short: "Ice", color: "#dbe8f2", blurb: "Silica frozen into glassy, ice-clear forms.", stems: ["Rime", "Glace", "Sleet", "Hoar", "Floe", "Nive", "Gelid", "Frisk", "Tundr", "Borea", "Polar", "Cryo"], ends: ["ite", "spar", "lite"], deepEnds: ["ium", "orite", "ade"], els: ["Si", "Gl", "O"], systems: sys("trigonal", "hexagonal", "amorphous"), lustres: lus("vitreous", "waxy"), looks: ["clear as meltwater", "milky like old snow", "faintly blue at the edges", "ringing like glass when tapped"] },
    { name: "Floe spars", short: "Floe", color: "#d8c8e0", blurb: "Platy spars that split off in sheets, like sea ice.", stems: ["Fjel", "Skar", "Brae", "Thule", "Norr", "Vint", "Isen", "Kald", "Snae", "Fross", "Jokul", "Hvit"], ends: ["clase", "spar", "ine"], deepEnds: ["oclase", "anite", "ium"], els: ["K", "Al", "Si", "Fl"], systems: sys("monoclinic", "triclinic"), lustres: lus("vitreous", "pearly"), looks: ["splitting in perfect sheets", "with a cold silver sheen", "banded like layered snow", "pale as a winter sky"] },
    { name: "Glacier carbonates", short: "Chalk", color: "#e8e4d8", blurb: "Soft minerals ground and rebuilt by the ice.", stems: ["Calv", "Moraine", "Drift", "Esker", "Till", "Kame", "Cirque", "Arete", "Varve", "Drum", "Erra", "Loess"], ends: ["ite", "onite", "ate"], deepEnds: ["ocite", "ium", "orite"], els: ["Ca", "C", "O", "Mg"], systems: sys("trigonal", "orthorhombic"), lustres: lus("vitreous", "pearly", "silky"), looks: ["soft enough to scratch with a nail", "pastel and chalky", "fizzing in warm water", "built in thin seasonal layers"] },
    { name: "Frost oxides", short: "Frost oxide", color: "#8a7a90", blurb: "Hard metal oxides that formed under crushing ice.", stems: ["Ferr", "Crys", "Stal", "Hael", "Bori", "Glim", "Frem", "Ostr", "Rim", "Vael", "Kry", "Nith"], ends: ["ite", "ine", "um"], deepEnds: ["oxide", "orite", "ium"], els: ["Fe", "Ti", "Cr", "O"], systems: sys("cubic", "tetragonal", "trigonal"), lustres: lus("adamantine", "metallic", "vitreous"), looks: ["heavy and cold in the hand", "with a steely glint", "harder than the ice around it", "dark with a bright frost line"] },
    { name: "Brine halides", short: "Brine", color: "#b8c8f0", blurb: "Salts that only crystallise in freezing brine.", stems: ["Brin", "Salin", "Fross", "Halo", "Kryo", "Selk", "Glaci", "Freez", "Chil", "Algid", "Bitt", "Pickl"], ends: ["ite", "ane", "ide"], deepEnds: ["ohalite", "ium", "ade"], els: ["Na", "Cl", "F", "H₂O"], systems: sys("cubic", "monoclinic"), lustres: lus("vitreous", "waxy"), looks: ["melting if you hold it too long", "in perfect frozen cubes", "tasting faintly of the sea", "glowing blue in the dark"] },
    { name: "Cold sulfides", short: "Cold sulfur", color: "#c8c87a", blurb: "Pale sulfides and sulfates from frozen hot springs.", stems: ["Sulf", "Thion", "Geys", "Fum", "Vent", "Sinter", "Brim", "Ocher", "Pyro", "Mars", "Gall", "Cinn"], ends: ["ite", "ate", "ine"], deepEnds: ["osulfide", "ium", "orite"], els: ["S", "Fe", "Cu", "Zn"], systems: sys("orthorhombic", "cubic", "monoclinic"), lustres: lus("metallic", "resinous"), looks: ["smelling faintly of eggs", "with a brassy shine", "streaked yellow and grey", "crumbly at the edges"] },
    { name: "Aurora rings", short: "Aurora", color: "#7affc8", blurb: "Ring silicates that shimmer green and violet like the northern lights.", stems: ["Aurel", "Lumin", "Shimm", "Nordl", "Veil", "Glimm", "Flick", "Corona", "Dance", "Ribb", "Waver", "Curtain"], ends: ["ite", "ine", "ane"], deepEnds: ["olite", "ium", "orine"], els: ["Be", "Al", "Si", "B"], systems: sys("hexagonal", "trigonal"), lustres: lus("vitreous", "opalescent"), looks: ["shifting green to violet as it turns", "striped like a curtain of light", "glowing after dark", "with colours that never settle"] },
    { name: "Permafrost gems", short: "Permafrost", color: "#a08a70", blurb: "Dense, ancient gems kept frozen for a million years.", stems: ["Perm", "Mamm", "Tusk", "Yuk", "Sib", "Lena", "Kolym", "Taig", "Aldan", "Verkh", "Tyml", "Indig"], ends: ["ite", "olite", "ine"], deepEnds: ["olith", "ium", "orite"], els: ["Zr", "Mg", "Si", "O"], systems: sys("tetragonal", "orthorhombic", "cubic"), lustres: lus("vitreous", "adamantine"), looks: ["older than the ice above it", "dense and glassy", "with tiny frozen bubbles", "the colour of old honey"] },
    { name: "Snow borates", short: "Snow borate", color: "#c8e0d8", blurb: "Soft borates and phosphates from glacial lake beds.", stems: ["Tinc", "Kern", "Ulex", "Colem", "Polyh", "Inyo", "Searl", "Nifl", "Glas", "Laken", "Tarn", "Mere"], ends: ["ite", "ate", "ine"], deepEnds: ["oborate", "ium", "ade"], els: ["B", "Na", "P", "O"], systems: sys("monoclinic", "triclinic", "orthorhombic"), lustres: lus("vitreous", "silky"), looks: ["soft and silky", "white as fresh snow", "dissolving in warm water", "with fine fibres like frost"] },
    { name: "Frozen metals", short: "Frozen metal", color: "#9aa8c0", blurb: "Native metals and carbon that froze into crystals.", stems: ["Argent", "Plat", "Niv", "Iridi", "Osmi", "Rhod", "Coldr", "Pallad", "Ruthen", "Kryst", "Steel", "Wolfr"], ends: ["ite", "ium", "um"], deepEnds: ["ium", "orite", "ane"], els: ["Ag", "Pt", "Ni", "C"], systems: sys("cubic", "hexagonal"), lustres: lus("metallic", "adamantine"), looks: ["bright as frost on steel", "heavy for its size", "bending before it breaks", "mirror-bright when polished"] },
    { name: "Comet fusions", short: "Comet", color: "#7affc8", blurb: "Minerals that only form when Comet Ice fuses with ordinary rock.", stems: [], ends: [], deepEnds: [], els: [], systems: sys("amorphous", "cubic"), lustres: lus("opalescent", "adamantine"), looks: [] },
  ],
  fusions: {
    names: ["Cometite", "Halcyonite", "Borealium", "Polarion", "Everfrost"],
    deep: ["Deep Cometite", "Halcyon Core", "Borealis Heart", "Polar Crown", "Absolute Zero"],
    blurbs: ["A frozen tail of light.", "Calms the air around it.", "Holds a scrap of the northern lights.", "Points north, whatever you do to it.", "Colder than anything should be."],
  },
  muts: [
    ["Iced", "#e8f4ff", "A clear glaze of ice over every face."], ["Snowbound", "#5a6070", "Dusty snow darkened it to grey."], ["Rimed", "#f0f8ff", "Feathery rime coats every edge."], ["Gritty", "#3a3530", "Dark grit from the moraine, frozen inside."], ["Bubbled", "#ffffff", "Air from an ancient storm, trapped in bubbles."],
    ["Ghost-iced", "#ffffff", "A frozen ghost of an earlier crystal inside."], ["Paired", "#ffffff", "Two crystals frozen face to face."], ["Frost-veined", "#a8d8ff", "Blue frost veins run through it."], ["Layered", "#ffffff", "Banded like a glacier's yearly layers."], ["Diamond-dust", "#e8f0ff", "Glittering ice dust on its faces."],
    ["Aurora-lit", "#3affb0", "A green glow, like the aurora inside."], ["Moonlit", "#c8d8ff", "A cold silver glow."], ["Thawing", "#ffb0c0", "Its colour has warmed, as if thawing."], ["Deep-frozen", "#5a8aff", "Its colour has turned deep ice blue."], ["Opal-ice", "#ffffff", "Rainbow flashes in frozen layers."],
    ["Sun-dogged", "#ffffff", "A bright halo point catches the light."], ["Hard-edged", "#eceef3", "Every edge is traced in frost."], ["Haloed", "#c8d8ff", "Ringed by an icy halo."], ["Copper-frost", "#5ab8a0", "Green copper threads through the ice."], ["Blue-banded", "#2a6ab8", "A deep blue band across the middle."],
    ["Mossy", "#5aa070", "Frozen moss threads inside."], ["Glassy", "#dfe6f0", "Polished smooth as a frozen pond."], ["Mammoth", "#ffffff", "Huge, like something from the ice age."], ["Hailsize", "#ffffff", "A tiny, perfect frozen bead."], ["Wraith", "#d8e4ff", "So clear it is almost not there."],
    ["Polar-void", "#5a7aff", "Dark as polar night, with a blue rim."], ["Borealis", "#7affc8", "Curtains of green and violet light inside."], ["Midnight Sun", "#ffd23a", "Glows gold at midnight."], ["Bloodfrost", "#ff4a6a", "A red halo, like frost at sunset."], ["Snowfield", "#cfe0ff", "Hundreds of snowflakes glitter inside."],
    ["Nested ice", "#a8d8ff", "One frozen ghost inside another."], ["Mammoth hair", "#c9a06a", "A strand of ancient fur, frozen in."], ["Prism-ice", "#ff9ad0", "Every layer a different colour."], ["Polar eclipse", "#ffb84a", "A dark core ringed in gold."], ["Starfrost", "#bfa8ff", "A six-rayed star glints inside."],
    ["Ice phoenix", "#7ab8ff", "It flickers like cold blue fire."], ["Quicksilver ice", "#e0e8f0", "Looks like liquid metal, frozen solid."], ["Will-o-wisp", "#7affc8", "A ghost light drifts inside."], ["Ice tree", "#6fd39c", "Frozen green branches like a tiny forest."], ["Zero point", "#ffffff", "So cold it seems to pull in the light."],
    ["Glacial genesis", "#ffffff", "Ringed by every colour of ice."],
    ["Chamber frost", "#a7d8ff", "Two crystals grown together when a growth chamber froze."], ["Deep-ice", "#5a8aff", "Brought up by an expedition from under the glacier."], ["Ice relic", "#ffc451", "Found frozen inside an ancient ruin."], ["Quintessent ice", "#b98cff", "Grown in a forge fed with Quintessence."], ["Blizzard", "#a7d8ff", "Only forms in the depths of winter."], ["Snowmelt", "#ff9ad0", "Pink meltwater flecks that only appear in spring."], ["Midsummer ice", "#ffd23a", "Holds the midnight sun of summer."], ["First frost", "#e8903a", "Banded in autumn colours under new frost."], ["Glacier soul", "#c9a06a", "Found at the heart of a giant ice boulder."],
  ],
  seeds: {
    mutagen: ["Thaw Seed", "Half-frozen and restless. Whatever grows from it is very likely to mutate."],
    giant: ["Glacier Seed", "Grows one enormous crystal, slowly, like a glacier."],
    clear: ["Clearwater Seed", "Grows slowly and perfectly clear."],
    lucky: ["Snowdrop Seed", "Lucky. Silver, Gold and Rainbow odds are three times better."],
    abyss: ["Crevasse Seed", "Brought up from the bottom of a crevasse. Better variant odds."],
    ancient: ["Ice Age Seed", "Frozen since the last ice age. Grows big, clear and strange."],
    star: ["Comet Seed", "Fell with the comet. Rich in variants and mutations."],
  },
  words: { fuser: "Comet Ice", tool: "ice pick" },
};

// =====================================================================================================
// Mine 2: Ember Rift
// =====================================================================================================
const EMBER: WorldData = {
  layers: [
    ["Ash Plain", "0 m", "#8a8078", "Grey ash fields still warm underfoot. Everyone starts here."],
    ["Cinder Cone", "150 m", "#a8503a", "The steep wall of a young volcano, red with oxidised scoria."],
    ["Lava Tubes", "600 m", "#d86a2a", "Hollow tunnels left by rivers of lava."],
    ["Sulfur Fields", "1.6 km", "#d8c83a", "Fumaroles hiss over yellow crusts and boiling mud."],
    ["Magma Heart", "7 km", "#ff4a1a", "A chamber of living magma. Only the toughest drills survive."],
    ["Phoenix Caldera", "Crater rim", "#ffb84a", "A collapsed crater where phoenix ash drifts down like snow."],
  ],
  ores: [
    ["basalt", "Basalt", "(Mg,Fe)SiO₃", "#4a4a50", "Dark lava rock, still a little warm."],
    ["pumice", "Pumice", "SiO₂·gas", "#d8d0c0", "Frothy rock light enough to float."],
    ["tuff", "Tuff", "KAlSi₃O₈·ash", "#c8a888", "Welded volcanic ash in soft layers."],
    ["scoria", "Scoria", "Fe₃O₄", "#8a3a2a", "Red-black clinker full of holes."],
    ["natron", "Natron", "Na₂CO₃", "#f0e8d8", "Soda salt from boiling crater lakes."],
    ["laterite", "Laterite", "Fe₂O₃·Al", "#c86a3a", "Brick-red soil baked hard by the heat."],
    ["fluor", "Firefluor", "CaF₂", "#ff8a5a", "Orange fluorite that glows like embers."],
    ["sulfur", "Brimstone", "S", "#f8d82a", "Burning stone, crusted round the vents."],
    ["copper", "Fire Copper", "Cu₂O", "#e0603a", "Red copper ore with a molten sheen."],
    ["borax", "Sassolite", "H₃BO₃", "#f0f0e0", "Boric acid crusts from steam vents."],
    ["phos", "Ash Phosphate", "Ca₅(PO₄)₃F", "#b8a870", "Phosphate from deep volcanic ash."],
    ["zircon", "Lava Zircon", "ZrSiO₄", "#d88a4a", "Zircons carried up by the magma."],
    ["beryl", "Ember Beryl", "Be₃Al₂Si₆O₁₈", "#ff9a6a", "Beryllium ore baked to a warm red."],
    ["lith", "Fire Lepidolite", "K(Li,Al)₃Si₄O₁₀", "#e88ab0", "Rose mica from hot pegmatites."],
    ["carbon", "Cinder Coke", "C", "#2a2224", "Carbon cooked to coke in the rift."],
    ["phoenix", "Phoenix Ash", "?", "#ffb84a", "Ash that never cools. It fuses with anything."],
  ],
  traces: [
    ["pure", "Pure", "—", "#f6efe6", "No trace element. Clear, smoky and ashen crystals. Free."],
    ["mn", "Manganese", "Mn", "#ff8a4a", "Manganese gives the oranges of glowing coals."],
    ["cd", "Cadmium", "Cd", "#ffd23a", "Cadmium gives the brightest yellows."],
    ["se", "Selenium", "Se", "#e0203a", "Selenium gives the reds of fresh lava."],
    ["u", "Uranium", "U", "#c8f03a", "Uranium gives acid greens that glow faintly."],
    ["cu", "Copper", "Cu", "#3ac0a0", "Copper gives the teal of oxidised vents."],
    ["au", "Gold", "Au", "#c83aa0", "Gold gives ruby glass its deep rose."],
    ["ph", "Phoenix Ash", "Px", "#ffb84a", "Phoenix ash dust. Crystals grown with it burn without burning out."],
  ],
  tints: [
    [["Glass", "#f4ece4"], ["Ash", "#c8c0b8", { opaque: true }], ["Smoke", "#8a8078"], ["Soot", "#4a4448"], ["Obsidian", "#141218", { opaque: true }]],
    [["Tangerine", "#ff9a3a"], ["Copper Glow", "#e07a3a"], ["Coal", "#ff6a1a"], ["Rust", "#b8501a"], ["Furnace", "#ff4a0a"]],
    [["Saffron", "#ffd23a"], ["Mustard", "#c8a82a"], ["Sunflare", "#ffe85a"], ["Brimstone", "#e8d02a"], ["Molten Gold", "#ffb81a"]],
    [["Lava", "#e0302a"], ["Brick", "#a8402a"], ["Vermilion", "#ff3a2a"], ["Garnet", "#8a1a2a"], ["Dragonblood", "#c00a1a"]],
    [["Acid", "#c8f03a"], ["Sulfur Green", "#a8c82a"], ["Uranium Glass", "#8aff3a", { glow: "#6aff2a" }], ["Moss Ash", "#6a8a3a"], ["Toxic", "#5aff5a"]],
    [["Vent Teal", "#3ac0a0"], ["Patina", "#4a9a80"], ["Blue Flame", "#3a8aff"], ["Steam", "#a0d0d8"], ["Cobalt Fire", "#2a4ad8"]],
    [["Rose Glass", "#e85a9a"], ["Ruby Glass", "#c01a5a"], ["Wine", "#7a1a3a"], ["Magenta Flame", "#e02aa0"], ["Royal Ember", "#8a2ab0", { shift: "#ff6a3a" }]],
    [["Ember", "#ff6a2a", { glow: "#ff5a1a" }], ["Phoenix", "#ffb84a", { glow: "#ffa02a", shift: "#ff3a3a" }], ["Hellfire", "#ff2a2a", { glow: "#ff1a1a" }], ["Solar Flare", "#fff0a0", { glow: "#ffe07a" }], ["Blackfire", "#2a0a1a", { glow: "#ff3a1a" }]],
  ],
  habits: [
    { name: "Flame", base: "point", warp: { tw: 1.4, tp: 0.25 }, blurb: "A flickering point that twists as it rises." },
    { name: "Cinder", base: "rhombo", warp: { wv: 0.12 }, blurb: "A rough, bubbly lump of cooled crystal." },
    { name: "Slag Heap", base: "cluster", warp: { sc: [1.3, 0.7, 1.3] }, blurb: "A squat heap of fused points." },
    { name: "Lava Slab", base: "tablet", warp: { bd: 0.2, sc: [1.3, 0.7, 1] }, blurb: "A slab that sagged before it set." },
    { name: "Basalt Column", base: "column", warp: { sc: [0.8, 1.4, 0.8] }, blurb: "A tall six-sided column, like the Giant's Causeway." },
    { name: "Ember Bed", base: "druze", warp: { wv: 0.08 }, blurb: "A bed of tiny glowing crystals." },
    { name: "Magma Drop", base: "spindle", warp: { tp: 1.5, sc: [1, 1.1, 1] }, blurb: "Heavy at the top, like a drip about to fall." },
    { name: "Fire Blades", base: "blades", warp: { tw: 1 }, blurb: "Twisted blades like licking flames." },
    { name: "Pele's Hair", base: "needles", warp: { bd: 0.4 }, blurb: "Glass threads blown and bent by the wind." },
    { name: "Bomb", base: "double", warp: { sc: [1.2, 0.8, 1.2], wv: 0.1 }, blurb: "A spindle-shaped lava bomb." },
    { name: "Lava Pillow", base: "botryoid", warp: { sc: [1.3, 0.6, 1.1] }, blurb: "Rounded pillows that cooled underwater." },
    { name: "Thunderegg", base: "geode", warp: { wv: 0.1 }, blurb: "A rough egg with a fiery star inside." },
    { name: "Furnace Cube", base: "cube", warp: { tw: 0.7 }, blurb: "A cube twisted by heat as it set." },
    { name: "Torch", base: "sceptre", warp: { tp: 1.4, sc: [0.8, 1.2, 0.8] }, blurb: "A slim handle with a blazing head." },
    { name: "Forked Flame", base: "twin", warp: { tw: 0.9 }, blurb: "Two twisting tongues of fire from one root." },
    { name: "Crater", base: "hopper", warp: { sc: [1.3, 0.7, 1.3] }, blurb: "Stepped walls sinking to a hollow centre." },
    { name: "Smoke Ghost", base: "phantom", warp: { sh: 0.3 }, blurb: "A leaning ghost of an earlier crystal inside." },
    { name: "Sunburst", base: "star", warp: { arr: "stack", n: 2 }, blurb: "Two six-armed stars, one turned over the other." },
    { name: "Volcano", base: "cathedral", warp: { tp: 0.5, sc: [1.3, 1, 1.3] }, blurb: "Terraced slopes rising to a smoking summit." },
    { name: "Fire Crown", base: "crown", warp: { tw: 1.1 }, blurb: "A ring of twisting flames around a great core." },
    { name: "Spatter Cone", base: "pyramid", warp: { wv: 0.1, sc: [1.2, 0.8, 1.2] }, blurb: "A low cone built from lava spatter." },
    { name: "Ingot", base: "prism", warp: { sc: [1.4, 0.6, 0.8] }, blurb: "A flat bar, like poured metal." },
    { name: "Spindle Bomb", base: "spindle", warp: { tw: 2 }, blurb: "A twisted spindle flung from the vent." },
    { name: "Flow Lobes", base: "plates", warp: { bd: 0.35 }, blurb: "Plates that slumped like flowing lava." },
    { name: "Clinker", base: "rhombo", warp: { arr: "pair" }, blurb: "Two jagged lumps fused together." },
    { name: "Bellows", base: "barrel", warp: { sc: [1.3, 0.8, 1.3] }, blurb: "A swollen barrel like a forge bellows." },
    { name: "Fire Fan", base: "fan", warp: { tw: 0.8 }, blurb: "A fan of flames spreading upward." },
    { name: "Eruption", base: "radiating", warp: { sc: [1, 1.4, 1], tp: 1.4 }, blurb: "A burst of crystals blown upward." },
    { name: "Dragon Tooth", base: "scaleno", warp: { bd: 0.35, tp: 0.7 }, blurb: "A curved, serrated fang." },
    { name: "Fire Lotus", base: "rosette", warp: { tw: 0.6, tp: 1.3 }, blurb: "Flame petals opening upward." },
    { name: "Lavacicle", base: "stalactite", warp: { wv: 0.08 }, blurb: "Drips of lava frozen as they fell from a tube roof." },
    { name: "Fireball", base: "trapezo", warp: { tw: 0.8 }, blurb: "A ball of twisting facets." },
    { name: "Phoenix Tail", base: "fishtail", warp: { tw: 0.7, bd: 0.2 }, blurb: "A sweeping, two-pronged tail of fire." },
    { name: "Smokestack", base: "tower", warp: { sc: [0.8, 1.3, 0.8] }, blurb: "A tall chimney of stacked tiers." },
    { name: "Fire Ring", base: "point", warp: { arr: "ring", n: 8, tw: 0.8, sc: [0.6, 1, 0.6] }, blurb: "Flames dancing round an empty hearth." },
    { name: "Caldera Rim", base: "skeletal", warp: { sc: [1.3, 0.7, 1.3] }, blurb: "Only the rim of a collapsed crystal remains." },
    { name: "Forge Heart", base: "japan", warp: { tw: 0.5 }, blurb: "Two crystals joined in a burning heart." },
    { name: "Lightning Glass", base: "dendrite", warp: { tw: 1.2 }, blurb: "Branching glass left by a lightning strike in ash." },
    { name: "Solar Ring", base: "halo", warp: { arr: "cross" }, blurb: "Two rings of fire crossed like an armillary." },
    { name: "Spiral Plume", base: "blades", warp: { arr: "spiral", n: 6 }, blurb: "Blades spiralling up like a smoke plume." },
  ],
  families: [
    { name: "Volcanic glasses", short: "Glass", color: "#8a8078", blurb: "Silica quenched so fast it never had time to crystallise.", stems: ["Obsid", "Tachy", "Hyalo", "Perl", "Pitch", "Retin", "Apach", "Limur", "Vitr", "Sider", "Fulgur", "Moldav"], ends: ["ite", "ane", "lite"], deepEnds: ["olite", "ium", "ade"], els: ["Si", "O", "Na"], systems: sys("amorphous", "trigonal"), lustres: lus("vitreous", "resinous"), looks: ["sharp enough to cut", "black and glossy", "streaked with flow bands", "with a rainbow sheen in the sun"] },
    { name: "Ash spars", short: "Ash spar", color: "#c8a888", blurb: "Feldspars grown in ash and tuff.", stems: ["Tuffl", "Ignim", "Lapil", "Scor", "Pyroc", "Ashl", "Cind", "Tephr", "Plini", "Fiam", "Surg", "Nuee"], ends: ["clase", "ine", "spar"], deepEnds: ["oclase", "anite", "ium"], els: ["K", "Na", "Al", "Si"], systems: sys("monoclinic", "triclinic"), lustres: lus("vitreous", "pearly"), looks: ["dusted with fine ash", "with a warm sheen", "glassy and pale", "cracked by the heat"] },
    { name: "Crater salts", short: "Crater salt", color: "#f0e8d8", blurb: "Soda and carbonate crusts from boiling crater lakes.", stems: ["Natr", "Trona", "Gayl", "Pirss", "Thermo", "Bake", "Soda", "Lake", "Rim", "Lahar", "Maar", "Geyser"], ends: ["ite", "onite", "ate"], deepEnds: ["ocite", "ium", "orite"], els: ["Na", "Ca", "C", "O"], systems: sys("trigonal", "orthorhombic", "monoclinic"), lustres: lus("vitreous", "pearly", "waxy"), looks: ["crusty and salty", "white as bleached bone", "fizzing in acid", "growing in a single hot season"] },
    { name: "Magma oxides", short: "Magma oxide", color: "#c86a3a", blurb: "Metal oxides crystallised straight from magma.", stems: ["Magn", "Hemat", "Spin", "Ilmen", "Rutil", "Pyrol", "Ferr", "Chrom", "Brann", "Hausm", "Jacob", "Franklin"], ends: ["ite", "ine", "um"], deepEnds: ["oxide", "orite", "ium"], els: ["Fe", "Ti", "Mn", "O"], systems: sys("cubic", "tetragonal", "trigonal"), lustres: lus("metallic", "adamantine"), looks: ["black with a red streak", "still faintly magnetic", "heavy as an anvil", "with a molten metal sheen"] },
    { name: "Fumarole halides", short: "Fumarole", color: "#ff8a5a", blurb: "Halides that condensed straight out of volcanic gas.", stems: ["Fumar", "Sal", "Cotun", "Eryth", "Mola", "Ponti", "Halo", "Vesuv", "Etn", "Strom", "Vulc", "Hekl"], ends: ["ite", "ide", "ane"], deepEnds: ["ohalite", "ium", "ade"], els: ["Na", "K", "Cl", "F"], systems: sys("cubic", "monoclinic"), lustres: lus("vitreous", "adamantine"), looks: ["condensed from hot gas", "in bright little cubes", "smelling of the vent", "crumbling in damp air"] },
    { name: "Brimstone sulfides", short: "Brimstone", color: "#f8d82a", blurb: "Sulfur and sulfides from the hissing fields.", stems: ["Brim", "Solfat", "Realg", "Orpim", "Cinnab", "Stibn", "Pyrrh", "Chalc", "Gale", "Sphal", "Bism", "Mispick"], ends: ["ite", "ate", "ine"], deepEnds: ["osulfide", "ium", "orite"], els: ["S", "As", "Hg", "Fe"], systems: sys("orthorhombic", "monoclinic", "cubic"), lustres: lus("resinous", "metallic", "adamantine"), looks: ["bright yellow and brittle", "smoking faintly", "with a greasy shine", "smelling of struck matches"] },
    { name: "Fire rings", short: "Fire ring", color: "#ff9a6a", blurb: "Ring silicates baked to warm reds and oranges.", stems: ["Pyrox", "Embr", "Kindl", "Sear", "Scorch", "Blaz", "Flar", "Smoul", "Torr", "Ardent", "Ignit", "Calor"], ends: ["ite", "ine", "ane"], deepEnds: ["olite", "ium", "orine"], els: ["Be", "Al", "Si", "B"], systems: sys("hexagonal", "trigonal"), lustres: lus("vitreous", "adamantine"), looks: ["glowing deep red against the light", "striped like a banked fire", "warm to the touch", "with colours that shift like flame"] },
    { name: "Lava gems", short: "Lava gem", color: "#d88a4a", blurb: "Dense gems carried up from the mantle by magma.", stems: ["Olivi", "Peri", "Pyrop", "Almand", "Spess", "Grossul", "Andrad", "Uvar", "Melan", "Kimber", "Mantl", "Xenol"], ends: ["ite", "olite", "ine"], deepEnds: ["olith", "ium", "orite"], els: ["Mg", "Fe", "Si", "O"], systems: sys("orthorhombic", "cubic", "tetragonal"), lustres: lus("vitreous", "adamantine"), looks: ["carried up from the mantle", "dense and glassy", "olive green against black lava", "hard as an anvil"] },
    { name: "Steam borates", short: "Steam borate", color: "#e0d8a8", blurb: "Borates and phosphates from steam vents and hot springs.", stems: ["Sasso", "Larder", "Ginor", "Vent", "Hydro", "Tusc", "Steam", "Sinter", "Boil", "Kett", "Spring", "Hissl"], ends: ["ite", "ate", "ine"], deepEnds: ["oborate", "ium", "ade"], els: ["B", "P", "H", "O"], systems: sys("triclinic", "monoclinic"), lustres: lus("pearly", "vitreous"), looks: ["soft and pearly", "crusted round a vent", "faintly warm", "flaking in thin scales"] },
    { name: "Molten metals", short: "Molten", color: "#e0a03a", blurb: "Native metals and carbon cooked in the rift.", stems: ["Aurum", "Cupr", "Ferrum", "Stann", "Plumb", "Zinc", "Tellur", "Bism", "Cinder", "Anvil", "Crucib", "Smelt"], ends: ["ite", "ium", "um"], deepEnds: ["ium", "orite", "ane"], els: ["Au", "Cu", "Fe", "C"], systems: sys("cubic", "hexagonal"), lustres: lus("metallic", "adamantine"), looks: ["poured rather than grown", "bright as new metal", "heavy and soft", "with a molten gleam"] },
    { name: "Phoenix fusions", short: "Phoenix", color: "#ffb84a", blurb: "Minerals that only form when Phoenix Ash fuses with ordinary rock.", stems: [], ends: [], deepEnds: [], els: [], systems: sys("amorphous", "cubic"), lustres: lus("adamantine", "opalescent"), looks: [] },
  ],
  fusions: {
    names: ["Phoenixite", "Cinderheart", "Pyrothane", "Emberwyrm", "Everflame"],
    deep: ["Deep Phoenixite", "Cinder Core", "Pyrothane Crown", "Wyrmfire", "Eternal Flame"],
    blurbs: ["Rises again whenever it breaks.", "A heart that never stops burning.", "Lights candles at a touch.", "Coils like a sleeping dragon.", "A flame that has never gone out."],
  },
  muts: [
    ["Molten", "#ff9a6a", "A glossy skin, like it just cooled."], ["Sooty", "#3a3030", "Smoke has darkened it to soot."], ["Ashen", "#d8d0c8", "A fine coat of white ash."], ["Clinkered", "#2a2420", "Lumps of slag trapped inside."], ["Vesicular", "#ffffff", "Gas bubbles frozen in the glass."],
    ["Smoke-ghost", "#ffffff", "A ghost of an earlier crystal in smoke."], ["Fused", "#ffffff", "Two crystals welded together."], ["Lava-veined", "#ff6a2a", "Veins of red lava run through it."], ["Banded", "#ffffff", "Banded like flowing lava."], ["Gold-spattered", "#ffd46a", "Spatters of molten gold on its faces."],
    ["Kindled", "#ff7a3d", "It glows like a coal just pulled from the fire."], ["Blue-flame", "#3a8aff", "A blue flame glow, like burning gas."], ["Scorched", "#ff6a4a", "Its colour has been scorched warmer."], ["Quenched", "#7ab8ff", "Quenched in water, its colour turned cold."], ["Fire opal", "#ffffff", "Orange fire flashes under the surface."],
    ["Starburst", "#ffffff", "A six-rayed spark catches the light."], ["Forged", "#eceef3", "Every edge is traced in hot metal."], ["Heat-haze", "#ffb84a", "A shimmer of heat hangs round it."], ["Copper-burnt", "#d0703a", "Burnt copper threads snake through it."], ["Ruby-banded", "#e0115f", "A ruby-red band crowns the tip."],
    ["Lichen-burnt", "#6a8a3a", "Scorched green threads inside."], ["Polished slag", "#dfe6f0", "Glassy and mirror-smooth."], ["Colossal", "#ffffff", "Grew far bigger than it had any right to."], ["Spark", "#ffffff", "A tiny, perfect ember."], ["Heat ghost", "#ffd8c8", "Barely there, like heat shimmer."],
    ["Ashfall void", "#8a5aff", "Black as ash cloud, with a violet rim."], ["Firestorm", "#ff7a3d", "Orange and violet flames ripple inside."], ["Noonfire", "#ffd23a", "It is hot to the touch and glows like noon."], ["Bloodfire", "#ff4a6a", "A red corona surrounds it."], ["Spark field", "#ffd0a0", "Hundreds of sparks glitter inside."],
    ["Double smoke", "#ff9a6a", "Two smoke ghosts, one inside the other."], ["Fossil ash", "#c9a06a", "An ancient leaf, burnt into the crystal."], ["Spectrum flame", "#ff9ad0", "Every band a different flame colour."], ["Ring of fire", "#ffb84a", "Dark at the core, ringed with gold fire."], ["Firestar", "#ff8a5a", "A star of flame glints inside."],
    ["Phoenix-born", "#ff5a2a", "It flickers like it might catch alight."], ["Liquid gold", "#ffc451", "Looks poured rather than grown."], ["Wraithfire", "#7affc8", "A see-through crystal with a green ghost flame."], ["Ember tree", "#ff8a4a", "Branching ember dendrites like a burning forest."], ["Supernova", "#ffffff", "It seems to explode with light."],
    ["Firegenesis", "#ffffff", "Ringed by every colour of flame."],
    ["Chamber weld", "#ffb84a", "Two crystals welded when a growth chamber overheated."], ["Magma-found", "#ff7a3d", "Brought up by an expedition from beside the magma."], ["Fire relic", "#ffc451", "Found inside a buried forge."], ["Quintessent flame", "#b98cff", "Grown in a forge fed with Quintessence."], ["Frostfire", "#a7d8ff", "Ice-blue fire that only forms in winter."], ["Ash bloom", "#ff9ad0", "Pink flecks that only appear in spring."], ["Midsummer flame", "#ffd23a", "Holds summer heat. Only grows in summer."], ["Harvest fire", "#e8903a", "Banded in autumn colours, like a bonfire."], ["Magma soul", "#c9603a", "Found at the heart of a giant lava boulder."],
  ],
  seeds: {
    mutagen: ["Wildfire Seed", "Burns unevenly. Whatever grows from it is very likely to mutate."],
    giant: ["Mountain Seed", "Grows one enormous crystal, like a mountain."],
    clear: ["Glassblower Seed", "Grows slowly and perfectly clear."],
    lucky: ["Firefly Seed", "Lucky. Silver, Gold and Rainbow odds are three times better."],
    abyss: ["Magma Seed", "Brought up from beside the magma. Better variant odds."],
    ancient: ["Firstfire Seed", "From the first eruption. Grows big, clear and strange."],
    star: ["Phoenix Seed", "Fell as the phoenix burned. Rich in variants and mutations."],
  },
  words: { fuser: "Phoenix Ash", tool: "hammer" },
};

// =====================================================================================================
// Mine 3: Abyssal Trench
// =====================================================================================================
const ABYSS: WorldData = {
  layers: [
    ["Tidepools", "0 m", "#7ab8c8", "Rock pools full of shells and sand. Everyone starts here."],
    ["Kelp Shelf", "200 m", "#3a8a6a", "Swaying kelp forests over a shelf of green sand."],
    ["Coral Wall", "800 m", "#e07a8a", "A sheer wall of coral dropping into the dark."],
    ["Twilight Zone", "2 km", "#3a5aa8", "The last light fades. Glowing creatures drift past."],
    ["Vent Fields", "6 km", "#2a3a5a", "Black smokers pour out hot, metal-rich water."],
    ["Leviathan Deep", "Trench floor", "#3ad0c0", "The deepest place on Earth. Leviathan pearls lie in the silt."],
  ],
  ores: [
    ["sand", "Coral Sand", "CaCO₃", "#f0e0c8", "White sand ground from coral and shell."],
    ["shell", "Shellrock", "CaCO₃·Mg", "#e8d8d0", "Rock made of a million tiny shells."],
    ["green", "Greensand", "K(Fe,Al)Si₄O₁₀", "#5a8a6a", "Green clay sand from the shelf."],
    ["nodule", "Manganese Nodule", "MnO₂", "#3a3230", "Black lumps that grow a millimetre a million years."],
    ["salt", "Sea Salt", "NaCl", "#f4f4f4", "Salt from evaporated tide pools."],
    ["ooze", "Red Ooze", "Fe₂O₃·SiO₂", "#a84a3a", "Red clay from the deep ocean floor."],
    ["fluor", "Glowfluor", "CaF₂", "#5affd8", "Fluorite that glows like plankton."],
    ["sulfur", "Vent Sulfur", "S", "#d8d03a", "Sulfur crusts from hydrothermal vents."],
    ["copper", "Smoker Copper", "CuFeS₂", "#c89a4a", "Brassy copper from black smoker chimneys."],
    ["borax", "Brine Borate", "Na₂B₄O₇", "#d8f0f0", "Borate from deep brine pools."],
    ["phos", "Fishbone Phosphate", "Ca₅(PO₄)₃", "#c8b890", "Phosphate from bones on the sea bed."],
    ["zircon", "Black Sand", "ZrSiO₄·Fe", "#3a3a40", "Heavy black sand from the trench."],
    ["beryl", "Sea Beryl", "Be₃Al₂Si₆O₁₈", "#5ac8d8", "Aquamarine ore, blue as the sea."],
    ["lith", "Brine Lithium", "Li₂CO₃", "#e8c8e0", "Lithium from deep sea brines."],
    ["carbon", "Whale Carbon", "C", "#2a2a3a", "Carbon from the deep bones of old whales."],
    ["pearl", "Leviathan Pearl", "?", "#3ad0c0", "A pearl the size of a fist. It fuses with anything."],
  ],
  traces: [
    ["pure", "Pure", "—", "#eaf4f6", "No trace element. Clear, pearly and pale crystals. Free."],
    ["i", "Iodine", "I", "#8a5ab8", "Iodine gives the violets of sea urchins."],
    ["br", "Bromine", "Br", "#c04a3a", "Bromine gives coral reds."],
    ["mg", "Magnesium", "Mg", "#3ab8a0", "Magnesium gives the teals of a lagoon."],
    ["sr", "Strontium", "Sr", "#ff9a8a", "Strontium gives the salmon pinks of coral."],
    ["ni", "Nickel", "Ni", "#5ad87a", "Nickel gives the greens of sea glass."],
    ["co", "Cobalt", "Co", "#2a4ad8", "Cobalt gives the deep blue of open water."],
    ["lv", "Leviathine", "Lv*", "#3ad0c0", "Leviathan pearl dust. Crystals grown with it glow like deep-sea creatures."],
  ],
  tints: [
    [["Seawater", "#e0f0f4"], ["Pearl", "#f4f0ea", { opaque: true }], ["Foam", "#d8ecf0"], ["Silt", "#7a7a70"], ["Abyss", "#0a1018", { opaque: true }]],
    [["Urchin", "#8a5ab8"], ["Lavender Shell", "#b8a0d8"], ["Octopus Ink", "#4a2a6a"], ["Anemone", "#c86ad8"], ["Deep Violet", "#3a1a8a"]],
    [["Coral", "#ff7a6a"], ["Crab Shell", "#d84a3a"], ["Sea Fan", "#e0306a"], ["Lobster", "#b82a1a"], ["Red Tide", "#8a0a2a"]],
    [["Lagoon", "#3ab8a0"], ["Reef", "#2aa0c0"], ["Spindrift", "#7ad8e0"], ["Shallows", "#a0e8e0"], ["Deep Lagoon", "#1a6a8a"]],
    [["Salmon", "#ff9a8a"], ["Conch Pink", "#ffc0b8"], ["Shrimp", "#ff6a5a"], ["Flamingo", "#ff7ab0"], ["Sunset Reef", "#ff4a6a"]],
    [["Sea Glass", "#7ad8a0"], ["Kelp", "#4a8a3a"], ["Seaweed", "#3a7a5a"], ["Sea Lettuce", "#9ae07a"], ["Mermaid", "#1aa07a", { shift: "#4a6aff" }]],
    [["Open Water", "#2a6ad8"], ["Navy", "#1a2a7a"], ["Trench Blue", "#0a3a8a"], ["Twilight Sea", "#4a5ab8"], ["Hadal", "#0a0a3a"]],
    [["Bioglow", "#3affd0", { glow: "#2affc0" }], ["Anglerlight", "#fff0a0", { glow: "#ffe07a" }], ["Jellyfish", "#c08aff", { glow: "#a06aff", shift: "#5affe0" }], ["Siphonophore", "#5ac8ff", { glow: "#3ab0ff" }], ["Leviathan", "#0a2a3a", { glow: "#3ad0c0" }]],
  ],
  habits: [
    { name: "Scallop", base: "fan", warp: { sc: [1.2, 0.9, 0.7], bd: 0.2 }, blurb: "A ribbed fan like a scallop shell." },
    { name: "Coral Branch", base: "dendrite", warp: { sc: [1, 1.2, 1], wv: 0.06 }, blurb: "A branching arm of coral." },
    { name: "Reef", base: "cluster", warp: { wv: 0.1 }, blurb: "A crowded reef of rounded points." },
    { name: "Sand Dollar", base: "tablet", warp: { sc: [1.3, 0.4, 1.3] }, blurb: "A flat round disc of crystal." },
    { name: "Pebble", base: "trapezo", warp: { sc: [1.2, 0.7, 1] }, blurb: "A smooth, tumbled pebble." },
    { name: "Barnacles", base: "druze", warp: { wv: 0.1 }, blurb: "Little crystal cones crusted on a slab." },
    { name: "Conch", base: "point", warp: { tw: 2.5, sc: [1.2, 1, 1.2] }, blurb: "A spiralled point like a conch shell." },
    { name: "Kelp Blades", base: "blades", warp: { bd: 0.35, sc: [1, 1.3, 1] }, blurb: "Long blades swaying in the current." },
    { name: "Sea Urchin", base: "radiating", warp: { sc: [1, 0.8, 1] }, blurb: "A ball of spines." },
    { name: "Pearl Drop", base: "spindle", warp: { tp: 0.6, sc: [1, 0.9, 1] }, blurb: "A drop-shaped pearl of crystal." },
    { name: "Bubble Cluster", base: "botryoid", warp: { sc: [1, 1.2, 1] }, blurb: "Rising bubbles frozen in crystal." },
    { name: "Clam", base: "geode", warp: { sc: [1.3, 0.7, 1.1] }, blurb: "A shell cracked open to show a crystal pearl bed." },
    { name: "Starfish", base: "star", warp: { sc: [1.2, 0.35, 1.2], bd: 0.1 }, blurb: "Flat arms curling at the tips." },
    { name: "Anemone", base: "needles", warp: { tw: 1.2, sc: [1, 0.8, 1] }, blurb: "Waving tentacles of crystal." },
    { name: "Seahorse", base: "sceptre", warp: { bd: 0.5, tw: 0.6 }, blurb: "A curled stem with a proud head." },
    { name: "Vent Chimney", base: "hopper", warp: { sc: [0.8, 1.5, 0.8] }, blurb: "A tall hollow chimney with stepped walls." },
    { name: "Jellyfish", base: "phantom", warp: { tp: 1.5, sc: [1.2, 0.8, 1.2] }, blurb: "A bell-shaped ghost drifting inside." },
    { name: "Brittle Star", base: "star", warp: { tw: 1.5 }, blurb: "Six thin arms twisting through the water." },
    { name: "Coral Palace", base: "cathedral", warp: { wv: 0.08, sc: [1.2, 1, 1.2] }, blurb: "Stepped coral towers like an undersea castle." },
    { name: "Crown of Thorns", base: "crown", warp: { sc: [1.3, 0.7, 1.3] }, blurb: "A wide ring of spines around a core." },
    { name: "Pier Post", base: "column", warp: { wv: 0.06 }, blurb: "A barnacled post from an old pier." },
    { name: "Shell Spire", base: "pyramid", warp: { tw: 2 }, blurb: "A tall spiral shell." },
    { name: "Driftwood", base: "spindle", warp: { bd: 0.4, sc: [0.8, 1.3, 0.8] }, blurb: "A curved, sea-worn length of crystal." },
    { name: "Oyster Bed", base: "plates", warp: { sh: 0.3, wv: 0.06 }, blurb: "Layered plates like oysters stacked on a bed." },
    { name: "Pearl Pair", base: "trapezo", warp: { arr: "pair", sc: [0.8, 0.8, 0.8] }, blurb: "Two round pearls fused together." },
    { name: "Sea Barrel", base: "barrel", warp: { tw: 0.8 }, blurb: "A twisted barrel like a sponge." },
    { name: "Sea Fan", base: "fan", warp: { sc: [1.3, 1.2, 0.4] }, blurb: "A flat lace fan of coral." },
    { name: "Coral Burst", base: "radiating", warp: { tp: 1.5 }, blurb: "A burst of coral spikes reaching up." },
    { name: "Shark Tooth", base: "scaleno", warp: { sc: [1.3, 1, 0.5] }, blurb: "A flat, triangular serrated tooth." },
    { name: "Sea Rose", base: "rosette", warp: { wv: 0.06 }, blurb: "Rippling petals like a sea rose." },
    { name: "Kelp Curtain", base: "stalactite", warp: { bd: 0.25 }, blurb: "Hanging strands swaying in the current." },
    { name: "Nautilus", base: "plates", warp: { arr: "spiral", n: 7, sc: [0.6, 0.6, 0.6] }, blurb: "Chambers spiralling outwards like a nautilus." },
    { name: "Mermaid Tail", base: "fishtail", warp: { bd: 0.35 }, blurb: "A curved swallowtail like a fin." },
    { name: "Lighthouse", base: "tower", warp: { tp: 0.7 }, blurb: "A tower of shrinking tiers with a bright cap." },
    { name: "Coral Ring", base: "point", warp: { arr: "ring", n: 9, bd: 0.2, sc: [0.5, 0.8, 0.5] }, blurb: "An atoll of crystal around an empty lagoon." },
    { name: "Ghost Shell", base: "skeletal", warp: { tw: 1 }, blurb: "Only the twisting edges of a shell remain." },
    { name: "Sea Heart", base: "japan", warp: { bd: 0.2 }, blurb: "Two crystals joined in a sea-worn heart." },
    { name: "Sea Feather", base: "dendrite", warp: { arr: "mirror" }, blurb: "Feathery coral mirrored in two planes." },
    { name: "Whirlpool", base: "halo", warp: { tw: 2, sc: [1.2, 0.8, 1.2] }, blurb: "A spiralling ring of crystals." },
    { name: "Leviathan Spine", base: "obelisk", warp: { arr: "stack", n: 3, sc: [0.8, 0.7, 0.8] }, blurb: "A stack of vertebrae from some vast creature." },
  ],
  families: [
    { name: "Sea silicas", short: "Sea silica", color: "#e0f0f4", blurb: "Silica built by sponges, diatoms and the tide.", stems: ["Diat", "Spong", "Radio", "Spicul", "Tidal", "Foam", "Brack", "Littor", "Ebb", "Surf", "Swell", "Shoal"], ends: ["ite", "ane", "lite"], deepEnds: ["olite", "ium", "ade"], els: ["Si", "O", "H₂O"], systems: sys("amorphous", "trigonal"), lustres: lus("vitreous", "waxy", "opalescent"), looks: ["clear as a rock pool", "frosted by sand", "built from tiny skeletons", "pale as sea foam"] },
    { name: "Shelf spars", short: "Shelf spar", color: "#c8b8a8", blurb: "Feldspars weathered on the continental shelf.", stems: ["Shelf", "Bank", "Dogg", "Grand", "Rockall", "Faroe", "Hebri", "Orkn", "Iber", "Celt", "Biscay", "Azor"], ends: ["clase", "ine", "spar"], deepEnds: ["oclase", "anite", "ium"], els: ["K", "Na", "Al", "Si"], systems: sys("monoclinic", "triclinic"), lustres: lus("vitreous", "pearly"), looks: ["worn smooth by waves", "with a soft sea sheen", "speckled like sand", "the colour of wet stone"] },
    { name: "Shell carbonates", short: "Shell", color: "#f0e0c8", blurb: "Carbonates grown by shells, corals and pearls.", stems: ["Nacr", "Arag", "Conch", "Nautil", "Cowr", "Ammon", "Belemn", "Coral", "Oyst", "Mussel", "Scall", "Whelk"], ends: ["ite", "onite", "ate"], deepEnds: ["ocite", "ium", "orite"], els: ["Ca", "C", "O", "Sr"], systems: sys("orthorhombic", "trigonal"), lustres: lus("pearly", "vitreous", "silky"), looks: ["with a mother-of-pearl sheen", "layered like a shell", "soft and pastel", "smelling of the sea"] },
    { name: "Nodule oxides", short: "Nodule", color: "#3a3230", blurb: "Metal oxides grown slowly on the deep sea floor.", stems: ["Todor", "Birnes", "Vernad", "Buser", "Manga", "Cobal", "Ferro", "Pelag", "Abyss", "Benth", "Hadal", "Ooz"], ends: ["ite", "ine", "um"], deepEnds: ["oxide", "orite", "ium"], els: ["Mn", "Fe", "Co", "O"], systems: sys("tetragonal", "cubic", "hexagonal"), lustres: lus("metallic", "resinous"), looks: ["grown a millimetre per million years", "black and layered like an onion", "heavy and dull", "studded with tiny metal grains"] },
    { name: "Brine halides", short: "Brine pool", color: "#d8e8f0", blurb: "Salts from deep brine pools so salty they form lakes on the sea floor.", stems: ["Brin", "Halit", "Saltw", "Evap", "Lagun", "Sebk", "Sylv", "Carnal", "Bisch", "Kain", "Polyh", "Tachy"], ends: ["ite", "ide", "ane"], deepEnds: ["ohalite", "ium", "ade"], els: ["Na", "K", "Mg", "Cl"], systems: sys("cubic", "monoclinic"), lustres: lus("vitreous", "waxy"), looks: ["tasting strongly of the sea", "in clear salt cubes", "dissolving in fresh water", "pink from brine shrimp"] },
    { name: "Smoker sulfides", short: "Smoker", color: "#c89a4a", blurb: "Metal sulfides that rain out of black smoker vents.", stems: ["Smok", "Chimn", "Vent", "Sphal", "Wurtz", "Isocub", "Bornit", "Covell", "Chalc", "Pyrit", "Marcas", "Greig"], ends: ["ite", "ate", "ine"], deepEnds: ["osulfide", "ium", "orite"], els: ["Cu", "Fe", "Zn", "S"], systems: sys("cubic", "hexagonal", "orthorhombic"), lustres: lus("metallic", "adamantine"), looks: ["brassy and bright", "still warm from the vent", "iridescent like oil on water", "heavy with metal"] },
    { name: "Aquamarine rings", short: "Aqua ring", color: "#5ac8d8", blurb: "Ring silicates blue and green as the sea.", stems: ["Aqua", "Marin", "Thalass", "Pelag", "Nerei", "Triton", "Oceani", "Poseid", "Neptun", "Selk", "Undin", "Sirena"], ends: ["ite", "ine", "ane"], deepEnds: ["olite", "ium", "orine"], els: ["Be", "Al", "Si", "B"], systems: sys("hexagonal", "trigonal"), lustres: lus("vitreous", "opalescent"), looks: ["blue as open water", "green at the edges like a wave", "clear as a lagoon", "shifting with the light like the sea"] },
    { name: "Trench gems", short: "Trench gem", color: "#3a5aa8", blurb: "Dense gems from the pressure of the deep trench.", stems: ["Marian", "Kerm", "Tonga", "Kuril", "Japan", "Philip", "Aleut", "Peru", "Puerto", "Sunda", "Izu", "Bonin"], ends: ["ite", "olite", "ine"], deepEnds: ["olith", "ium", "orite"], els: ["Zr", "Mg", "Al", "O"], systems: sys("tetragonal", "cubic", "orthorhombic"), lustres: lus("adamantine", "vitreous"), looks: ["crushed by miles of water", "dense and dark", "with a deep blue core", "glowing faintly in the dark"] },
    { name: "Lagoon borates", short: "Lagoon", color: "#a8d8c8", blurb: "Borates and phosphates from lagoons and bone beds.", stems: ["Lagoon", "Atoll", "Guano", "Phosph", "Apat", "Collo", "Struv", "Brush", "Monet", "Whitlo", "Crand", "Wavel"], ends: ["ite", "ate", "ine"], deepEnds: ["oborate", "ium", "ade"], els: ["B", "P", "Ca", "O"], systems: sys("monoclinic", "triclinic", "orthorhombic"), lustres: lus("vitreous", "silky", "pearly"), looks: ["soft and chalky", "built from old bones", "silky in radiating tufts", "pale green like a lagoon"] },
    { name: "Sunken metals", short: "Sunken", color: "#9aa4b8", blurb: "Native metals and carbon from wrecks and the deep floor.", stems: ["Wreck", "Doubl", "Anchor", "Galle", "Bronz", "Pewt", "Sterl", "Plate", "Bullion", "Treas", "Cannon", "Bell"], ends: ["ite", "ium", "um"], deepEnds: ["ium", "orite", "ane"], els: ["Ag", "Au", "Cu", "C"], systems: sys("cubic", "hexagonal"), lustres: lus("metallic", "adamantine"), looks: ["like treasure from a wreck", "green with sea patina", "heavy and bright", "crusted with tiny shells"] },
    { name: "Leviathan fusions", short: "Leviathan", color: "#3ad0c0", blurb: "Minerals that only form when a Leviathan Pearl fuses with ordinary rock.", stems: [], ends: [], deepEnds: [], els: [], systems: sys("amorphous", "cubic"), lustres: lus("opalescent", "pearly"), looks: [] },
  ],
  fusions: {
    names: ["Leviathite", "Krakenite", "Tidecaller", "Abyssalith", "Everdeep"],
    deep: ["Deep Leviathite", "Kraken Eye", "Tidecaller Crown", "Hadal Heart", "Bottomless"],
    blurbs: ["Hums like a whale song.", "Eight-armed and watchful.", "The tide turns when you hold it.", "Heavy as the whole ocean.", "You can see much further into it than it is deep."],
  },
  muts: [
    ["Pearly", "#3affd0", "A soft nacre glow over every face."], ["Inky", "#2a2a3a", "Squid ink darkened it."], ["Salt-crusted", "#f0f8ff", "A white crust of sea salt."], ["Silty", "#3a3530", "Fine silt from the trench floor, trapped inside."], ["Bubbled", "#ffffff", "Bubbles from a vent, frozen inside."],
    ["Ghost shell", "#ffffff", "A ghost of an earlier shell inside."], ["Twin pearl", "#ffffff", "Two crystals sharing one pearl heart."], ["Coral-veined", "#ff7a6a", "Coral-red veins run through it."], ["Tide-banded", "#ffffff", "Banded like the tide lines on a beach."], ["Gold-dusted", "#ffd46a", "Specks of sunken gold glitter on its faces."],
    ["Bioluminous", "#3affd0", "A cold blue-green glow like deep-sea life."], ["Anglerglow", "#fff0a0", "A single yellow light like an angler fish."], ["Coral-blushed", "#ff8ab0", "Its colour has drifted coral pink."], ["Deep-blue", "#2a4ad8", "Its colour has sunk to deep blue."], ["Nacreous", "#ffffff", "Mother-of-pearl colours dance across it."],
    ["Star-eyed", "#ffffff", "A six-rayed star like a sea star's eye."], ["Wave-cut", "#eceef3", "Every edge traced in foam."], ["Haloed", "#5ac8ff", "A blue halo hangs around it."], ["Copper-wreck", "#d0703a", "Copper threads from an old wreck snake through it."], ["Lagoon-zoned", "#3ab8a0", "A lagoon-teal band crowns the tip."],
    ["Kelp-grown", "#3a8a4a", "Green kelp threads like weed inside."], ["Sea-polished", "#dfe6f0", "Polished by the sea to a perfect mirror."], ["Leviathan", "#ffffff", "Grew far bigger than it had any right to."], ["Plankton", "#ffffff", "A perfect, tiny crystal."], ["Jellyfish", "#d8e4ff", "See-through like a jellyfish."],
    ["Hadal void", "#5a5aff", "Black as the trench, with a blue rim of light."], ["Undersea aurora", "#7affc8", "Green and violet light ripples inside."], ["Sunlit shallows", "#ffd23a", "Holds the light of the shallows."], ["Red tide", "#ff4a6a", "A red corona surrounds it."], ["Plankton field", "#cfe0ff", "Hundreds of glowing specks inside."],
    ["Nested shell", "#a99bff", "Two ghost shells, one inside the other."], ["Ammonite", "#c9a06a", "A tiny ancient ammonite trapped inside."], ["Rainbow reef", "#ff9ad0", "Every band a different reef colour."], ["Eclipse pearl", "#ffb84a", "Dark at the core, ringed with gold."], ["Sea star", "#bfa8ff", "A star glints in the deep."],
    ["Kraken eye", "#5affe0", "It watches you back."], ["Mercury sea", "#e0e8f0", "Looks like liquid metal."], ["Siren", "#7affc8", "A see-through crystal with a green ghost light."], ["Coral tree", "#ff8a7a", "Branching coral like a tiny forest."], ["Maelstrom", "#ffffff", "It seems to pull the light in around it."],
    ["Ocean genesis", "#ffffff", "Ringed by every colour of the sea."],
    ["Chamber pearl", "#a7d8ff", "Two crystals grown together when a growth chamber flooded."], ["Trench-found", "#3a5aa8", "Brought up by an expedition from the trench floor."], ["Sunken relic", "#ffc451", "Found inside a sunken ship."], ["Quintessent tide", "#b98cff", "Grown in a forge fed with Quintessence."], ["Ice floe", "#a7d8ff", "Only forms in winter seas."], ["Spawning", "#ff9ad0", "Pink flecks that only appear in spring spawning."], ["Summer tide", "#ffd23a", "Holds summer light. Only grows in summer."], ["Storm season", "#e8903a", "Banded in autumn storm colours."], ["Leviathan soul", "#3ad0c0", "Found at the heart of a giant sea boulder."],
  ],
  seeds: {
    mutagen: ["Spawn Seed", "A restless spawn. Whatever grows from it is very likely to mutate."],
    giant: ["Whale Seed", "Grows one enormous crystal."],
    clear: ["Stillwater Seed", "Grows slowly and perfectly clear."],
    lucky: ["Sea Star Seed", "Lucky. Silver, Gold and Rainbow odds are three times better."],
    abyss: ["Hadal Seed", "Brought up from the trench floor. Better variant odds."],
    ancient: ["Ammonite Seed", "Older than the oceans. Grows big, clear and strange."],
    star: ["Leviathan Seed", "Shed by something vast. Rich in variants and mutations."],
  },
  words: { fuser: "Leviathan Pearl", tool: "diving knife" },
};

export const WORLD_DATA: (WorldData | null)[] = [null, FROST, EMBER, ABYSS];
