// Static game data: rarity tiers, ores and mine layers, trace elements and tints, crystal habits,
// minerals, the recipe table, variants, and the 100,000-entry Codex (decoded from an id, never stored).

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
export const LAYERS: Layer[] = [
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
export const ORES: Ore[] = [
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
export const TRACES: Trace[] = [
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
}
const T = (name: string, hex: string, rar: number, x: Partial<Tint> = {}) => ({ name, hex, rar, ...x });
const TINT_GROUPS: Omit<Tint, "id" | "trace">[][] = [
  [T("Clear", "#eef5fb", 0), T("Milky", "#f1ece4", 0, { opaque: true }), T("Frosted", "#cfe3ef", 0), T("Smoky", "#7a6a5e", 1), T("Jet", "#25242c", 2, { opaque: true })],
  [T("Citrine", "#f2b632", 0), T("Olive", "#8f9e3c", 0), T("Amber", "#e3821c", 1), T("Amethyst", "#9b5cf0", 1), T("Sapphire", "#2f5fe0", 2)],
  [T("Viridian", "#2f8f78", 0), T("Crimson", "#d0203a", 1), T("Ruby", "#e0115f", 2), T("Emerald", "#16b06a", 2), T("Alexandrite", "#2f9f86", 3, { shift: "#b0306a" })],
  [T("Teal", "#1f8f9a", 0), T("Verdigris", "#4fb38a", 0), T("Turquoise", "#3fd0c8", 1), T("Azure", "#3fa4ff", 1), T("Cerulean", "#2370d0", 2)],
  [T("Rose", "#f08aa8", 0), T("Blush", "#f6bcc8", 0), T("Peach", "#f6a67a", 1), T("Raspberry", "#c02a64", 1), T("Magenta", "#e03aa8", 2)],
  [T("Periwinkle", "#8c9cf4", 0), T("Cobalt", "#2340d8", 1), T("Indigo", "#4030b0", 1), T("Violet", "#8a3cf0", 1), T("Midnight", "#1c2468", 2)],
  [T("Lime", "#9ee03a", 0), T("Mint", "#8af0c0", 0), T("Chartreuse", "#c8f03a", 1), T("Jade", "#2fa36a", 1), T("Spring", "#3ff08a", 2)],
  [T("Ember", "#ff6a2a", 2, { glow: "#ff5a1a" }), T("Aurora", "#5cffc8", 3, { glow: "#3affb0", shift: "#6a8cff" }), T("Nebula", "#c85cff", 3, { glow: "#b04aff", shift: "#ff6ab0" }), T("Starlight", "#fff2c0", 3, { glow: "#fff0b0" }), T("Void", "#2a1450", 3, { glow: "#7a3aff" })],
];
export const TINTS: Tint[] = TINT_GROUPS.flatMap((g, trace) => g.map((t, i) => ({ ...t, id: trace * 5 + i, trace })));

// ---------- Habits (crystal shapes) ----------
export type HabitKind =
  | "prism" | "point" | "cluster" | "druze" | "geode" | "cube" | "octa" | "dodeca" | "tablet" | "needles"
  | "blades" | "sceptre" | "double" | "hopper" | "twin" | "star" | "botryoid" | "phantom" | "cathedral" | "crown";
export interface Habit {
  id: number;
  kind: HabitKind;
  name: string;
  rar: number;
  blurb: string;
}
export const HABITS: Habit[] = [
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
];
export const HABIT_BY_KIND = Object.fromEntries(HABITS.map((h) => [h.kind, h])) as Record<HabitKind, Habit>;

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
export const FAMILIES: Family[] = [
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
const FAMILY_BONUS = [0, 0, 0, 1, 0, 0, 1, 1, 0, 1];
export const MINERALS: Mineral[] = MINERAL_ROWS.flatMap((rows, fam) =>
  rows.map((r, i) => ({
    id: 0,
    name: r[0], formula: r[1], system: r[2], lustre: r[3], hardness: r[4], sg: r[5], blurb: r[6], family: fam,
    rar: fam === 10 ? (i < 3 ? 5 : 6) : Math.min(4, Math.floor(i / 3) + FAMILY_BONUS[fam]),
  })),
).map((m, i) => ({ ...m, id: i }));
export const MINERAL_COUNT = MINERALS.length; // 125
export const FUSION_IDS = MINERALS.filter((m) => m.family === 10).map((m) => m.id);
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
  const slots = MINERALS.filter((m) => m.family < 10);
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
export const recipeOf = (a: number, b: number) => RECIPE[pairKey(a, b)];
/** All ore pairs that make a mineral. */
export const pairsFor = (mineral: number) => PAIRS.filter(([a, b]) => RECIPE[pairKey(a, b)] === mineral);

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

// ---------- The Codex: 125 minerals × 20 habits × 40 tints = 100,000 crystals ----------
export const HABIT_COUNT = HABITS.length;
export const TINT_COUNT = TINTS.length;
export const PER_MINERAL = HABIT_COUNT * TINT_COUNT; // 800
export const CODEX_SIZE = MINERAL_COUNT * PER_MINERAL; // 100,000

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
const defCache = new Map<number, CrystalDef>();
export function crystal(id: number): CrystalDef {
  let d = defCache.get(id);
  if (d) return d;
  const mineral = MINERALS[Math.floor(id / PER_MINERAL)];
  const rest = id % PER_MINERAL;
  const habit = HABITS[Math.floor(rest / TINT_COUNT)];
  const tint = TINTS[rest % TINT_COUNT];
  const points = mineral.rar + habit.rar + tint.rar;
  d = { id, mineral, habit, tint, name: `${tint.name} ${mineral.name} ${habit.name}`, tier: pointsToTier(points), points, no: `CF-${String(id).padStart(5, "0")}` };
  if (defCache.size > 20000) defCache.clear();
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

// ---------- Heat ----------
export const HEATS = [
  { id: 0, name: "Cool", temp: "600 °C", cost: 1, color: "#7fb2ff", blurb: "Slow growth. Simple shapes and soft colours." },
  { id: 1, name: "Warm", temp: "900 °C", cost: 1, color: "#ffc070", blurb: "Balanced. A good all-rounder." },
  { id: 2, name: "Hot", temp: "1,300 °C", cost: 2, color: "#ff8a4a", blurb: "Rarer shapes and deeper colours. Uses twice the ore." },
  { id: 3, name: "Blazing", temp: "1,800 °C", cost: 3, color: "#ff4a5a", blurb: "Best odds for rare crystals, and a chance of a wild fusion." },
];
