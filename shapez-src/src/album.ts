// Card album: sets of cards that share something, with tiered bonuses. Plus monthly seasonal events.
import { parse, trim, isCrystal, isPin, isNormal } from "./shape/code";
import type { Card } from "./collection";

function info(code: string) {
  const p = parse(code);
  const s = p.ok && p.shape ? trim(p.shape) : [];
  const parts = s.flat();
  const normal = parts.filter(isNormal);
  return {
    layers: s.length, parts, normal,
    types: new Set(normal.map(x => x[0])),
    colors: new Set([...normal, ...parts.filter(isCrystal)].map(x => x[1]).filter(c => c !== "u")),
    pins: parts.some(isPin), crystals: parts.some(isCrystal), hex: (p.parts ?? 4) === 6,
  };
}
type Info = ReturnType<typeof info>;

export interface AlbumSet { id: string; name: string; desc: string; icon: string; test: (i: Info) => boolean; tiers: [number, number, number] }
export const SETS: AlbumSet[] = [
  { id: "circles", name: "Round Table", desc: "Shapes with circle parts", icon: "CuCuCuCu", test: i => i.types.has("C"), tiers: [3, 10, 30] },
  { id: "squares", name: "Square Deal", desc: "Shapes with square parts", icon: "RuRuRuRu", test: i => i.types.has("R"), tiers: [3, 10, 30] },
  { id: "stars", name: "Star Chart", desc: "Shapes with star parts", icon: "SySySySy", test: i => i.types.has("S"), tiers: [3, 10, 30] },
  { id: "fans", name: "Fan Club", desc: "Shapes with fan parts", icon: "WgWgWgWg", test: i => i.types.has("W"), tiers: [3, 10, 30] },
  { id: "mixed", name: "Mosaic", desc: "3 or more part types in one shape", icon: "CrRgSbWy", test: i => i.types.size >= 3, tiers: [2, 6, 15] },
  { id: "pins", name: "Pinboard", desc: "Shapes with pins", icon: "P-P-P-P-:CuCuCuCu", test: i => i.pins, tiers: [2, 8, 20] },
  { id: "crystal", name: "Crystal Cave", desc: "Shapes with crystals", icon: "crcrcrcr", test: i => i.crystals, tiers: [2, 6, 15] },
  { id: "towers", name: "Skyline", desc: "4 layers or more", icon: "CuCuCuCu:RuRuRuRu:CuCuCuCu:RuRuRuRu", test: i => i.layers >= 4, tiers: [2, 6, 15] },
  { id: "rainbow", name: "Rainbow Road", desc: "4 or more colours in one shape", icon: "CrCgCbCy", test: i => i.colors.size >= 4, tiers: [1, 5, 12] },
  { id: "white", name: "Pearl Collection", desc: "Shapes with white", icon: "CwCwCwCw", test: i => i.colors.has("w"), tiers: [2, 6, 15] },
  { id: "plain", name: "Back to Basics", desc: "Unpainted shapes", icon: "SuSuSuSu", test: i => i.colors.size === 0 && i.normal.length > 0, tiers: [3, 8, 20] },
  { id: "hex", name: "Bestagons", desc: "Hexagonal shapes", icon: "HrHgHbHyHcHm", test: i => i.hex, tiers: [1, 5, 15] },
];
export const SET_XP = [150, 400, 1000];

export function album(cards: Card[]) {
  const infos = new Map(cards.map(c => [c.code, info(c.code)]));
  return SETS.map(set => {
    const members = cards.filter(c => set.test(infos.get(c.code)!));
    const tier = set.tiers.filter(n => members.length >= n).length;
    return { set, members, tier, next: set.tiers[tier] };
  });
}
export const albumXp = (cards: Card[]) => album(cards).reduce((a, x) => a + SET_XP.slice(0, x.tier).reduce((p, q) => p + q, 0), 0);

// ---------- Seasonal events: one a month, a theme of shapes to collect ----------
export interface GameEvent { id: string; name: string; desc: string; icon: string; color: string; test: (i: Info) => boolean; goal: number; xp: number }
const EVENTS: Omit<GameEvent, "id">[] = [
  { name: "New Year Rush", desc: "Collect new cards of any kind", icon: "SySySySy:SwSwSwSw", color: "#ffd83d", test: () => true, goal: 10, xp: 800 },
  { name: "Heartbeat", desc: "Collect red or magenta shapes", icon: "SrSrSrSr:CmCmCmCm", color: "#ff4fa3", test: i => i.colors.has("r") || i.colors.has("m"), goal: 5, xp: 700 },
  { name: "Spring Bloom", desc: "Collect green shapes", icon: "WgWgWgWg", color: "#3ee07a", test: i => i.colors.has("g"), goal: 5, xp: 700 },
  { name: "Starfall", desc: "Collect shapes with stars", icon: "SySySySy", color: "#ffd83d", test: i => i.types.has("S"), goal: 5, xp: 700 },
  { name: "Tower Month", desc: "Collect shapes with 3+ layers", icon: "CuCuCuCu:RuRuRuRu:SuSuSuSu", color: "#3d8bff", test: i => i.layers >= 3, goal: 5, xp: 800 },
  { name: "Pin Parade", desc: "Collect shapes with pins", icon: "P-P-P-P-:RbRbRbRb", color: "#9aa4c0", test: i => i.pins, goal: 4, xp: 800 },
  { name: "Summer Fans", desc: "Collect shapes with fans", icon: "WyWyWyWy", color: "#ffb13d", test: i => i.types.has("W"), goal: 5, xp: 700 },
  { name: "Ocean Deep", desc: "Collect blue or cyan shapes", icon: "CbCbCbCb:CcCcCcCc", color: "#3fe6f0", test: i => i.colors.has("b") || i.colors.has("c"), goal: 5, xp: 700 },
  { name: "Mosaic Month", desc: "Collect shapes with 3+ part types", icon: "CrRgSbWy", color: "#b45cff", test: i => i.types.size >= 3, goal: 3, xp: 900 },
  { name: "Spooky Shapes", desc: "Collect shapes with no white, 2+ layers", icon: "SmSmSmSm:RuRuRuRu", color: "#ff7a1a", test: i => !i.colors.has("w") && i.layers >= 2, goal: 5, xp: 700 },
  { name: "Rainbow Week", desc: "Collect shapes with 3+ colours", icon: "CrCgCbCy", color: "#e64cff", test: i => i.colors.size >= 3, goal: 4, xp: 900 },
  { name: "Frost Festival", desc: "Collect crystal shapes", icon: "cwcwcwcw:CcCcCcCc", color: "#7ff7ff", test: i => i.crystals, goal: 3, xp: 1000 },
];
export function currentEvent(t = Date.now()) {
  const d = new Date(t);
  const e = EVENTS[d.getMonth()];
  const start = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
  const end = new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime();
  return { ...e, id: `${d.getFullYear()}-${d.getMonth() + 1}`, start, end };
}
export function eventProgress(cards: Card[], t = Date.now()) {
  const ev = currentEvent(t);
  const got = cards.filter(c => c.firstSeen >= ev.start && c.firstSeen < ev.end && ev.test(info(c.code)));
  return { ev, got, done: got.length >= ev.goal };
}
/** Cards first collected during an event (and matching it) carry that event's stamp. */
export function eventStamp(c: Card) {
  const ev = currentEvent(c.firstSeen);
  return ev.test(info(c.code)) ? ev : null;
}
