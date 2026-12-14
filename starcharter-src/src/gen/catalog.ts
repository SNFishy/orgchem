import { ARCH_NAMES, MORPH_NAMES, PALETTES, REALM } from "./realms";
// Static game data: rarity tiers, star classes, planet archetypes and subtypes (the Codex), traits.

export const TIERS = [
  { id: 0, name: "Common", color: "#9fb3c8", glow: "#9fb3c8", dust: 5 },
  { id: 1, name: "Uncommon", color: "#5fd39a", glow: "#3fdc8c", dust: 12 },
  { id: 2, name: "Rare", color: "#4ea8ff", glow: "#3d8bff", dust: 30 },
  { id: 3, name: "Epic", color: "#b27cff", glow: "#a35cff", dust: 80 },
  { id: 4, name: "Legendary", color: "#ffc247", glow: "#ffb020", dust: 220 },
  { id: 5, name: "Mythic", color: "#ff5c8a", glow: "#ff4f7b", dust: 600 },
] as const;
export type Tier = 0 | 1 | 2 | 3 | 4 | 5;
export const tierName = (t: number) => TIERS[t].name;
export const tierColor = (t: number) => TIERS[t].color;

// ---------- Stars ----------
export type StarClassId = "M" | "K" | "G" | "F" | "A" | "B" | "O" | "WD" | "NS" | "PSR" | "BH" | "L" | "RG" | "C" | "WR" | "MAG";
export interface StarClass {
  id: StarClassId;
  name: string;
  color: string;
  lum: number; // solar luminosities (typical)
  radius: number; // visual radius in system view units
  bonus: number; // rarity points for planets orbiting it
  exotic: boolean;
  blurb: string;
}
export const STARS: StarClass[] = [
  { id: "M", name: "Red dwarf", color: "#ff7a4a", lum: 0.04, radius: 0.55, bonus: 0, exotic: false, blurb: "Small, cool and ancient. The most common star in any galaxy." },
  { id: "K", name: "Orange dwarf", color: "#ffad5c", lum: 0.35, radius: 0.75, bonus: 0, exotic: false, blurb: "Steady and long-lived. Its planets have had a long time to settle." },
  { id: "G", name: "Yellow dwarf", color: "#ffe28a", lum: 1, radius: 0.9, bonus: 0, exotic: false, blurb: "A sun-like star with a generous habitable band." },
  { id: "F", name: "Yellow-white star", color: "#fff4d6", lum: 3, radius: 1.05, bonus: 0, exotic: false, blurb: "Hotter and brighter than the Sun, with a wide habitable zone." },
  { id: "A", name: "White star", color: "#e3ecff", lum: 15, radius: 1.25, bonus: 1, exotic: false, blurb: "Brilliant and fast-burning. Its inner worlds are scorched." },
  { id: "B", name: "Blue giant", color: "#9fc1ff", lum: 300, radius: 1.6, bonus: 1, exotic: true, blurb: "A luminous giant whose glare reaches far out into its system." },
  { id: "O", name: "Blue supergiant", color: "#7aa8ff", lum: 5000, radius: 2.0, bonus: 2, exotic: true, blurb: "Among the brightest objects in a galaxy, and very short-lived." },
  { id: "WD", name: "White dwarf", color: "#dff3ff", lum: 0.01, radius: 0.35, bonus: 1, exotic: true, blurb: "The cooling ember of a dead star. Whatever orbits it survived something." },
  { id: "NS", name: "Neutron star", color: "#b8e9ff", lum: 0.02, radius: 0.28, bonus: 2, exotic: true, blurb: "A city-sized stellar core denser than anything else that shines." },
  { id: "PSR", name: "Pulsar", color: "#8ff7ff", lum: 0.05, radius: 0.3, bonus: 2, exotic: true, blurb: "A spinning neutron star sweeping beams of radiation across its planets." },
  { id: "L", name: "Brown dwarf", color: "#c2563a", lum: 0.004, radius: 0.45, bonus: 1, exotic: false, blurb: "A failed star, too small to fuse hydrogen. It glows a dull magenta-red." },
  { id: "RG", name: "Red giant", color: "#ff6b3d", lum: 120, radius: 2.3, bonus: 1, exotic: true, blurb: "A dying sun swollen to enormous size. Its inner planets are long gone." },
  { id: "C", name: "Carbon star", color: "#ff4a2a", lum: 60, radius: 1.9, bonus: 2, exotic: true, blurb: "A sooty red giant that blows carbon dust into its system." },
  { id: "WR", name: "Wolf-Rayet star", color: "#b7a6ff", lum: 9000, radius: 1.7, bonus: 3, exotic: true, blurb: "A stripped stellar core shedding its outer layers in a violent wind." },
  { id: "MAG", name: "Magnetar", color: "#ff9cf0", lum: 0.03, radius: 0.3, bonus: 3, exotic: true, blurb: "A neutron star with the strongest magnetic field in the universe." },
  { id: "BH", name: "Black hole", color: "#ffb36b", lum: 0.5, radius: 0.6, bonus: 3, exotic: true, blurb: "A stellar black hole wrapped in a glowing accretion disc." },
];
export const STAR_BY_ID = Object.fromEntries(STARS.map((s) => [s.id, s])) as Record<StarClassId, StarClass>;

// ---------- Planet looks ----------
export interface Look {
  kind: "terrain" | "gas";
  sea?: number; // fraction of the height range below sea level
  deep?: string;
  shallow?: string;
  land?: string[]; // low to high
  wet?: string[]; // alternative land gradient for wet regions
  ice?: number; // polar cap extent 0..1
  iceColor?: string;
  craters?: number;
  cracks?: string; // emissive lava cracks
  veins?: string; // crystal veins
  lights?: string; // city lights on the night side (emissive)
  glow?: string; // bioluminescence (emissive)
  bands?: string[];
  storm?: string;
  turb?: number;
  clouds?: number; // 0..1 coverage
  cloudColor?: string;
  atmo?: string;
  atmoStrength?: number;
  freq?: number;
  ridges?: number; // 0..1 mountain sharpness
}

export type ArchetypeId =
  | "barren" | "desert" | "ocean" | "terran" | "jungle" | "tundra" | "ice" | "lava" | "toxic"
  | "gas" | "icegiant" | "eyeball" | "crystal" | "carbon" | "iron" | "living" | "city" | "shattered";

export interface Subtype {
  key: string;
  name: string;
  bonus: number; // extra rarity points
  look: Look;
  blurb: string;
}
export interface Archetype {
  id: ArchetypeId;
  name: string;
  base: number; // rarity points
  giant: boolean;
  faint: [number, number]; // detection faintness range
  subtypes: Subtype[];
  blurb: string;
  atmos: string[];
  icon: string;
}

const L = (look: Look) => look;

const PRIME_ARCHETYPES: Archetype[] = [
  {
    id: "barren", name: "Barren World", base: 0, giant: false, faint: [0, 0.45], icon: "arch:barren",
    blurb: "Airless rock scarred by billions of years of impacts.", atmos: ["None", "Trace argon", "Thin CO₂"],
    subtypes: [
      { key: "cratered", name: "Cratered", bonus: 0, blurb: "A grey world pocked with overlapping craters.", look: L({ kind: "terrain", land: ["#3d3c40", "#6b6870", "#9a979e", "#c9c6cc"], craters: 1, freq: 2.2 }) },
      { key: "dusty", name: "Dusty", bonus: 0, blurb: "Fine regolith drifts over buried crater fields.", look: L({ kind: "terrain", land: ["#5c4a3c", "#8a7360", "#b79f86", "#dacbb6"], craters: 0.5, freq: 1.6 }) },
      { key: "fractured", name: "Fractured", bonus: 1, blurb: "Tidal stress has split the crust into great plates.", look: L({ kind: "terrain", land: ["#2e3238", "#565d66", "#8a929c", "#b6bec7"], ridges: 0.9, craters: 0.3, freq: 2.8 }) },
      { key: "glass", name: "Glassed", bonus: 2, blurb: "Ancient flare events fused its surface into dark glass.", look: L({ kind: "terrain", land: ["#101820", "#22343f", "#3f6271", "#9ec7cf"], ridges: 0.5, craters: 0.6, freq: 2 }) },
    ],
  },
  {
    id: "desert", name: "Desert World", base: 0, giant: false, faint: [0, 0.5], icon: "arch:desert",
    blurb: "Dry worlds of sand seas, mesas and salt pans.", atmos: ["Thin N₂", "Dusty CO₂", "Thin O₂–N₂"],
    subtypes: [
      { key: "dunes", name: "Dune Sea", bonus: 0, blurb: "Endless dune seas rippling around the globe.", look: L({ kind: "terrain", land: ["#b7793f", "#d49a55", "#e8bd7c", "#f4dcab"], freq: 1.4, atmo: "#ffc58a", atmoStrength: 0.5, clouds: 0.05 }) },
      { key: "canyon", name: "Canyonlands", bonus: 0, blurb: "Rivers that dried long ago left canyons a continent long.", look: L({ kind: "terrain", land: ["#6e2f1d", "#a24b2a", "#cd7a45", "#e9b27f"], ridges: 0.8, freq: 2.2, atmo: "#ff9f6e", atmoStrength: 0.4 }) },
      { key: "salt", name: "Salt Flats", bonus: 1, blurb: "Blinding white salt pans where shallow seas evaporated.", look: L({ kind: "terrain", land: ["#9c8f7a", "#cfc4ad", "#ece5d6", "#ffffff"], freq: 1.2, atmo: "#e9eefc", atmoStrength: 0.4, ice: 0.1 }) },
      { key: "redmesa", name: "Red Mesa", bonus: 1, blurb: "Iron-red plateaus under a salmon sky.", look: L({ kind: "terrain", land: ["#4a1a14", "#82301f", "#b8502f", "#e08455"], ridges: 0.6, freq: 1.8, ice: 0.15, atmo: "#ff8d6e", atmoStrength: 0.55, clouds: 0.08 }) },
    ],
  },
  {
    id: "ocean", name: "Ocean World", base: 1, giant: false, faint: [0.05, 0.55], icon: "arch:ocean",
    blurb: "Worlds drowned in global oceans, with only scattered land.", atmos: ["N₂–O₂", "Humid N₂", "Thick H₂O vapour"],
    subtypes: [
      { key: "archipelago", name: "Archipelago", bonus: 0, blurb: "Thousands of green islands scattered across a turquoise sea.", look: L({ kind: "terrain", sea: 0.72, deep: "#0b3a6e", shallow: "#25b3c8", land: ["#e8d9a0", "#4f9a3c", "#2d6b2a", "#7e8a6a"], freq: 2.4, clouds: 0.45, ice: 0.12, atmo: "#7ec8ff", atmoStrength: 0.8 }) },
      { key: "deep", name: "Abyssal", bonus: 0, blurb: "No land at all, just an ocean hundreds of kilometres deep.", look: L({ kind: "terrain", sea: 1.01, deep: "#061c48", shallow: "#1555a8", land: ["#1555a8"], freq: 1.6, clouds: 0.55, ice: 0.18, atmo: "#6fb2ff", atmoStrength: 0.85 }) },
      { key: "reef", name: "Reef", bonus: 1, blurb: "Shallow seas glowing with continent-sized reefs.", look: L({ kind: "terrain", sea: 0.6, deep: "#0a4f78", shallow: "#3ee0c8", land: ["#f0e6b8", "#e98fb0", "#5cc48c", "#2c8a64"], freq: 3, clouds: 0.3, atmo: "#8fe6ff", atmoStrength: 0.8 }) },
      { key: "storm", name: "Storm Ocean", bonus: 1, blurb: "Hurricanes the size of continents circle an endless sea.", look: L({ kind: "terrain", sea: 0.9, deep: "#08203a", shallow: "#2b5d7a", land: ["#55635e", "#3c4a45"], freq: 1.8, clouds: 0.8, cloudColor: "#dfe8f0", atmo: "#9ab8d6", atmoStrength: 0.9 }) },
    ],
  },
  {
    id: "terran", name: "Terran World", base: 3, giant: false, faint: [0.15, 0.7], icon: "arch:terran",
    blurb: "Rare, balanced worlds with continents, seas, weather and life.", atmos: ["N₂–O₂", "O₂-rich", "N₂–O₂–Ar"],
    subtypes: [
      { key: "temperate", name: "Temperate", bonus: 0, blurb: "Green continents, blue oceans and white weather.", look: L({ kind: "terrain", sea: 0.55, deep: "#0a2f66", shallow: "#1f6fb2", land: ["#d9c48c", "#5a9a3a", "#2f6b2a", "#7a7062", "#f1f1f1"], wet: ["#c8b47a", "#3f8a34", "#1e5a24", "#5f6a56", "#ffffff"], ice: 0.22, freq: 1.7, clouds: 0.5, atmo: "#77b7ff", atmoStrength: 0.9 }) },
      { key: "continental", name: "Continental", bonus: 0, blurb: "Vast continents with deserts, forests and mountain chains.", look: L({ kind: "terrain", sea: 0.42, deep: "#0b2c5a", shallow: "#2a76b8", land: ["#e2c98d", "#b59b5c", "#4f8a36", "#6f665a", "#f5f5f5"], wet: ["#a9b866", "#3a7b2e", "#24592a", "#5d5a50", "#ffffff"], ice: 0.18, ridges: 0.5, freq: 1.5, clouds: 0.4, atmo: "#7cb8ff", atmoStrength: 0.85 }) },
      { key: "pangaea", name: "Pangaea", bonus: 1, blurb: "One supercontinent wrapped around a single world ocean.", look: L({ kind: "terrain", sea: 0.5, deep: "#0a2a58", shallow: "#2b82c0", land: ["#d6bd7c", "#9a8c4a", "#4b8233", "#6c6252", "#ffffff"], freq: 0.9, clouds: 0.35, ice: 0.15, atmo: "#7cb8ff", atmoStrength: 0.85 }) },
      { key: "garden", name: "Garden", bonus: 2, blurb: "A lush, perfect world. Surveyors call these once-in-a-career finds.", look: L({ kind: "terrain", sea: 0.5, deep: "#08306a", shallow: "#22a0c8", land: ["#e6dca0", "#6cc24a", "#3a9a3c", "#2b7a3a", "#e8f5e8"], wet: ["#c7e08a", "#58b845", "#2a8a3a", "#1d6a35", "#ffffff"], ice: 0.1, freq: 1.9, clouds: 0.45, atmo: "#8fd0ff", atmoStrength: 1 }) },
    ],
  },
  {
    id: "jungle", name: "Jungle World", base: 2, giant: false, faint: [0.1, 0.6], icon: "arch:jungle",
    blurb: "Humid worlds smothered in vegetation of every colour.", atmos: ["Humid N₂–O₂", "CO₂-rich", "Spore-laden"],
    subtypes: [
      { key: "rainforest", name: "Rainforest", bonus: 0, blurb: "Rainforest from pole to pole under constant rain.", look: L({ kind: "terrain", sea: 0.35, deep: "#0d3a4a", shallow: "#2a8070", land: ["#2f6b1e", "#1f5a1a", "#3d7a26", "#557c3a"], wet: ["#225a16", "#174a12", "#2e6a1e", "#3f6a2a"], freq: 2.6, clouds: 0.6, atmo: "#9ee6b0", atmoStrength: 0.9 }) },
      { key: "swamp", name: "Swamp", bonus: 0, blurb: "Murky wetlands and sluggish brown rivers.", look: L({ kind: "terrain", sea: 0.45, deep: "#2a3a22", shallow: "#4f6a38", land: ["#5a6a2a", "#3f5224", "#6a7034", "#7b6a3c"], freq: 3.2, clouds: 0.55, cloudColor: "#d8e0c8", atmo: "#c2d89a", atmoStrength: 0.9 }) },
      { key: "fungal", name: "Fungal", bonus: 1, blurb: "Giant fungi in orange and cream cover every landmass.", look: L({ kind: "terrain", sea: 0.3, deep: "#3a2a4a", shallow: "#6a4a6a", land: ["#e0a060", "#c97a3a", "#f0d0a0", "#b05a3a"], freq: 3, clouds: 0.35, glow: "#ffb070", atmo: "#ffc890", atmoStrength: 0.8 }) },
      { key: "violet", name: "Violet Canopy", bonus: 2, blurb: "Plants that evolved under a red sun absorb every colour but violet.", look: L({ kind: "terrain", sea: 0.4, deep: "#1a1650", shallow: "#3a3a9a", land: ["#5a2a7a", "#7a3a9a", "#9a5ab8", "#3a1a5a"], freq: 2.4, clouds: 0.45, atmo: "#c8a0ff", atmoStrength: 0.9 }) },
    ],
  },
  {
    id: "tundra", name: "Tundra World", base: 1, giant: false, faint: [0.05, 0.5], icon: "arch:tundra",
    blurb: "Cold steppes, permafrost and dark boreal forest.", atmos: ["Cold N₂–O₂", "Thin N₂", "Dry CO₂"],
    subtypes: [
      { key: "steppe", name: "Steppe", bonus: 0, blurb: "Windswept grasslands under a pale sky.", look: L({ kind: "terrain", sea: 0.3, deep: "#1a3a5a", shallow: "#3a6a8a", land: ["#9a9a6a", "#7a7a52", "#6a6a5a", "#e8eef0"], ice: 0.35, freq: 1.8, clouds: 0.3, atmo: "#b8d4ff", atmoStrength: 0.7 }) },
      { key: "permafrost", name: "Permafrost", bonus: 0, blurb: "Frozen ground cracked into endless polygons.", look: L({ kind: "terrain", sea: 0.2, deep: "#2a3a4a", shallow: "#5a7a8a", land: ["#8a8a8a", "#a8a49a", "#c8c8c0", "#f0f4f8"], ice: 0.5, ridges: 0.3, freq: 2.6, clouds: 0.25, atmo: "#cfe0ff", atmoStrength: 0.6 }) },
      { key: "taiga", name: "Taiga", bonus: 1, blurb: "A dark green belt of conifer forest between ice caps.", look: L({ kind: "terrain", sea: 0.35, deep: "#0f2a44", shallow: "#2a5a7a", land: ["#2a4a32", "#1f3a28", "#3a5a3a", "#f0f4f8"], ice: 0.45, freq: 2, clouds: 0.4, atmo: "#a8ccff", atmoStrength: 0.75 }) },
    ],
  },
  {
    id: "ice", name: "Ice World", base: 0, giant: false, faint: [0, 0.5], icon: "arch:ice",
    blurb: "Frozen worlds of glaciers, frozen seas and ice volcanoes.", atmos: ["None", "Thin N₂", "Thin CH₄"],
    subtypes: [
      { key: "glacier", name: "Glacial", bonus: 0, blurb: "Ice sheets kilometres thick, slowly grinding over rock.", look: L({ kind: "terrain", land: ["#9fb8cc", "#c8dcea", "#e6f0f8", "#ffffff"], ridges: 0.4, freq: 1.8, atmo: "#d0e8ff", atmoStrength: 0.4 }) },
      { key: "frozen", name: "Frozen Ocean", bonus: 0, blurb: "A global ocean sealed under a cracked shell of ice.", look: L({ kind: "terrain", land: ["#7aa0c0", "#a8c8e0", "#d8ecf8", "#f8fcff"], veins: "#4a7aa8", freq: 1.4, atmo: "#c0deff", atmoStrength: 0.3 }) },
      { key: "cryo", name: "Cryovolcanic", bonus: 1, blurb: "Geysers of water and ammonia erupt into space.", look: L({ kind: "terrain", land: ["#8a9aa8", "#b0c4d0", "#d8e4ec", "#f4fbff"], craters: 0.4, veins: "#6ad8ff", freq: 2.2, atmo: "#a8e8ff", atmoStrength: 0.5 }) },
      { key: "snowball", name: "Snowball", bonus: 0, blurb: "Once warm, now buried in snow from pole to pole.", look: L({ kind: "terrain", land: ["#d8e4ee", "#e8f0f8", "#f4f8fc", "#ffffff"], freq: 1.2, clouds: 0.2, atmo: "#e0f0ff", atmoStrength: 0.5 }) },
    ],
  },
  {
    id: "lava", name: "Lava World", base: 1, giant: false, faint: [0.05, 0.55], icon: "arch:lava",
    blurb: "Molten worlds too close to their stars, glowing through the night.", atmos: ["SO₂", "Rock vapour", "None"],
    subtypes: [
      { key: "fissured", name: "Fissured", bonus: 0, blurb: "Black crust split by rivers of glowing magma.", look: L({ kind: "terrain", land: ["#1a1210", "#2e1f1a", "#4a3028", "#5a3a30"], cracks: "#ff5a1a", freq: 2.4, atmo: "#ff7a3a", atmoStrength: 0.5 }) },
      { key: "magma", name: "Magma Ocean", bonus: 1, blurb: "The entire surface is a churning ocean of magma.", look: L({ kind: "terrain", sea: 0.75, deep: "#ff3a0a", shallow: "#ffb030", land: ["#2a1a14", "#3a2418"], cracks: "#ff8a2a", freq: 1.6, atmo: "#ff9a4a", atmoStrength: 0.8 }) },
      { key: "volcanic", name: "Volcanic", bonus: 0, blurb: "Shield volcanoes taller than any mountain on Earth.", look: L({ kind: "terrain", land: ["#2a2220", "#4a3a34", "#6a5248", "#8a6a58"], cracks: "#ff6a20", craters: 0.3, ridges: 0.7, freq: 2, clouds: 0.25, cloudColor: "#8a8078", atmo: "#c87a50", atmoStrength: 0.5 }) },
      { key: "obsidian", name: "Obsidian", bonus: 2, blurb: "Cooled volcanic glass with veins of red-hot rock.", look: L({ kind: "terrain", land: ["#08080c", "#14141c", "#22222e", "#3a3a4a"], cracks: "#ff2a4a", ridges: 0.9, freq: 2.6, atmo: "#ff4a6a", atmoStrength: 0.35 }) },
    ],
  },
  {
    id: "toxic", name: "Toxic World", base: 1, giant: false, faint: [0.05, 0.55], icon: "arch:toxic",
    blurb: "Crushing, poisonous atmospheres over scorched ground.", atmos: ["CO₂ + H₂SO₄", "SO₂ haze", "Chlorine"],
    subtypes: [
      { key: "acid", name: "Acid Haze", bonus: 0, blurb: "Sulfuric acid clouds hide a surface hot enough to melt lead.", look: L({ kind: "terrain", land: ["#8a7a3a", "#a8984a", "#c8b85a", "#e0d07a"], freq: 1.6, clouds: 0.85, cloudColor: "#e8dc9a", atmo: "#f0e080", atmoStrength: 1 }) },
      { key: "sulfur", name: "Sulfuric", bonus: 0, blurb: "Yellow sulfur plains dotted with steaming vents.", look: L({ kind: "terrain", land: ["#5a4a1a", "#a89a2a", "#d8c83a", "#f0e87a"], cracks: "#ffd23a", freq: 2.4, clouds: 0.2, atmo: "#e8e04a", atmoStrength: 0.6 }) },
      { key: "chlorine", name: "Chlorine", bonus: 1, blurb: "A green-tinged sky over bleached rock.", look: L({ kind: "terrain", land: ["#4a5a3a", "#7a8a5a", "#a8b88a", "#d0e0b8"], freq: 1.9, clouds: 0.6, cloudColor: "#c8f0a0", atmo: "#a8ff7a", atmoStrength: 0.9 }) },
    ],
  },
  {
    id: "gas", name: "Gas Giant", base: 0, giant: true, faint: [0, 0.35], icon: "arch:gas",
    blurb: "Enormous worlds of hydrogen and helium with no solid surface.", atmos: ["H₂–He", "H₂–He–NH₃", "H₂–He–CH₄"],
    subtypes: [
      { key: "banded", name: "Banded", bonus: 0, blurb: "Cream and rust cloud belts racing in opposite directions.", look: L({ kind: "gas", bands: ["#e8d4b0", "#c89a6a", "#f0e4cc", "#a8724a", "#dcc49a"], turb: 0.5, atmo: "#f0d8b0", atmoStrength: 0.6 }) },
      { key: "storm", name: "Storm Giant", bonus: 1, blurb: "A great red storm older than any civilisation.", look: L({ kind: "gas", bands: ["#d8b890", "#b8784a", "#ecd8b8", "#9a5a3a", "#cca878"], storm: "#c8502a", turb: 0.7, atmo: "#f0c8a0", atmoStrength: 0.6 }) },
      { key: "hot", name: "Hot Jupiter", bonus: 1, blurb: "Orbiting so close its clouds glow from the heat.", look: L({ kind: "gas", bands: ["#3a1a2a", "#8a2a3a", "#c84a3a", "#5a1a3a", "#ff7a4a"], turb: 0.8, glow: "#ff5a3a", atmo: "#ff6a4a", atmoStrength: 0.9 }) },
      { key: "pastel", name: "Pastel", bonus: 0, blurb: "Soft pink, mint and lilac bands.", look: L({ kind: "gas", bands: ["#f0c8d8", "#c8e8d8", "#e0d0f0", "#f8e0c8", "#d0e0f0"], turb: 0.4, atmo: "#f0d8ff", atmoStrength: 0.6 }) },
    ],
  },
  {
    id: "icegiant", name: "Ice Giant", base: 1, giant: true, faint: [0.05, 0.45], icon: "arch:icegiant",
    blurb: "Cold giants of water, ammonia and methane ice.", atmos: ["H₂–He–CH₄", "H₂–He", "CH₄-rich"],
    subtypes: [
      { key: "cyan", name: "Cyan", bonus: 0, blurb: "A smooth pale cyan, almost featureless.", look: L({ kind: "gas", bands: ["#a8e8f0", "#90dce8", "#b8f0f4", "#88d0e0"], turb: 0.15, atmo: "#c0f8ff", atmoStrength: 0.7 }) },
      { key: "azure", name: "Azure", bonus: 0, blurb: "Deep blue with dark spots and bright methane clouds.", look: L({ kind: "gas", bands: ["#2a5ab8", "#3a72d0", "#1e4aa0", "#5a8ae0"], storm: "#0e2a6a", turb: 0.35, atmo: "#6aa0ff", atmoStrength: 0.8 }) },
      { key: "methane", name: "Methane Teal", bonus: 1, blurb: "Teal haze with fast white streaks.", look: L({ kind: "gas", bands: ["#2a9a9a", "#3ab8a8", "#7ad8c8", "#1a7a80"], turb: 0.5, atmo: "#7affe0", atmoStrength: 0.7 }) },
    ],
  },
  {
    id: "eyeball", name: "Eyeball World", base: 3, giant: false, faint: [0.2, 0.7], icon: "arch:eyeball",
    blurb: "Tidally locked: one side faces its star forever, the other never sees it.", atmos: ["Thin N₂–O₂", "CO₂", "N₂"],
    subtypes: [
      { key: "ice", name: "Ice Eye", bonus: 0, blurb: "A ring of open ocean under the star, ice everywhere else.", look: L({ kind: "terrain", sea: 0.6, deep: "#0a3a6a", shallow: "#2a8ac0", land: ["#c8d8e4", "#e8f0f8", "#ffffff"], freq: 1.6, atmo: "#a8d0ff", atmoStrength: 0.6 }) },
      { key: "lava", name: "Lava Eye", bonus: 1, blurb: "A molten dayside staring at its sun and a frozen night.", look: L({ kind: "terrain", sea: 0.55, deep: "#ff4a10", shallow: "#ffb040", land: ["#2a2a30", "#4a4a58", "#e8eef8"], cracks: "#ff5a1a", freq: 1.6, atmo: "#ff9a6a", atmoStrength: 0.5 }) },
    ],
  },
  {
    id: "crystal", name: "Crystal World", base: 4, giant: false, faint: [0.4, 0.9], icon: "arch:crystal",
    blurb: "Surfaces of giant crystals that split starlight into rainbows.", atmos: ["None", "Thin Ne", "Silane"],
    subtypes: [
      { key: "quartz", name: "Quartz", bonus: 0, blurb: "Clear quartz spires kilometres tall.", look: L({ kind: "terrain", land: ["#c8d0e0", "#e0e8f8", "#f8fcff", "#a8b8d8"], veins: "#ffffff", ridges: 1, freq: 3, atmo: "#e8f0ff", atmoStrength: 0.4 }) },
      { key: "amethyst", name: "Amethyst", bonus: 1, blurb: "Violet crystal fields under a black sky.", look: L({ kind: "terrain", land: ["#3a1a5a", "#6a3a9a", "#9a6ad0", "#d0b0ff"], veins: "#f0a8ff", ridges: 1, freq: 2.8, atmo: "#c890ff", atmoStrength: 0.5 }) },
      { key: "prism", name: "Prism Field", bonus: 2, blurb: "Every face of every crystal throws a different colour.", look: L({ kind: "terrain", land: ["#ff8ab0", "#8ad8ff", "#b0ff8a", "#ffe08a"], veins: "#ffffff", ridges: 1, freq: 3.4, atmo: "#ffffff", atmoStrength: 0.5 }) },
    ],
  },
  {
    id: "carbon", name: "Carbon World", base: 3, giant: false, faint: [0.3, 0.8], icon: "arch:carbon",
    blurb: "Carbon-rich worlds of graphite plains and diamond mantles.", atmos: ["CO", "CH₄-rich", "Tar haze"],
    subtypes: [
      { key: "graphite", name: "Graphite", bonus: 0, blurb: "Black, sooty plains under tar-coloured clouds.", look: L({ kind: "terrain", land: ["#0e0e10", "#1e1e22", "#2e2e34", "#4a4a52"], freq: 2, clouds: 0.3, cloudColor: "#5a4a3a", atmo: "#8a6a4a", atmoStrength: 0.5 }) },
      { key: "diamond", name: "Diamond", bonus: 2, blurb: "Erosion has exposed its diamond mantle.", look: L({ kind: "terrain", land: ["#1a1a22", "#3a3a4a", "#c8e8ff", "#ffffff"], veins: "#e0f8ff", ridges: 0.8, freq: 2.4, atmo: "#d0f0ff", atmoStrength: 0.4 }) },
    ],
  },
  {
    id: "iron", name: "Iron World", base: 3, giant: false, faint: [0.3, 0.8], icon: "arch:iron",
    blurb: "Stripped metallic cores, found near dead and violent stars.", atmos: ["None", "Metal vapour", "Ionised"],
    subtypes: [
      { key: "forged", name: "Pulsar-forged", bonus: 1, blurb: "Bathed in pulsar beams, its iron surface glows in stripes.", look: L({ kind: "terrain", land: ["#3a3a40", "#5a5a64", "#8a8a96", "#b8b8c4"], veins: "#8ff7ff", ridges: 0.6, freq: 2.2, atmo: "#8ff7ff", atmoStrength: 0.4 }) },
      { key: "chthonian", name: "Chthonian", bonus: 0, blurb: "The bare core of a gas giant whose atmosphere was boiled away.", look: L({ kind: "terrain", land: ["#2a1e1a", "#4a3428", "#7a5a42", "#a8845e"], cracks: "#ff8a3a", craters: 0.4, freq: 1.8 }) },
    ],
  },
  {
    id: "living", name: "Living World", base: 6, giant: false, faint: [0.55, 0.98], icon: "arch:living",
    blurb: "Worlds where life has covered and changed everything.", atmos: ["O₂-rich", "Bio-haze", "Spore cloud"],
    subtypes: [
      { key: "lumen", name: "Bioluminescent", bonus: 0, blurb: "At night its forests and seas glow blue and green.", look: L({ kind: "terrain", sea: 0.5, deep: "#061a3a", shallow: "#0a5a7a", land: ["#1a4a3a", "#2a6a4a", "#3a8a5a", "#1a3a2a"], glow: "#3affd0", freq: 2.2, clouds: 0.35, atmo: "#5affd8", atmoStrength: 0.9 }) },
      { key: "coral", name: "Coral Garden", bonus: 1, blurb: "Pink and orange coral grows above the sea and across the land.", look: L({ kind: "terrain", sea: 0.45, deep: "#0a3a6a", shallow: "#3ad0e0", land: ["#ff8a9a", "#ffb07a", "#ff6a8a", "#ffd0a0"], glow: "#ff8ac8", freq: 2.8, clouds: 0.3, atmo: "#ffb0d0", atmoStrength: 0.9 }) },
    ],
  },
  {
    id: "city", name: "City World", base: 7, giant: false, faint: [0.7, 1.05], icon: "arch:city",
    blurb: "An ecumenopolis: one city covering an entire planet. Nobody answers.", atmos: ["Processed N₂–O₂", "Smog", "Sealed"],
    subtypes: [
      { key: "eccumenopolis", name: "Ecumenopolis", bonus: 0, blurb: "Grey towers to the horizon, lit gold at night.", look: L({ kind: "terrain", sea: 0.15, deep: "#1a2a3a", shallow: "#2a4a5a", land: ["#4a4e58", "#6a6e78", "#8a8e98", "#5a5e68"], lights: "#ffcf6a", ridges: 0.3, freq: 6, clouds: 0.2, atmo: "#c8d0e0", atmoStrength: 0.7 }) },
    ],
  },
  {
    id: "shattered", name: "Shattered World", base: 6, giant: false, faint: [0.5, 1.0], icon: "arch:shattered",
    blurb: "Worlds broken apart by tides or impacts, their glowing cores exposed.", atmos: ["None", "Debris haze", "Ionised"],
    subtypes: [
      { key: "broken", name: "Broken Crust", bonus: 0, blurb: "Continent-sized plates drift apart over a glowing core.", look: L({ kind: "terrain", land: ["#2a2630", "#4a4450", "#6a6470", "#8a8490"], cracks: "#ff4a8a", ridges: 1, freq: 1.6 }) },
      { key: "rubble", name: "Rubble Ring", bonus: 1, blurb: "What is left of a planet, held together by its own ring of debris.", look: L({ kind: "terrain", land: ["#3a3030", "#5a4a44", "#7a6a5a", "#9a8a7a"], cracks: "#ffa03a", craters: 1, freq: 2.4 }) },
    ],
  },
];

// ---------- Traits ----------
export type TraitId =
  | "rings" | "moons" | "aurora" | "supercell" | "diamondrain" | "twin" | "ruins" | "lights" | "livingocean"
  | "rogue" | "hollow" | "beacon" | "frozen_time" | "singing"
  | "dyson" | "wormhole" | "derelict" | "fossil" | "monolith" | "garden" | "mirror" | "echo";
export interface Trait {
  id: TraitId;
  name: string;
  points: number;
  anomaly: boolean;
  blurb: string;
  icon: string;
}
export const TRAITS: Trait[] = [
  { id: "rings", name: "Ringed", points: 1, anomaly: false, icon: "trait:rings", blurb: "A ring system of ice and dust." },
  { id: "moons", name: "Moon Court", points: 1, anomaly: false, icon: "trait:moons", blurb: "Four or more moons." },
  { id: "aurora", name: "Auroras", points: 1, anomaly: false, icon: "trait:aurora", blurb: "Bright polar auroras from a strong magnetic field." },
  { id: "supercell", name: "Supercell Storms", points: 1, anomaly: false, icon: "trait:supercell", blurb: "Lightning storms visible from orbit." },
  { id: "diamondrain", name: "Diamond Rain", points: 2, anomaly: false, icon: "trait:diamondrain", blurb: "Carbon in the deep atmosphere crushes into falling diamonds." },
  { id: "twin", name: "Binary Planet", points: 2, anomaly: false, icon: "trait:twin", blurb: "Locked in orbit with a moon nearly its own size." },
  { id: "ruins", name: "Ancient Ruins", points: 4, anomaly: true, icon: "trait:ruins", blurb: "Geometric structures far older than the star's current age." },
  { id: "lights", name: "City Lights", points: 4, anomaly: true, icon: "trait:lights", blurb: "Something on the night side is still switched on." },
  { id: "livingocean", name: "Living Ocean", points: 4, anomaly: true, icon: "trait:livingocean", blurb: "The ocean behaves like a single organism." },
  { id: "rogue", name: "Rogue Capture", points: 3, anomaly: true, icon: "trait:rogue", blurb: "Its orbit shows it was captured from interstellar space." },
  { id: "hollow", name: "Hollow World", points: 5, anomaly: true, icon: "trait:hollow", blurb: "Gravity readings say it is far too light to be solid." },
  { id: "beacon", name: "Beacon Signal", points: 5, anomaly: true, icon: "trait:beacon", blurb: "A repeating signal on a prime-numbered frequency." },
  { id: "frozen_time", name: "Time-dilated", points: 5, anomaly: true, icon: "trait:frozen_time", blurb: "Clocks on its surface run measurably slower than they should." },
  { id: "singing", name: "Resonant Crust", points: 4, anomaly: true, icon: "trait:singing", blurb: "Its crust rings like a bell at a frequency you can hear in the scanner." },
  { id: "dyson", name: "Dyson Lattice", points: 6, anomaly: true, icon: "trait:dyson", blurb: "A half-built lattice of mirrors encloses the planet's orbit." },
  { id: "wormhole", name: "Wormhole Mouth", points: 6, anomaly: true, icon: "trait:wormhole", blurb: "Light bends around a stable throat in high orbit. Something comes through now and then." },
  { id: "derelict", name: "Derelict Ark", points: 4, anomaly: true, icon: "trait:derelict", blurb: "A colony ship the size of a moon sits silent in orbit." },
  { id: "fossil", name: "Fossil Sea", points: 3, anomaly: true, icon: "trait:fossil", blurb: "Dry basins full of the shells of creatures that died out a billion years ago." },
  { id: "monolith", name: "Monolith", points: 5, anomaly: true, icon: "trait:monolith", blurb: "A perfectly black slab, exactly 1:4:9, stands on the surface." },
  { id: "garden", name: "Impossible Garden", points: 4, anomaly: true, icon: "trait:garden", blurb: "Plants grow here in conditions that should kill anything alive." },
  { id: "mirror", name: "Mirror Twin", points: 5, anomaly: true, icon: "trait:mirror", blurb: "Another planet, identical down to the coastlines, orbits on the far side of the star." },
  { id: "echo", name: "Signal Echo", points: 3, anomaly: true, icon: "trait:echo", blurb: "Your own scanner ping comes back years late, from a ship that isn't yours." },
];
export const TRAIT_BY_ID = Object.fromEntries(TRAITS.map((t) => [t.id, t])) as Record<TraitId, Trait>;

// ---------- Colour helpers (used by morphs) ----------
type RGB3 = [number, number, number];
const h2r = (c: string): RGB3 => {
  const n = parseInt(c.slice(1, 7), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const r2h = (c: RGB3) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
function rgb2hsl([r, g, b]: RGB3): RGB3 {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn;
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}
function hsl2rgb3([h, s, l]: RGB3): RGB3 {
  const k = (n: number) => (n + h * 12) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}
export type ColorFn = (c: string) => string;
export const tint = (to: string, k: number): ColorFn => (c) => {
  const a = h2r(c), b = h2r(to);
  return r2h([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]);
};
export const shade = (k: number): ColorFn => (c) => r2h(h2r(c).map((v) => v * k) as RGB3);
export const lighten = (k: number): ColorFn => (c) => r2h(h2r(c).map((v) => v + (255 - v) * k) as RGB3);
export const saturate = (k: number): ColorFn => (c) => {
  const [h, s, l] = rgb2hsl(h2r(c));
  return r2h(hsl2rgb3([h, Math.max(0, Math.min(1, s * k)), l]));
};
export const hueShift = (d: number): ColorFn => (c) => {
  const [h, s, l] = rgb2hsl(h2r(c));
  return r2h(hsl2rgb3([(h + d + 1) % 1, s, l]));
};
const chain = (...fs: ColorFn[]): ColorFn => (c) => fs.reduce((x, f) => f(x), c);
/** Apply a colour function to every colour in a look. */
export function recolor(l: Look, f: ColorFn): Look {
  const o: Look = { ...l };
  if (o.deep) o.deep = f(o.deep);
  if (o.shallow) o.shallow = f(o.shallow);
  if (o.land) o.land = o.land.map(f);
  if (o.wet) o.wet = o.wet.map(f);
  if (o.bands) o.bands = o.bands.map(f);
  if (o.storm) o.storm = f(o.storm);
  if (o.iceColor) o.iceColor = f(o.iceColor);
  if (o.atmo) o.atmo = f(o.atmo);
  return o;
}

// ---------- Morphs: every subtype comes in 13 forms ----------
// ---------- Universes: Verdant, Ember and Abyss reskin every archetype with their own names and looks ----------
function reskinLook(l: Look, ai: number, si: number): Look {
  const P = PALETTES[REALM];
  const f = chain(hueShift(P.hue + ((ai * 7 + si * 3) % 9 - 4) * 0.012), tint(P.tint, P.amount), saturate(P.sat), shade(P.shade));
  const out = recolor(l, f);
  if (P.atmo && out.atmo) out.atmo = tint(P.atmo, 0.5)(out.atmo);
  if (P.clouds && out.kind === "terrain") out.clouds = Math.min(0.85, (out.clouds ?? 0) + P.clouds);
  if (P.cracks && out.kind === "terrain" && (ai + si) % 3 === 0) out.cracks = out.cracks ?? P.cracks;
  if (P.glow && (ai + si) % 4 === 1) out.glow = out.glow ?? P.glow;
  return out;
}
export const ARCHETYPES: Archetype[] = REALM === 0 ? PRIME_ARCHETYPES : PRIME_ARCHETYPES.map((a, ai) => {
  const [name, blurb, ...subs] = ARCH_NAMES[REALM][ai];
  return {
    ...a, name, blurb,
    subtypes: a.subtypes.map((st, si) => {
      const [sn, sb] = (subs[si] ?? `${st.name}|${st.blurb}`).split("|");
      return { ...st, name: sn, blurb: sb ?? st.blurb, look: reskinLook(st.look, ai, si) };
    }),
  };
});
export const ARCH_BY_ID = Object.fromEntries(ARCHETYPES.map((a) => [a.id, a])) as Record<ArchetypeId, Archetype>;

export interface Morph {
  key: string;
  name: string;
  kind: "terrain" | "gas";
  bonus: number;
  weight: number;
  blurb: string;
  apply: (l: Look) => Look;
}
const M = (key: string, name: string, kind: "terrain" | "gas", bonus: number, weight: number, blurb: string, apply: (l: Look) => Look): Morph => ({ key, name, kind, bonus, weight, blurb, apply });
const PRIME_MORPHS: Morph[] = [
  M("pristine", "Pristine", "terrain", 0, 40, "The textbook example of its kind.", (l) => l),
  M("cratered", "Cratered", "terrain", 0, 12, "Battered by an unusually heavy bombardment.", (l) => ({ ...l, craters: Math.max(l.craters ?? 0, 0.9) })),
  M("rifted", "Rifted", "terrain", 0, 10, "Torn by rift valleys and jagged mountain chains.", (l) => ({ ...l, ridges: 0.95, freq: (l.freq ?? 1.8) * 1.35 })),
  M("stormy", "Stormy", "terrain", 0, 9, "Wrapped in thick, restless cloud.", (l) => ({ ...l, clouds: Math.max(l.clouds ?? 0, 0.72), cloudColor: "#d6dbe4", atmoStrength: (l.atmoStrength ?? 0.4) + 0.2, atmo: l.atmo ?? "#c8d4e8" })),
  M("ashen", "Ashen", "terrain", 0, 8, "Grey ash from old eruptions has dulled every colour.", (l) => recolor(l, chain(saturate(0.25), shade(0.85)))),
  M("ancient", "Ancient", "terrain", 1, 6, "Eroded smooth over billions of years.", (l) => ({ ...recolor(l, tint("#b89a6a", 0.25)), freq: (l.freq ?? 1.8) * 0.6, ridges: (l.ridges ?? 0) * 0.3 })),
  M("glacial", "Glacial", "terrain", 1, 6, "Locked in an ice age, with caps reaching the tropics.", (l) => ({ ...recolor(l, tint("#bfe2ff", 0.22)), ice: 0.62, iceColor: "#eef6ff" })),
  M("scorched", "Scorched", "terrain", 1, 6, "A recent stellar flare blackened the surface.", (l) => ({ ...recolor(l, shade(0.55)), cracks: "#ff6a1f" })),
  M("twilight", "Twilight", "terrain", 1, 4, "Bathed in deep violet light, as if forever at dusk.", (l) => recolor(l, chain(tint("#6a4cff", 0.38), shade(0.82)))),
  M("crystalline", "Crystalline", "terrain", 1, 3.5, "Crystal seams split the surface and catch the light.", (l) => ({ ...recolor(l, tint("#9fe8ff", 0.14)), veins: "#8ff6ff" })),
  M("obsidian", "Obsidian", "terrain", 2, 2, "Volcanic glass, black as night, laced with violet seams.", (l) => ({ ...recolor(l, shade(0.32)), veins: "#c39cff", glow: "#8a5cff" })),
  M("irradiated", "Irradiated", "terrain", 2, 1.8, "Bathed in radiation that makes the ground faintly glow.", (l) => ({ ...recolor(l, tint("#9dff5c", 0.3)), glow: "#b6ff4a" })),
  M("luminous", "Luminous", "terrain", 2, 1.2, "Glows softly from within, even on the night side.", (l) => ({ ...recolor(l, lighten(0.18)), glow: "#7fe0ff", atmo: "#9fe6ff", atmoStrength: Math.max(l.atmoStrength ?? 0, 0.8) })),

  M("pristine", "Pristine", "gas", 0, 40, "The textbook example of its kind.", (l) => l),
  M("banded", "Banded", "gas", 0, 12, "Its cloud belts are unusually crisp and vivid.", (l) => recolor(l, saturate(1.5))),
  M("tempest", "Tempest", "gas", 0, 10, "Wild winds tear its belts into eddies.", (l) => ({ ...l, turb: Math.max(l.turb ?? 0.4, 0.95), storm: l.storm ?? "#f4eedc" })),
  M("pale", "Pale", "gas", 0, 9, "Washed out by high haze.", (l) => recolor(l, chain(saturate(0.5), lighten(0.3)))),
  M("dusky", "Dusky", "gas", 0, 8, "Deep, dark cloud decks.", (l) => recolor(l, shade(0.6))),
  M("hazy", "Hazy", "gas", 1, 6, "Hidden under a glowing photochemical haze.", (l) => ({ ...recolor(l, saturate(0.7)), atmoStrength: 1.25 })),
  M("vortex", "Vortex", "gas", 1, 5, "One colossal storm dominates its face.", (l) => ({ ...l, turb: 1.25, storm: l.storm ?? "#ffffff" })),
  M("glacial", "Glacial", "gas", 1, 5, "Frozen methane clouds give it an icy sheen.", (l) => recolor(l, tint("#9fd8ff", 0.45))),
  M("ember", "Ember", "gas", 1, 4, "Heated from within, it glows like a dying coal.", (l) => ({ ...recolor(l, tint("#ff7a3a", 0.45)), glow: "#ff8a3a" })),
  M("auroral", "Auroral", "gas", 1, 3, "Aurorae ripple across the entire disc.", (l) => ({ ...l, glow: "#7dffb5" })),
  M("inverted", "Inverted", "gas", 2, 2, "Its chemistry runs backwards, and so do its colours.", (l) => recolor(l, hueShift(0.5))),
  M("abyssal", "Abyssal", "gas", 2, 1.5, "Almost black, with deep blue lightning far below.", (l) => ({ ...recolor(l, chain(shade(0.35), tint("#2a1a6a", 0.35))), glow: "#6a8cff" })),
  M("radiant", "Radiant", "gas", 2, 1.2, "So bright it is easy to mistake for a small star.", (l) => ({ ...recolor(l, chain(saturate(1.3), lighten(0.3))), glow: "#fff0a0" })),
];
export const MORPHS: Morph[] = REALM === 0 ? PRIME_MORPHS : PRIME_MORPHS.map((m, i) => ({ ...m, name: MORPH_NAMES[REALM][i] ?? m.name }));
// "Cratered Cratered Barren" reads like a typo, so a morph that repeats its subtype uses a synonym
const MORPH_ALT: Record<string, string> = { Cratered: "Pockmarked", Rifted: "Fractured", Stormy: "Squall", Ashen: "Sooty", Ancient: "Primordial", Glacial: "Frostbound", Scorched: "Seared", Twilight: "Duskbound", Crystalline: "Faceted", Obsidian: "Glassy", Irradiated: "Hot-zone", Luminous: "Glowing", Banded: "Striped", Tempest: "Gale", Pale: "Faded", Dusky: "Shadowed", Hazy: "Smog", Vortex: "Cyclonic", Ember: "Smouldering", Auroral: "Lit", Inverted: "Mirrored", Abyssal: "Deep", Radiant: "Blazing" };
export function morphLabel(morph: string, sub: string): string {
  const stem = (w: string) => w.toLowerCase().replace(/(ed|y|ic|al|ous|ian|ine|ant|ing)$/, "").slice(0, 5);
  const clash = sub.split(/\s+/).some((w) => stem(w) === stem(morph));
  return clash ? MORPH_ALT[morph] ?? morph : morph;
}
export const morphsFor = (kind: "terrain" | "gas") => MORPHS.filter((m) => m.kind === kind);
export function morphOf(kind: "terrain" | "gas", key: string): Morph {
  return MORPHS.find((m) => m.kind === kind && m.key === key) ?? morphsFor(kind)[0];
}

// ---------- Phenomena (system-level discoveries) ----------
export interface Phenomenon {
  id: string;
  name: string;
  tier: Tier;
  icon: string;
  blurb: string;
}
export const PHENOMENA: Phenomenon[] = [
  { id: "belt", name: "Asteroid Belt", tier: 0, icon: "phen:belt", blurb: "A broad belt of rubble left over from planet formation." },
  { id: "debris", name: "Debris Disc", tier: 0, icon: "phen:debris", blurb: "A thin, dusty disc catching the starlight." },
  { id: "kuiper", name: "Kuiper Glow", tier: 0, icon: "phen:kuiper", blurb: "A faint halo of icy bodies far beyond the last planet." },
  { id: "flare", name: "Flare Activity", tier: 0, icon: "phen:flare", blurb: "The star lashes its system with frequent flares." },
  { id: "comet", name: "Great Comet", tier: 1, icon: "phen:comet", blurb: "A bright comet with a tail millions of kilometres long." },
  { id: "nebula", name: "Nebula Veil", tier: 1, icon: "phen:nebula", blurb: "The system sits inside a glowing cloud of gas." },
  { id: "trojans", name: "Trojan Swarm", tier: 1, icon: "phen:trojans", blurb: "Thousands of asteroids share a giant planet's orbit." },
  { id: "proto", name: "Protoplanetary Disc", tier: 2, icon: "phen:proto", blurb: "New planets are still forming in a disc of gas and dust." },
  { id: "pneb", name: "Planetary Nebula", tier: 2, icon: "phen:pneb", blurb: "The glowing shell a dying star threw off." },
  { id: "cluster", name: "Open Cluster", tier: 2, icon: "phen:cluster", blurb: "The system was born in a tight family of sibling stars." },
  { id: "icefall", name: "Comet Storm", tier: 2, icon: "phen:icefall", blurb: "A swarm of comets is falling inward all at once." },
  { id: "rmoon", name: "Rogue Moon", tier: 2, icon: "phen:rmoon", blurb: "A moon with no planet, drifting between the orbits." },
  { id: "lens", name: "Gravitational Lens", tier: 3, icon: "phen:lens", blurb: "Background galaxies are bent into arcs around the system." },
  { id: "jets", name: "Relativistic Jets", tier: 3, icon: "phen:jets", blurb: "Twin jets of plasma shoot out from the poles at nearly light speed." },
  { id: "remnant", name: "Supernova Remnant", tier: 3, icon: "phen:remnant", blurb: "The expanding wreckage of the explosion that made this star." },
  { id: "maser", name: "Cosmic Maser", tier: 3, icon: "phen:maser", blurb: "Water clouds here amplify microwaves into a natural laser." },
  { id: "wreck", name: "Ancient Wreckage", tier: 3, icon: "phen:wreck", blurb: "Debris from a battle, or an accident, millions of years old." },
  { id: "runaway", name: "Runaway Star", tier: 3, icon: "phen:runaway", blurb: "The whole system is racing through the galaxy at enormous speed." },
  { id: "dswarm", name: "Dyson Swarm", tier: 4, icon: "phen:dswarm", blurb: "Billions of collectors orbit the star, dimming it from outside." },
  { id: "halo", name: "Halo Ring", tier: 4, icon: "phen:halo", blurb: "An artificial ring encircles the star, wide enough to hold oceans." },
];
export const PHEN_BY_ID = Object.fromEntries(PHENOMENA.map((p) => [p.id, p])) as Record<string, Phenomenon>;

// ---------- Variants (silver / gold / rainbow, each also shiny) ----------
export interface Variant {
  id: number; // bit 0-1 material (0 normal, 1 silver, 2 gold, 3 rainbow), bit 2 shiny
  key: string;
  name: string;
  short: string;
  color: string;
  odds: number; // base 1-in-N chance
}
export const MATERIALS = [
  { key: "normal", name: "Normal", color: "#9fb3c8", odds: 1 },
  { key: "silver", name: "Silver", color: "#dfe6f0", odds: 25 },
  { key: "gold", name: "Gold", color: "#ffcf4a", odds: 150 },
  { key: "rainbow", name: "Rainbow", color: "#ff7ae0", odds: 900 },
] as const;
export const SHINY_ODDS = 250;
export const VARIANTS: Variant[] = [0, 1, 2, 3, 4, 5, 6, 7].map((id) => {
  const m = MATERIALS[id & 3];
  const shiny = id >= 4;
  return {
    id,
    key: (shiny ? "shiny-" : "") + m.key,
    name: shiny ? (id === 4 ? "Shiny" : `Shiny ${m.name}`) : m.name,
    short: shiny ? (id === 4 ? "✦" : `✦${m.name[0]}`) : id === 0 ? "" : m.name[0],
    color: m.color,
    odds: (id & 3 ? m.odds : 1) * (shiny ? SHINY_ODDS : 1),
  };
});
export const variantName = (v: number) => VARIANTS[v].name;
export const isShiny = (v: number) => v >= 4;
export const material = (v: number) => v & 3;
/** Dust and rarity multiplier of a variant. */
export const VARIANT_VALUE = [1, 3, 10, 40, 12, 36, 120, 480];

// ---------- Codex ----------
export type CodexChapter = "planets" | "colossal" | "anomalies" | "stars" | "phenomena";
export interface CodexEntry {
  id: string; // e.g. "terran.garden", "anom.ruins", "star.G"
  chapter: CodexChapter;
  name: string;
  group: string;
  tier: Tier; // typical tier shown on the card
  blurb: string;
  archetype?: ArchetypeId;
  trait?: TraitId;
  star?: StarClassId;
  subtype?: string;
  subName?: string;
  morph?: string;
  /** the name without its colour form, and that form on its own (shown as a tag) */
  baseName?: string;
  morphName?: string;
  phen?: string;
  /** can be collected in silver / gold / rainbow / shiny */
  variants?: boolean;
}

export function pointsToTier(points: number): Tier {
  if (points >= 9) return 5;
  if (points >= 7) return 4;
  if (points >= 5) return 3;
  if (points >= 3) return 2;
  if (points >= 2) return 1;
  return 0;
}

const archShort = (a: Archetype) => a.name.replace(" World", "").replace("Gas Giant", "Giant");
export const CODEX: CodexEntry[] = [
  ...ARCHETYPES.flatMap((a) =>
    a.subtypes.flatMap((st) =>
      morphsFor(a.id === "gas" || a.id === "icegiant" ? "gas" : "terrain").map<CodexEntry>((m) => ({
        id: `${a.id}.${st.key}.${m.key}`,
        chapter: "planets",
        name: `${m.key === "pristine" ? "" : morphLabel(m.name, st.name) + " "}${st.name.endsWith(archShort(a)) ? st.name : `${st.name} ${archShort(a)}`}`,
        group: a.name,
        tier: pointsToTier(a.base + st.bonus + m.bonus + 1),
        blurb: `${st.blurb} ${m.key === "pristine" ? "" : m.blurb}`.trim(),
        archetype: a.id,
        subtype: st.key,
        subName: st.name,
        morph: m.key,
        baseName: st.name.endsWith(archShort(a)) ? st.name : `${st.name} ${archShort(a)}`,
        morphName: m.key === "pristine" ? undefined : morphLabel(m.name, st.name),
        variants: true,
      })),
    ),
  ),
  ...ARCHETYPES.map<CodexEntry>((a) => ({
    id: `colossal.${a.id}`,
    chapter: "colossal",
    name: `Colossal ${archShort(a)}`,
    group: "Colossal worlds",
    tier: 4,
    blurb: `A ${a.name.toLowerCase()} more than twice the size it has any right to be. Roughly one planet in six hundred is a colossus.`,
    archetype: a.id,
    variants: true,
  })),
  ...TRAITS.filter((t) => t.anomaly).map<CodexEntry>((t) => ({
    id: `anom.${t.id}`,
    chapter: "anomalies",
    name: t.name,
    group: "Anomalies",
    tier: pointsToTier(t.points + 2),
    blurb: t.blurb,
    trait: t.id,
  })),
  ...STARS.map<CodexEntry>((s) => ({
    id: `star.${s.id}`,
    chapter: "stars",
    name: s.name,
    group: "Stars",
    tier: (s.bonus >= 3 ? 3 : s.bonus >= 2 ? 2 : s.bonus >= 1 ? 1 : 0) as Tier,
    blurb: s.blurb,
    star: s.id,
  })),
  ...PHENOMENA.map<CodexEntry>((p) => ({
    id: `phen.${p.id}`,
    chapter: "phenomena",
    name: p.name,
    group: "Phenomena",
    tier: p.tier,
    blurb: p.blurb,
    phen: p.id,
  })),
];
export const VARIANT_ENTRIES = CODEX.filter((c) => c.variants);
export const CODEX_BY_ID = Object.fromEntries(CODEX.map((c) => [c.id, c])) as Record<string, CodexEntry>;

export function codexName(id: string): string {
  return CODEX_BY_ID[id]?.name ?? id;
}

// ---------- Strains: every Codex entry comes in 20 natural colour forms ----------
export interface Strain { id: number; key: string; name: string; rarity: number; weight: number; color: string; fn: ColorFn }
const S = (name: string, rarity: number, weight: number, color: string, fn: ColorFn) => ({ name, rarity, weight, color, fn });
export const STRAINS: Strain[] = [
  S("Classic", 0, 400, "#9fb3c8", (c) => c),
  S("Azure", 0, 40, "#4ea8ff", chain(hueShift(0.55), saturate(1.1))),
  S("Crimson", 0, 40, "#ff4a5a", tint("#c0283a", 0.42)),
  S("Verdant", 0, 40, "#4fd36a", tint("#2f9f4a", 0.42)),
  S("Amber", 0, 40, "#ffb52e", tint("#e89a2a", 0.45)),
  S("Ashen", 0, 36, "#9a979e", chain(saturate(0.15), lighten(0.08))),
  S("Violet", 1, 18, "#9a6bff", tint("#7a4cff", 0.45)),
  S("Teal", 1, 18, "#2ad1c0", tint("#18a8a0", 0.45)),
  S("Rose", 1, 18, "#ff8ab8", tint("#ff7aa8", 0.42)),
  S("Frost", 1, 16, "#cfefff", chain(tint("#bfe8ff", 0.5), lighten(0.2))),
  S("Ember", 1, 16, "#ff6a2a", chain(tint("#ff5a1a", 0.4), saturate(1.3))),
  S("Umbral", 2, 7, "#3a2a5a", chain(shade(0.45), tint("#2a1a4a", 0.3))),
  S("Ivory", 2, 7, "#f4ecd8", chain(saturate(0.35), lighten(0.45))),
  S("Cobalt", 2, 7, "#2a4aff", chain(tint("#1a3aff", 0.5), saturate(1.4))),
  S("Jade", 2, 6, "#3fd18a", chain(tint("#1a9a6a", 0.5), saturate(1.2))),
  S("Inverse", 3, 2.5, "#ff9fe0", hueShift(0.5)),
  S("Solar", 3, 2.5, "#ffe14a", chain(tint("#ffd030", 0.55), lighten(0.15))),
  S("Noir", 3, 2, "#202028", chain(saturate(0.05), shade(0.35))),
  S("Spectral", 4, 0.8, "#c9f7ff", chain(lighten(0.4), tint("#9ff3ff", 0.35))),
  S("Aurora", 5, 0.25, "#7dffb5", chain(hueShift(0.33), saturate(1.6), lighten(0.1))),
].map((s, id) => ({ ...s, id, key: s.name.toLowerCase() }));
export const STRAIN_TOTAL_W = STRAINS.reduce((a, s) => a + s.weight, 0);
/** Every codex entry with variants has this many forms (entries x strains). */
export const FORM_COUNT = () => VARIANT_ENTRIES.length * STRAINS.length;
