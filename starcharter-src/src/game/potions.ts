// Potions: timed effects that boost the odds of Silver, Gold, Rainbow, Shiny, mutations, rare
// mutations, seed drops, garden growth, mini variants, special sizes and Stardust, plus an Elixir
// that nudges everything. Brewed in the Potion Lab from ingredients that drop while you scan and
// harvest; Minor potions are also sold in the Market. Pure: nothing here touches the store.
import { PETS, PET_MULT } from "../gen/multi";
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
  { id: "size", name: "Titan Philtre", color: "#ff9a5a", glyph: "mountain", effect: "Tiny, Huge, Titanic and Void odds", ings: ["ringice", "stardrop"] },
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
    ings[p.ings[1]] = ING_BY_ID[p.ings[1]].rarity >= 3 ? Math.ceil(n * 0.25) : Math.ceil(n * 0.7);
    if (str >= 1) ings.stardrop = (ings.stardrop ?? 0) + (str === 1 ? 1 : 3);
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
  /** recipes you know (others are found by experimenting or from recipe scrolls) */
  known?: PotionType[];
  /** ingredient pairs already tried in an experiment, "a+b" sorted */
  tried?: string[];
  /** brewed count per potion type */
  made?: Partial<Record<PotionType, number>>;
  /** favourite potions: drunk together by "Drink favourites" */
  fav?: PotionType[];
  /** today's Lab requests */
  req?: { day: string; items: LabReq[]; bonus: boolean };
  /** potions already warned about running low */
  warned?: PotionType[];
}

export const STARTING_RECIPES: PotionType[] = ["silver", "mutation", "seeds"];
export function knownRecipes(s: SaveData): PotionType[] {
  const p = ensurePot(s);
  if (!p.known) {
    const k = new Set<PotionType>(STARTING_RECIPES);
    for (const key of Object.keys(p.inv)) k.add(parsePotKey(key).type);
    for (const t of Object.keys(p.active) as PotionType[]) k.add(t);
    p.known = POTIONS.map((x) => x.id).filter((x) => k.has(x));
  }
  return p.known;
}
export const isKnown = (s: SaveData, t: PotionType) => knownRecipes(s).includes(t);
export const pairKey = (a: IngId, b: IngId) => [a, b].sort().join("+");
export const recipeFor = (a: IngId, b: IngId): PotionType | null => POTIONS.find((x) => pairKey(x.ings[0], x.ings[1]) === pairKey(a, b))?.id ?? null;
/** Learn a recipe. Returns false if it was already known. */
export function learn(s: SaveData, t: PotionType): boolean {
  const k = knownRecipes(s);
  if (k.includes(t)) return false;
  k.push(t);
  return true;
}
/** A random recipe you don't know yet (the Elixir comes last), or null when you know them all. */
export function unknownRecipe(s: SaveData, roll: number): PotionType | null {
  const k = knownRecipes(s);
  const left = POTIONS.filter((x) => !k.includes(x.id) && x.id !== "elixir");
  if (left.length) return left[Math.floor(roll * left.length) % left.length].id;
  return k.includes("elixir") ? null : "elixir";
}
export const EXPERIMENT_DUST = 100;

// ---------- Lab requests: three small daily goals for potion players ----------
export type LabReqKind = "brew" | "brewGreater" | "drink" | "luckyFind" | "gather" | "experiment";
export interface LabReq { id: string; kind: LabReqKind; text: string; target: number; progress: number; arg?: string; reward: { dust: number; ing: IngId; n: number }; claimed: boolean }
export function makeLabRequests(seed: number, day: string, hasUnknown: boolean): LabReq[] {
  let h = 2166136261;
  for (const ch of `${seed}:lab:${day}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  const int = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
  const kinds: LabReqKind[] = ["brew", "brewGreater", "drink", "luckyFind", "gather", ...(hasUnknown ? ["experiment" as const] : [])];
  const chosen: LabReqKind[] = [];
  while (chosen.length < 3) { const k = kinds[Math.floor(rnd() * kinds.length)]; if (!chosen.includes(k)) chosen.push(k); }
  const common: IngId[] = ["moondust", "biogel", "crystal", "ringice", "husk"];
  return chosen.map((kind, i) => {
    const ing = common[int(0, common.length - 1)];
    const base = { id: `${day}-${i}`, kind, progress: 0, claimed: false };
    switch (kind) {
      case "brew": { const n = int(2, 4); return { ...base, text: `Brew ${n} potions`, target: n, reward: { dust: 120 * n, ing, n: 4 } }; }
      case "brewGreater": return { ...base, text: "Brew a Greater or Supreme potion", target: 1, reward: { dust: 400, ing: "stardrop" as IngId, n: 2 } };
      case "drink": { const n = int(1, 3); return { ...base, text: `Drink ${n} potion${n > 1 ? "s" : ""}`, target: n, reward: { dust: 90 * n, ing, n: 3 } }; }
      case "luckyFind": { const n = int(1, 3); return { ...base, text: `Find ${n} Silver or better planet${n > 1 ? "s" : ""} with a potion active`, target: n, reward: { dust: 250 * n, ing: "stardrop" as IngId, n } }; }
      case "gather": { const n = int(6, 14); return { ...base, text: `Gather ${n} ${ING_BY_ID[ing].name}`, target: n, arg: ing, reward: { dust: 15 * n, ing: common[(common.indexOf(ing) + 1) % common.length], n: 5 } }; }
      case "experiment": return { ...base, text: "Try an experiment in the Lab", target: 1, reward: { dust: 150, ing, n: 4 } };
    }
  });
}
export function labRequests(s: SaveData, day: string): { day: string; items: LabReq[]; bonus: boolean } {
  const p = ensurePot(s);
  if (!p.req || p.req.day !== day) p.req = { day, items: makeLabRequests(s.seed, day, POTIONS.some((x) => !knownRecipes(s).includes(x.id))), bonus: false };
  return p.req;
}
/** Moves today's Lab requests along. Returns the ones that just finished. */
export function bumpLab(s: SaveData, day: string, kind: LabReqKind, n = 1, arg?: string): LabReq[] {
  const done: LabReq[] = [];
  for (const r of labRequests(s, day).items) {
    if (r.kind !== kind || r.progress >= r.target || (r.arg && arg !== r.arg)) continue;
    r.progress = Math.min(r.target, r.progress + n);
    if (r.progress >= r.target) done.push(r);
  }
  return done;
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
  // the companion travelling with you
  const pet = s.mv?.pet !== undefined && s.mv.pets[s.mv.pet] ? PETS[s.mv.pet] : null;
  return own * el * (pet && pet.boost === type ? PET_MULT[pet.rarity] : 1);
}
export const potKey = (type: PotionType, str: number) => `${type}:${str}`;
export const parsePotKey = (k: string) => { const [t, st] = k.split(":"); return { type: t as PotionType, str: Number(st) }; };

/** Runs down active potions by dt of play time. Returns the ones that ran out. */
export function tickPotions(s: SaveData, dt: number): PotionType[] {
  const p = ensurePot(s);
  const out: PotionType[] = [];
  for (const [k, a] of Object.entries(p.active) as [PotionType, { left: number }][]) {
    a.left -= dt;
    if (a.left <= 0) { delete p.active[k]; out.push(k); p.warned = (p.warned ?? []).filter((x) => x !== k); }
  }
  return out;
}
/** Active potions with under a minute left that haven't been warned about yet. Marks them warned. */
export function lowPotions(s: SaveData): PotionType[] {
  const p = ensurePot(s);
  const w = (p.warned ??= []);
  const out: PotionType[] = [];
  for (const [k, a] of Object.entries(p.active) as [PotionType, { left: number }][]) {
    if (a.left > 60000) { if (w.includes(k)) w.splice(w.indexOf(k), 1); continue; }
    if (!w.includes(k)) { w.push(k); out.push(k); }
  }
  return out;
}
/** Hook so drops can count towards "gather" requests without this module touching the store. */
export const matHook: { fn: ((id: IngId, n: number) => void) | null } = { fn: null };
export const addMat = (s: SaveData, id: IngId, n = 1) => { const p = ensurePot(s); p.mats[id] = (p.mats[id] ?? 0) + n; matHook.fn?.(id, n); };
export const addPotion = (s: SaveData, type: PotionType, str: number, n = 1) => { const p = ensurePot(s); const k = potKey(type, str); p.inv[k] = (p.inv[k] ?? 0) + n; };
export const potionsHeld = (s: SaveData) => Object.values(ensurePot(s).inv).reduce((a, b) => a + b, 0);
export const matsHeld = (s: SaveData) => Object.values(ensurePot(s).mats).reduce((a, b) => a + (b ?? 0), 0);
