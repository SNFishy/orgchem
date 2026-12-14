// Static data for the newer systems: seeds, mutations, gem cuts, the museum, expeditions, boulders,
// seasons, weekly events, customers, cosmetics, pets, prestige, the mineral notebook and challenges.
import { FAMILIES, HABITS, LAYERS, MINERALS, ORES, STARSTONE, TINTS, TRACES, WORLD, type Mineral } from "../gen/catalog";
import { worldData } from "../gen/worlds";
const WD = worldData();
import { hash32 } from "../gen/rng";

// ---------- mutations ----------
/** How a mutation changes the 3D model. */
export type MutFx =
  | "glow" | "phantom" | "twin" | "inclusion" | "frost" | "smoke" | "hue" | "opal" | "star" | "rutile"
  | "bubble" | "zoned" | "edges" | "aura" | "flecks" | "ghost" | "void" | "chrome" | "giant" | "tiny";
export interface Mutation {
  id: number;
  key: string;
  name: string;
  fx: MutFx;
  color: string;
  tier: number; // 0..5, like crystal rarity
  blurb: string;
  /** only from a source: "season:winter", "expedition", "chamber", "alchemy" */
  only?: string;
}
const M = (key: string, name: string, fx: MutFx, color: string, tier: number, blurb: string, only?: string) => ({ key, name, fx, color, tier, blurb, only });
const MUT_LIST = [
  M("glowing", "Glowing", "glow", "#9fffd0", 0, "A soft inner light that never quite fades."),
  M("smoky", "Smoky", "smoke", "#3a3530", 0, "Natural radiation darkened it to smoke."),
  M("frosted", "Frosted", "frost", "#e8f4ff", 0, "A sugary white crust coats every face."),
  M("included", "Included", "inclusion", "#2a2420", 0, "Tiny dark grains of another mineral, frozen inside."),
  M("bubbly", "Bubbly", "bubble", "#ffffff", 0, "Pockets of ancient water and gas, still trapped."),
  M("phantom", "Phantom", "phantom", "#ffffff", 1, "A ghost of an earlier crystal, grown over and kept."),
  M("twinned", "Twinned", "twin", "#ffffff", 1, "Two crystals sharing one heart, mirrored."),
  M("rutilated", "Rutilated", "rutile", "#e8b04a", 1, "Golden rutile needles shot through the body."),
  M("zoned", "Colour-zoned", "zoned", "#ffffff", 1, "The colour changes in bands from base to tip."),
  M("flecked", "Gold-flecked", "flecks", "#ffd46a", 1, "Specks of native gold glitter on its faces."),
  M("emberglow", "Emberglow", "glow", "#ff7a3d", 1, "It glows like a coal just pulled from the fire."),
  M("seaglow", "Seaglow", "glow", "#3ad0ff", 1, "A cold blue glow, like plankton at night."),
  M("blushing", "Blushing", "hue", "#ff8ab0", 1, "Its colour has drifted warm and rosy."),
  M("chilled", "Chilled", "hue", "#7ab8ff", 1, "Its colour has drifted cold and blue."),
  M("opaline", "Opaline", "opal", "#ffffff", 2, "Play of colour dances under the surface."),
  M("asteriated", "Asteriated", "star", "#ffffff", 2, "Catches light in a six-rayed star."),
  M("outlined", "Etched", "edges", "#eceef3", 2, "Every edge is traced in a bright line."),
  M("haloed", "Haloed", "aura", "#a99bff", 2, "A faint halo hangs around it."),
  M("copperveined", "Copper-veined", "rutile", "#d0703a", 2, "Copper wires snake through the crystal."),
  M("sapphirezoned", "Sapphire-zoned", "zoned", "#3a5ae8", 2, "A sapphire-blue band crowns the tip."),
  M("vinegrown", "Vine-grown", "inclusion", "#3a8a4a", 2, "Green chlorite threads like moss inside."),
  M("mirrored", "Mirrored", "chrome", "#dfe6f0", 2, "Polished by nature to a perfect mirror."),
  M("giant", "Giant", "giant", "#ffffff", 2, "Grew far bigger than it had any right to."),
  M("miniature", "Miniature", "tiny", "#ffffff", 1, "A perfect, tiny crystal."),
  M("ghostly", "Ghostly", "ghost", "#d8e4ff", 3, "Barely there. You can see straight through it."),
  M("voidtouched", "Void-touched", "void", "#8a5aff", 3, "Black as space, with a violet rim of light."),
  M("aurora", "Aurora", "opal", "#7affc8", 3, "Green and violet curtains ripple inside."),
  M("solar", "Solar", "glow", "#ffd23a", 3, "It is warm to the touch and glows like noon."),
  M("crimsonhalo", "Crimson halo", "aura", "#ff4a6a", 3, "A red corona surrounds it."),
  M("starfield", "Starfield", "flecks", "#cfe0ff", 3, "Hundreds of tiny stars glitter inside."),
  M("doublephantom", "Double phantom", "phantom", "#a99bff", 3, "Two ghosts, one inside the other."),
  M("fossil", "Fossil inclusion", "inclusion", "#c9a06a", 3, "A tiny ancient shell is trapped inside."),
  M("prismatic", "Prismatic", "zoned", "#ff9ad0", 3, "Every band a different colour."),
  M("eclipse", "Eclipse", "void", "#ffb84a", 4, "Dark at the core, ringed with gold fire."),
  M("celestial", "Celestial", "star", "#bfa8ff", 4, "A star sapphire's glint, in any mineral."),
  M("phoenix", "Phoenix", "glow", "#ff5a2a", 4, "It flickers like it might catch alight."),
  M("liquidmetal", "Liquid metal", "chrome", "#ffc451", 4, "Looks poured rather than grown."),
  M("spectral", "Spectral", "ghost", "#7affc8", 4, "A see-through crystal with a green ghost light."),
  M("worldtree", "World-tree", "rutile", "#6fd39c", 4, "Branching green dendrites like a tiny forest."),
  M("singularity", "Singularity", "void", "#ffffff", 5, "It seems to pull the light in around it."),
  M("genesis", "Genesis", "aura", "#ffffff", 5, "Ringed by every colour at once."),
  // only from somewhere special
  M("chambertwin", "Chamber twin", "twin", "#a7d8ff", 3, "Two crystals grown together when a growth chamber cracked.", "chamber"),
  M("deepfound", "Deep-found", "edges", "#ff7a3d", 3, "Brought up by an expedition from somewhere no drill reaches.", "expedition"),
  M("relic", "Relic", "inclusion", "#ffc451", 4, "An expedition found it inside a buried ruin.", "expedition"),
  M("quintessent", "Quintessent", "aura", "#b98cff", 4, "Grown in a forge fed with Quintessence.", "alchemy"),
  M("frostbitten", "Frostbitten", "frost", "#a7d8ff", 2, "Only forms in the deep cold of winter.", "season:winter"),
  M("bloom", "Bloom", "flecks", "#ff9ad0", 2, "Petal-pink flecks that only appear in spring.", "season:spring"),
  M("sunkissed", "Sunkissed", "glow", "#ffd23a", 2, "Holds summer light. Only grows in summer.", "season:summer"),
  M("harvest", "Harvest", "zoned", "#e8903a", 2, "Banded in autumn colours. Only grows in autumn.", "season:autumn"),
  M("bouldersoul", "Boulder-soul", "phantom", "#c9a06a", 3, "Found at the heart of a giant boulder.", "boulder"),
];
export const MUTATIONS: Mutation[] = MUT_LIST.map((m, id) => (WD ? { id, ...m, name: WD.muts[id][0], color: WD.muts[id][1], blurb: WD.muts[id][2] } : { id, ...m }));
export const MUT_COUNT = MUTATIONS.length; // 50
/** Relative weight of each mutation tier when a crystal mutates. */
export const MUT_TIER_W = [60, 28, 12, 4.5, 1.4, 0.35];
/** Base chance that a forged crystal mutates. */
export const MUT_BASE = 1 / 120;

// ---------- seeds ----------
export type SeedKind = "family" | "trace" | "habit" | "fusion" | "special";
export interface Seed {
  id: number;
  key: string;
  name: string;
  kind: SeedKind;
  color: string;
  /** minutes to grow to full size */
  grow: number;
  tier: number;
  blurb: string;
  family?: number;
  trace?: number;
  habit?: number;
  mineral?: number;
  mutBoost: number; // multiplies the mutation chance
  sizeBoost: number;
  clarityBoost: number;
  variantBoost: number;
  /** where it comes from, if not the usual places */
  only?: "expedition";
}
const seedBase = { mutBoost: 4, sizeBoost: 1, clarityBoost: 0, variantBoost: 1 };
const FUSIONS = MINERALS.filter((m) => m.family === 10 && !m.deep);
export const SEEDS: Seed[] = [
  ...FAMILIES.filter((f) => f.id !== 10).map((f, i) => ({ ...seedBase, key: `fam${f.id}`, name: `${f.short} Seed`, kind: "family" as SeedKind, color: f.color, grow: 20 + i * 6, tier: i < 5 ? 0 : 1, family: f.id, blurb: `Grows a crystal of a random ${f.name.toLowerCase()} mineral.` })),
  ...TRACES.map((t, i) => ({ ...seedBase, key: `tr${t.id}`, name: `${t.name} Seed`, kind: "trace" as SeedKind, color: t.color, grow: 30 + i * 10, tier: Math.min(3, Math.floor(i / 2)), trace: t.id, blurb: `Grows any mineral you know, always in a ${t.name.toLowerCase()} colour.` })),
  ...HABITS.slice(0, 20).map((h) => ({ ...seedBase, key: `hb${h.id}`, name: `${h.name} Seed`, kind: "habit" as SeedKind, color: "#a7d8ff", grow: 25 + h.rar * 40 + (h.id % 5) * 8, tier: h.rar, habit: h.id, blurb: `Grows any mineral you know, always as a ${h.name.toLowerCase()}.` })),
  ...FUSIONS.map((m, i) => ({ ...seedBase, key: `fu${i}`, name: `${m.name} Seed`, kind: "fusion" as SeedKind, color: "#c9a8ff", grow: 360 + i * 60, tier: 4, mineral: m.id, mutBoost: 6, blurb: `A fragment of ${ORES[STARSTONE].name}. Grows ${m.name}, one of the fusion minerals.` })),
  { ...seedBase, key: "mutagen", name: "Mutagen Seed", kind: "special" as SeedKind, color: "#7affc8", grow: 120, tier: 3, mutBoost: 25, blurb: "A strange, twitching seed. Whatever grows from it is very likely to mutate." },
  { ...seedBase, key: "giant", name: "Titan Seed", kind: "special" as SeedKind, color: "#ffc451", grow: 240, tier: 3, sizeBoost: 3, blurb: "Grows one enormous crystal." },
  { ...seedBase, key: "clear", name: "Flawless Seed", kind: "special" as SeedKind, color: "#eceef3", grow: 180, tier: 3, clarityBoost: 30, blurb: "Grows slowly and perfectly clear." },
  { ...seedBase, key: "lucky", name: "Clover Seed", kind: "special" as SeedKind, color: "#6fd39c", grow: 150, tier: 3, variantBoost: 3, blurb: "Lucky. Silver, Gold and Rainbow odds are three times better." },
  { ...seedBase, key: "abyss", name: "Abyssal Seed", kind: "special" as SeedKind, color: "#3a5ae8", grow: 480, tier: 4, mutBoost: 12, variantBoost: 4, only: "expedition" as const, blurb: "Brought up from the deepest expedition sites. Better variant odds." },
  { ...seedBase, key: "ancient", name: "Ancient Seed", kind: "special" as SeedKind, color: "#c9a06a", grow: 600, tier: 4, mutBoost: 10, sizeBoost: 2, clarityBoost: 15, only: "expedition" as const, blurb: "Older than the mountains. Grows big, clear and strange." },
  { ...seedBase, key: "star", name: "Starseed", kind: "special" as SeedKind, color: "#b98cff", grow: 720, tier: 5, mutBoost: 20, variantBoost: 8, only: "expedition" as const, blurb: "Fell with the meteor. Rich in variants and mutations." },
].map((s, id) => {
  const w = WD && s.kind === "special" ? WD.seeds[s.key as keyof typeof WD.seeds] : null;
  return w ? { ...s, id, name: w[0], blurb: w[1] } : { ...s, id };
});
export const SEED_COUNT = SEEDS.length; // 50
export const SEED_BY_KEY = Object.fromEntries(SEEDS.map((s) => [s.key, s])) as Record<string, Seed>;
export const CHAMBER_MAX = 4;
export const chamberCost = (n: number) => [0, 5000, 30000, 150000][n] ?? Infinity;
/** How long a seed can keep growing past full size, as a multiple of its grow time. */
export const OVERGROW = 3;

// ---------- gem cuts ----------
export interface Cut {
  id: number;
  key: string;
  name: string;
  /** lathe profile: [radius, height] pairs from the culet up; null for step cuts */
  segs: number;
  sx: number; // stretch for oval, pear and marquise
  cost: number; // shards
  value: number; // multiplier on melt value when sold
  blurb: string;
}
export const CUTS: Cut[] = [
  { id: 0, key: "brilliant", name: "Brilliant", segs: 16, sx: 1, cost: 200, value: 4, blurb: "The classic round cut, made for sparkle." },
  { id: 1, key: "oval", name: "Oval", segs: 16, sx: 1.35, cost: 250, value: 4.5, blurb: "A stretched brilliant with soft curves." },
  { id: 2, key: "cushion", name: "Cushion", segs: 8, sx: 1, cost: 300, value: 5, blurb: "A pillow-shaped cut with large facets." },
  { id: 3, key: "princess", name: "Princess", segs: 4, sx: 1, cost: 300, value: 5, blurb: "A square cut with sharp corners." },
  { id: 4, key: "emerald", name: "Emerald", segs: 8, sx: 1.4, cost: 400, value: 6, blurb: "Long step-cut facets like a hall of mirrors." },
  { id: 5, key: "marquise", name: "Marquise", segs: 12, sx: 1.9, cost: 500, value: 6.5, blurb: "A boat shape with pointed ends." },
  { id: 6, key: "pear", name: "Pear", segs: 14, sx: 1.5, cost: 500, value: 6.5, blurb: "A teardrop, round at one end." },
  { id: 7, key: "cabochon", name: "Cabochon", segs: 24, sx: 1.2, cost: 150, value: 3.5, blurb: "A smooth polished dome, best for opaque stones." },
];
/** Polish grade from clarity and a skill roll. */
export const GRADES = ["Fair", "Good", "Very good", "Excellent", "Ideal"];

// ---------- museum ----------
export const PEDESTALS = [
  { id: 0, name: "Stone", need: 1, color: "#6a6e78", points: 1 },
  { id: 1, name: "Bronze", need: 3, color: "#c48a5a", points: 2 },
  { id: 2, name: "Silver", need: 10, color: "#dfe6f0", points: 4 },
  { id: 3, name: "Gold", need: 25, color: "#ffc451", points: 8 },
  { id: 4, name: "Platinum", need: 60, color: "#bfe6ff", points: 16 },
  { id: 5, name: "Diamond", need: 150, color: "#eaf7ff", points: 32 },
];
/** Copies a donation counts as: Silver 5, Gold 25, Rainbow 125, Shiny ×2. */
export const DONATE_WEIGHT = (v: number) => [1, 5, 25, 125][v & 3] * (v >= 4 ? 2 : 1);
export const pedestalOf = (donated: number) => {
  let t = -1;
  for (const p of PEDESTALS) if (donated >= p.need) t = p.id;
  return t;
};
export const WING_LEVELS = [10, 60, 250, 900, 3000, 9000];
export const WING_NAMES = ["Closed", "I", "II", "III", "IV", "V", "VI"];
export interface Wing {
  id: number;
  name: string;
  family: number;
  color: string;
  bonus: string;
}
const WING_BONUS = [
  "+2% shards from everything", "+3% ore from drills", "+2% rare shape odds", "+3% melt value", "+2% variant odds", "+4% seed growth speed",
  "+3% mutation odds", "+2% Codex shard bonus", "+3% expedition loot", "+2% customer rewards", "+3% boulder damage",
];
export const WINGS: Wing[] = FAMILIES.map((f, i) => ({ id: i, name: `${f.name} wing`, family: f.id, color: f.color, bonus: WING_BONUS[i] }));
export const wingLevel = (points: number) => {
  let l = 0;
  for (const n of WING_LEVELS) if (points >= n) l++;
  return l;
};

// ---------- expeditions ----------
export interface Expedition {
  id: number;
  name: string;
  minutes: number;
  blurb: string;
}
export const EXPEDITIONS: Expedition[] = [
  { id: 0, name: "Quick survey", minutes: 30, blurb: "A short look around. Mostly ore." },
  { id: 1, name: "Deep dig", minutes: 120, blurb: "A proper expedition. Ore, geodes and seeds." },
  { id: 2, name: "Long haul", minutes: 480, blurb: "A full day underground. Best chance of something unique." },
];
export const CREW_MAX = 3;
export const crewCost = (n: number) => [0, 8000, 60000][n] ?? Infinity;

// ---------- boulders ----------
const HOME_BOULDERS = [
  { name: "Granite Boulder", color: "#8a8478" },
  { name: "Ironstone Boulder", color: "#a3483a" },
  { name: "Geode Boulder", color: "#4fa3a0" },
  { name: "Vein Boulder", color: "#7d7fd6" },
  { name: "Magma Boulder", color: "#ff7a3d" },
  { name: "Meteor Boulder", color: "#c9a8ff" },
];
const BOULDER_WORD = ["Boulder", "Ice Block", "Lava Bomb", "Reef Rock", "Cloud Rock", "Storm Stone", "Fallen Pillar", "Star Rock", "Scrap Heap", "Slag Ball", "Engine Block", "Core Chunk"][WORLD] ?? "Boulder";
export const BOULDERS = WD ? LAYERS.map((l) => ({ name: `${l.name.split(" ")[0]} ${BOULDER_WORD}`, color: l.color })) : HOME_BOULDERS;
export const boulderHp = (layer: number, beaten: number) => Math.round((1500 + layer * 2500) * Math.pow(1.08, Math.min(60, beaten)));

// ---------- seasons and weekly events ----------
const HOME_SEASONS = [
  { key: "winter", name: "Winter", layer: 1, color: "#a7d8ff", blurb: "Frost creeps into the Iron Gallery: its drills run 50% faster, and Frostbitten crystals can form." },
  { key: "spring", name: "Spring", layer: 0, color: "#ff9ad0", blurb: "Meltwater floods the Surface Quarry: its drills run 50% faster, and Bloom crystals can form." },
  { key: "summer", name: "Summer", layer: 4, color: "#ffd23a", blurb: "The Magma Chamber is at its hottest: its drills run 50% faster, and Sunkissed crystals can form." },
  { key: "autumn", name: "Autumn", layer: 2, color: "#e8903a", blurb: "Echo Caverns ring with falling water: its drills run 50% faster, and Harvest crystals can form." },
];
const SEASON_TEXT = ["The cold reaches the {L}", "Spring wakes the {L}", "Summer heat fills the {L}", "Autumn winds sweep the {L}"];
export const SEASONS = WD ? HOME_SEASONS.map((x, i) => ({ ...x, blurb: `${SEASON_TEXT[i].replace("{L}", LAYERS[x.layer].name)}: its drills run 50% faster, and ${MUT_LIST.find((m) => m.only === "season:" + x.key) ? WD.muts[MUT_LIST.findIndex((m) => m.only === "season:" + x.key)][0] : "seasonal"} crystals can form.` })) : HOME_SEASONS;
export const seasonOf = (t = Date.now()) => {
  const m = new Date(t).getMonth();
  return SEASONS[m === 11 || m <= 1 ? 0 : m <= 4 ? 1 : m <= 7 ? 2 : 3];
};
export interface WeekEvent {
  key: string;
  name: string;
  blurb: string;
}
/** Monday first. */
export const WEEK_EVENTS: WeekEvent[] = [
  { key: "newshards", name: "Discovery Monday", blurb: "New Codex entries give double shards." },
  { key: "mutation", name: "Mutation Tuesday", blurb: "Mutation odds are doubled." },
  { key: "ore", name: "Ore Rush Wednesday", blurb: "Taps and drills give double ore." },
  { key: "growth", name: "Greenhouse Thursday", blurb: "Seeds grow 50% faster." },
  { key: "variant", name: "Lucky Friday", blurb: "Silver, Gold and Rainbow odds are 50% better." },
  { key: "gold", name: "Golden Saturday", blurb: "Gold odds are doubled." },
  { key: "expedition", name: "Explorer Sunday", blurb: "Expeditions bring back double loot." },
];
export const weekdayIndex = (t = Date.now()) => (new Date(t).getDay() + 6) % 7;
export const eventOf = (t = Date.now()) => WEEK_EVENTS[weekdayIndex(t)];

// ---------- customers ----------
export const CUSTOMER_NAMES = [
  "Professor Alder", "Mrs Okafor", "Captain Vries", "Dr Lindqvist", "Old Tamsin", "Juniper", "Mr Haddad", "Lady Ashcombe", "Rook the jeweller",
  "Sister Imelda", "Kofi", "Baroness Szabo", "The twins", "Mx Rowan", "Father Brennan", "Yuki", "Agnes from the museum", "A quiet stranger",
];
export type OrderKind = "habit" | "tint" | "family" | "tier" | "variant" | "size" | "trace" | "mineral";
export const ORDER_SLOTS = 3;
export const ORDER_EVERY_MIN = 20;
export const REP_LEVELS = [0, 40, 150, 400, 1000, 2500, 6000];

// ---------- trading post ----------
/** Trade tokens one spare copy is worth, by rarity tier. */
export const TOKEN_IN = [1, 2, 5, 12, 30, 80];
/** Tokens a missing crystal costs, by rarity tier. */
export const TOKEN_OUT = [12, 25, 60, 150, 400, 1200];
export const SEED_TOKEN_COST = (tier: number) => [20, 45, 100, 220, 500, 1200][tier] ?? 1200;

// ---------- alchemy ----------
export const ALCHEMY_TIER_POINTS = [1, 2, 4, 8, 16, 32];

// ---------- prestige ----------
/** Embers earned for a Reforge: grows with the Codex and minerals found since the last one. */
export const embersFor = (codex: number, rank: number) => Math.floor(Math.sqrt(codex / 40) + Math.max(0, rank - 15) * 2);
export const REFORGE_RANK = 20;
export const PRESTIGE_BADGES = ["#a7b0bf", "#6fd39c", "#5aa9ff", "#b88aff", "#ffc451", "#ff6b93", "#7affc8", "#ffffff"];
export const emberBonus = (embers: number) => ({ shards: 1 + embers * 0.02, ore: 1 + embers * 0.02, variant: 1 + embers * 0.01, mut: 1 + embers * 0.01 });

// ---------- pets ----------
export const PET_MAX = 50;
export const petXpNeed = (lvl: number) => Math.round(40 * Math.pow(1.22, lvl));
export const petBonus = (lvl: number) => ({ shards: 1 + lvl * 0.005, mut: 1 + lvl * 0.004 });
export const PET_MOODS = ["Sleepy", "Content", "Curious", "Playful", "Radiant"];

// ---------- cosmetics ----------
export interface Cosmetic {
  id: string;
  kind: "accent" | "pedestal" | "frame";
  name: string;
  color: string;
  need: { ach?: number; codex?: number; prestige?: number; museum?: number /* museum mastery tier, 1 = Bronze */; challenge?: number };
}
export const COSMETICS: Cosmetic[] = [
  { id: "ac_violet", kind: "accent", name: "Amethyst", color: "#a99bff", need: {} },
  { id: "ac_teal", kind: "accent", name: "Seafoam", color: "#5fd4c0", need: { ach: 10 } },
  { id: "ac_rose", kind: "accent", name: "Rose quartz", color: "#f29ab8", need: { ach: 20 } },
  { id: "ac_amber", kind: "accent", name: "Amber", color: "#f2c55a", need: { ach: 35 } },
  { id: "ac_sky", kind: "accent", name: "Sky topaz", color: "#7ab8ff", need: { codex: 5000 } },
  { id: "ac_lime", kind: "accent", name: "Peridot", color: "#a8e06a", need: { museum: 6 } },
  { id: "ac_ruby", kind: "accent", name: "Ruby", color: "#ff6b7a", need: { prestige: 1 } },
  { id: "ac_pearl", kind: "accent", name: "Pearl", color: "#e8e4dc", need: { challenge: 3 } },
  { id: "pd_basalt", kind: "pedestal", name: "Basalt", color: "#3a4150", need: {} },
  { id: "pd_marble", kind: "pedestal", name: "Marble", color: "#d8d4cc", need: { ach: 15 } },
  { id: "pd_obsidian", kind: "pedestal", name: "Obsidian", color: "#16141c", need: { ach: 30 } },
  { id: "pd_brass", kind: "pedestal", name: "Brass", color: "#b08a4a", need: { museum: 3 } },
  { id: "pd_jade", kind: "pedestal", name: "Jade", color: "#3a8a6a", need: { codex: 10000 } },
  { id: "pd_glass", kind: "pedestal", name: "Glass", color: "#a8c8e8", need: { prestige: 2 } },
  { id: "fr_none", kind: "frame", name: "Plain", color: "#2a2f3c", need: {} },
  { id: "fr_silver", kind: "frame", name: "Silver", color: "#dfe6f0", need: { ach: 25 } },
  { id: "fr_gold", kind: "frame", name: "Gold", color: "#ffc451", need: { ach: 50 } },
  { id: "fr_aurora", kind: "frame", name: "Aurora", color: "#7affc8", need: { challenge: 1 } },
  { id: "fr_star", kind: "frame", name: "Starstone", color: "#c9a8ff", need: { prestige: 3 } },
];

// ---------- notebook ----------
export const LORE_STEPS = [1, 100, 500, 2000, 8000];
export const LORE_TITLES = ["First look", "Where it forms", "Under the lens", "Stories and uses", "Curator's note"];
const SYS_DESC: Record<string, string> = {
  cubic: "Its atoms sit in a perfectly even cubic lattice, which is why it loves right angles and eight-sided forms.",
  hexagonal: "A six-fold lattice gives it its hexagonal columns.",
  trigonal: "A three-fold lattice twists its faces into rhombs and sharp triangular points.",
  tetragonal: "Its lattice is stretched along one axis, so its crystals stand tall and square.",
  orthorhombic: "Three unequal axes at right angles give it flattened, brick-like forms.",
  monoclinic: "One tilted axis gives its crystals a leaning, slanted look.",
  triclinic: "No two axes are equal or square, so its crystals are wonderfully lopsided.",
  amorphous: "It has no lattice at all, and grows as smooth rounded masses.",
};
const LUSTRE_DESC: Record<string, string> = {
  vitreous: "a glassy shine", adamantine: "a fierce, diamond-like brilliance", metallic: "the shine of polished metal", pearly: "a soft pearly sheen",
  resinous: "a warm, resin-like glow", waxy: "a soft, waxy finish", silky: "a silky, fibrous shimmer", opalescent: "a milky play of colour",
};
const HOME_ORIGINS = [
  "in cooling granite, where slow-moving fluids leave it time to grow", "in hot springs, layer by patient layer", "in the walls of old volcanic vents",
  "where seawater dried away under a desert sun", "in pegmatite pockets beside ancient magma", "in cracks that opened as mountains rose",
  "deep underground under crushing pressure", "in the oxidised tops of metal ore bodies",
];
const WORLD_ORIGINS = [
  ["in meltwater that freezes again each night", "under the glacier, where ice grinds rock to flour", "in brine pockets that never quite freeze",
    "inside frozen springs, layer by layer", "where comet ice struck the snow", "in permafrost that has not thawed for a million years",
    "beneath crushing ice at the glacier's bed", "on cave walls lit by the aurora"],
  ["in cooling lava, minutes after it stops moving", "on the walls of fumaroles breathing sulfur", "in gas bubbles trapped in obsidian",
    "where lava meets the sea and shatters into glass", "in the roof of a lava tube as it drains", "deep in the magma heart, under fierce heat",
    "in ash beds baked hard by the next eruption", "in the caldera where the phoenix rock fell"],
  ["inside shells on the sea floor, layer by pearly layer", "around black smoker vents in water hot enough to melt lead", "in the cold mud of the trench floor",
    "on coral that died and turned to stone", "in rock pools left by the tide", "in the dark twilight zone where nothing photosynthesises",
    "in whale-fall bones resting on the abyss", "under pressure a thousand times the air above"],
];
const ORIGINS = WD ? WORLD_ORIGINS[WORLD - 1] : HOME_ORIGINS;
const STORIES = [
  "Miners once carried a piece for luck on their first day underground.", "Victorian collectors paid fortunes for clean specimens.",
  "It was ground into pigment for medieval manuscripts.", "Sailors believed it calmed storms.", "Old jewellers used it to test the hardness of other stones.",
  "Alchemists thought it held a trapped piece of starlight.", "It was traded along desert caravan routes for salt and spice.",
  "Some cultures placed it in tombs to guide the dead.",
];
/** One page of a mineral's notebook. Generated, but stable for each mineral. */
export function lorePage(m: Mineral, page: number): string {
  const h = hash32(m.id, "lore");
  const fam = FAMILIES[m.family];
  switch (page) {
    case 0: return `${m.name} (${m.formula}) belongs to the ${fam.name.toLowerCase()}. ${m.blurb} At ${m.hardness} on the Mohs scale it is ${m.hardness >= 7 ? "hard enough to scratch glass" : m.hardness >= 5 ? "about as hard as a steel knife" : "soft enough to scratch with a coin"}.`;
    case 1: return `In nature, ${m.name.toLowerCase()} forms ${ORIGINS[h % ORIGINS.length]}. ${SYS_DESC[m.system] ?? ""}`;
    case 2: return `Under a hand lens it shows ${LUSTRE_DESC[m.lustre] ?? "a fine lustre"}. It weighs ${m.sg} grams for every cubic centimetre, ${m.sg >= 4 ? "so a specimen feels surprisingly heavy in the hand" : m.sg <= 2.5 ? "so specimens feel light for their size" : "about what you'd expect for its size"}.`;
    case 3: return `${STORIES[(h >> 4) % STORIES.length]} Today it is ${m.family === 9 ? "prized by industry as much as by collectors" : m.family === 10 ? "found nowhere on Earth except your forge" : "loved most by collectors, who hunt for its rarer colours"}.`;
    default: return `You have now grown every one of its 8,000 forms. Your notes on ${m.name} are complete, and a copy has gone to the museum library. Few collectors ever finish a mineral. You have.`;
  }
}

// ---------- challenge ----------
export interface ChallengeDef {
  week: string;
  ores: number[]; // 4 ores
  targets: number[]; // crystal ids to collect
  minerals: number[];
  supply: number;
}
/** The same for every player in a given week. */
export function challengeFor(week: string): ChallengeDef {
  const h = hash32("challenge", week);
  // pick 4 non-starstone ores
  const pool = Array.from({ length: 15 }, (_, i) => i);
  const ores: number[] = [];
  let x = h;
  while (ores.length < 4) {
    x = hash32(x, ores.length);
    const o = pool.splice(x % pool.length, 1)[0];
    ores.push(o);
  }
  ores.sort((a, b) => a - b);
  return { week, ores, targets: [], minerals: [], supply: 120 };
}
export const CHALLENGE_SIZE = 24;
export const challengeMedal = (forges: number) => (forges <= 60 ? 3 : forges <= 90 ? 2 : forges <= 130 ? 1 : 0);
export const MEDALS = ["Finished", "Bronze", "Silver", "Gold"];

// ---------- music ----------
export const SCALES = { calm: [0, 2, 4, 7, 9], deep: [0, 3, 5, 7, 10] };

export const TINT_COUNT_BY_TRACE = TINTS.length / TRACES.length;
