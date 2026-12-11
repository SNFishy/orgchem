// Potions: timed effects that boost the odds of Silver, Gold, Rainbow, Shiny, mutations, rare
// mutations, seed drops, garden growth, mini variants, special sizes and Stardust, plus an Elixir
// that nudges everything. Brewed in the Potion Lab from ingredients that drop while you scan and
// harvest; Minor potions are also sold in the Market. Pure: nothing here touches the store.
import type { SaveData } from "./types";

export type PotionType = "silver" | "gold" | "rainbow" | "shiny" | "mutation" | "raremut" | "seeds" | "growth" | "mini" | "size" | "dust" | "elixir";
export type IngId = "moondust" | "biogel" | "crystal" | "ringice" | "husk" | "stardrop" | "voidink";

export interface PotionDef { id: PotionType; name: string; color: string; glyph: string; effect: string; ings: [IngId, IngId] }
export const POTIONS: PotionDef[] = [
  { id: "silver", name: "Quicksilver Draught", color: "#dfe6f0", glyph: "medal", effect: "Silver odds", ings: ["moondust", "crystal"] },
  { id: "gold", name: "Aurum Tonic", color: "#ffcf4a", glyph: "medal", effect: "Gold odds", ings: ["crystal", "ringice"] },
  { id: "rainbow", name: "Prismatic Brew", color: "#ff7ae0", glyph: "rainbow", effect: "Rainbow odds", ings: ["ringice", "biogel"] },
  { id: "shiny", name: "Glimmerwater", color: "#fff3a0", glyph: "sparkle", effect: "Shiny odds", ings: ["moondust", "ringice"] },
  { id: "mutation", name: "Mutagen", color: "#7dffb5", glyph: "dna", effect: "Mutation chance", ings: ["biogel", "crystal"] },
  { id: "raremut", name: "Strange Serum", color: "#b27cff", glyph: "radiation", effect: "Rarer mutations", ings: ["biogel", "moondust"] },
  { id: "seeds", name: "Seedfinder Oil", color: "#a0703a", glyph: "seed", effect: "Seed drops and rarer seeds", ings: ["husk", "moondust"] },
  { id: "growth", name: "Bloom Tea", color: "#a8ff3a", glyph: "sprout", effect: "Garden growth speed", ings: ["husk", "biogel"] },
  { id: "mini", name: "Little Worlds Cordial", color: "#9fd8ff", glyph: "bubble", effect: "Mini planet variants and mutations", ings: ["husk", "crystal"] },
  { id: "size", name: "Titan Philtre", color: "#ff9a5a", glyph: "mountain", effect: "Tiny, Huge, Titanic and Void odds", ings: ["crystal", "moondust"] },
  { id: "dust", name: "Stardust Nectar", color: "#ffd28a", glyph: "coin", effect: "Stardust from scans", ings: ["ringice", "husk"] },
  { id: "elixir", name: "Elixir of Fortune", color: "#ff9fe0", glyph: "clover", effect: "A bit of everything", ings: ["stardrop", "voidink"] },
];
export const POTION_BY_ID = Object.fromEntries(POTIONS.map((p) => [p.id, p])) as Record<PotionType, PotionDef>;

export const STRENGTHS = [
  { id: 0, name: "Minor", mult: 1.5, min: 10, color: "#9fb3c8" },
  { id: 1, name: "Greater", mult: 2, min: 20, color: "#4ea8ff" },
  { id: 2, name: "Supreme", mult: 3, min: 30, color: "#ff9fe0" },
] as const;
/** The Elixir is gentler: it applies to everything at once. */
export const potionMultOf = (type: PotionType, str: number) => (type === "elixir" ? 1 + (STRENGTHS[str].mult - 1) / 2 : STRENGTHS[str].mult);

export interface IngDef { id: IngId; name: string; color: string; glyph: string; from: string; rarity: number }
export const INGREDIENTS: IngDef[] = [
  { id: "moondust", name: "Moon Dust", color: "#c9d1dc", glyph: "moon", from: "Every moon you scan", rarity: 0 },
  { id: "biogel", name: "Bio Gel", color: "#5fd39a", glyph: "drop", from: "Life on the worlds you scan", rarity: 0 },
  { id: "crystal", name: "Crystal Grit", color: "#b6f0ff", glyph: "gem", from: "Mineral deposits", rarity: 0 },
  { id: "ringice", name: "Ring Ice", color: "#cfefff", glyph: "ring", from: "Ringed worlds", rarity: 1 },
  { id: "husk", name: "Seed Husk", color: "#c8a070", glyph: "seed", from: "Every garden harvest", rarity: 0 },
  { id: "stardrop", name: "Stardrop", color: "#ffd36b", glyph: "star", from: "Epic or rarer finds, rare moons, life and minerals", rarity: 3 },
  { id: "voidink", name: "Void Ink", color: "#9a6bff", glyph: "hole", from: "Mythic finds, Void and Titanic specials, Legendary harvests", rarity: 5 },
];
export const ING_BY_ID = Object.fromEntries(INGREDIENTS.map((i) => [i.id, i])) as Record<IngId, IngDef>;

/** What a brew costs. */
export function recipe(type: PotionType, str: number): { ings: Partial<Record<IngId, number>>; dust: number } {
  const p = POTION_BY_ID[type];
  const n = [3, 8, 20][str];
  const ings: Partial<Record<IngId, number>> = {};
  if (type === "elixir") {
    ings.stardrop = [2, 5, 12][str];
    ings.voidink = [0, 1, 3][str];
    for (const k of ["moondust", "biogel", "crystal"] as IngId[]) ings[k] = n;
  } else {
    ings[p.ings[0]] = n;
    ings[p.ings[1]] = Math.ceil(n * 0.7);
    if (str >= 1) ings.stardrop = str === 1 ? 1 : 3;
    if (str >= 2) ings.voidink = 1;
  }
  return { ings, dust: [150, 700, 3000][str] * (type === "elixir" ? 2 : 1) };
}
/** Market price of a Minor potion (Greater and Supreme are brew-only). */
export const potionPrice = (type: PotionType) => (type === "elixir" ? 2500 : 600);

export interface PotionState {
  /** potions held, keyed "type:strength" */
  inv: Record<string, number>;
  mats: Partial<Record<IngId, number>>;
  /** active potions: multiplier and play-time left in ms */
  active: Partial<Record<PotionType, { str: number; m: number; left: number }>>;
  brewed: number;
  drunk: number;
}
export function ensurePot(s: SaveData): PotionState {
  const x = s as SaveData & { pot?: PotionState };
  return (x.pot ??= { inv: { "silver:0": 1, "mutation:0": 1 }, mats: { moondust: 4, biogel: 3, crystal: 3, husk: 3 }, active: {}, brewed: 0, drunk: 0 });
}
/** Current multiplier from one potion type, including the Elixir (which never stacks with itself). */
export function pm(s: SaveData, type: Exclude<PotionType, "elixir">): number {
  const p = ensurePot(s);
  const own = p.active[type]?.m ?? 1;
  const el = p.active.elixir?.m ?? 1;
  return own * el;
}
export const potKey = (type: PotionType, str: number) => `${type}:${str}`;
export const parsePotKey = (k: string) => { const [t, st] = k.split(":"); return { type: t as PotionType, str: Number(st) }; };

/** Runs down active potions by dt of play time. Returns the ones that ran out. */
export function tickPotions(s: SaveData, dt: number): PotionType[] {
  const p = ensurePot(s);
  const out: PotionType[] = [];
  for (const [k, a] of Object.entries(p.active) as [PotionType, { left: number }][]) {
    a.left -= dt;
    if (a.left <= 0) { delete p.active[k]; out.push(k); }
  }
  return out;
}
export const addMat = (s: SaveData, id: IngId, n = 1) => { const p = ensurePot(s); p.mats[id] = (p.mats[id] ?? 0) + n; };
export const addPotion = (s: SaveData, type: PotionType, str: number, n = 1) => { const p = ensurePot(s); const k = potKey(type, str); p.inv[k] = (p.inv[k] ?? 0) + n; };
export const potionsHeld = (s: SaveData) => Object.values(ensurePot(s).inv).reduce((a, b) => a + b, 0);
export const matsHeld = (s: SaveData) => Object.values(ensurePot(s).mats).reduce((a, b) => a + (b ?? 0), 0);
