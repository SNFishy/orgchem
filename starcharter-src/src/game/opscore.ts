// Frontier operations: outposts, terraforming, wormhole runs, sky events, rival crews, crew members,
import { techOutpost } from "./tech";
// planet card packs and ship looks. Pure data and maths only: nothing here touches the store,
// so defs, collect and the store can all import it without cycles. The actions live in ops.ts.
import { hash32 } from "../gen/rng";
import type { ArchetypeId } from "../gen/catalog";
import type { IngId } from "./potions";
import type { SaveData } from "./types";
import { weekKey } from "./economy";

const H = 3600_000;
const frac = (...p: (number | string)[]) => (hash32(...p) % 100000) / 100000;
const pickW = <T,>(items: T[], w: number[], r: number): T => {
  const tot = w.reduce((a, b) => a + b, 0);
  let x = r * tot;
  for (let i = 0; i < items.length; i++) { x -= w[i]; if (x < 0) return items[i]; }
  return items[items.length - 1];
};

// ================================================================ state
export interface Outpost { id: number; pid: string; arch: ArchetypeId; tier: number; lvl: number; last: number; built: number; made: number }
export interface TerraJob { pid: string; path: string; start: number; end: number }
export interface OpsState {
  outposts: Outpost[];
  nextOutpost: number;
  /** stardust collected from outposts, all time */
  collected: number;
  terra: { job: TerraJob | null; done: Record<string, number>; worlds: Record<string, ArchetypeId> };
  /** sky event type -> times observed */
  sky: Record<string, number>;
  /** event ids already observed (recent windows only) */
  skySeen: string[];
  /** last sky window we told you about */
  skyWin?: number;
  rival: { week: string; pts: number; epic: number; systems: number; wins: number; podiums: number; history: [string, number][]; reward: { week: string; place: number; dust: number; packs: number } | null };
  /** planet codex id -> bitmask of card finishes owned */
  cards: Record<string, number>;
  /** free packs waiting: [standard, premium] */
  packs: [number, number];
  opened: number;
}

export type CrewRole = "navigator" | "engineer" | "scientist" | "botanist" | "quartermaster";
export interface CrewMember { id: number; name: string; role: CrewRole; rarity: number; xp: number; look: number; hired: number }
export interface WormGate { kind: 0 | 1 | 2; risk: number; mult: number; loot: IngId | null }
export interface WormRun { depth: number; pot: number; mats: Partial<Record<IngId, number>>; gates: WormGate[]; start: number; seed: number; log: string[] }
export interface ShipLook { hull: string; trail: string; decal: string; trinket: string }
export interface FleetState {
  crew: CrewMember[];
  active: number[];
  nextId: number;
  recruitDay: string;
  hired: number[];
  look: ShipLook;
  owned: string[];
  worm: { run: WormRun | null; bestDepth: number; bestHaul: number; runs: number; banked: number; relics: number; freeDay: string; week: string; weekBest: number; history: { at: number; depth: number; dust: number; lost: boolean }[] };
}

export function ensureOps(s: SaveData): OpsState {
  const o = (s.ops ??= {
    outposts: [], nextOutpost: 1, collected: 0, terra: { job: null, done: {}, worlds: {} }, sky: {}, skySeen: [],
    rival: { week: "", pts: 0, epic: 0, systems: 0, wins: 0, podiums: 0, history: [], reward: null }, cards: {}, packs: [1, 0], opened: 0,
  });
  return o;
}
export function ensureFleet(s: SaveData): FleetState {
  return (s.fleet ??= {
    crew: [], active: [], nextId: 1, recruitDay: "", hired: [],
    look: { hull: "survey", trail: "ion", decal: "none", trinket: "none" }, owned: [],
    worm: { run: null, bestDepth: 0, bestHaul: 0, runs: 0, banked: 0, relics: 0, freeDay: "", week: "", weekBest: 0, history: [] },
  });
}

// ================================================================ crew
export const ROLES: Record<CrewRole, { name: string; glyph: string; color: string; does: string; unit: string }> = {
  navigator: { name: "Navigator", glyph: "compass", color: "#6bd0ff", does: "Lowers the risk of every wormhole gate", unit: "less gate risk" },
  engineer: { name: "Engineer", glyph: "gear", color: "#ffb35a", does: "Outposts make more, and terraforming runs faster", unit: "outpost output" },
  scientist: { name: "Scientist", glyph: "flask", color: "#b48bff", does: "Raises your luck on every scan", unit: "luck" },
  botanist: { name: "Botanist", glyph: "sprout", color: "#7be08a", does: "Garden plots grow faster", unit: "growth speed" },
  quartermaster: { name: "Quartermaster", glyph: "coin", color: "#ffd36b", does: "More Stardust from every scan", unit: "scan Stardust" },
};
export const ROLE_IDS = Object.keys(ROLES) as CrewRole[];
export const CREW_RARITY = [
  { name: "Rookie", color: "#9aa7b8", bonus: 0.04, cost: 400, w: 50 },
  { name: "Skilled", color: "#5fd39a", bonus: 0.06, cost: 1200, w: 28 },
  { name: "Veteran", color: "#5aa8ff", bonus: 0.09, cost: 3500, w: 14 },
  { name: "Ace", color: "#b48bff", bonus: 0.13, cost: 9000, w: 6 },
  { name: "Legend", color: "#ffc63a", bonus: 0.2, cost: 25000, w: 2 },
];
export const CREW_MAX = 12;
export const CREW_ACTIVE = 3;
export const crewLevel = (xp: number) => Math.min(10, Math.floor(Math.sqrt(xp / 50)) + 1);
export const crewXpFor = (lvl: number) => 50 * (lvl - 1) ** 2;
export const crewBonusOf = (m: CrewMember) => CREW_RARITY[m.rarity].bonus * (1 + 0.1 * (crewLevel(m.xp) - 1));
export const trainCost = (m: CrewMember) => Math.round(150 * crewLevel(m.xp) ** 2 * (1 + m.rarity * 0.4));
/** Total bonus from the crew on duty in one role (0.12 = +12%). */
export function crewBonus(s: SaveData, role: CrewRole): number {
  const f = s.fleet;
  if (!f) return 0;
  let b = 0;
  for (const id of f.active) { const m = f.crew.find((c) => c.id === id); if (m && m.role === role) b += crewBonusOf(m); }
  return Math.min(0.6, b);
}
const FIRST = ["Ari", "Bex", "Cato", "Dara", "Esk", "Fen", "Gil", "Hana", "Iko", "Jun", "Kael", "Lio", "Mira", "Nox", "Oren", "Pia", "Quill", "Rhea", "Sol", "Tamsin", "Uma", "Vey", "Wren", "Xan", "Yara", "Zed", "Juno", "Rook", "Sable", "Teo"];
const LAST = ["Vance", "Okoro", "Lindqvist", "Marr", "Sato", "Quell", "Ibarra", "Drummond", "Kestrel", "Halloway", "Nakamura", "Petrov", "Ashdown", "Reyes", "Thorne", "Vasquez", "Moreau", "Kade", "Ferro", "Lune"];
export interface Recruit { k: number; name: string; role: CrewRole; rarity: number; look: number; cost: number }
/** Today's four recruits at the crew office. */
export function recruitsFor(seed: number, day: string): Recruit[] {
  return [0, 1, 2, 3].map((k) => {
    const rarity = pickW([0, 1, 2, 3, 4], CREW_RARITY.map((r) => r.w), frac(seed, day, k, "rar"));
    const role = ROLE_IDS[hash32(seed, day, k, "role") % ROLE_IDS.length];
    const name = `${FIRST[hash32(seed, day, k, "f") % FIRST.length]} ${LAST[hash32(seed, day, k, "l") % LAST.length]}`;
    return { k, name, role, rarity, look: hash32(seed, day, k, "look"), cost: CREW_RARITY[rarity].cost };
  });
}

// ================================================================ outposts
export const OUTPOST_LEVELS = [
  { name: "Outpost", rate: 1 }, { name: "Settlement", rate: 2.2 }, { name: "Colony", rate: 4 }, { name: "City", rate: 7 }, { name: "Capital", rate: 12 },
];
export const OUTPOST_CAP_H = 12;
export const ARCH_MAT: Record<ArchetypeId, IngId> = {
  barren: "moondust", desert: "crystal", ocean: "biogel", terran: "biogel", jungle: "biogel", tundra: "ringice", ice: "ringice", lava: "crystal",
  toxic: "biogel", gas: "ringice", icegiant: "ringice", eyeball: "stardrop", crystal: "crystal", carbon: "crystal", iron: "moondust", living: "biogel",
  city: "stardrop", shattered: "voidink",
};
const MAT_RATE: Partial<Record<IngId, number>> = { stardrop: 0.15, voidink: 0.06 };
export const outpostSlots = (rank: number) => Math.min(10, 2 + Math.floor(rank / 8));
export const buildCost = (count: number) => 300 * 2 ** count;
export function upgradeOutpostCost(o: Outpost): { dust: number; mats: Partial<Record<IngId, number>> } | null {
  if (o.lvl >= OUTPOST_LEVELS.length - 1) return null;
  const dust = Math.round([800, 2500, 7000, 18000][o.lvl] * (1 + o.tier * 0.3));
  const mats: Partial<Record<IngId, number>> = { [ARCH_MAT[o.arch]]: 4 * (o.lvl + 1) };
  if (o.lvl >= 1) mats.stardrop = (mats.stardrop ?? 0) + 2 * o.lvl;
  return { dust, mats };
}
export const outpostDustRate = (o: Outpost, eng: number) => 20 * (1 + o.tier) * OUTPOST_LEVELS[o.lvl].rate * (1 + eng);
export const outpostMatRate = (o: Outpost, eng: number) => 0.5 * OUTPOST_LEVELS[o.lvl].rate * (MAT_RATE[ARCH_MAT[o.arch]] ?? 1) * (1 + eng);
/** Engineer crew plus the Colony logistics tech, as one outpost multiplier. */
export const engOf = (s: SaveData) => (1 + crewBonus(s, "engineer")) * techOutpost(s) - 1;
export function outpostPending(o: Outpost, eng: number, now: number) {
  const h = Math.max(0, Math.min(OUTPOST_CAP_H, (now - o.last) / H));
  return { hours: h, dust: Math.floor(h * outpostDustRate(o, eng)), mat: Math.floor(h * outpostMatRate(o, eng)), full: h >= OUTPOST_CAP_H };
}

// ================================================================ terraforming
export interface TerraPath { id: string; from: ArchetypeId; to: ArchetypeId; hours: number }
const TP: [ArchetypeId, ArchetypeId, number][] = [
  ["barren", "desert", 1], ["barren", "iron", 1], ["barren", "ocean", 3], ["desert", "ocean", 2], ["desert", "terran", 2], ["desert", "lava", 1],
  ["ocean", "terran", 2], ["ocean", "ice", 1], ["terran", "jungle", 2], ["terran", "living", 6], ["terran", "city", 6], ["jungle", "living", 5],
  ["jungle", "toxic", 1], ["tundra", "terran", 2], ["tundra", "ice", 1], ["ice", "ocean", 1.5], ["ice", "tundra", 1], ["lava", "barren", 1],
  ["lava", "crystal", 3], ["lava", "iron", 2], ["toxic", "terran", 3], ["toxic", "jungle", 3], ["gas", "icegiant", 2], ["icegiant", "gas", 2],
  ["iron", "crystal", 3], ["iron", "carbon", 3], ["carbon", "crystal", 3], ["crystal", "carbon", 3], ["eyeball", "terran", 4], ["shattered", "barren", 2],
  ["shattered", "crystal", 4], ["living", "city", 6],
];
export const TERRA_PATHS: TerraPath[] = TP.map(([from, to, hours]) => ({ id: `${from}>${to}`, from, to, hours }));
export const TERRA_BY_ID = Object.fromEntries(TERRA_PATHS.map((p) => [p.id, p])) as Record<string, TerraPath>;
export function terraCost(p: TerraPath): { dust: number; mats: Partial<Record<IngId, number>> } {
  const mats: Partial<Record<IngId, number>> = { [ARCH_MAT[p.to]]: Math.ceil(2 + p.hours * (MAT_RATE[ARCH_MAT[p.to]] ? 0.4 : 1.5)) };
  if (p.hours >= 4) mats.stardrop = (mats.stardrop ?? 0) + 1;
  return { dust: Math.round(150 * p.hours ** 1.3), mats };
}
export const terraHours = (p: TerraPath, eng: number) => p.hours * (1 - eng / 2);
export const terraReward = (p: TerraPath, first: boolean) => Math.round((first ? 220 : 60) * p.hours);

// ================================================================ wormhole runs
export const WORM_COST = 250;
export const WORM_MAX = 12;
export const WORM_START_POT = 150;
export const GATE_KINDS = [
  { name: "Calm gate", risk: 0.12, mult: 1.25, color: "#5fd39a" },
  { name: "Rough gate", risk: 0.25, mult: 1.6, color: "#ffb35a" },
  { name: "Wild gate", risk: 0.42, mult: 2.2, color: "#ff5f7e" },
];
const LOOT: IngId[] = ["moondust", "biogel", "crystal", "ringice", "stardrop", "voidink"];
export function wormGates(seed: number, depth: number, nav: number): WormGate[] {
  return [0, 1, 2].map((k) => {
    const g = GATE_KINDS[k];
    const lr = frac(seed, depth, k, "loot");
    const loot = lr < 0.35 + k * 0.15 ? LOOT[Math.min(LOOT.length - 1, Math.floor(frac(seed, depth, k, "lt") * (3 + k + depth / 4)))] : null;
    return { kind: k as 0 | 1 | 2, risk: Math.min(0.85, (g.risk + 0.015 * depth) * (1 - nav)), mult: g.mult, loot };
  });
}
export const wormRoll = (run: WormRun, k: number) => frac(run.seed, run.depth, k, "roll");
export interface Captain { name: string; ship: string; color: string }
const CAPTAINS: Captain[] = [
  { name: "Captain Vex Ironside", ship: "Hollow Crown", color: "#ff7a59" }, { name: "Admiral Pell", ship: "Seventh Lantern", color: "#5aa8ff" },
  { name: "Mara Quillon", ship: "Glass Heron", color: "#b48bff" }, { name: "Dax Okonjo", ship: "Rustwing", color: "#ffb35a" },
  { name: "Captain Lysa Thorne", ship: "Night Cartographer", color: "#5fd39a" }, { name: "Old Hobb", ship: "Patience", color: "#c9d1dc" },
  { name: "Kirra Vasq", ship: "Red Meridian", color: "#ff5f7e" }, { name: "Nils Arkwright", ship: "Long Survey", color: "#6bd0ff" },
  { name: "Sister Oriel", ship: "Quiet Orbit", color: "#ffd36b" }, { name: "Tomas Reyes-Kade", ship: "Comet Pilgrim", color: "#9cf2c4" },
];
/** This week's wormhole leaderboard: deterministic rival captains around your level. */
export function wormBoard(seed: number, week: string, rank: number) {
  return [0, 1, 2, 3, 4, 5].map((i) => {
    const c = CAPTAINS[(hash32(seed, week, "wc") + i * 3) % CAPTAINS.length];
    const depth = 3 + Math.floor(frac(seed, week, i, "wd") * 9);
    const haul = Math.round(WORM_START_POT * 1.5 ** depth * (0.6 + frac(seed, week, i, "wh")) * (1 + rank / 40));
    return { ...c, depth, haul };
  });
}

// ================================================================ sky events
export interface SkyDef { id: string; name: string; glyph: string; color: string; rarity: number; blurb: string; mat: IngId }
export const SKY: SkyDef[] = [
  { id: "meteor", name: "Meteor shower", glyph: "comet", color: "#ffd36b", rarity: 0, blurb: "A stream of grit burning up in a world's upper air.", mat: "moondust" },
  { id: "aurora", name: "Great aurora", glyph: "sparkle", color: "#7be08a", rarity: 0, blurb: "A solar storm paints every pole green and violet.", mat: "biogel" },
  { id: "eclipse", name: "Triple eclipse", glyph: "moon", color: "#c9d1dc", rarity: 0, blurb: "Three moons line up across one sun.", mat: "moondust" },
  { id: "flare", name: "Stellar flare", glyph: "flame", color: "#ff9a4a", rarity: 0, blurb: "A star throws off a burst of light and plasma.", mat: "crystal" },
  { id: "dustwave", name: "Dust wave", glyph: "dust", color: "#d9b98a", rarity: 0, blurb: "A thin cloud sweeps through the system.", mat: "moondust" },
  { id: "transit", name: "Grand transit", glyph: "orrery", color: "#6bd0ff", rarity: 0, blurb: "Every planet crosses its star within one hour.", mat: "ringice" },
  { id: "comet", name: "Great comet", glyph: "comet", color: "#9cf2ff", rarity: 1, blurb: "A bright comet with a tail longer than the system.", mat: "ringice" },
  { id: "glow", name: "Zodiacal glow", glyph: "sparkle", color: "#ffe9a8", rarity: 1, blurb: "Sunlight scattering off dust lights the whole sky.", mat: "crystal" },
  { id: "ringrain", name: "Ring rain", glyph: "ring", color: "#cfefff", rarity: 1, blurb: "A giant's rings slowly fall into its clouds.", mat: "ringice" },
  { id: "bloom", name: "Ocean bloom", glyph: "drop", color: "#5fd39a", rarity: 1, blurb: "Plankton light up a whole ocean world.", mat: "biogel" },
  { id: "storm", name: "Superstorm", glyph: "bolt", color: "#b6c8ff", rarity: 1, blurb: "A storm the size of a planet spins up overnight.", mat: "ringice" },
  { id: "impact", name: "Moon impact", glyph: "target", color: "#ff7a59", rarity: 1, blurb: "A stray rock strikes a moon. The flash is seen light years away.", mat: "crystal" },
  { id: "nova", name: "Nova", glyph: "star", color: "#fff1a8", rarity: 2, blurb: "A white dwarf flares to ten thousand times its light.", mat: "stardrop" },
  { id: "pulsar", name: "Pulsar glitch", glyph: "radiation", color: "#9cf2c4", rarity: 2, blurb: "A pulsar skips a beat as its crust cracks.", mat: "crystal" },
  { id: "cloud", name: "Comet cloud", glyph: "constellation", color: "#cfe3ff", rarity: 2, blurb: "Hundreds of comets fall inward at once.", mat: "ringice" },
  { id: "flood", name: "Lava flood", glyph: "flame", color: "#ff5a3a", rarity: 2, blurb: "A volcanic world turns half its surface to fire.", mat: "crystal" },
  { id: "bioflash", name: "Biolume flash", glyph: "leaf", color: "#a8ff3a", rarity: 2, blurb: "A living world blinks all at once, then goes dark.", mat: "biogel" },
  { id: "supernova", name: "Supernova", glyph: "radiation", color: "#ffd0f0", rarity: 3, blurb: "A star tears itself apart and outshines its galaxy.", mat: "stardrop" },
  { id: "gammaburst", name: "Gamma ray burst", glyph: "bolt", color: "#d7b8ff", rarity: 3, blurb: "Two seconds of the brightest light there is.", mat: "voidink" },
  { id: "rogue", name: "Rogue flyby", glyph: "planet", color: "#8a96b0", rarity: 3, blurb: "A starless planet drifts through the system.", mat: "moondust" },
  { id: "kilonova", name: "Kilonova", glyph: "hole", color: "#ffb0d8", rarity: 3, blurb: "Two neutron stars meet and forge gold.", mat: "stardrop" },
  { id: "merger", name: "Black hole merger", glyph: "hole", color: "#9a6bff", rarity: 4, blurb: "Space itself rings like a bell.", mat: "voidink" },
  { id: "starbirth", name: "Star ignition", glyph: "sparkle", color: "#fff6c8", rarity: 4, blurb: "A new star switches on for the first time.", mat: "stardrop" },
  { id: "echo", name: "Light echo", glyph: "warp", color: "#9cf2ff", rarity: 4, blurb: "An old explosion lights up the dust around it, years later.", mat: "voidink" },
];
export const SKY_BY_ID = Object.fromEntries(SKY.map((e) => [e.id, e])) as Record<string, SkyDef>;
export const SKY_RARITY = [
  { name: "Common", color: "#9aa7b8", w: 40 }, { name: "Uncommon", color: "#5fd39a", w: 26 }, { name: "Rare", color: "#5aa8ff", w: 16 },
  { name: "Epic", color: "#b48bff", w: 6 }, { name: "Legendary", color: "#ffc63a", w: 2 },
];
export const SKY_MS = 3 * H;
export const skyWindow = (t = Date.now()) => Math.floor(t / SKY_MS);
export interface SkyEvent { id: string; type: string; g: number; s: number; win: number; ends: number }
/** The events in the sky during one window. Galaxies and systems come from the ones you could reach. */
export function skyEvents(seed: number, unlocked: number[], baseCounts: number[], win: number): SkyEvent[] {
  const n = 2 + (hash32(seed, win, "skyn") % 2);
  const out: SkyEvent[] = [];
  for (let k = 0; k < n; k++) {
    const rar = pickW([0, 1, 2, 3, 4], SKY_RARITY.map((r) => r.w), frac(seed, win, k, "skyr"));
    const pool = SKY.filter((e) => e.rarity === rar);
    const type = pool[hash32(seed, win, k, "skyt") % pool.length].id;
    const g = unlocked[hash32(seed, win, k, "skyg") % unlocked.length];
    const s = hash32(seed, win, k, "skys") % Math.max(1, baseCounts[g] ?? 1);
    out.push({ id: `${win}:${k}`, type, g, s, win, ends: (win + 1) * SKY_MS });
  }
  return out;
}
export const skyReward = (e: SkyDef) => ({ dust: 80 * (1 + e.rarity) ** 2, mat: 1 + e.rarity, xp: 25 * (1 + e.rarity) });

// ================================================================ rivals
export interface Rival { name: string; ship: string; color: string; pace: number }
/** The three survey crews racing you in this universe. */
export function rivalsFor(seed: number, realm: number): Rival[] {
  const used = new Set<number>();
  const out: Rival[] = [];
  for (let k = 0; out.length < 3; k++) {
    const i = hash32(seed, realm, k, "rv") % CAPTAINS.length;
    if (used.has(i)) continue;
    used.add(i);
    out.push({ ...CAPTAINS[i], pace: 0.6 + 0.3 * out.length + frac(seed, realm, k, "rp") * 0.25 });
  }
  return out;
}
/** When the current ISO week started (Monday 00:00 local). */
export function weekStart(d = new Date()) {
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  t.setDate(t.getDate() - ((t.getDay() + 6) % 7));
  return t.getTime();
}
/** A rival's points so far this week. They push on day and night, faster when you rank up. */
export function rivalScore(seed: number, week: string, r: Rival, idx: number, rank: number, at: number, wStart: number) {
  const days = Math.max(0, Math.min(7, (at - wStart) / (24 * H)));
  const form = 0.75 + frac(seed, week, idx, "form") * 0.5;
  const perDay = (6 + rank * 0.9) * r.pace * form;
  // they work in bursts: a small wobble so the race shifts during the day
  const wob = 1 + 0.08 * Math.sin(days * 3.1 + idx * 2);
  return Math.round(perDay * days * wob);
}
export const RIVAL_PRIZES = [{ dust: 3000, packs: 1 }, { dust: 1500, packs: 1 }, { dust: 800, packs: 0 }, { dust: 300, packs: 0 }];
export const thisWeek = () => weekKey();
const NEWS = [
  (r: Rival, n: number) => `${r.name} charted ${n} systems before breakfast.`,
  (r: Rival, n: number) => `The ${r.ship} logged ${Math.max(1, n % 5)} Epic finds in one sweep.`,
  (r: Rival, _n: number) => `${r.name} is refitting the ${r.ship}'s scanner. Expect a push.`,
  (r: Rival, n: number) => `The ${r.ship} was seen ${n} light years past the frontier.`,
  (r: Rival, _n: number) => `${r.name} says your charts are "adequate".`,
  (r: Rival, n: number) => `Rumour: the ${r.ship} found a world worth ${n * 100} Stardust.`,
];
export function rivalNews(seed: number, rivals: Rival[], day: string) {
  return [0, 1, 2].map((k) => {
    const r = rivals[hash32(seed, day, k, "nr") % rivals.length];
    return { r, text: NEWS[hash32(seed, day, k, "nt") % NEWS.length](r, 4 + (hash32(seed, day, k, "nn") % 20)) };
  });
}

// ================================================================ card packs
export const FINISHES = [
  { id: "plain", name: "Plain", color: "#9aa7b8", dupe: 10 },
  { id: "foil", name: "Foil", color: "#cfe3ff", dupe: 30 },
  { id: "holo", name: "Holo", color: "#b48bff", dupe: 80 },
  { id: "full", name: "Full art", color: "#5fd3ff", dupe: 250 },
  { id: "gold", name: "Gold art", color: "#ffc63a", dupe: 800 },
];
export const PACKS = [
  { id: 0, name: "Survey pack", cost: 400, w: [70, 20, 7, 2.5, 0.5], frame: 0.12, blurb: "5 cards from worlds you own. Mostly plain, sometimes shiny." },
  { id: 1, name: "Collector pack", cost: 1800, w: [0, 55, 30, 12, 3], frame: 0.35, blurb: "5 cards, every one foil or better. Better odds of a frame." },
];
export const CARDS_PER_PACK = 5;
export const popcount = (m: number) => { let c = 0; while (m) { c += m & 1; m >>>= 1; } return c; };
export const cardsOwned = (o: OpsState) => Object.values(o.cards).reduce((a, m) => a + popcount(m), 0);
export const rollFinish = (pack: number, r: number) => pickW([0, 1, 2, 3, 4], PACKS[pack].w, r);

// ================================================================ ship looks
export interface LookCtx { rank: number; codex: number; depth: number; outposts: number; cards: number; sky: number; wins: number; terra: number; crew: number }
export interface LookDef { id: string; name: string; a: string; b?: string; glyph?: string; need?: (c: LookCtx) => boolean; text?: string; dust?: number }
export const HULLS: LookDef[] = [
  { id: "survey", name: "Survey white", a: "#e8eef7", b: "#8ea3c2" },
  { id: "slate", name: "Slate", a: "#7d8aa3", b: "#3a4458", need: (c) => c.rank >= 3, text: "Reach rank 3" },
  { id: "ember", name: "Ember", a: "#ff8a4a", b: "#9a2b1a", need: (c) => c.rank >= 8, text: "Reach rank 8" },
  { id: "tide", name: "Tide", a: "#5ad1ff", b: "#1a4f9a", need: (c) => c.codex >= 60, text: "Find 60 codex entries" },
  { id: "moss", name: "Moss", a: "#8be07a", b: "#2a6a3a", need: (c) => c.outposts >= 2, text: "Run 2 outposts" },
  { id: "violet", name: "Violet", a: "#c49bff", b: "#4a2a8a", need: (c) => c.depth >= 6, text: "Reach depth 6 in a wormhole" },
  { id: "rose", name: "Rose gold", a: "#ffc2b0", b: "#b8645a", dust: 5000 },
  { id: "carbon", name: "Carbon", a: "#3a3f4a", b: "#0e1016", dust: 8000 },
  { id: "aurora", name: "Aurora", a: "#7bffd0", b: "#7a4aff", need: (c) => c.sky >= 15, text: "Watch 15 sky events" },
  { id: "royal", name: "Royal", a: "#ffd36b", b: "#5a2a9a", need: (c) => c.wins >= 1, text: "Win a rival week" },
  { id: "holo", name: "Holo", a: "#9cf2ff", b: "#ff9cf2", need: (c) => c.cards >= 100, text: "Own 100 cards" },
  { id: "void", name: "Void", a: "#1a0f2e", b: "#9a6bff", need: (c) => c.depth >= 12, text: "Clear a full wormhole run" },
];
export const TRAILS: LookDef[] = [
  { id: "ion", name: "Ion blue", a: "#6bd0ff" },
  { id: "plasma", name: "Plasma", a: "#ff7a59", need: (c) => c.rank >= 5, text: "Reach rank 5" },
  { id: "verdant", name: "Verdant", a: "#7be08a", need: (c) => c.terra >= 3, text: "Finish 3 terraforms" },
  { id: "gold", name: "Gilded", a: "#ffd36b", dust: 4000 },
  { id: "rainbow", name: "Prism", a: "#ff6b9a", b: "#6bd0ff", need: (c) => c.cards >= 40, text: "Own 40 cards" },
  { id: "comet", name: "Comet tail", a: "#cfefff", need: (c) => c.sky >= 5, text: "Watch 5 sky events" },
  { id: "void", name: "Void wake", a: "#9a6bff", need: (c) => c.depth >= 8, text: "Reach depth 8 in a wormhole" },
  { id: "ghost", name: "Ghost", a: "#e8eef7", need: (c) => c.crew >= 5, text: "Hire 5 crew" },
];
export const DECALS: LookDef[] = [
  { id: "none", name: "Plain", a: "transparent" },
  { id: "stripe", name: "Racing stripe", a: "#ffffff", need: (c) => c.rank >= 2, text: "Reach rank 2" },
  { id: "chevron", name: "Chevrons", a: "#ffd36b", need: (c) => c.outposts >= 1, text: "Build an outpost" },
  { id: "stars", name: "Star field", a: "#fff6c8", need: (c) => c.sky >= 3, text: "Watch 3 sky events" },
  { id: "flames", name: "Flames", a: "#ff7a59", dust: 3000 },
  { id: "checker", name: "Checker", a: "#ffffff", need: (c) => c.wins >= 1, text: "Win a rival week" },
  { id: "eye", name: "Watcher's eye", a: "#9cf2ff", need: (c) => c.codex >= 150, text: "Find 150 codex entries" },
  { id: "crown", name: "Crown", a: "#ffc63a", need: (c) => c.rank >= 25, text: "Reach rank 25" },
];
export const TRINKETS: LookDef[] = [
  { id: "none", name: "Nothing", a: "transparent" },
  { id: "plant", name: "Desk plant", a: "#7be08a", glyph: "sprout", need: (c) => c.terra >= 1, text: "Finish a terraform" },
  { id: "dice", name: "Fuzzy dice", a: "#ff6b9a", glyph: "dice", dust: 1500 },
  { id: "globe", name: "Snow globe", a: "#cfefff", glyph: "globe", need: (c) => c.outposts >= 3, text: "Run 3 outposts" },
  { id: "compass", name: "Brass compass", a: "#ffb35a", glyph: "compass", need: (c) => c.crew >= 1, text: "Hire a crew member" },
  { id: "trophy", name: "Tiny trophy", a: "#ffd36b", glyph: "trophy", need: (c) => c.wins >= 1, text: "Win a rival week" },
  { id: "card", name: "Lucky card", a: "#b48bff", glyph: "card", need: (c) => c.cards >= 20, text: "Own 20 cards" },
  { id: "orb", name: "Wormhole orb", a: "#9a6bff", glyph: "orb", need: (c) => c.depth >= 4, text: "Reach depth 4 in a wormhole" },
];
export const LOOK_SLOTS = { hull: HULLS, trail: TRAILS, decal: DECALS, trinket: TRINKETS } as const;
export type LookSlot = keyof typeof LOOK_SLOTS;
export function lookOpen(def: LookDef, ctx: LookCtx, owned: string[], slot: LookSlot) {
  if (def.dust) return owned.includes(`${slot}:${def.id}`);
  return !def.need || def.need(ctx);
}

// ================================================================ hooks
/** The store calls these after a scan is committed and on every play tick. ops.ts fills them in. */
export const opsHooks: {
  commit: ((s: SaveData, systems: { g: number; s: number }[], finds: { tier: number }[]) => void) | null;
  tick: ((s: SaveData, now: number) => void) | null;
  /** a sky event was watched (online play shares the count) */
  sky?: ((type: string) => void) | null;
} = { commit: null, tick: null };
