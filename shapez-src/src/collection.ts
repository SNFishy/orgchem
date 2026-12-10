// The shape collection: a card for every shape you've delivered, with a rarity and 10 mastery tiers.
import { parse, isCrystal, isPin, isNormal, isEmpty, trim } from "./shape/code";
import { State, shapeTotals } from "./store";

export const RARITIES = [
  { id: "common", name: "Common", color: "#9aa4c0", div: 1 },
  { id: "uncommon", name: "Uncommon", color: "#3ee07a", div: 2 },
  { id: "rare", name: "Rare", color: "#3d8bff", div: 5 },
  { id: "epic", name: "Epic", color: "#b45cff", div: 10 },
  { id: "legendary", name: "Legendary", color: "#ffc53d", div: 20 },
  { id: "mythic", name: "Mythic", color: "#ff4fa3", div: 50 },
] as const;
export type Rarity = (typeof RARITIES)[number];

/** How hard a shape is to make: layers, colours, mixed colours, pins, crystals, and how mixed each layer is. */
export function difficulty(code: string): number {
  const p = parse(code);
  if (!p.ok || !p.shape) return 0;
  const s = trim(p.shape);
  const parts = s.flat();
  const colors = new Set(parts.filter(x => isNormal(x) || isCrystal(x)).map(x => x[1]).filter(c => c !== "u"));
  let score = (s.length - 1) * 2.2;
  score += colors.size * 1.1;
  for (const c of colors) score += c === "w" ? 1.6 : "cmy".includes(c) ? 0.9 : 0;
  if (parts.some(isPin)) score += 1.5;
  const crystals = parts.filter(isCrystal);
  if (crystals.length) score += 3 + new Set(crystals.map(x => x[1])).size * 1.2;
  for (const l of s) {
    const kinds = new Set(l.filter(x => !isEmpty(x)));
    score += Math.max(0, kinds.size - 1) * 0.7;
    if (l.some(isEmpty) && l.some(x => !isEmpty(x))) score += 0.4;
  }
  return score;
}

export function rarityOf(code: string): Rarity {
  const d = difficulty(code);
  const i = d < 2.5 ? 0 : d < 5.5 ? 1 : d < 9 ? 2 : d < 13 ? 3 : d < 18 ? 4 : 5;
  return RARITIES[i];
}

export const MASTERY_BASE = [1, 100, 1_000, 5_000, 25_000, 100_000, 500_000, 1_000_000, 10_000_000, 100_000_000];
export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function masteryTiers(r: Rarity) {
  return MASTERY_BASE.map((n, i) => (i === 0 ? 1 : Math.max(2, Math.round(n / r.div))));
}

export function mastery(count: number, r: Rarity) {
  const tiers = masteryTiers(r);
  let tier = 0;
  tiers.forEach((n, i) => { if (count >= n) tier = i + 1; });
  const next = tiers[tier];
  const prev = tier ? tiers[tier - 1] : 0;
  return { tier, next, tiers, frac: next ? Math.min(1, (count - prev) / (next - prev)) : 1 };
}

const ADJ: Record<string, string> = { u: "Steel", r: "Crimson", g: "Emerald", b: "Sapphire", c: "Azure", m: "Amethyst", y: "Golden", w: "Pearl", k: "Obsidian" };
const NOUN: Record<string, string> = { C: "Orb", R: "Block", S: "Star", W: "Fan", H: "Hex", F: "Bloom", G: "Cog" };
const TALL = ["", "", " Stack", " Tower", " Spire", " Monolith"];

/** A readable card name, e.g. "Pinned Crimson Star Tower". */
export function shapeName(code: string): string {
  const p = parse(code);
  if (!p.ok || !p.shape) return code;
  const s = trim(p.shape);
  const parts = s.flat();
  const normal = parts.filter(isNormal);
  const count = (arr: string[]) => { const m = new Map<string, number>(); arr.forEach(x => m.set(x, (m.get(x) ?? 0) + 1)); return [...m.entries()].sort((a, b) => b[1] - a[1]); };
  const cols = count(normal.map(x => x[1]));
  const types = count(normal.map(x => x[0]));
  const multi = cols.length >= 3 ? "Prism" : cols[0] ? ADJ[cols[0][0]] : parts.some(isCrystal) ? "Crystal" : "Iron";
  const noun = types.length >= 3 ? "Mosaic" : types[0] ? NOUN[types[0][0]] : parts.some(isCrystal) ? "Shard" : "Pins";
  const pre = [parts.some(isCrystal) && normal.length ? "Crystal" : "", parts.some(isPin) && normal.length ? "Pinned" : ""].filter(Boolean).join(" ");
  return `${pre ? pre + " " : ""}${multi} ${noun}${TALL[Math.min(5, s.length)]}`;
}

export interface Card { code: string; count: number; rarity: Rarity; name: string; firstSeen: number; no: number; mastery: ReturnType<typeof mastery> }

export function collection(s: State): Card[] {
  const totals = shapeTotals(s).filter(t => t.total > 0);
  const seen = s.collected ?? {};
  const cards = totals.map(t => {
    const r = rarityOf(t.code);
    return { code: t.code, count: t.total, rarity: r, name: shapeName(t.code), firstSeen: seen[t.code]?.t ?? Date.now(), no: 0, mastery: mastery(t.total, r) };
  });
  [...cards].sort((a, b) => a.firstSeen - b.firstSeen || a.code.localeCompare(b.code)).forEach((c, i) => (c.no = i + 1));
  return cards;
}

export const COLLECTOR_TITLES: [number, string][] = [[0, "Empty-handed"], [1, "First delivery"], [5, "Shape spotter"], [15, "Collector"], [40, "Curator"], [80, "Archivist"], [150, "Museum keeper"], [300, "Shape hoarder"], [600, "Living encyclopedia"]];
export function collectorTitle(n: number) {
  let i = 0;
  while (i + 1 < COLLECTOR_TITLES.length && n >= COLLECTOR_TITLES[i + 1][0]) i++;
  const next = COLLECTOR_TITLES[i + 1];
  return { title: COLLECTOR_TITLES[i][1], next: next ? { at: next[0], title: next[1] } : null };
}

/** XP from the collection: a base amount per card by rarity plus each mastery tier. */
export function collectionXp(cards: Card[]) {
  return cards.reduce((a, c) => {
    const ri = RARITIES.indexOf(c.rarity);
    return a + 50 * (ri + 1) + Array.from({ length: c.mastery.tier }, (_, i) => 30 * (i + 1) * (ri + 1)).reduce((x, y) => x + y, 0);
  }, 0);
}
