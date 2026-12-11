// Pure definitions and formulas for the collection layer: variant odds, luck, items, crates,
import { techLuck } from "./tech";
// charter rank, daily rewards, stellar events, expeditions, the forge, sets and the variant index.
// Nothing here touches the store, so it is safe to import from anywhere (and from tests).
import { REALM } from "../gen/realms";
import { hash32, Rng } from "../gen/rng";
import { CODEX, MATERIALS, SHINY_ODDS, VARIANT_ENTRIES, type CodexEntry } from "../gen/catalog";
import type { SaveData } from "./types";
import { pm } from "./potions";
import { crewBonus } from "./opscore";

// ---------- items ----------
export type ItemKind = "boost" | "crate" | "shard" | "garden";
export interface ItemDef {
  id: string;
  name: string;
  kind: ItemKind;
  icon: string;
  color: string;
  blurb: string;
  scans?: number; // boost length
}
export const ITEMS: ItemDef[] = [
  { id: "b_silver", name: "Silver Lining", kind: "boost", icon: "g:medal:#dfe6f0", color: "#dfe6f0", scans: 10, blurb: "Doubles the chance of Silver planets for 10 scans." },
  { id: "b_gold", name: "Midas Signal", kind: "boost", icon: "g:medal:#ffcf4a", color: "#ffcf4a", scans: 10, blurb: "Doubles the chance of Gold planets for 10 scans." },
  { id: "b_rainbow", name: "Prism Charge", kind: "boost", icon: "g:rainbow:#ff7ae0", color: "#ff7ae0", scans: 10, blurb: "Doubles the chance of Rainbow planets for 10 scans." },
  { id: "b_shiny", name: "Glimmer Field", kind: "boost", icon: "g:sparkle:#fff3a0", color: "#fff3a0", scans: 10, blurb: "Doubles the chance of Shiny planets for 10 scans." },
  { id: "b_lucky", name: "Lucky Star", kind: "boost", icon: "g:clover:#7dffb5", color: "#7dffb5", scans: 25, blurb: "+50% chance of every variant for 25 scans." },
  { id: "b_overclock", name: "Overclock", kind: "boost", icon: "g:bolt:#7fd0ff", color: "#7fd0ff", scans: 10, blurb: "Your scanner and deep-field sensor work two levels higher for 10 scans." },
  { id: "b_dust", name: "Stardust Magnet", kind: "boost", icon: "g:magnet:#ffd28a", color: "#ffd28a", scans: 15, blurb: "Doubles Stardust from scans for 15 scans." },
  { id: "b_xp", name: "Field Notes", kind: "boost", icon: "g:notebook:#b9a6ff", color: "#b9a6ff", scans: 15, blurb: "Doubles Charter XP for 15 scans." },
  { id: "c_basic", name: "Signal Cache", kind: "crate", icon: "g:crate:#5fd39a", color: "#5fd39a", blurb: "Three rewards: boosts, fragments, Stardust or a planet copy." },
  { id: "c_deep", name: "Deep Cache", kind: "crate", icon: "g:gift:#4ea8ff", color: "#4ea8ff", blurb: "Four better rewards, with a good chance of a Silver or Gold copy." },
  { id: "c_void", name: "Void Cache", kind: "crate", icon: "g:orb:#b27cff", color: "#b27cff", blurb: "Five rewards from the best table, including Rainbow and Shiny copies." },
  { id: "fert", name: "Fertiliser", kind: "garden", icon: "g:flask:#a8ff3a", color: "#a8ff3a", blurb: "Halves the time left on one growing seed." },
  { id: "shard", name: "Shine Shard", kind: "shard", icon: "g:fragment:#9ff3ff", color: "#9ff3ff", blurb: "Used in the Shiny Infuser to make any copy Shiny." },
];
export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i])) as Record<string, ItemDef>;
export const BOOSTS = ITEMS.filter((i) => i.kind === "boost");
export const CRATES = ITEMS.filter((i) => i.kind === "crate");
export const CRATE_PRICE: Record<string, number> = { c_basic: 300, c_deep: 1500, c_void: 6000 };
export const CRATE_RANK: Record<string, number> = { c_basic: 1, c_deep: 5, c_void: 15 };

// ---------- charter rank ----------
export const MAX_RANK = 100;
/** XP needed to go from rank r to r + 1. */
export const xpStep = (r: number) => Math.round(160 + 80 * Math.pow(r, 1.45));
export function rankOf(xp: number): { rank: number; into: number; need: number } {
  let r = 1;
  let left = xp;
  while (r < MAX_RANK && left >= xpStep(r)) {
    left -= xpStep(r);
    r++;
  }
  return { rank: r, into: left, need: r >= MAX_RANK ? 0 : xpStep(r) };
}
export interface RankReward {
  dust: number;
  items: Record<string, number>;
  unlock?: string;
}
export function rankReward(r: number): RankReward {
  const items: Record<string, number> = {};
  if (r % 25 === 0) items.c_void = 1;
  else if (r % 10 === 0) items.c_deep = 1;
  else if (r % 5 === 0) items.c_basic = 1;
  if (r % 3 === 0) items.shard = 1 + Math.floor(r / 20);
  if (r % 4 === 2) items[["b_lucky", "b_silver", "b_dust", "b_gold", "b_xp", "b_shiny"][Math.floor(r / 4) % 6]] = 1;
  return { dust: 25 * r, items, unlock: RANK_UNLOCKS.find((u) => u.rank === r)?.text };
}
export const RANK_UNLOCKS: { rank: number; text: string }[] = [
  { rank: 2, text: "The Wandering Trader" },
  { rank: 3, text: "Expeditions (1 slot)" },
  { rank: 5, text: "Deep Caches" },
  { rank: 8, text: "The Forge's Rainbow press" },
  { rank: 12, text: "A second expedition slot" },
  { rank: 15, text: "Void Caches" },
  { rank: 25, text: "A third expedition slot" },
];
export const rankLuck = (rank: number) => (rank - 1) * 0.01;
export const expeditionSlots = (rank: number) => (rank >= 25 ? 3 : rank >= 12 ? 2 : rank >= 3 ? 1 : 0);

export const XP = {
  scan: 3,
  find: (tier: number) => 1 + tier * tier * 2,
  newEntry: (tier: number) => 8 + tier * 6,
  newVariant: (v: number) => [0, 30, 80, 250, 120, 200, 400, 1000][v],
  contract: 40,
  forge: (to: number) => [0, 15, 40, 120][to & 3],
  crate: 8,
  set: 120,
};

// ---------- titles and themes ----------
export const TITLES: { id: string; name: string; rank: number }[] = [
  { id: "cadet", name: "Survey Cadet", rank: 1 },
  { id: "pilot", name: "Scout Pilot", rank: 4 },
  { id: "carto", name: "Cartographer", rank: 8 },
  { id: "seeker", name: "Signal Seeker", rank: 12 },
  { id: "warden", name: "Star Warden", rank: 18 },
  { id: "chron", name: "Chronicler", rank: 25 },
  { id: "voyager", name: "Deep Voyager", rank: 35 },
  { id: "luminary", name: "Luminary", rank: 50 },
  { id: "archon", name: "Archon of Atlases", rank: 75 },
  { id: "endless", name: "The Endless Charter", rank: 100 },
];
export const THEMES: { id: string; name: string; rank: number; a: string; b: string }[] = [
  { id: "nebula", name: "Nebula", rank: 1, a: "#8a49ff", b: "#3fe6f0" },
  { id: "aurora", name: "Aurora", rank: 3, a: "#3fdc9c", b: "#5fd3ff" },
  { id: "solar", name: "Solar", rank: 6, a: "#ffb84a", b: "#ff7a5c" },
  { id: "rose", name: "Rose Nebula", rank: 10, a: "#ff6fa8", b: "#c77dff" },
  { id: "void", name: "Void", rank: 16, a: "#a98bff", b: "#5b5bff" },
  { id: "gilded", name: "Gilded", rank: 30, a: "#ffd45a", b: "#f0a830" },
  { id: "prism", name: "Prismatic", rank: 50, a: "#ff7ae0", b: "#7ad8ff" },
];

// ---------- daily login ----------
export const DAILY: { label: string; dust?: number; items?: Record<string, number> }[] = [
  { label: "150 Stardust", dust: 150 },
  { label: "Lucky Star", items: { b_lucky: 1 } },
  { label: "Signal Cache", items: { c_basic: 1 } },
  { label: "3 Shine Shards", items: { shard: 3 } },
  { label: "Midas Signal + Overclock", items: { b_gold: 1, b_overclock: 1 } },
  { label: "600 Stardust", dust: 600 },
  { label: "Deep Cache", items: { c_deep: 1 } },
];

// ---------- stellar events ----------
export type EventKind = "silver" | "gold" | "rainbow" | "shiny" | "dust" | "xp";
export const EVENT_DEFS: Record<EventKind, { name: string; blurb: string; icon: string; color: string }> = {
  silver: { name: "Silver Storm", blurb: "Silver planets are 3× as common", icon: "g:medal:#dfe6f0", color: "#dfe6f0" },
  gold: { name: "Golden Hour", blurb: "Gold planets are 3× as common", icon: "g:medal:#ffcf4a", color: "#ffcf4a" },
  rainbow: { name: "Prism Rift", blurb: "Rainbow planets are 3× as common", icon: "g:rainbow:#ff7ae0", color: "#ff7ae0" },
  shiny: { name: "Shimmer Tide", blurb: "Shiny planets are 3× as common", icon: "g:sparkle:#fff3a0", color: "#fff3a0" },
  dust: { name: "Stardust Bloom", blurb: "Double Stardust from scans", icon: "g:dust:#ffd28a", color: "#ffd28a" },
  xp: { name: "Survey Surge", blurb: "Double Charter XP", icon: "g:notebook:#b9a6ff", color: "#b9a6ff" },
};
export const EVENT_MS = 2 * 3600 * 1000;
export interface StellarEvent {
  kind: EventKind;
  g: number;
  start: number;
  end: number;
}
export function eventAt(s: Pick<SaveData, "seed" | "unlocked">, t = Date.now()): StellarEvent {
  const block = Math.floor(t / EVENT_MS);
  const r = new Rng(hash32(s.seed, "event", block));
  const kinds: EventKind[] = ["silver", "gold", "dust", "shiny", "xp", "silver", "gold", "rainbow"];
  const kind = r.pick(kinds);
  const sorted = [...s.unlocked].sort((a, b) => a - b);
  const g = sorted[r.int(0, sorted.length - 1)];
  return { kind, g, start: block * EVENT_MS, end: (block + 1) * EVENT_MS };
}

// ---------- luck & variant rolls ----------
export interface Luck {
  all: number;
  m: [number, number, number, number]; // per material multiplier (index 1..3 used)
  shiny: number;
  dust: number;
  xp: number;
  overclock: number;
}
export function indexLuck(s: SaveData) {
  let n = 0;
  for (const k in s.index) if (s.index[k]) n += INDEX_MILESTONE_LUCK;
  return n;
}
export function luckOf(s: SaveData, g: number | null, t = Date.now()): Luck {
  const b = s.boosts;
  const rank = rankOf(s.xp).rank;
  const all = (1 + 0.1 * (s.up.luck ?? 0) + rankLuck(rank) + indexLuck(s)) * (b.b_lucky ? 1.5 : 1) * (1 + crewBonus(s, "scientist")) * techLuck(s);
  const L: Luck = {
    all,
    m: [1, (b.b_silver ? 2 : 1) * pm(s, "silver"), (b.b_gold ? 2 : 1) * pm(s, "gold") * (REALM === 2 ? 2 : 1), (b.b_rainbow ? 2 : 1) * pm(s, "rainbow")],
    shiny: (b.b_shiny ? 2 : 1) * pm(s, "shiny") * (REALM === 3 ? 2 : 1), dust: (b.b_dust ? 2 : 1) * pm(s, "dust"), xp: b.b_xp ? 2 : 1, overclock: b.b_overclock ? 2 : 0,
  };
  if (g !== null) {
    const ev = eventAt(s, t);
    if (ev.g === g) {
      if (ev.kind === "silver") L.m[1] *= 3;
      if (ev.kind === "gold") L.m[2] *= 3;
      if (ev.kind === "rainbow") L.m[3] *= 3;
      if (ev.kind === "shiny") L.shiny *= 3;
      if (ev.kind === "dust") L.dust *= 2;
      if (ev.kind === "xp") L.xp *= 2;
    }
  }
  return L;
}
/** Chance (0..1) of each material and of shiny under this luck. */
export function variantChances(L: Luck, tier = 0) {
  const tb = 1 + tier * 0.08;
  const p = [0, 1, 2, 3].map((i) => (i === 0 ? 0 : Math.min(0.5, (L.all * L.m[i] * tb) / MATERIALS[i].odds)));
  const shiny = Math.min(0.5, (L.all * L.shiny * tb) / SHINY_ODDS);
  return { silver: p[1], gold: p[2], rainbow: p[3], shiny };
}
/** Deterministic per planet: the same planet always rolls the same numbers, luck moves the thresholds. */
export function rollVariant(seed: number, pid: string, L: Luck, tier: number): number {
  const u1 = hash32(seed, pid, "mat") / 4294967296;
  const u2 = hash32(seed, pid, "shine") / 4294967296;
  const c = variantChances(L, tier);
  let m = 0;
  if (u1 < c.rainbow) m = 3;
  else if (u1 < c.rainbow + c.gold) m = 2;
  else if (u1 < c.rainbow + c.gold + c.silver) m = 1;
  return m + (u2 < c.shiny ? 4 : 0);
}

// ---------- forge ----------
export const FORGE_NEED = [0, 5, 5, 4]; // copies of the previous material needed to make silver, gold, rainbow
export const forgeCost = (tier: number, to: number) => Math.round([0, 25, 90, 350][to] * (1 + tier * 0.6));
export const INFUSE_SHARDS = [2, 4, 8, 16];
export const infuseCost = (tier: number, mat: number) => Math.round(60 * (1 + mat) * (1 + tier * 0.5));
export const recycleValue = (tier: number, v: number, cargo: number) => Math.round((3 + tier * tier * 4) * [1, 3, 10, 40, 12, 36, 120, 480][v] * (1 + 0.15 * cargo));

// ---------- expeditions ----------
export const EXPEDITIONS = [
  { name: "Quick sortie", ms: 15 * 60e3, finds: 3, label: "15 min" },
  { name: "Patrol", ms: 60 * 60e3, finds: 8, label: "1 hour" },
  { name: "Long survey", ms: 4 * 3600e3, finds: 22, label: "4 hours" },
  { name: "Deep voyage", ms: 8 * 3600e3, finds: 38, label: "8 hours" },
];

// ---------- variant index ----------
export const INDEX_STEPS = [5, 25, 75, 150, 300, VARIANT_ENTRIES.length];
export const INDEX_MILESTONE_LUCK = 0.02;
export function indexReward(v: number, step: number) {
  const mult = [1, 1, 2, 4, 2, 3, 5, 8][v];
  return { dust: Math.round(150 * (step + 1) * mult), shards: Math.min(30, (step + 1) * (v >= 4 ? 3 : 1)) };
}
export function indexCount(s: SaveData, v: number) {
  let n = 0;
  for (const e of VARIANT_ENTRIES) if ((s.vars[e.id] ?? 0) & (1 << v)) n++;
  return n;
}

// ---------- sets ----------
export interface SetDef {
  id: string;
  name: string;
  icon: string;
  blurb: string;
  need: number;
  test: (e: CodexEntry, s: SaveData) => boolean;
  /** when set, counts entries with this variant bit instead of entries found */
  variant?: (v: number) => boolean;
  reward: { dust: number; items?: Record<string, number> };
}
const arch = (...ids: string[]) => (e: CodexEntry) => e.chapter === "planets" && ids.includes(e.archetype!);
const morph = (...ids: string[]) => (e: CodexEntry) => e.chapter === "planets" && ids.includes(e.morph!);
const THEMED: SetDef[] = [
  { id: "hearth", name: "Hearth Worlds", icon: "g:globe:#5fd39a", blurb: "Living worlds: terran, jungle, ocean.", need: 12, test: arch("terran", "jungle", "ocean"), reward: { dust: 500, items: { c_basic: 1 } } },
  { id: "furnace", name: "The Furnace", icon: "g:flame:#ff7a2f", blurb: "Lava, toxic and iron worlds.", need: 12, test: arch("lava", "toxic", "iron"), reward: { dust: 500, items: { b_dust: 1 } } },
  { id: "freeze", name: "Deep Freeze", icon: "g:snow:#cfefff", blurb: "Ice and tundra worlds, and ice giants.", need: 12, test: arch("ice", "tundra", "icegiant"), reward: { dust: 500, items: { b_silver: 1 } } },
  { id: "giants", name: "Hall of Giants", icon: "g:ringed:#a8c8ff", blurb: "Gas and ice giants of every kind.", need: 20, test: arch("gas", "icegiant"), reward: { dust: 900, items: { c_basic: 1 } } },
  { id: "dead", name: "Dead Rock", icon: "g:rock:#a09a90", blurb: "Barren and desert worlds.", need: 15, test: arch("barren", "desert"), reward: { dust: 400 } },
  { id: "exotic", name: "Exotic Matter", icon: "g:gem:#b6f0ff", blurb: "Crystal, carbon, eyeball and shattered worlds.", need: 10, test: arch("crystal", "carbon", "eyeball", "shattered"), reward: { dust: 1200, items: { c_deep: 1 } } },
  { id: "alive", name: "It's Alive", icon: "g:dna:#7dffb5", blurb: "Living worlds and city worlds.", need: 5, test: arch("living", "city"), reward: { dust: 1500, items: { b_lucky: 2 } } },
  { id: "glow", name: "Lights in the Dark", icon: "g:bulb:#ffe14a", blurb: "Luminous and Radiant worlds.", need: 6, test: morph("luminous", "radiant"), reward: { dust: 1500, items: { shard: 4 } } },
  { id: "rad", name: "Half-Life", icon: "g:radiation:#b6ff4a", blurb: "Irradiated worlds.", need: 5, test: morph("irradiated"), reward: { dust: 1200, items: { b_shiny: 1 } } },
  { id: "obsidian", name: "Obsidian Order", icon: "g:gem:#8a5cff", blurb: "Obsidian and Abyssal worlds.", need: 6, test: morph("obsidian", "abyssal"), reward: { dust: 1400, items: { b_rainbow: 1 } } },
  { id: "storm", name: "Storm Chasers", icon: "g:tornado:#9ad0ff", blurb: "Stormy, Tempest and Vortex worlds.", need: 12, test: morph("stormy", "tempest", "vortex"), reward: { dust: 700, items: { b_overclock: 1 } } },
  { id: "ancient", name: "Ancient History", icon: "g:urn:#c0a060", blurb: "Ancient worlds.", need: 10, test: morph("ancient"), reward: { dust: 800 } },
  { id: "dusk", name: "Twilight Zone", icon: "g:moon:#b9a6ff", blurb: "Twilight and Inverted worlds.", need: 8, test: morph("twilight", "inverted"), reward: { dust: 1000, items: { b_gold: 1 } } },
  { id: "stars", name: "Stellar Zoo", icon: "g:star:#ffd36b", blurb: "Every class of star.", need: 16, test: (e) => e.chapter === "stars", reward: { dust: 2500, items: { c_deep: 1 } } },
  { id: "grave", name: "Stellar Graveyard", icon: "g:grave:#9a979e", blurb: "White dwarfs, neutron stars, pulsars, magnetars and black holes.", need: 5, test: (e) => e.chapter === "stars" && ["WD", "NS", "PSR", "MAG", "BH"].includes(e.star!), reward: { dust: 1500, items: { b_lucky: 1 } } },
  { id: "xfiles", name: "The X Files", icon: "g:alien:#7dffb5", blurb: "Any eight anomalies.", need: 8, test: (e) => e.chapter === "anomalies", reward: { dust: 2000, items: { c_deep: 1 } } },
  { id: "strange", name: "Full Strangeness", icon: "g:warp:#7fa8ff", blurb: "All sixteen anomalies.", need: 16, test: (e) => e.chapter === "anomalies", reward: { dust: 6000, items: { c_void: 1 } } },
  { id: "sky", name: "Sky Show", icon: "g:comet:#b27cff", blurb: "Ten kinds of phenomena.", need: 10, test: (e) => e.chapter === "phenomena", reward: { dust: 1500, items: { b_lucky: 1 } } },
  { id: "titans", name: "Titans", icon: "g:monolith:#9a979e", blurb: "Five colossal worlds.", need: 5, test: (e) => e.chapter === "colossal", reward: { dust: 4000, items: { c_void: 1 } } },
  { id: "silver", name: "Silver Screen", icon: "g:medal:#dfe6f0", blurb: "Twenty-five entries in Silver.", need: 25, test: (e) => !!e.variants, variant: (v) => (v & 3) === 1, reward: { dust: 1500, items: { b_gold: 1 } } },
  { id: "gold", name: "Gold Rush", icon: "g:medal:#ffcf4a", blurb: "Ten entries in Gold.", need: 10, test: (e) => !!e.variants, variant: (v) => (v & 3) === 2, reward: { dust: 3000, items: { b_rainbow: 1 } } },
  { id: "rainbow", name: "Over the Rainbow", icon: "g:rainbow:#ff7ae0", blurb: "Three entries in Rainbow.", need: 3, test: (e) => !!e.variants, variant: (v) => (v & 3) === 3, reward: { dust: 6000, items: { c_void: 1 } } },
  { id: "shiny", name: "Shimmering", icon: "g:sparkle:#fff3a0", blurb: "Five Shiny entries of any kind.", need: 5, test: (e) => !!e.variants, variant: (v) => v >= 4, reward: { dust: 4000, items: { shard: 8 } } },
];
// one set per subtype: every morph of it
const SUBTYPE_SETS: SetDef[] = (() => {
  const by = new Map<string, CodexEntry[]>();
  for (const e of CODEX) if (e.chapter === "planets") {
    const k = `${e.archetype}.${e.subtype}`;
    by.set(k, [...(by.get(k) ?? []), e]);
  }
  return [...by.entries()].map(([k, list]) => ({
    id: `sub.${k}`,
    name: `${list[0].subName} ${list[0].group.replace(" World", "")}`,
    icon: "g:puzzle:#ff9fe0",
    blurb: `Find all ${list.length} forms of ${list[0].subName}.`,
    need: list.length,
    test: (e: CodexEntry) => e.chapter === "planets" && `${e.archetype}.${e.subtype}` === k,
    reward: { dust: 200 + 150 * list[0].tier, items: { shard: 1 } },
  }));
})();
export const SETS: SetDef[] = [...THEMED, ...SUBTYPE_SETS];
export function setProgress(s: SaveData, set: SetDef): number {
  let n = 0;
  for (const e of CODEX) {
    if (!set.test(e, s)) continue;
    if (set.variant) {
      const m = s.vars[e.id] ?? 0;
      let ok = false;
      for (let v = 0; v < 8; v++) if (m & (1 << v) && set.variant(v)) ok = true;
      if (ok) n++;
    } else if (s.found[e.id]) n++;
  }
  return n;
}
