// Achievements, generated from milestone ladders.
import { CODEX_SIZE, MINERALS, LAYERS } from "../gen/catalog";

export interface AchCtx {
  codex: number;
  minerals: number;
  crystals: number;
  forges: number;
  tiers: number[]; // owned entries per tier
  variants: number[]; // variant finds by variant id
  shiny: number;
  fused: number;
  melted: number;
  geodes: number;
  layers: number;
  oreMined: number;
  taps: number;
  rank: number;
  sets: number;
  commissions: number;
  bestPerfectStreak: number;
  fusions: number;
  dailyStreak: number;
  gallery: number;
  shardsEarned: number;
  autoForges: number;
  recipes: number;
  mutations: number;
  gems: number;
  seeds: number;
  potions: number;
  mines: number;
  bosses: number;
  quests: number;
  chests: number;
  records: number;
}
export interface Ach {
  id: string;
  name: string;
  desc: string;
  icon: string;
  group: string;
  test: (c: AchCtx) => boolean;
  progress: (c: AchCtx) => [number, number];
  shards: number;
}
const ladder = (
  group: string, icon: string, key: (c: AchCtx) => number, steps: [number, string][], desc: (n: number) => string, shards: (i: number) => number,
): Ach[] =>
  steps.map(([n, name], i) => ({
    id: `${group}.${n}`, name, desc: desc(n), icon, group,
    test: (c) => key(c) >= n,
    progress: (c) => [Math.min(n, key(c)), n],
    shards: shards(i),
  }));

export const ACHIEVEMENTS: Ach[] = [
  ...ladder("Codex", "codex", (c) => c.codex, [[1, "First Light"], [25, "Shelf Started"], [100, "Cabinet of Curiosities"], [500, "Collector"], [1000, "Serious Collector"], [5000, "Museum Wing"], [10000, "Ten Thousand Facets"], [25000, "Quarter Codex"], [50000, "Half the World"], [CODEX_SIZE, "Everything, Everywhere"]], (n) => `Collect ${n.toLocaleString()} different crystal${n === 1 ? "" : "s"}`, (i) => 50 * Math.pow(2.2, i)),
  ...ladder("Minerals", "minerals", (c) => c.minerals, [[3, "Three of a Kind"], [10, "Field Guide"], [30, "Mineralogist"], [60, "Half the Table"], [100, "Hundred Minerals"], [MINERALS.length, "Every Mineral"]], (n) => `Discover ${n} minerals`, (i) => 80 * Math.pow(2.4, i)),
  ...ladder("Forging", "forge", (c) => c.crystals, [[10, "Warming Up"], [100, "Steady Hands"], [1000, "Kiln Keeper"], [10000, "Foundry"], [100000, "Industrial Revolution"]], (n) => `Grow ${n.toLocaleString()} crystals`, (i) => 60 * Math.pow(3, i)),
  ...ladder("Recipes", "assay", (c) => c.recipes, [[5, "Experimenter"], [30, "Recipe Book"], [80, "Chemist"], [136, "Every Pair"]], (n) => `Try ${n} different ore pairs`, (i) => 100 * Math.pow(3, i)),
  ...ladder("Rare", "rare", (c) => c.tiers[3] + c.tiers[4] + c.tiers[5], [[1, "Something Special"], [50, "Epic Taste"], [500, "Treasure Room"]], (n) => `Own ${n} Epic or better crystals`, (i) => 120 * Math.pow(3, i)),
  ...ladder("Legendary", "legendary", (c) => c.tiers[4] + c.tiers[5], [[1, "Legend"], [25, "Legendary Shelf"], [250, "Hall of Legends"]], (n) => `Own ${n} Legendary or Mythic crystals`, (i) => 250 * Math.pow(3, i)),
  ...ladder("Mythic", "mythic", (c) => c.tiers[5], [[1, "Myth Made Real"], [10, "Mythmaker"], [100, "Pantheon"]], (n) => `Own ${n} Mythic crystal${n === 1 ? "" : "s"}`, (i) => 600 * Math.pow(3, i)),
  ...ladder("Silver", "silver", (c) => c.variants[1] + c.variants[5], [[1, "Sterling"], [25, "Silversmith"], [200, "Quicksilver"]], (n) => `Find ${n} Silver crystal${n === 1 ? "" : "s"}`, (i) => 100 * Math.pow(3, i)),
  ...ladder("Gold", "gold", (c) => c.variants[2] + c.variants[6], [[1, "Struck Gold"], [10, "Goldsmith"], [100, "El Dorado"]], (n) => `Find ${n} Gold crystal${n === 1 ? "" : "s"}`, (i) => 250 * Math.pow(3, i)),
  ...ladder("Rainbow", "rainbow", (c) => c.variants[3] + c.variants[7], [[1, "Over the Rainbow"], [10, "Prism Keeper"]], (n) => `Find ${n} Rainbow crystal${n === 1 ? "" : "s"}`, (i) => 800 * Math.pow(3, i)),
  ...ladder("Shiny", "shiny", (c) => c.shiny, [[1, "Glimmer"], [10, "Glimmer Hunter"], [50, "Dazzled"]], (n) => `Find ${n} shiny crystal${n === 1 ? "" : "s"}`, (i) => 300 * Math.pow(3, i)),
  ...ladder("Fusing", "fuse", (c) => c.fused, [[1, "Upcycler"], [25, "Fusion Fan"], [250, "Transmuter"]], (n) => `Fuse ${n} variant${n === 1 ? "" : "s"} in the Inventory`, (i) => 100 * Math.pow(3, i)),
  ...ladder("Wild fusions", "comet", (c) => c.fusions, [[1, "Wild Fusion"], [20, "Starborn"]], (n) => `Get ${n} wild fusion${n === 1 ? "" : "s"} at Blazing heat`, (i) => 400 * Math.pow(3, i)),
  ...ladder("Mining", "pickaxe", (c) => c.oreMined, [[1000, "Prospector"], [25000, "Miner"], [250000, "Deep Miner"], [2000000, "Mountain Mover"]], (n) => `Mine ${n.toLocaleString()} ore`, (i) => 60 * Math.pow(3, i)),
  ...ladder("Tapping", "hand", (c) => c.taps, [[100, "Tap Tap"], [2000, "Pickaxe Arm"], [20000, "Jackhammer"]], (n) => `Tap the rock face ${n.toLocaleString()} times`, (i) => 50 * Math.pow(3, i)),
  ...ladder("Depths", "down", (c) => c.layers, LAYERS.slice(1).map((l, i) => [i + 2, l.name] as [number, string]), (n) => `Open ${LAYERS[n - 1].name}`, (i) => 150 * Math.pow(2.6, i)),
  ...ladder("Geodes", "geode", (c) => c.geodes, [[1, "Crack!"], [25, "Geode Smasher"], [250, "Hollow Earth"]], (n) => `Crack ${n} geode${n === 1 ? "" : "s"}`, (i) => 80 * Math.pow(3, i)),
  ...ladder("Melting", "recycle", (c) => c.melted, [[50, "Recycler"], [1000, "Smelter"], [10000, "Furnace Heart"]], (n) => `Melt ${n.toLocaleString()} spare crystals`, (i) => 60 * Math.pow(3, i)),
  ...ladder("Tempering", "wave", (c) => c.bestPerfectStreak, [[3, "Steady"], [9, "Surgeon"], [24, "Metronome"]], (n) => `Land ${n} perfect tempers in a row`, (i) => 80 * Math.pow(3, i)),
  ...ladder("Sets", "set", (c) => c.sets, [[1, "Set Piece"], [10, "Completionist"], [50, "Curator"], [150, "Grand Curator"]], (n) => `Complete ${n} set${n === 1 ? "" : "s"}`, (i) => 150 * Math.pow(3, i)),
  ...ladder("Commissions", "mail", (c) => c.commissions, [[1, "Open for Business"], [25, "Reliable"], [150, "Guild Supplier"]], (n) => `Finish ${n} commission${n === 1 ? "" : "s"}`, (i) => 100 * Math.pow(3, i)),
  ...ladder("Rank", "up", (c) => c.rank, [[5, "Journeyman"], [15, "Gemwright"], [30, "Forge Master"], [50, "Living Legend"]], (n) => `Reach rank ${n}`, (i) => 200 * Math.pow(2.5, i)),
  ...ladder("Daily", "sun", (c) => c.dailyStreak, [[3, "Regular"], [7, "Every Day"], [30, "Devoted"]], (n) => `Claim the daily reward ${n} days in a row`, (i) => 100 * Math.pow(3, i)),
  ...ladder("Gallery", "home", (c) => c.gallery, [[1, "Opening Night"], [12, "Full Hall"], [48, "Grand Exhibition"]], (n) => `Display ${n} crystal${n === 1 ? "" : "s"} in your gallery`, (i) => 80 * Math.pow(3, i)),
  ...ladder("Kiln", "kiln", (c) => c.autoForges, [[10, "Set and Forget"], [1000, "Night Shift"]], (n) => `Let the Auto-Kiln forge ${n.toLocaleString()} times`, (i) => 200 * Math.pow(4, i)),
  ...ladder("Wealth", "wealth", (c) => c.shardsEarned, [[10000, "Comfortable"], [250000, "Wealthy"], [5000000, "Shard Baron"]], (n) => `Earn ${n.toLocaleString()} shards in total`, (i) => 100 * Math.pow(3, i)),
  ...ladder("Mutations", "mutation", (c) => c.mutations, [[1, "Something Odd"], [10, "Mutant Shelf"], [25, "Strange Science"], [50, "Every Oddity"]], (n) => `Find ${n} different mutation${n === 1 ? "" : "s"}`, (i) => 200 * Math.pow(3, i)),
  ...ladder("Gems", "gem", (c) => c.gems, [[1, "First Facet"], [25, "Lapidary"], [250, "Master Cutter"]], (n) => `Cut ${n} gem${n === 1 ? "" : "s"} in the Lab`, (i) => 150 * Math.pow(3, i)),
  ...ladder("Seeds", "seed", (c) => c.seeds, [[1, "Green Thumb"], [10, "Seed Bank"], [30, "Botanist"]], (n) => `Find ${n} different seed${n === 1 ? "" : "s"}`, (i) => 150 * Math.pow(3, i)),
  ...ladder("Potions", "potion", (c) => c.potions, [[1, "First Brew"], [25, "Apothecary"], [200, "Alchemist Royal"]], (n) => `Brew ${n} potion${n === 1 ? "" : "s"}`, (i) => 120 * Math.pow(3, i)),
  ...ladder("Mines", "map", (c) => c.mines, [[2, "New Horizons"], [3, "Explorer"], [4, "Every Mine"]], (n) => `Open ${n} mines`, (i) => 2000 * Math.pow(4, i)),
  ...ladder("Bosses", "boulder", (c) => c.bosses, [[1, "Giant Slayer"], [5, "Monster Hunter"], [20, "Legend of the Deep"], [52, "A Year of Giants"]], (n) => `Defeat ${n} mine boss${n === 1 ? "" : "es"}`, (i) => 1000 * Math.pow(3, i)),
  ...ladder("Quests", "mail", (c) => c.quests, [[1, "Quest Giver's Friend"], [30, "Errand Runner"], [150, "Trusted Hand"], [600, "Mine Hero"]], (n) => `Finish ${n} mine quest${n === 1 ? "" : "s"}`, (i) => 120 * Math.pow(3, i)),
  ...ladder("Chests", "token", (c) => c.chests, [[1, "Treasure!"], [7, "Full Week"], [30, "Chest Collector"]], (n) => `Open ${n} quest chest${n === 1 ? "" : "s"}`, (i) => 200 * Math.pow(3, i)),
  ...ladder("Records", "trophy", (c) => c.records, [[1, "Personal Best"], [10, "Record Breaker"], [50, "Unbeatable"]], (n) => `Break ${n} personal record${n === 1 ? "" : "s"}`, (i) => 150 * Math.pow(3, i)),
].map((a) => ({ ...a, shards: Math.round(a.shards / 10) * 10 }));
export const ACH_BY_ID = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));
