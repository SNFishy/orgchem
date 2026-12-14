// The two new worlds' progression (Skyreach bridges and the Clockwork research tree) and the seven
// little collections. Pure data and maths only, so it can be imported anywhere without cycles.

// ---------- shared state ----------
export interface Ship { site: number; len: number; at: number }
export interface RealmState {
  /** bridge parts held */
  parts: Record<PartKey, number>;
  partsEarned: number;
  /** airships: one per slot, null when docked */
  ships: (Ship | null)[];
  voyages: number;
  voyageLog: [number, number, number, string][]; // time, site, length, summary
  /** Skyreach mines whose bridge is built */
  bridges: number[];
  insight: number;
  insightEarned: number;
  research: string[];
  /** collection key -> item index -> count found */
  coll: Record<string, Record<number, number>>;
  /** first time each collection item was found: "key:i" -> time */
  collFirst: Record<string, number>;
  /** equipped rune stones (rune item indexes) */
  runes: number[];
  /** bumped whenever bonuses change, so the bonus cache knows */
  bv: number;
}
export function newRealm(): RealmState {
  return { parts: { plank: 0, rope: 0, silk: 0, stone: 0 }, partsEarned: 0, ships: [null], voyages: 0, voyageLog: [], bridges: [], insight: 0, insightEarned: 0, research: [], coll: {}, collFirst: {}, runes: [], bv: 0 };
}
export function migrateRealm(r: Partial<RealmState> | undefined): RealmState {
  const n = newRealm();
  const o = { ...n, ...(r ?? {}) } as RealmState;
  o.parts = { ...n.parts, ...(r?.parts ?? {}) };
  if (!Array.isArray(o.ships) || !o.ships.length) o.ships = [null];
  for (const k of ["voyageLog", "bridges", "research", "runes"] as const) if (!Array.isArray(o[k])) (o as unknown as Record<string, unknown[]>)[k] = [];
  o.coll ??= {};
  o.collFirst ??= {};
  return o;
}

// ---------- Skyreach Isles: expeditions and bridges ----------
export type PartKey = "plank" | "rope" | "silk" | "stone";
export const PARTS: { key: PartKey; name: string; color: string; blurb: string }[] = [
  { key: "plank", name: "Cloudwood Planks", color: "#d8a868", blurb: "Light timber from trees that grow on the clouds." },
  { key: "rope", name: "Skyrope", color: "#e8d8a8", blurb: "Rope spun from wind-blown grass. It never frays." },
  { key: "silk", name: "Cloudsilk", color: "#e8f4ff", blurb: "Woven from thunderhead mist. Strong as steel." },
  { key: "stone", name: "Floatstone", color: "#a8b8ff", blurb: "A rock that wants to go up. Keeps bridges in the air." },
];
export interface SkySite { id: number; name: string; parts: PartKey[]; blurb: string; /** the Skyreach mine you must have open first (or 3 for Abyssal) */ after: number; extra?: string }
export const SKY_SITES: SkySite[] = [
  { id: 0, name: "The Lower Clouds", parts: ["plank", "rope"], after: 3, blurb: "Just above the Abyssal coast. Cloudwood groves and grassy wind-shelves.", extra: "feathers" },
  { id: 1, name: "Thunder Banks", parts: ["rope", "silk"], after: 4, blurb: "Rolling storm clouds east of Cloudtop. Full of silk mist.", extra: "feathers" },
  { id: 2, name: "The Sunken Docks", parts: ["plank", "stone"], after: 5, blurb: "The old sky harbour of the ruin builders, half fallen into the cloud sea.", extra: "runes" },
  { id: 3, name: "The Star Winds", parts: ["silk", "stone"], after: 6, blurb: "A high current that blows towards the stars.", extra: "meteorites" },
];
export const VOYAGES = [
  { id: 0, name: "Short hop", minutes: 15, mult: 1 },
  { id: 1, name: "Voyage", minutes: 60, mult: 3.5 },
  { id: 2, name: "Grand tour", minutes: 240, mult: 12 },
];
export const SHIP_MAX = 3;
export const shipCost = (n: number) => [0, 50_000, 500_000][n] ?? Infinity;
/** what each Skyreach mine's bridge costs */
export const BRIDGES: Record<number, { name: string; cost: Partial<Record<PartKey, number>>; blurb: string }> = {
  4: { name: "Cloudtop Bridge", cost: { plank: 30, rope: 15 }, blurb: "A rope bridge from the Abyssal cliffs up to the first island." },
  5: { name: "Stormspire Span", cost: { plank: 80, rope: 60, silk: 25 }, blurb: "A long span through the thunderheads, wrapped in cloudsilk." },
  6: { name: "Ruin Causeway", cost: { plank: 160, rope: 120, silk: 80, stone: 30 }, blurb: "Rebuilds the ancient causeway on floatstone pillars." },
  7: { name: "Starlight Stair", cost: { plank: 300, rope: 240, silk: 180, stone: 120 }, blurb: "A spiral stair to the highest island, nearly touching the stars." },
};

// ---------- Clockwork Depths: the research tree ----------
export type BonusKey = "ore" | "variant" | "shards" | "mut" | "growth" | "exp" | "insight" | "parts" | "boulder" | "melt";
export const BONUS_NAME: Record<BonusKey, string> = {
  ore: "ore", variant: "Silver, Gold and Rainbow luck", shards: "shards", mut: "mutation chance", growth: "seed growth speed",
  exp: "expedition loot", insight: "Insight", parts: "bridge parts", boulder: "boulder loot", melt: "melt returns",
};
export interface ResearchNode { id: string; name: string; cost: number; need: string[]; row: number; col: number; blurb: string; mine?: number; bonus?: [BonusKey, number][]; slot?: boolean; /** needs this mine open before it can be researched */ mineOpen?: number }
export const RESEARCH: ResearchNode[] = [
  { id: "gears", name: "Gear Theory", cost: 150, need: [], row: 0, col: 1, mineOpen: 7, blurb: "Work out how the buried machine city fits together." },
  { id: "gate8", name: "Foundry Gate", cost: 400, need: ["gears"], row: 1, col: 1, mine: 8, blurb: "Opens the Brass Foundry." },
  { id: "oil", name: "Oiled Drills", cost: 300, need: ["gears"], row: 1, col: 0, bonus: [["ore", 8]], blurb: "+8% ore in every mine." },
  { id: "lens", name: "Brass Lenses", cost: 600, need: ["gate8"], row: 2, col: 0, bonus: [["variant", 5]], blurb: "+5% Silver, Gold and Rainbow luck." },
  { id: "gate9", name: "Quicksilver Locks", cost: 1500, need: ["gate8"], row: 2, col: 1, mine: 9, blurb: "Opens the locks down to Quicksilver Lake." },
  { id: "valve", name: "Pressure Valves", cost: 800, need: ["gate8"], row: 2, col: 2, bonus: [["growth", 8]], blurb: "+8% seed growth speed." },
  { id: "rune1", name: "Rune Socket", cost: 1200, need: ["lens"], row: 3, col: 0, slot: true, blurb: "A second slot for rune stones." },
  { id: "gate10", name: "Engine Ignition", cost: 4000, need: ["gate9"], row: 3, col: 1, mine: 10, blurb: "Starts the Crystal Engine and opens it." },
  { id: "flask", name: "Mercury Flasks", cost: 2000, need: ["gate9"], row: 3, col: 2, bonus: [["mut", 8]], blurb: "+8% mutation chance." },
  { id: "think", name: "Thinking Engine", cost: 3000, need: ["gate10"], row: 4, col: 0, bonus: [["insight", 25]], blurb: "+25% Insight from discoveries." },
  { id: "gate11", name: "Core Descent", cost: 10_000, need: ["gate10"], row: 4, col: 1, mine: 11, blurb: "A lift down to the World Core." },
  { id: "dyn", name: "Dynamo Shards", cost: 5000, need: ["gate10"], row: 4, col: 2, bonus: [["shards", 10]], blurb: "+10% shards." },
  { id: "rune2", name: "Second Socket", cost: 8000, need: ["gate11", "rune1"], row: 5, col: 0, slot: true, blurb: "A third slot for rune stones." },
  { id: "heart", name: "Heart Resonance", cost: 20_000, need: ["gate11"], row: 5, col: 1, bonus: [["variant", 5], ["shards", 5], ["ore", 5]], blurb: "+5% luck, shards and ore." },
  { id: "drive", name: "Sky Engines", cost: 6000, need: ["gate11"], row: 5, col: 2, bonus: [["parts", 25], ["exp", 10]], blurb: "+25% bridge parts and +10% expedition loot." },
];
export const RESEARCH_BY_ID = Object.fromEntries(RESEARCH.map((n) => [n.id, n])) as Record<string, ResearchNode>;
export const INSIGHT = { newEntry: 1, newMineral: 10, newMutation: 5, newCollectible: 3 };

// ---------- collections ----------
export interface Collectible { name: string; rar: number; blurb: string }
export interface CollectionDef {
  key: string;
  name: string;
  one: string;
  color: string;
  /** where it drops, in words */
  from: string;
  blurb: string;
  /** owning 4, 8 and all 12 different ones gives these bonuses */
  bonus: BonusKey;
  tiers: [number, number, number];
  items: Collectible[];
  /** only drops in these mines (undefined = everywhere) */
  mines?: number[];
}
export const RAR = [
  { name: "Common", color: "#a7b0c0", w: 50 },
  { name: "Uncommon", color: "#6fd39c", w: 28 },
  { name: "Rare", color: "#5aa8ff", w: 14 },
  { name: "Epic", color: "#b98cff", w: 6 },
  { name: "Legendary", color: "#ffc451", w: 2 },
];
const I = (name: string, rar: number, blurb: string): Collectible => ({ name, rar, blurb });
export const COLLECTIONS: CollectionDef[] = [
  {
    key: "fossils", name: "Fossils", one: "fossil", color: "#c9a06a", from: "Mining ore by hand, in any mine.", bonus: "ore", tiers: [3, 6, 12],
    blurb: "Old life pressed into stone. Dig enough rock and you'll turn some up.",
    items: [
      I("Ammonite", 0, "A coiled sea shell, older than the dinosaurs."), I("Trilobite", 0, "A little armoured sea bug."), I("Fern Imprint", 0, "A perfect leaf print in shale."),
      I("Shark Tooth", 1, "Still sharp after millions of years."), I("Sea Lily", 1, "A crinoid stem, like a stack of coins."), I("Amber Mosquito", 1, "Trapped in golden resin."),
      I("Raptor Claw", 2, "A curved killing claw."), I("Petrified Wood", 2, "A log turned completely to agate."), I("Fossil Egg", 2, "Something never hatched."),
      I("Pterosaur Wing", 3, "A fragile wing bone from a flying reptile."), I("Opalised Shell", 3, "A shell replaced with rainbow opal."), I("Rex Skull", 4, "The head of the king. Very heavy."),
    ],
  },
  {
    key: "geodes", name: "Geodes", one: "geode", color: "#9b5cf0", from: "Forging, in any mine.", bonus: "variant", tiers: [2, 4, 8],
    blurb: "Plain round rocks that split open to show a cave of crystals inside.",
    items: [
      I("Quartz Nodule", 0, "Tiny clear points inside."), I("Banded Agate", 0, "Rings like a tree."), I("Calcite Pocket", 0, "Honey-coloured dogtooth crystals."),
      I("Amethyst Half", 1, "Purple all the way through."), I("Celestine Egg", 1, "Sky-blue crystals in a grey shell."), I("Thunder Egg", 1, "A star-shaped heart of agate."),
      I("Citrine Cave", 2, "Golden points, big as fingers."), I("Blue Lace Geode", 2, "Lacy pale blue bands."), I("Druzy Heart", 2, "Sparkles like sugar."),
      I("Amethyst Cathedral", 3, "Taller than you. Deep purple."), I("Rainbow Lattice", 3, "Every crystal a different colour."), I("Galaxy Geode", 4, "Dark blue with tiny star-like flecks."),
    ],
  },
  {
    key: "meteorites", name: "Meteorites", one: "meteorite", color: "#ff9a5a", from: "Silver, Gold and Rainbow finds, and Star Winds voyages.", bonus: "shards", tiers: [3, 6, 10],
    blurb: "Rocks that fell from space. Each one a piece of somewhere else.",
    items: [
      I("Stony Chondrite", 0, "Full of tiny melted beads."), I("Iron Lump", 0, "Heavy and rusty."), I("Tektite", 0, "Black glass splashed off an impact."),
      I("Fusion Crust", 1, "Burnt black on the way down."), I("Shooting Star", 1, "You saw this one fall."), I("Widmanstätten Slice", 1, "Cut and etched to show a crosshatch."),
      I("Pallasite", 2, "Iron with green olivine windows."), I("Moon Rock", 2, "Knocked off the moon."), I("Mars Rock", 2, "A little piece of the red planet."),
      I("Diamond Ureilite", 3, "Studded with space diamonds."), I("Comet Heart", 3, "Ice and dust from a comet's core."), I("Star Seed", 4, "Older than the sun itself."),
    ],
  },
  {
    key: "runes", name: "Rune Stones", one: "rune stone", color: "#ffd27a", from: "New Codex finds, Windworn Ruins, and Sunken Docks voyages.", bonus: "insight", tiers: [5, 10, 20],
    blurb: "Carved stones from the sky people. Equip them in rune slots for their own bonus.",
    items: [
      I("Rune of Stone", 0, "+10% ore while equipped."), I("Rune of Coin", 0, "+8% shards while equipped."), I("Rune of Growth", 0, "+12% seed growth while equipped."),
      I("Rune of Luck", 1, "+8% Silver, Gold and Rainbow luck while equipped."), I("Rune of Change", 1, "+12% mutation chance while equipped."), I("Rune of Wind", 1, "+30% bridge parts while equipped."),
      I("Rune of Thought", 2, "+30% Insight while equipped."), I("Rune of Roads", 2, "+20% expedition loot while equipped."), I("Rune of Fire", 2, "+15% melt returns while equipped."),
      I("Rune of Breaking", 3, "+30% boulder loot while equipped."), I("Rune of Fortune", 3, "+15% luck and +10% shards while equipped."), I("Rune of Worlds", 4, "+10% to ore, shards, luck and mutation while equipped."),
    ],
  },
  {
    key: "feathers", name: "Feathers", one: "feather", color: "#9fe3ff", from: "Skyreach voyages and mining in Skyreach mines.", bonus: "parts", tiers: [10, 20, 40], mines: [4, 5, 6, 7],
    blurb: "Feathers from the birds of the sky islands. Some are very rare.",
    items: [
      I("Sparrow Down", 0, "Soft and grey."), I("Gull Quill", 0, "Salt-white."), I("Swift Feather", 0, "Built for speed."),
      I("Kestrel Plume", 1, "Barred brown and gold."), I("Cloud Owl Feather", 1, "Silent in flight."), I("Storm Petrel Feather", 1, "Only seen in bad weather."),
      I("Skylark Gold", 2, "Shines in sunlight."), I("Thunderbird Quill", 2, "Crackles when you touch it."), I("Peacock Eye", 2, "Blue-green and staring."),
      I("Roc Pinion", 3, "As long as your arm."), I("Aurora Plume", 3, "Changes colour as you turn it."), I("Phoenix Feather", 4, "Warm to hold. Never burns out."),
    ],
  },
  {
    key: "clockwork", name: "Clockwork Parts", one: "clockwork part", color: "#e0b25a", from: "Forging and mining in Clockwork mines.", bonus: "insight", tiers: [10, 20, 40], mines: [8, 9, 10, 11],
    blurb: "Pieces of the machine city. Collect them all and you could build a clock.",
    items: [
      I("Brass Cog", 0, "Twelve teeth."), I("Copper Spring", 0, "Still springy."), I("Iron Rivet", 0, "Holds everything together."),
      I("Escapement", 1, "Makes the tick-tock."), I("Pocket Watch Face", 1, "Stopped at ten to two."), I("Glass Valve", 1, "A little vacuum tube."),
      I("Mercury Gauge", 2, "The needle wobbles."), I("Music Drum", 2, "Plays a tune when turned."), I("Tesla Coil", 2, "Hums softly."),
      I("Automaton Eye", 3, "It blinks."), I("Orrery Arm", 3, "Holds a tiny planet."), I("Perpetual Gear", 4, "It never stops turning."),
    ],
  },
  {
    key: "marbles", name: "Glass Marbles", one: "marble", color: "#6ad0ff", from: "Melting crystals, in any mine.", bonus: "mut", tiers: [3, 6, 12],
    blurb: "Melted crystal rolled into perfect little balls. Some have swirls inside.",
    items: [
      I("Clearie", 0, "Plain clear glass."), I("Cat's Eye", 0, "A coloured swirl down the middle."), I("Milky", 0, "Pale and cloudy."),
      I("Oxblood", 1, "Deep red streaks."), I("Corkscrew", 1, "Two colours twisted together."), I("Onionskin", 1, "Layers and layers of colour."),
      I("Lutz", 2, "Flecked with gold."), I("Sulphide", 2, "A tiny animal frozen inside."), I("Opaline", 2, "Glows under light."),
      I("Galaxy Swirl", 3, "Like looking at a nebula."), I("Mica Comet", 3, "Silver sparkles in a trail."), I("Prism Shooter", 4, "Splits light into rainbows."),
    ],
  },
];
export const COLL_BY_KEY = Object.fromEntries(COLLECTIONS.map((c) => [c.key, c])) as Record<string, CollectionDef>;
export const COLL_TOTAL = COLLECTIONS.reduce((a, c) => a + c.items.length, 0);
/** what each rune gives while equipped, by item index */
export const RUNE_BONUS: [BonusKey, number][][] = [
  [["ore", 10]], [["shards", 8]], [["growth", 12]],
  [["variant", 8]], [["mut", 12]], [["parts", 30]],
  [["insight", 30]], [["exp", 20]], [["melt", 15]],
  [["boulder", 30]], [["variant", 15], ["shards", 10]], [["ore", 10], ["shards", 10], ["variant", 10], ["mut", 10]],
];
export const uniqueIn = (r: RealmState, key: string) => Object.keys(r.coll[key] ?? {}).length;
export const countIn = (r: RealmState, key: string) => Object.values(r.coll[key] ?? {}).reduce((a, b) => a + b, 0);
/** how many of a collection's three bonus tiers are reached (4, 8 and 12 different items) */
export const collTier = (r: RealmState, key: string) => { const u = uniqueIn(r, key); return u >= 12 ? 3 : u >= 8 ? 2 : u >= 4 ? 1 : 0; };
export const runeSlots = (r: RealmState) => 1 + (r.research.includes("rune1") ? 1 : 0) + (r.research.includes("rune2") ? 1 : 0);

/** every percentage bonus from research, collections and runes, added up */
export function realmBonus(r: RealmState): Record<BonusKey, number> {
  const b: Record<BonusKey, number> = { ore: 0, variant: 0, shards: 0, mut: 0, growth: 0, exp: 0, insight: 0, parts: 0, boulder: 0, melt: 0 };
  for (const id of r.research) for (const [k, v] of RESEARCH_BY_ID[id]?.bonus ?? []) b[k] += v;
  for (const c of COLLECTIONS) { const t = collTier(r, c.key); if (t) b[c.bonus] += c.tiers[t - 1]; }
  for (const i of r.runes) if ((r.coll.runes?.[i] ?? 0) > 0) for (const [k, v] of RUNE_BONUS[i] ?? []) b[k] += v;
  return b;
}
export const mulOf = (r: RealmState | undefined, k: BonusKey) => (r ? 1 + realmBonus(r)[k] / 100 : 1);
