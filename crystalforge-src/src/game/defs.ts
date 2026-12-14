// Game definitions: upgrades, items, ranks and titles, daily rewards, collection sets, achievements,
// commission templates and the daily market.
import {
  CODEX_SIZE, COLOURS, WORLD, crystal, homeSlot, FAMILIES, HABITS, LAYERS, MINERALS, ORES, TINTS, TRACES, VARIANTS, crystalId, decode, mineralsOf, tintOf,
} from "../gen/catalog";
import { Rng, hash32 } from "../gen/rng";
import { SEEDS } from "./extras-data";

// ---------- upgrades ----------
export type UpId = "crucible" | "bellows" | "attune" | "resonator" | "hammer" | "cart" | "polish" | "kiln" | "assay";
export interface Upgrade {
  id: UpId;
  name: string;
  icon: string;
  max: number;
  base: number;
  growth: number;
  rank: number;
  blurb: string;
  effect: (lvl: number) => string;
}
/** Crystals per forge at each Crucible level: the first ten levels, then big crucibles up to 2,000. */
export const BATCH = [1, 2, 3, 5, 8, 12, 16, 20, 25, 30, 40, 60, 80, 100, 150, 200, 300, 400, 500, 650, 800, 1000, 1250, 1500, 1750, 2000];
export const UPGRADES: Upgrade[] = [
  { id: "crucible", name: "Crucible", icon: "crucible", max: BATCH.length - 1, base: 120, growth: 2.3, rank: 1, blurb: "A bigger crucible grows more crystals in each forge.", effect: (l) => `Up to ${BATCH[l].toLocaleString("en-GB")} crystal${BATCH[l] === 1 ? "" : "s"} per forge` },
  { id: "bellows", name: "Bellows", icon: "bellows", max: 6, base: 200, growth: 3.2, rank: 2, blurb: "Hotter fires. Opens Hot and Blazing heats, then widens the temper zone.", effect: (l) => (l === 0 ? "Cool and Warm" : l === 1 ? "Opens Hot" : l === 2 ? "Opens Blazing" : `Temper zone +${(l - 2) * 8}%`) },
  { id: "attune", name: "Attunement", icon: "attune", max: 15, base: 300, growth: 1.75, rank: 3, blurb: "Tunes the forge towards rarer shapes and colours.", effect: (l) => `+${l * 12}% rare shape and colour odds` },
  { id: "resonator", name: "Resonator", icon: "resonator", max: 15, base: 500, growth: 1.8, rank: 4, blurb: "Rings at the frequency of precious metals. Better Silver, Gold and Rainbow odds.", effect: (l) => `+${l * 10}% variant odds` },
  { id: "hammer", name: "Rock Hammer", icon: "hammer", max: 20, base: 60, growth: 1.6, rank: 1, blurb: "More ore from every tap in the mine.", effect: (l) => `${tapPower(l)} ore per tap` },
  { id: "cart", name: "Ore Carts", icon: "cart", max: 15, base: 150, growth: 1.9, rank: 2, blurb: "Store more ore, and let the drills run longer while you are away.", effect: (l) => `${fmtK(oreCap(l))} ore storage, ${offlineHours(l)}h offline` },
  { id: "polish", name: "Polishing Wheel", icon: "polish", max: 10, base: 400, growth: 1.9, rank: 5, blurb: "Melting spare copies returns more shards.", effect: (l) => `+${l * 15}% melt value` },
  { id: "kiln", name: "Auto-Kiln", icon: "kiln", max: 10, base: 2500, growth: 2.1, rank: 6, blurb: "Repeats your last recipe on its own, even while you are away.", effect: (l) => (l ? `One forge every ${kilnSeconds(l)}s` : "Not built") },
  { id: "assay", name: "Assay Lab", icon: "assay", max: 3, base: 1500, growth: 6, rank: 4, blurb: "Reveals what an untried ore pair will make.", effect: (l) => ["No hints", "Shows the family of untried pairs", "Names the mineral before you forge", "Also shows exact odds for every crystal"][l] },
];
export const UP_BY_ID = Object.fromEntries(UPGRADES.map((u) => [u.id, u])) as Record<UpId, Upgrade>;
export const upgradeCost = (id: UpId, lvl: number) => {
  const u = UP_BY_ID[id];
  if (lvl >= u.max) return null;
  // the big crucibles (past 40 a forge) climb more gently, or the last levels would cost billions
  if (id === "crucible" && lvl >= 10) return Math.round((u.base * Math.pow(u.growth, 9) * Math.pow(1.6, lvl - 9)) / 1000) * 1000;
  return Math.round((u.base * Math.pow(u.growth, lvl)) / 5) * 5;
};
export const tapPower = (lvl: number) => 3 + lvl * 2 + Math.floor(lvl * lvl * 0.25);
export const oreCap = (lvl: number) => Math.round(400 * Math.pow(1.55, lvl) / 50) * 50;
export const offlineHours = (lvl: number) => 4 + lvl * 2;
export const kilnSeconds = (lvl: number) => (lvl ? Math.max(6, Math.round(60 * Math.pow(0.78, lvl - 1))) : 0);
export const heatsOpen = (bellows: number) => (bellows >= 2 ? 4 : bellows >= 1 ? 3 : 2);
export const temperZone = (bellows: number) => 1 + Math.max(0, bellows - 2) * 0.08;
export function fmtK(n: number) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}k`;
  return Math.round(n).toLocaleString();
}

// ---------- mine drills ----------
export const DRILL_MAX = 25;
/** ore per minute for each ore of a layer at this drill level */
export const drillRate = (lvl: number) => (lvl ? 3 * lvl * Math.pow(1.12, lvl) : 0);
export const drillCost = (layer: number, lvl: number) => (lvl >= DRILL_MAX ? null : Math.round((30 * Math.pow(1.55, lvl) * Math.pow(layer + 1, 2.2)) / 5) * 5);
export const layerOres = (layer: number) => ORES.filter((o) => o.layer === layer);
export const layerTraces = (layer: number) => TRACES.filter((t) => t.layer === layer && t.id > 0);

// ---------- items ----------
export type ItemKind = "geode" | "boost" | "tool" | "trace" | "potion";
export interface Item {
  id: string;
  name: string;
  icon: string;
  kind: ItemKind;
  color: string;
  blurb: string;
  forges?: number; // boosts: forges they last
}
export const ITEMS: Item[] = [
  { id: "g_rough", name: "Rough Geode", icon: "geode", kind: "geode", color: "#a7b0bf", blurb: "Crack it open for crystals, ore and the odd surprise." },
  { id: "g_fine", name: "Fine Geode", icon: "geode", kind: "geode", color: "#5aa9ff", blurb: "Heavier, with better crystals and better variant odds." },
  { id: "g_royal", name: "Royal Geode", icon: "geode", kind: "geode", color: "#ffc451", blurb: "A rare geode that always holds something special." },
  { id: "b_lucky", name: "Lucky Charm", icon: "clover", kind: "boost", color: "#6fd39c", forges: 25, blurb: "Doubles Silver, Gold and Rainbow odds for 25 forges." },
  { id: "b_heat", name: "Dragon Coal", icon: "flame", kind: "boost", color: "#ff8a4a", forges: 25, blurb: "Burns hotter: much better rare-shape and colour odds for 25 forges." },
  { id: "b_twin", name: "Twin Flame", icon: "hourglass", kind: "boost", color: "#b88aff", forges: 20, blurb: "Every forge grows one extra crystal for 20 forges." },
  { id: "b_drill", name: "Overdrive Oil", icon: "fuel", kind: "boost", color: "#ffc451", forges: 0, blurb: "All drills run at triple speed for 30 minutes." },
  { id: "t_mould", name: "Shape Mould", icon: "mould", kind: "tool", color: "#a7d8ff", blurb: "Pick a shape. Your next forge grows only that shape." },
  { id: "t_lens", name: "Colour Lens", icon: "lens", kind: "tool", color: "#ff9ad0", blurb: "Pick a colour from the trace you use. Your next forge grows only that colour." },
  { id: "t_radar", name: "Crystal Radar", icon: "radar", kind: "tool", color: "#7affc8", blurb: "Scans your Codex and shows the missing crystals you're most likely to grow, with the recipe and heat." },
  { id: "t_star", name: "Starshine", icon: "sparkle", kind: "tool", color: "#fff2b0", blurb: "Makes one copy of any crystal Shiny." },
];

// ---------- potions ----------
export type PotionKind = "silver" | "gold" | "rainbow" | "shiny" | "mutation" | "luck" | "shape" | "colour" | "dye";
export interface PotionDef {
  kind: PotionKind;
  name: string;
  color: string;
  /** what it boosts, for the label */
  what: string;
  /** what brewing it uses */
  needs: string;
  /** copies (or specimens) needed for Minor, Strong, Grand */
  count: [number, number, number];
  /** shard cost factor */
  cost: number;
}
export const POTIONS: PotionDef[] = [
  { kind: "silver", name: "Silver Draught", color: "#cfd8e6", what: "Silver odds", needs: "Silver copies", count: [3, 8, 20], cost: 1 },
  { kind: "gold", name: "Gold Draught", color: "#ffc451", what: "Gold odds", needs: "Gold copies", count: [2, 5, 12], cost: 1.5 },
  { kind: "rainbow", name: "Prism Draught", color: "#ff7ad9", what: "Rainbow odds", needs: "Rainbow copies", count: [1, 3, 6], cost: 2.5 },
  { kind: "shiny", name: "Glimmer Tonic", color: "#fff2b0", what: "Shiny odds", needs: "Shiny copies", count: [1, 3, 6], cost: 2.5 },
  { kind: "mutation", name: "Wild Elixir", color: "#7affc8", what: "Mutation odds", needs: "mutated specimens", count: [1, 3, 8], cost: 2 },
  { kind: "luck", name: "Fortune Brew", color: "#6fd39c", what: "Silver, Gold and Rainbow odds", needs: "Rare-or-better copies", count: [10, 30, 80], cost: 2 },
  { kind: "shape", name: "Shaper's Oil", color: "#a7d8ff", what: "rare-shape odds", needs: "copies in rare shapes", count: [8, 20, 50], cost: 1 },
  { kind: "colour", name: "Dyer's Tincture", color: "#ff9ad0", what: "rare-colour and tone odds", needs: "copies in rare colours", count: [8, 20, 50], cost: 1 },
  { kind: "dye", name: "Colour Dye", color: "#ff5fae", what: "one colour you pick", needs: "Normal copies", count: [10, 25, 60], cost: 1.5 },
];
/** Colour Dye: chance each forged crystal comes out in your chosen colour (Minor, Strong, Grand). */
export const DYE_CHANCE = [0.15, 0.3, 0.5];
export const POTION_BY_KIND = Object.fromEntries(POTIONS.map((p) => [p.kind, p])) as Record<PotionKind, PotionDef>;
/** Minor, Strong, Grand. `mult` multiplies the odds; `k` is the rare-shape/colour heat factor; `forges` is how long it lasts. */
export const STRENGTHS = [
  { name: "Minor", mult: 1.5, k: 1.15, forges: 15, shards: 600 },
  { name: "Strong", mult: 2, k: 1.3, forges: 25, shards: 4000 },
  { name: "Grand", mult: 3, k: 1.5, forges: 40, shards: 20000 },
];
export const potionId = (kind: PotionKind, lvl: number) => `p_${kind}_${lvl}`;
export const parsePotion = (id: string): { kind: PotionKind; lvl: number } | null => {
  const m = /^p_([a-z]+)_([012])$/.exec(id);
  return m && POTION_BY_KIND[m[1] as PotionKind] ? { kind: m[1] as PotionKind, lvl: +m[2] } : null;
};
for (const p of POTIONS) {
  STRENGTHS.forEach((st, lvl) => {
    const eff = p.kind === "dye" ? `a ${Math.round(DYE_CHANCE[lvl] * 100)}% chance each crystal comes out in a colour you pick` : p.kind === "shape" || p.kind === "colour" ? `much better ${p.what}` : `${p.what} ×${st.mult}`;
    ITEMS.push({ id: potionId(p.kind, lvl), name: `${st.name} ${p.name}`, icon: lvl === 0 ? "potion" : `potion-${lvl + 1}`, kind: "potion", color: p.color, forges: st.forges, blurb: `Drink for ${eff} for ${st.forges} forges.` });
  });
}
export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i])) as Record<string, Item>;
export const GEODE_PRICE: Record<string, number> = { g_rough: 400, g_fine: 2500, g_royal: 15000 };
export const GEODE_RANK: Record<string, number> = { g_rough: 1, g_fine: 5, g_royal: 10 };

// ---------- ranks & titles ----------
export const XP = { crystal: 1, newEntry: 6, newMineral: 60, tier: [0, 2, 6, 15, 40, 120], variant: [0, 10, 40, 150, 30, 100, 300, 1000], fuse: 20, commission: 50, set: 80 };
export function rankOf(xp: number) {
  let rank = 1, need = 120, rest = xp;
  while (rest >= need && rank < 200) {
    rest -= need;
    rank++;
    need = Math.round(120 * Math.pow(rank, 1.55));
  }
  return { rank, into: rest, need };
}
export function rankReward(rank: number): { shards: number; items: Record<string, number> } {
  const items: Record<string, number> = {};
  if (rank % 5 === 0) items.g_fine = 1;
  else items.g_rough = 1;
  if (rank % 10 === 0) items.g_royal = 1;
  if (rank % 3 === 0) items.b_lucky = 1;
  if (rank % 4 === 0) items.t_mould = 1;
  if (rank % 7 === 0) items.t_star = 1;
  if (rank % 6 === 0) items[potionId(POTIONS[(rank / 6) % POTIONS.length].kind, rank >= 60 ? 2 : rank >= 24 ? 1 : 0)] = 1;
  return { shards: Math.round(60 * Math.pow(rank, 1.5)), items };
}
export interface Title {
  id: string;
  name: string;
  how: string;
  test: (c: TitleCtx) => boolean;
}
export interface TitleCtx {
  rank: number;
  codex: number;
  minerals: number;
  shiny: number;
  mythic: number;
  sets: number;
  rainbow: number;
}
export const TITLES: Title[] = [
  { id: "apprentice", name: "Apprentice", how: "Start the game", test: () => true },
  { id: "rockhound", name: "Rockhound", how: "Reach rank 3", test: (c) => c.rank >= 3 },
  { id: "smith", name: "Crystal Smith", how: "Reach rank 8", test: (c) => c.rank >= 8 },
  { id: "gemwright", name: "Gemwright", how: "Reach rank 15", test: (c) => c.rank >= 15 },
  { id: "master", name: "Forge Master", how: "Reach rank 25", test: (c) => c.rank >= 25 },
  { id: "grand", name: "Grand Artificer", how: "Reach rank 40", test: (c) => c.rank >= 40 },
  { id: "curator", name: "Curator", how: "Collect 1,000 crystals", test: (c) => c.codex >= 1000 },
  { id: "archivist", name: "Archivist", how: "Collect 10,000 crystals", test: (c) => c.codex >= 10000 },
  { id: "omniscient", name: "Keeper of All Things", how: "Collect all 100,000 crystals", test: (c) => c.codex >= CODEX_SIZE },
  { id: "mineralogist", name: "Mineralogist", how: "Discover 60 minerals", test: (c) => c.minerals >= 60 },
  { id: "alchemist", name: "Alchemist", how: "Discover all 125 minerals", test: (c) => c.minerals >= MINERALS.length },
  { id: "shiny", name: "Glimmer Hunter", how: "Find 10 shiny crystals", test: (c) => c.shiny >= 10 },
  { id: "prism", name: "Prism Keeper", how: "Own 5 Rainbow crystals", test: (c) => c.rainbow >= 5 },
  { id: "mythic", name: "Mythmaker", how: "Collect 10 Mythic crystals", test: (c) => c.mythic >= 10 },
  { id: "setter", name: "Set Collector", how: "Complete 25 sets", test: (c) => c.sets >= 25 },
];

// ---------- daily ----------
export const DAILY: { label: string; shards?: number; items?: Record<string, number> }[] = [
  { label: "150 shards", shards: 150 },
  { label: "Rough Geode", items: { g_rough: 1 } },
  { label: "Lucky Charm", items: { b_lucky: 1 } },
  { label: "400 shards", shards: 400 },
  { label: "Shape Mould + Lens", items: { t_mould: 1, t_lens: 1 } },
  { label: "Fine Geode", items: { g_fine: 1 } },
  { label: "Royal Geode", items: { g_royal: 1, t_star: 1 } },
];

// ---------- collection sets ----------
export interface SetDef {
  id: string;
  name: string;
  group: string;
  blurb: string;
  /** crystal ids that count, or a predicate on the owned map */
  need: number;
  ids?: number[];
  test?: (own: Record<number, number>) => number; // returns progress
  reward: { shards: number; items?: Record<string, number> };
}
// Curated sets name mine-0 slots; every other mine has a twin in the same slot.
const H = (kind: string) => homeSlot.habit(kind);
/** A base colour (0..39) by its mine-0 name. */
const Tn = (name: string) => homeSlot.colour(name);
const M = (name: string) => homeSlot.mineral(name);
const cid = (m: string, h: string, t: string) => crystalId(M(m), H(h), tintOf(Tn(t), 0));

/** What the collection holds, indexed once per change so set checks never scan all 2,000,000 crystals. */
interface OwnIndex {
  mh: Map<number, Set<number>>; // mineral -> habits
  cm: Map<number, Set<number>>; // colour -> minerals
  hm: Map<number, Set<number>>; // habit -> minerals
  mc: Map<number, Set<number>>; // mineral -> colours
  mineral: Set<number>;
  mhAny: Set<number>; // mineral*1000 + habit
}
let idxCache: { own: Record<number, number>; n: number; idx: OwnIndex } | null = null;
// While pinned (checking every set in one go), the index is trusted without recounting the collection each time.
let pinned: Record<number, number> | null = null;
/** Pin the index for a batch of set checks. `verify` recounts the collection first; leave it off right after ownIndexAdd. */
export function pinOwnIndex(own: Record<number, number>, verify = true) {
  pinned = null;
  if (verify || idxCache?.own !== own) ownIndex(own);
  pinned = own;
}
export function unpinOwnIndex() { pinned = null; }
/** One more crystal owned: update the cached index instead of rebuilding it. */
export function ownIndexAdd(own: Record<number, number>, id: number) {
  if (!idxCache || idxCache.own !== own) return;
  const idx = idxCache.idx, { m, h, t } = decode(id), c = Math.floor(t / 5);
  const add = (mp: Map<number, Set<number>>, k: number, v: number) => { let x = mp.get(k); if (!x) mp.set(k, (x = new Set())); x.add(v); };
  add(idx.mh, m, h); add(idx.cm, c, m); add(idx.hm, h, m); add(idx.mc, m, c);
  idx.mineral.add(m); idx.mhAny.add(m * 1000 + h);
  idxCache.n++;
}
function ownIndex(own: Record<number, number>): OwnIndex {
  if (pinned === own && idxCache?.own === own) return idxCache.idx;
  const keys = Object.keys(own);
  if (idxCache && idxCache.own === own && idxCache.n === keys.length) return idxCache.idx;
  const idx: OwnIndex = { mh: new Map(), cm: new Map(), hm: new Map(), mc: new Map(), mineral: new Set(), mhAny: new Set() };
  const add = (m: Map<number, Set<number>>, k: number, v: number) => { let x = m.get(k); if (!x) m.set(k, (x = new Set())); x.add(v); };
  for (const k of keys) {
    if (!own[+k]) continue;
    const { m, h, t } = decode(+k);
    const c = Math.floor(t / 5);
    add(idx.mh, m, h); add(idx.cm, c, m); add(idx.hm, h, m); add(idx.mc, m, c);
    idx.mineral.add(m);
    idx.mhAny.add(m * 1000 + h);
  }
  idxCache = { own, n: keys.length, idx };
  return idx;
}
const sz = (m: Map<number, Set<number>>, k: number) => m.get(k)?.size ?? 0;

const tierShards = (k: number) => Math.round(150 * Math.pow(k, 1.4));
const WORLD_SET_NAMES = [
  ["The Frozen Four", "Winter Calendar", "Aurora Lights", "Ice Cubes", "Comet-born", "Cold Steel", "Seven Frosts", "Ice Regalia", "Under the Ice", "The Aurora Family"],
  ["The Fire Four", "Volcano Calendar", "Lava Light", "Cinder Cubes", "Phoenix-born", "Molten Metal", "Seven Flames", "Fire Regalia", "Under the Magma", "The Ember Family"],
  ["The Pearl Four", "Tide Calendar", "Deep Glow", "Coral Cubes", "Leviathan-born", "Sunken Metal", "Seven Seas", "Sea Regalia", "Under the Trench", "The Reef Family"],
  ["The Meadow Four", "Sky Calendar", "Sunbeam Light", "Cloud Cubes", "Kite-born", "Wind Metal", "Seven Breezes", "Sky Regalia", "Under the Clouds", "The Meadow Family"],
  ["The Storm Four", "Thunder Calendar", "Lightning Glow", "Thunder Cubes", "Bolt-born", "Charged Metal", "Seven Storms", "Storm Regalia", "Under the Thunderhead", "The Spire Family"],
  ["The Temple Four", "Glyph Calendar", "Lantern Light", "Brick Cubes", "Oracle-born", "Ancient Metal", "Seven Glyphs", "Temple Regalia", "Under the Ruins", "The Lost Family"],
  ["The Star Four", "Constellation Calendar", "Starlight", "Comet Cubes", "Nova-born", "Meteor Metal", "Seven Stars", "Star Regalia", "Under the Sky", "The Starry Family"],
  ["The Brass Four", "Factory Calendar", "Furnace Glow", "Gear Cubes", "Forge-born", "Rivet Metal", "Seven Gears", "Brass Regalia", "Under the Foundry", "The Cog Family"],
  ["The Silver Four", "Lake Calendar", "Mirror Light", "Bead Cubes", "Droplet-born", "Liquid Metal", "Seven Mirrors", "Quicksilver Regalia", "Under the Lake", "The Mirror Family"],
  ["The Engine Four", "Piston Calendar", "Resonant Glow", "Circuit Cubes", "Spark-born", "Wired Metal", "Seven Pistons", "Engine Regalia", "Under the Machines", "The Dynamo Family"],
  ["The Core Four", "Heartbeat Calendar", "Core Light", "Magma Cubes", "Heart-born", "Iron Heart Metal", "Seven Cores", "Core Regalia", "Under Everything", "The Heart Family"],
];
export const SETS: SetDef[] = [
  ...MINERALS.map<SetDef>((m) => ({
    id: `shape.${m.id}`, name: `${m.name}: every shape`, group: "Mineral shapes", need: HABITS.length,
    blurb: `Grow ${m.name} in all ${HABITS.length} shapes, in any colour.`,
    test: (own) => sz(ownIndex(own).mh, m.id),
    reward: { shards: tierShards(2 + m.rar), items: (m.rar >= 3 ? { g_fine: 1 } : { g_rough: 1 }) as Record<string, number> },
  })),
  ...COLOURS.map<SetDef>((t) => ({
    id: `tint.${t.id}`, name: `${t.name} palette`, group: "Colour palettes", need: 25,
    blurb: `Own ${t.name} crystals (any tone) of 25 different minerals.`,
    test: (own) => sz(ownIndex(own).cm, t.id),
    reward: { shards: tierShards(3 + t.rar), items: { t_lens: 1 } },
  })),
  ...HABITS.map<SetDef>((h) => ({
    id: `habit.${h.id}`, name: `${h.name} gallery`, group: "Shape galleries", need: 30,
    blurb: `Own ${h.name.toLowerCase()} crystals of 30 different minerals.`,
    test: (own) => sz(ownIndex(own).hm, h.id),
    reward: { shards: tierShards(3 + h.rar), items: { t_mould: 1 } },
  })),
  ...FAMILIES.map<SetDef>((f) => ({
    id: `family.${f.id}`, name: f.name, group: "Mineral families", need: mineralsOf(f.id).length,
    blurb: `Discover every mineral in the ${f.name.toLowerCase()} family, at both pressures.`,
    test: (own) => mineralsOf(f.id).filter((m) => ownIndex(own).mineral.has(m.id)).length,
    reward: { shards: tierShards(5), items: (f.id === 10 ? { g_royal: 1 } : { g_fine: 1 }) as Record<string, number> },
  })),
  ...TRACES.map<SetDef>((tr) => ({
    id: `trace.${tr.id}`, name: `${tr.name} spectrum`, group: "Trace spectrums", need: 5,
    blurb: `Grow all five ${tr.name.toLowerCase()} colours in a single mineral.`,
    test: (own) => {
      let best = 0;
      for (const cs of ownIndex(own).mc.values()) {
        let n = 0;
        for (let k = 0; k < 5; k++) if (cs.has(tr.id * 5 + k)) n++;
        best = Math.max(best, n);
      }
      return best;
    },
    reward: { shards: tierShards(4), items: { b_heat: 1 } },
  })),
  // curated
  ...([
    ["precious", "The Precious Four", "The four classic precious stones.", [cid("Diamond", "octa", "Clear"), cid("Corundum", "prism", "Ruby"), cid("Corundum", "prism", "Sapphire"), cid("Beryl", "prism", "Emerald")], 8],
    ["birthstones", "Birthstones", "A gem for every month of the year.", [
      cid("Almandine", "dodeca", "Crimson"), cid("Quartz", "cluster", "Amethyst"), cid("Beryl", "prism", "Azure"), cid("Diamond", "octa", "Clear"),
      cid("Beryl", "prism", "Emerald"), cid("Moonstone", "tablet", "Milky"), cid("Corundum", "tablet", "Ruby"), cid("Olivine", "prism", "Lime"),
      cid("Corundum", "double", "Sapphire"), cid("Opal", "botryoid", "Aurora"), cid("Topaz", "prism", "Amber"), cid("Turquoise", "botryoid", "Turquoise"),
    ], 9],
    ["glow", "Glow in the Dark", "One of each Aether colour, in any minerals.", COLOURS.filter((t) => t.trace === 7).map((t) => t.id), 9, "tints"],
    ["cubes", "Perfect Cubes", "Cubes of halite, pyrite, fluorite, galena and diamond.", ["Halite", "Pyrite", "Fluorite", "Galena", "Diamond"].map((m) => M(m) * 1000 + H("cube")), 6, "mineral-habit-any"],
    ["fusions", "Starborn", "Every fusion mineral, in any shape or colour.", MINERALS.filter((m) => m.family === 10 && !m.deep).map((m) => m.id), 10, "minerals"],
    ["metals", "Heavy Metal", "Six metallic minerals in any form.", ["Pyrite", "Galena", "Haematite", "Bismuth", "Platinum", "Osmiridium"].map(M), 7, "minerals"],
    ["rainbow7", "Seven Colours", "Crimson, Amber, Citrine, Lime, Azure, Indigo and Violet in a single mineral.", ["Crimson", "Amber", "Citrine", "Lime", "Azure", "Indigo", "Violet"].map(Tn), 8, "rainbow"],
    ["crowns", "Royal Regalia", "Crowns and sceptres of Corundum, Beryl and Diamond.", ["Corundum", "Beryl", "Diamond"].flatMap((m) => [H("crown"), H("sceptre")].map((h) => ({ m: M(m), h }))).map((x) => x.m * 1000 + x.h), 10, "mineral-habit-any"],
    ["deepfour", "Under Pressure", "Four deep-press sisters: Malachite, Azurite, Tanzanite and Native Gold.", ["Malachite", "Azurite", "Tanzanite", "Native Gold"].map(M), 8, "minerals"],
    ["beryls", "The Beryl Family", "Beryl, Aquamarine, Morganite, Heliodor and Goshenite.", ["Beryl", "Aquamarine", "Morganite", "Heliodor", "Goshenite"].map(M), 9, "minerals"],
  ] as [string, string, string, number[], number, string?][]).map<SetDef>(([id, name, blurb, ids, k, mode], i) => ({
    id: `c.${id}`, name: WORLD ? WORLD_SET_NAMES[WORLD - 1][i] : name, group: "Showpieces", blurb: WORLD ? worldSetBlurb(ids, mode) : blurb, need: ids.length,
    ids: mode ? undefined : ids,
    test: mode ? curatedTest(ids, mode) : undefined,
    reward: { shards: tierShards(k), items: (k >= 9 ? { g_royal: 1 } : { g_fine: 1 }) as Record<string, number> },
  })),
];
function worldSetBlurb(ids: number[], mode?: string): string {
  const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}` : xs[0]);
  const uniq = (xs: string[]) => [...new Set(xs)];
  if (!mode) return `Collect ${list(uniq(ids.map((id) => crystal(id).name)).slice(0, 4))}${ids.length > 4 ? " and more" : ""}.`;
  if (mode === "tints") return `One of each ${TRACES[7].name} colour, in any minerals.`;
  if (mode === "minerals") return `${list(uniq(ids.map((m) => MINERALS[m].name)))}, in any form.`;
  if (mode === "rainbow") return `${list(ids.map((c) => COLOURS[c].name))} in a single mineral.`;
  if (mode === "mineral-habit-any") return `${list(uniq(ids.map((x) => `${MINERALS[Math.floor(x / 1000)].name} ${HABITS[x % 1000].name}`)).slice(0, 4))}${ids.length > 4 ? " and more" : ""}.`;
  return "";
}
function curatedTest(ids: number[], mode: string): (own: Record<number, number>) => number {
  if (mode === "tints") return (own) => ids.filter((c) => sz(ownIndex(own).cm, c) > 0).length;
  if (mode === "minerals") return (own) => ids.filter((m) => ownIndex(own).mineral.has(m)).length;
  if (mode === "mineral-habit-any") return (own) => ids.filter((x) => ownIndex(own).mhAny.has(x)).length;
  if (mode === "rainbow") return (own) => {
    let best = 0;
    for (const cs of ownIndex(own).mc.values()) best = Math.max(best, ids.filter((c) => cs.has(c)).length);
    return best;
  };
  return () => 0;
}
export function setProgress(def: SetDef, own: Record<number, number>): number {
  if (def.ids) return def.ids.filter((id) => own[id]).length;
  return Math.min(def.need, def.test ? def.test(own) : 0);
}
export const SET_GROUPS = [...new Set(SETS.map((s) => s.group))];

// ---------- commissions ----------
export interface ComTemplate {
  kind: string;
  make: (r: Rng, ctx: { layers: number; rank: number }) => { label: string; target: number; param?: number };
  weekly?: boolean;
}
export const COM_TEMPLATES: ComTemplate[] = [
  { kind: "forge", make: (r) => { const n = r.pick([15, 25, 40]); return { label: `Grow ${n} crystals`, target: n }; } },
  { kind: "new", make: (r) => { const n = r.pick([5, 8, 12]); return { label: `Add ${n} new crystals to your Codex`, target: n }; } },
  { kind: "tier", make: (r, c) => { const t = Math.min(4, 2 + r.int(0, Math.min(2, Math.floor(c.rank / 5)))); return { label: `Grow ${t === 2 ? "a Rare" : t === 3 ? "an Epic" : "a Legendary"} or better crystal`, target: 1, param: t }; } },
  { kind: "habit", make: (r) => { const h = r.pick(HABITS.filter((x) => x.rar <= 2)); return { label: `Grow ${h.rar >= 2 ? 2 : 3} ${h.name.toLowerCase()} crystals`, target: h.rar >= 2 ? 2 : 3, param: h.id }; } },
  { kind: "trace", make: (r, c) => { const t = r.pick(TRACES.filter((x) => x.layer < c.layers)); return { label: `Grow 10 crystals with ${t.name === "Pure" ? "no trace element" : t.name.toLowerCase()}`, target: 10, param: t.id }; } },
  { kind: "mine", make: (r) => { const n = r.pick([150, 300, 600]); return { label: `Mine ${n} ore by hand`, target: n }; } },
  { kind: "melt", make: (r) => { const n = r.pick([10, 20]); return { label: `Melt ${n} spare crystals`, target: n }; } },
  { kind: "perfect", make: () => ({ label: "Land 6 perfect tempers", target: 6 }) },
  { kind: "heat", make: (r, c) => { const h = Math.min(c.layers >= 2 ? 3 : 1, r.int(1, 3)); return { label: `Forge 5 times at ${["Cool", "Warm", "Hot", "Blazing"][h]} heat`, target: 5, param: h }; } },
  { kind: "variant", weekly: true, make: () => ({ label: "Find a Silver crystal or better", target: 1 }) },
  { kind: "new", weekly: true, make: (r) => { const n = r.pick([60, 90]); return { label: `Add ${n} new crystals to your Codex`, target: n }; } },
  { kind: "mineral", weekly: true, make: () => ({ label: "Discover a new mineral", target: 1 }) },
];

// ---------- market ----------
export interface Offer {
  label: string;
  icon: string;
  color: string;
  price: number;
  give: { items?: Record<string, number>; traces?: Record<number, number>; ores?: Record<number, number>; crystal?: number; seed?: number };
  blurb: string;
}
export function marketOffers(day: string, layers: number, seed: number): Offer[] {
  const r = new Rng(hash32(seed, "market", day));
  const out: Offer[] = [];
  const traces = TRACES.filter((t) => t.id > 0 && t.layer < layers);
  for (let i = 0; i < 2 && traces.length; i++) {
    const t = r.pick(traces);
    const n = r.pick([10, 20, 40]);
    out.push({ label: `${n} ${t.name}`, icon: "trace", color: t.color, price: Math.round(n * (12 + t.layer * 18) * r.range(0.8, 1.1)), give: { traces: { [t.id]: n } }, blurb: t.blurb });
  }
  const ores = ORES.filter((o) => o.layer < layers);
  const o = r.pick(ores);
  const on = 150;
  out.push({ label: `${on} ${o.name}`, icon: "ore", color: o.color, price: Math.round(on * (1.5 + o.layer * 3)), give: { ores: { [o.id]: on } }, blurb: o.blurb });
  out.push({ label: "Shape Mould", icon: ITEM_BY_ID.t_mould.icon, color: ITEM_BY_ID.t_mould.color, price: 900, give: { items: { t_mould: 1 } }, blurb: ITEM_BY_ID.t_mould.blurb });
  out.push({ label: "Colour Lens", icon: ITEM_BY_ID.t_lens.icon, color: ITEM_BY_ID.t_lens.color, price: 900, give: { items: { t_lens: 1 } }, blurb: ITEM_BY_ID.t_lens.blurb });
  out.push({ label: "Crystal Radar", icon: ITEM_BY_ID.t_radar.icon, color: ITEM_BY_ID.t_radar.color, price: 1500, give: { items: { t_radar: 1 } }, blurb: ITEM_BY_ID.t_radar.blurb });
  const seeds = SEEDS.filter((x) => !x.only && x.tier <= Math.min(3, layers));
  for (let i = 0; i < 2; i++) {
    const sd = r.pick(seeds);
    out.push({ label: sd.name, icon: "seed", color: sd.color, price: 500 * (sd.tier + 1) * (sd.tier + 1), give: { seed: sd.id }, blurb: sd.blurb });
  }
  for (const lvl of [0, 1]) {
    const pk = r.pick(POTIONS);
    const pid = potionId(pk.kind, lvl);
    out.push({ label: ITEM_BY_ID[pid].name, icon: ITEM_BY_ID[pid].icon, color: pk.color, price: Math.round([2500, 14000][lvl] * pk.cost), give: { items: { [pid]: 1 } }, blurb: ITEM_BY_ID[pid].blurb });
  }
  const boost = r.pick(["b_lucky", "b_heat", "b_twin", "b_drill"]);
  out.push({ label: ITEM_BY_ID[boost].name, icon: ITEM_BY_ID[boost].icon, color: ITEM_BY_ID[boost].color, price: 1200, give: { items: { [boost]: 1 } }, blurb: ITEM_BY_ID[boost].blurb });
  return out;
}

// ---------- variant odds ----------
export interface Luck {
  variant: number; // multiplier on silver/gold/rainbow odds
  shiny: number;
  gold?: number; // extra multiplier on Gold only (weekly event, Gold Draught)
  silver?: number; // extra multiplier on Silver only (Silver Draught)
  rainbow?: number; // extra multiplier on Rainbow only (Prism Draught)
}
/** Chance of Silver, Gold and Rainbow for one crystal. */
export function variantOdds(L: Luck): [number, number, number] {
  const o: [number, number, number] = [L.variant * (L.silver ?? 1) / VARIANTS[1].odds, L.variant * (L.gold ?? 1) / VARIANTS[2].odds, L.variant * (L.rainbow ?? 1) / VARIANTS[3].odds];
  const tot = o[0] + o[1] + o[2];
  return tot > 0.95 ? (o.map((x) => (x * 0.95) / tot) as [number, number, number]) : o;
}
export function rollVariant(r: Rng, L: Luck): number {
  let m = 0;
  const x = r.next();
  const [ps, pg, pr] = variantOdds(L);
  if (x < pr) m = 3;
  else if (x < pr + pg) m = 2;
  else if (x < pr + pg + ps) m = 1;
  const shiny = r.next() < L.shiny / 300;
  return m + (shiny ? 4 : 0);
}

export const LAYER_COUNT = LAYERS.length;
