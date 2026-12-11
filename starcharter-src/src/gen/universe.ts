// Procedural universe: galaxies -> star systems -> planets. Everything is a pure function of the
// universe seed and an address, so nothing generated needs to be saved.
import { Rng, hash32 } from "./rng";
import { PALETTES, REALM } from "./realms";
import {
  tint, ARCHETYPES, ARCH_BY_ID, PHEN_BY_ID, STARS, STRAINS, STRAIN_TOTAL_W, STAR_BY_ID, TRAITS, TRAIT_BY_ID, morphOf, morphsFor, pointsToTier,
  type Archetype, type ArchetypeId, type StarClassId, type Subtype, type Tier, type TraitId,
} from "./catalog";

export type GalaxyShape = "spiral" | "barred" | "elliptical" | "ring" | "irregular" | "dwarf" | "shattered";

export const SHAPE_NAMES: Record<GalaxyShape, string> = {
  spiral: "Spiral", barred: "Barred spiral", elliptical: "Elliptical", ring: "Ring", irregular: "Irregular",
  dwarf: "Dwarf", shattered: "Shattered",
};

export interface GalaxyDef {
  index: number;
  seed: number;
  name: string;
  shape: GalaxyShape;
  tier: number;
  arms: number;
  twist: number;
  pos: [number, number, number];
  tilt: [number, number];
  scale: number; // visual size in universe view
  core: string;
  arm: string;
  dust: string;
  /** systems charted so far plus the open frontier: grows without end as you explore */
  systemCount: number;
  /** the galaxy's core systems; frontier systems beyond this are added in waves */
  baseCount: number;
  links: number[]; // warp routes to lower-tier galaxies
  blurb: string;
}

export interface SystemDef {
  g: number;
  s: number;
  seed: number;
  name: string;
  pos: [number, number, number];
  star: StarClassId;
  companion: StarClassId | null;
  planetCount: number;
}

export interface MoonDef {
  size: number; // relative to planet
  dist: number; // in planet radii
  speed: number;
  color: string;
  phase: number;
}

export interface PlanetTrait {
  id: TraitId;
  signal: number; // detection difficulty 0..1
}

export interface PlanetDef {
  id: string; // "g-s-p"
  g: number;
  s: number;
  p: number;
  seed: number;
  name: string;
  archetype: ArchetypeId;
  subtype: string;
  codexId: string;
  radius: number; // Earth radii
  mass: number; // Earth masses
  orbit: number; // AU
  period: number; // days
  day: number; // hours
  temp: number; // kelvin
  atmosphere: string;
  tilt: number; // radians
  rings: null | { inner: number; outer: number; color: string; opacity: number; tilt: number };
  moons: MoonDef[];
  traits: PlanetTrait[];
  faint: number; // detection difficulty 0..~1.05
  quality: number; // natural specimen quality 0..1
  morph: string;
  colossal: boolean;
  basePoints: number; // archetype + subtype + star
  /** natural colour form (see STRAINS), 0 classic */
  strain?: number;
}

// ---------- names ----------
const SYL_A = ["ka", "ve", "or", "an", "the", "sa", "ri", "lo", "my", "zu", "e", "ae", "ty", "ul", "no", "ha", "ce", "ix", "dra", "ser", "qua", "bel", "ost", "vin", "cal", "pho", "ner", "ish", "tal", "yr"];
const SYL_B = ["ra", "lis", "dor", "ven", "tis", "mar", "los", "nae", "rix", "thos", "lon", "ria", "sus", "phe", "kar", "dun", "mia", "ros", "tia", "nox", "lea", "von", "cus", "dris", "mon", "ael"];
const SYL_C = ["", "", "", "a", "on", "is", "us", "ar", "eth", "ion", "ux", "ae"];

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export function makeName(rng: Rng, long = false): string {
  let n = rng.pick(SYL_A) + rng.pick(SYL_B);
  if (long || rng.chance(0.35)) n += rng.pick(SYL_C);
  return cap(n);
}
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

const GALAXY_SUFFIX: Record<GalaxyShape, string[]> = {
  spiral: ["Spiral", "Whorl", "Pinwheel", "Reach"],
  barred: ["Bar", "Crossing", "Span"],
  elliptical: ["Expanse", "Halo", "Lantern"],
  ring: ["Ring", "Crown", "Halo"],
  irregular: ["Cloud", "Drift", "Tangle"],
  dwarf: ["Cluster", "Mote", "Ember"],
  shattered: ["Shards"],
};

const SHAPE_BLURB: Record<GalaxyShape, string> = {
  spiral: "Graceful arms of young blue stars around an old golden core.",
  barred: "A bright bar of stars feeds two sweeping arms.",
  elliptical: "An ancient swarm of old red stars. Quiet, but full of survivors.",
  ring: "A perfect ring of star formation, rich in crystal worlds.",
  irregular: "A torn, chaotic galaxy still forming its first stars.",
  dwarf: "A small satellite galaxy, tightly packed and strange.",
  shattered: "Something tore this galaxy apart. Its fragments hold the rarest worlds there are.",
};

// ---------- universe ----------
const TIER_COUNTS = [1, 2, 2, 2, 2, 2, 1];
export const GALAXY_COUNT = TIER_COUNTS.reduce((a, b) => a + b, 0);
export const MAX_TIER = TIER_COUNTS.length - 1;

const universeCache = new Map<number, GalaxyDef[]>();

export function getGalaxies(useed: number): GalaxyDef[] {
  const hit = universeCache.get(useed);
  if (hit) return hit;
  const rng = new Rng(hash32(useed, "universe"));
  const out: GalaxyDef[] = [];
  const shapesPool: GalaxyShape[] = ["spiral", "barred", "elliptical", "ring", "irregular", "dwarf", "spiral", "barred", "elliptical", "irregular"];
  // shuffle pool
  for (let i = shapesPool.length - 1; i > 0; i--) {
    const j = Math.floor(rng.next() * (i + 1));
    [shapesPool[i], shapesPool[j]] = [shapesPool[j], shapesPool[i]];
  }
  // make sure a ring galaxy exists early-ish
  const ringIdx = shapesPool.indexOf("ring");
  if (ringIdx > 4) [shapesPool[ringIdx], shapesPool[2]] = [shapesPool[2], shapesPool[ringIdx]];
  let idx = 0;
  let poolI = 0;
  const usedNames = new Set<string>();
  const baseAngle = rng.range(0, Math.PI * 2);
  for (let tier = 0; tier < TIER_COUNTS.length; tier++) {
    for (let k = 0; k < TIER_COUNTS[tier]; k++) {
      const gseed = hash32(useed, "galaxy", idx);
      const gr = new Rng(gseed);
      const shape: GalaxyShape = tier === 0 ? "spiral" : tier === MAX_TIER ? "shattered" : shapesPool[poolI++ % shapesPool.length];
      let name = "";
      do name = makeName(gr, true); while (usedNames.has(name));
      usedNames.add(name);
      const dist = tier === 0 ? 0 : 220 + tier * 230 + gr.range(-40, 40);
      const ang = baseAngle + tier * 1.05 + (k === 0 ? -0.42 : 0.42) * (TIER_COUNTS[tier] > 1 ? 1 : 0) + gr.range(-0.12, 0.12);
      const pos: [number, number, number] = [Math.cos(ang) * dist, gr.range(-90, 90) * Math.min(1, tier / 2), Math.sin(ang) * dist];
      const hue = gr.next();
      const palettes = [
        { core: "#ffd9a0", arm: "#8fb8ff", dust: "#ff9fd0" },
        { core: "#ffe6b8", arm: "#a0d8ff", dust: "#c49bff" },
        { core: "#ffcf8a", arm: "#b5a8ff", dust: "#ff8fa8" },
        { core: "#fff0c8", arm: "#7fe0ff", dust: "#8fa8ff" },
        { core: "#ffc0a0", arm: "#ffa8d8", dust: "#a08fff" },
      ];
      let pal = palettes[Math.floor(hue * palettes.length)];
      if (shape === "elliptical") pal = { core: "#ffd4a0", arm: "#ffb88a", dust: "#ff9a7a" };
      if (shape === "ring") pal = { core: "#fff2d8", arm: "#9fe8ff", dust: "#d8a8ff" };
      if (shape === "shattered") pal = { core: "#ff8ac8", arm: "#b48aff", dust: "#ff5c8a" };
      if (REALM) { const P = PALETTES[REALM]; const f = (c: string) => tint(P.tint, Math.min(0.6, P.amount * 1.6))(c); pal = { core: f(pal.core), arm: f(pal.arm), dust: f(pal.dust) }; }
      const systemCount =
        tier === 0 ? 420 :
        shape === "dwarf" ? gr.int(260, 340) :
        shape === "elliptical" ? gr.int(620, 760) :
        shape === "shattered" ? 900 :
        gr.int(480, 680);
      out.push({
        index: idx,
        seed: gseed,
        name: `${name} ${gr.pick(GALAXY_SUFFIX[shape])}`,
        shape,
        tier,
        arms: shape === "barred" ? 2 : gr.int(2, 4),
        twist: gr.range(2.2, 4.2) * (gr.chance(0.5) ? 1 : -1),
        pos,
        tilt: [gr.range(-0.6, 0.6), gr.range(0, Math.PI * 2)],
        scale: shape === "dwarf" ? 38 : shape === "elliptical" ? 70 : shape === "shattered" ? 95 : 75 + gr.range(-8, 12),
        ...pal,
        systemCount,
        baseCount: systemCount,
        links: [],
        blurb: SHAPE_BLURB[shape],
      });
      idx++;
    }
  }
  // warp routes: each galaxy links to the nearest galaxy (or two) of the tier below
  for (const g of out) {
    if (g.tier === 0) continue;
    const below = out.filter((o) => o.tier === g.tier - 1);
    below.sort((a, b) => d2(a.pos, g.pos) - d2(b.pos, g.pos));
    g.links = below.slice(0, g.tier === MAX_TIER ? below.length : 1).map((b) => b.index);
    // a cross-link makes the map feel like a network rather than a list
    if (below.length > 1 && g.tier !== MAX_TIER && new Rng(g.seed).chance(0.5)) g.links.push(below[1].index);
  }
  universeCache.set(useed, out);
  return out;
}

function d2(a: number[], b: number[]) {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
}

// ---------- galaxy shapes ----------
/** A point inside a galaxy's shape, in local units (radius ~100). `rng` drives it. */
export function shapePoint(g: GalaxyDef, rng: Rng, spread = 1): [number, number, number] {
  const R = 100;
  switch (g.shape) {
    case "spiral":
    case "barred": {
      if (g.shape === "barred" && rng.chance(0.22)) {
        const x = rng.range(-1, 1) * R * 0.38;
        return [x, rng.normal() * 2.5, rng.normal() * 6 * spread];
      }
      if (rng.chance(0.16)) {
        const r = Math.abs(rng.normal()) * R * 0.12;
        const th = rng.range(0, Math.PI * 2);
        const ph = Math.acos(rng.range(-1, 1));
        return [r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th)];
      }
      const arm = rng.int(0, g.arms - 1);
      const r = (g.shape === "barred" ? 0.3 : 0.1) * R + Math.pow(rng.next(), 0.85) * R * 0.88;
      const t = r / R;
      const ang = (arm / g.arms) * Math.PI * 2 + t * g.twist + rng.normal() * 0.22 * spread * (1.2 - t * 0.5);
      const off = rng.normal() * 4 * spread;
      return [Math.cos(ang) * r + off, rng.normal() * (3.2 - t * 2) * spread, Math.sin(ang) * r + rng.normal() * 4 * spread];
    }
    case "elliptical": {
      const r = Math.pow(rng.next(), 1.6) * R;
      const th = rng.range(0, Math.PI * 2);
      const ph = Math.acos(rng.range(-1, 1));
      return [r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.62, r * Math.sin(ph) * Math.sin(th) * 0.85];
    }
    case "ring": {
      if (rng.chance(0.12)) {
        const r = Math.abs(rng.normal()) * R * 0.1;
        const th = rng.range(0, Math.PI * 2);
        return [Math.cos(th) * r, rng.normal() * 3, Math.sin(th) * r];
      }
      const th = rng.range(0, Math.PI * 2);
      const r = R * 0.78 + rng.normal() * 7 * spread;
      return [Math.cos(th) * r, rng.normal() * 3 * spread, Math.sin(th) * r];
    }
    case "irregular": {
      const cr = new Rng(g.seed ^ 0x51ed);
      const clumps = 6;
      const c = rng.int(0, clumps - 1);
      for (let i = 0; i < c; i++) { cr.next(); cr.next(); cr.next(); }
      const cx = cr.range(-60, 60), cz = cr.range(-60, 60), cy = cr.range(-12, 12);
      const s = 18 + (c % 3) * 8;
      return [cx + rng.normal() * s, cy + rng.normal() * s * 0.4, cz + rng.normal() * s];
    }
    case "dwarf": {
      const r = Math.pow(rng.next(), 1.2) * R * 0.6;
      const th = rng.range(0, Math.PI * 2);
      const ph = Math.acos(rng.range(-1, 1));
      return [r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.8, r * Math.sin(ph) * Math.sin(th)];
    }
    case "shattered": {
      const cr = new Rng(g.seed ^ 0xbeef);
      const shards = 7;
      const c = rng.int(0, shards - 1);
      for (let i = 0; i < c; i++) { cr.next(); cr.next(); cr.next(); cr.next(); }
      const ang = (c / shards) * Math.PI * 2 + cr.range(-0.3, 0.3);
      const dist = cr.range(35, 85);
      const cx = Math.cos(ang) * dist, cz = Math.sin(ang) * dist, cy = cr.range(-20, 20);
      const rot = cr.range(0, Math.PI);
      const len = rng.normal() * 16;
      const w = rng.normal() * 4;
      return [cx + Math.cos(rot) * len - Math.sin(rot) * w, cy + rng.normal() * 3, cz + Math.sin(rot) * len + Math.cos(rot) * w];
    }
  }
}

// ---------- systems ----------
const systemCache = new Map<string, SystemDef[]>();

function starWeights(g: GalaxyDef): Record<StarClassId, number> {
  const ex = 1 + 0.45 * g.tier;
  const w: Record<StarClassId, number> = { L: 0, RG: 0, C: 0, WR: 0, MAG: 0, M: 40, K: 22, G: 15, F: 8, A: 5, B: 2 * ex, O: 0.6 * ex, WD: 4 * ex, NS: 1 * ex, PSR: 0.7 * ex, BH: 0.5 * ex };
  if (g.shape === "elliptical") { w.M *= 1.4; w.K *= 1.3; w.O *= 0.2; w.B *= 0.3; w.WD *= 2; }
  if (g.shape === "irregular") { w.O *= 2.5; w.B *= 2.5; w.A *= 1.5; }
  if (g.shape === "dwarf") { w.PSR *= 2.5; w.NS *= 2.5; }
  if (g.shape === "shattered") { w.BH *= 6; w.NS *= 3; w.PSR *= 3; w.O *= 2; }
  return w;
}

/** How many systems each frontier wave adds to a galaxy. */
export const frontierStep = (g: { baseCount: number }) => Math.max(60, Math.round(g.baseCount / 2));
/** Share of a galaxy that must be charted before the frontier opens another wave. */
export const FRONTIER_AT = 0.6;
/** Point every galaxy at the number of frontier waves this save has opened. */
export function applyFrontier(useed: number, waves: Record<number, number> | undefined) {
  for (const g of getGalaxies(useed)) g.systemCount = g.baseCount + (waves?.[g.index] ?? 0) * frontierStep(g);
}

export function getSystems(useed: number, g: GalaxyDef): SystemDef[] {
  const key = `${useed}:${g.index}:${g.systemCount}`;
  const hit = systemCache.get(key);
  if (hit) return hit;
  const w = starWeights(g);
  const ids = STARS.map((s) => s.id);
  const out: SystemDef[] = [];
  const usedNames = new Set<string>();
  const step = frontierStep(g);
  for (let s = 0; s < g.systemCount; s++) {
    const seed = hash32(useed, g.index, "sys", s);
    const r = new Rng(seed);
    // frontier waves spread a little further out each time
    const pos = shapePoint(g, r, s < g.baseCount ? 1 : 1 + 0.08 * Math.ceil((s - g.baseCount + 1) / step));
    let star = r.weighted(ids.filter((id) => w[id] > 0), (id) => w[id]);
    // rarer star classes are carved out of the common ones with their own random stream
    const xr = new Rng(hash32(seed, "xstar"));
    const ex = 1 + 0.45 * g.tier;
    if (star === "M" && xr.chance(0.08)) star = "L";
    else if ((star === "K" || star === "G") && xr.chance(0.04 * ex)) star = xr.chance(0.3) ? "C" : "RG";
    else if ((star === "O" || star === "B") && xr.chance(0.14 * ex)) star = "WR";
    else if ((star === "NS" || star === "PSR") && xr.chance(0.3)) star = "MAG";
    let name = makeName(r);
    if (usedNames.has(name)) name = `${name}-${r.int(2, 99)}`;
    usedNames.add(name);
    const companion = r.chance(0.12) && star !== "BH" ? r.weighted(["M", "K", "WD", "G"] as StarClassId[], (x) => (x === "M" ? 5 : x === "K" ? 3 : 1)) : null;
    const planetCount = star === "PSR" || star === "NS" || star === "MAG" ? r.int(1, 4) : star === "BH" ? r.int(1, 5) : r.weighted([1, 2, 3, 4, 5, 6, 7, 8, 9], (n) => [3, 7, 10, 12, 12, 10, 7, 4, 2][n - 1]);
    out.push({ g: g.index, s, seed, name, pos, star, companion, planetCount });
  }
  systemCache.set(key, out);
  return out;
}

// ---------- planets ----------
function archWeight(a: Archetype, T: number, giant: boolean, star: StarClassId, g: GalaxyDef): number {
  if (a.giant !== giant) return 0;
  const tierBoost = 1 + 0.3 * g.tier;
  const exotic = STAR_BY_ID[star].exotic;
  const deadStar = star === "NS" || star === "PSR" || star === "WD" || star === "MAG";
  switch (a.id) {
    case "gas": return T > 110 ? 8 : 2;
    case "icegiant": return T < 170 ? 6 : 0.3;
    case "lava": return T > 850 ? 10 : T > 600 ? 3 : 0;
    case "toxic": return T > 380 && T < 950 ? 5 : 0;
    case "desert": return T > 270 && T < 560 ? 6 : 0;
    case "barren": return deadStar ? 6 : 4.5;
    case "ocean": return T > 235 && T < 370 ? 4.5 : 0;
    case "terran": return T > 250 && T < 330 && !deadStar ? 2.6 * tierBoost : 0;
    case "jungle": return T > 265 && T < 350 && !deadStar ? 3 * tierBoost : 0;
    case "tundra": return T > 185 && T < 275 ? 4 : 0;
    case "ice": return T < 230 ? 8 : 0;
    case "eyeball": return (star === "M" || star === "K") && T > 200 && T < 480 ? 2.2 * tierBoost : 0;
    case "crystal": {
      if (T > 650) return 0;
      let w = 0.2 * tierBoost;
      if (g.shape === "ring") w *= 12;
      return w;
    }
    case "carbon": return T > 220 && T < 1300 ? 0.45 * tierBoost * (exotic ? 2 : 1) : 0;
    case "iron": return deadStar ? 5 : T > 600 ? 0.25 : 0.06;
    case "living": return T > 245 && T < 335 && !deadStar ? 0.36 * tierBoost : 0;
    case "city": return g.tier >= 2 && T > 255 && T < 325 && !deadStar ? 0.2 * tierBoost : 0;
    case "shattered": return g.shape === "shattered" ? 3 : star === "BH" ? 1.5 : 0;
  }
}

function pickSubtype(a: Archetype, r: Rng, T: number): Subtype {
  const subs = a.subtypes.filter((s) => {
    if (a.id === "gas" && s.key === "hot") return T > 700;
    if (a.id === "eyeball" && s.key === "lava") return T > 330;
    if (a.id === "eyeball" && s.key === "ice") return T <= 380;
    return true;
  });
  if (a.id === "gas" && T > 700 && r.chance(0.8)) return a.subtypes.find((s) => s.key === "hot")!;
  return r.weighted(subs, (s) => 1 / (1 + s.bonus * 1.25));
}

const MOON_COLORS = ["#9a9590", "#c8c2b8", "#bcd0e0", "#a88a6a", "#e8e4dc", "#8a7a6a", "#d0b890"];
const RING_COLORS = ["#d8c8a8", "#c8d8e8", "#e0d0c0", "#b8a890", "#a8c8d8", "#e8d8f0"];

const planetCache = new Map<string, PlanetDef[]>();
/** Planets of a system, with the universe-wide coverage patch applied (see universePatch). */
export function getPlanets(useed: number, sys: SystemDef): PlanetDef[] {
  const key = `${useed}:${sys.g}:${sys.s}`;
  let hit = planetCache.get(key);
  if (!hit) {
    const patch = universePatch(useed);
    hit = genPlanets(useed, sys).map((p) => {
      const o = patch.get(p.id);
      return o ? applyPatch(p, o) : p;
    });
    if (planetCache.size > 60000) planetCache.clear();
    planetCache.set(key, hit);
  }
  return hit;
}

interface PatchOp {
  morph?: string;
  colossal?: boolean;
}
function applyPatch(p: PlanetDef, o: PatchOp): PlanetDef {
  const arch = ARCH_BY_ID[p.archetype];
  const kind = arch.giant ? "gas" : "terrain";
  const out = { ...p };
  if (o.morph) {
    out.basePoints += morphOf(kind, o.morph).bonus - morphOf(kind, p.morph).bonus;
    out.morph = o.morph;
    out.codexId = `${p.archetype}.${p.subtype}.${o.morph}`;
  }
  if (o.colossal && !p.colossal) {
    out.colossal = true;
    out.radius *= arch.giant ? 1.8 : 2.5;
    out.mass *= arch.giant ? 5.8 : 15;
    out.basePoints += 3;
    out.faint -= 0.08;
  }
  return out;
}

const patchCache = new Map<number, Map<string, PatchOp>>();
/**
 * Every Codex entry must exist somewhere in every universe. Planets are generated independently, so
 * a rare subtype can miss a rare morph by chance. This pass looks at the whole universe once and
 * turns a few spare "Pristine" planets into the missing forms (at least two of each), and makes sure
 * each archetype has at least one colossal world. It is deterministic, so it never changes.
 */
export function universePatch(useed: number): Map<string, PatchOp> {
  const hit = patchCache.get(useed);
  if (hit) return hit;
  const patch = new Map<string, PatchOp>();
  patchCache.set(useed, patch);
  const count = new Map<string, number>();
  const pristine = new Map<string, PlanetDef[]>();
  const colossal = new Set<string>();
  const byArch = new Map<string, PlanetDef[]>();
  for (const g of getGalaxies(useed)) {
    for (const sys of getSystems(useed, g).slice(0, g.baseCount)) {
      for (const p of genPlanets(useed, sys)) {
        count.set(p.codexId, (count.get(p.codexId) ?? 0) + 1);
        const sk = `${p.archetype}.${p.subtype}`;
        if (p.morph === "pristine") pristine.set(sk, [...(pristine.get(sk) ?? []), p]);
        if (p.colossal) colossal.add(p.archetype);
        else byArch.set(p.archetype, [...(byArch.get(p.archetype) ?? []), p]);
      }
    }
  }
  const order = (l: PlanetDef[]) => [...l].sort((a, b) => hash32(useed, a.id, "patch") - hash32(useed, b.id, "patch"));
  for (const a of ARCHETYPES) {
    const kind = a.giant ? "gas" : "terrain";
    for (const st of a.subtypes) {
      const sk = `${a.id}.${st.key}`;
      const donors = order(pristine.get(sk) ?? []);
      let pc = donors.length;
      for (const need of [1, 2]) {
        for (const m of morphsFor(kind)) {
          if (m.key === "pristine") continue;
          const id = `${sk}.${m.key}`;
          if ((count.get(id) ?? 0) >= need || pc <= 2) continue;
          const d = donors.shift()!;
          pc--;
          patch.set(d.id, { morph: m.key });
          count.set(id, (count.get(id) ?? 0) + 1);
        }
      }
    }
    if (!colossal.has(a.id)) {
      const l = order(byArch.get(a.id) ?? []).filter((p) => !patch.has(p.id));
      if (l[0]) patch.set(l[0].id, { colossal: true });
    }
  }
  return patch;
}

function genPlanets(useed: number, sys: SystemDef): PlanetDef[] {
  const g = getGalaxies(useed)[sys.g];
  const star = STAR_BY_ID[sys.star];
  const lum = star.lum * (sys.companion ? 1 + STAR_BY_ID[sys.companion].lum * 0.6 : 1);
  const out: PlanetDef[] = [];
  const sr = new Rng(hash32(sys.seed, "orbits"));
  let a = sr.range(0.08, 0.4) * Math.sqrt(lum);
  if (sys.star === "BH") a *= 2;
  for (let p = 0; p < sys.planetCount; p++) {
    const seed = hash32(useed, sys.g, sys.s, "planet", p);
    const r = new Rng(seed);
    const orbit = a;
    a *= sr.range(1.45, 2.0);
    const T0 = 278 * Math.pow(lum, 0.25) / Math.sqrt(orbit);
    const frost = T0 < 170;
    const giant = r.chance(frost ? 0.55 : T0 > 900 ? 0.08 : 0.12);
    // greenhouse warming for some rocky worlds
    const T = Math.round(T0 * (giant ? 1 : r.range(0.92, 1.18)));
    const arch = r.weighted(ARCHETYPES, (x) => archWeight(x, T, giant, sys.star, g)) ?? ARCH_BY_ID.barren;
    const sub = pickSubtype(arch, r, T);
    const radius = giant
      ? arch.id === "gas" ? r.range(6, 13) : r.range(3.3, 5.2)
      : arch.id === "barren" ? r.range(0.25, 1.2) : r.range(0.5, 2.1);
    const density = giant ? r.range(0.2, 0.32) : r.range(0.75, 1.15);
    const mass = Math.pow(radius, 3) * density;
    const period = 365.25 * Math.sqrt(Math.pow(orbit, 3) / Math.max(0.08, Math.min(30, Math.pow(lum, 0.25))));
    const day = giant ? r.range(8, 18) : r.range(10, 70);
    const tilt = r.normal() * 0.25;

    // moons
    const moonCount = giant ? r.weighted([0, 1, 2, 3, 4, 5, 6], (n) => [1, 2, 3, 3, 3, 2, 1.5][n]) : r.weighted([0, 1, 2, 3], (n) => [5, 4, 1.5, 0.4][n]);
    const moons: MoonDef[] = [];
    let md = giant ? 1.9 : 2.2;
    for (let m = 0; m < moonCount; m++) {
      md += r.range(0.45, 0.9);
      moons.push({ size: r.range(0.08, giant ? 0.16 : 0.3), dist: md, speed: r.range(0.15, 0.5) / Math.sqrt(md), color: r.pick(MOON_COLORS), phase: r.range(0, Math.PI * 2) });
    }

    // traits
    const traits: PlanetTrait[] = [];
    const add = (id: TraitId, lo = 0, hi = 0.8) => traits.push({ id, signal: r.range(lo, hi) });
    const anomalyBoost = 1 + 0.4 * g.tier;
    const hasRings = r.chance(giant ? 0.38 : arch.id === "shattered" && sub.key === "rubble" ? 1 : 0.05);
    if (hasRings) add("rings", 0, 0.35);
    if (moonCount >= 4) add("moons", 0, 0.4);
    const twin = !giant && moonCount > 0 && r.chance(0.05);
    if (twin) {
      moons[0].size = r.range(0.55, 0.8);
      moons[0].dist = Math.max(moons[0].dist, 3.2);
      add("twin", 0.1, 0.7);
    }
    if (arch.id !== "barren" && r.chance(0.13)) add("aurora", 0.1, 0.75);
    if (["gas", "ocean", "terran", "jungle", "toxic"].includes(arch.id) && r.chance(0.12)) add("supercell", 0.05, 0.6);
    if (["gas", "icegiant", "carbon"].includes(arch.id) && r.chance(0.2)) add("diamondrain", 0.3, 0.9);
    const an = (id: TraitId, p: number) => {
      if (r.chance(Math.min(0.9, p * anomalyBoost))) add(id, 0.25, 1.0);
    };
    if (["desert", "barren", "terran", "ice", "tundra", "eyeball", "crystal"].includes(arch.id)) an("ruins", 0.012);
    if (arch.id === "city") add("lights", 0.1, 0.5);
    else if (["terran", "jungle", "ocean"].includes(arch.id)) an("lights", 0.006);
    if (["ocean", "living"].includes(arch.id)) an("livingocean", arch.id === "living" ? 0.25 : 0.02);
    if (T < 200 && !giant) an("rogue", 0.015);
    an("hollow", 0.0035);
    if (g.tier >= 2) an("beacon", 0.005);
    an("frozen_time", sys.star === "BH" ? 0.06 : 0.002);
    an("singing", arch.id === "crystal" ? 0.08 : arch.id === "barren" ? 0.01 : 0.003);

    // extra anomalies use their own stream so older planets keep their other properties
    const xr = new Rng(hash32(seed, "xanom"));
    const an2 = (id: TraitId, p: number) => {
      if (xr.chance(Math.min(0.9, p * anomalyBoost))) traits.push({ id, signal: xr.range(0.3, 1.0) });
    };
    if (g.tier >= 3) an2("dyson", 0.004);
    an2("wormhole", sys.star === "BH" ? 0.03 : 0.0018);
    an2("derelict", 0.005);
    if (["desert", "barren", "tundra"].includes(arch.id)) an2("fossil", 0.015);
    if (!giant) an2("monolith", 0.0028);
    if (["lava", "toxic", "ice", "barren", "iron"].includes(arch.id)) an2("garden", 0.006);
    an2("mirror", 0.0022);
    an2("echo", 0.007);

    const mr = new Rng(hash32(seed, "morph"));
    const morph = mr.weighted(morphsFor(giant ? "gas" : "terrain"), (m) => m.weight * (m.bonus >= 2 ? 1 + 0.25 * g.tier : 1))!;
    const colossal = mr.chance((1 / 600) * (1 + 0.15 * g.tier));
    // colour form uses its own stream so nothing else about older planets changes
    const str = new Rng(hash32(seed, "strain"));
    let sx = str.next() * STRAIN_TOTAL_W * (1 + 0.0 * g.tier);
    let strain = 0;
    for (const st of STRAINS) { const w = st.weight * (st.rarity >= 2 ? 1 + 0.2 * g.tier : 1); if ((sx -= w) < 0) { strain = st.id; break; } }

    const fr = arch.faint;
    const faint = r.range(fr[0], fr[1]) + (radius < 0.6 ? 0.08 : 0) - (giant ? 0.05 : 0);
    const quality = (r.next() + r.next() + r.next()) / 3;
    r.next(); // (was the old prismatic roll; kept so later values stay the same)
    const rings = hasRings
      ? {
          inner: giant ? r.range(1.25, 1.5) : r.range(1.4, 1.7),
          outer: giant ? r.range(1.9, 2.6) : r.range(1.9, 2.3),
          color: r.pick(RING_COLORS),
          opacity: r.range(0.45, 0.85),
          tilt: r.range(-0.5, 0.5),
        }
      : null;
    out.push({
      id: `${sys.g}-${sys.s}-${p}`,
      g: sys.g, s: sys.s, p, seed,
      name: `${sys.name} ${ROMAN[p]}`,
      archetype: arch.id,
      subtype: sub.key,
      codexId: `${arch.id}.${sub.key}.${morph.key}`,
      radius: colossal ? radius * (giant ? 1.8 : 2.5) : radius,
      mass: colossal ? mass * (giant ? 5.8 : 15) : mass, orbit, period, day, temp: T,
      atmosphere: r.pick(arch.atmos),
      tilt, rings, moons, traits, faint: colossal ? faint - 0.08 : faint, quality, morph: morph.key, colossal,
      basePoints: arch.base + sub.bonus + star.bonus + morph.bonus + (colossal ? 3 : 0),
      strain,
    });
  }
  return out;
}

// ---------- detection & rarity ----------
export interface Gear {
  scanner: number;
  deepField: number;
  lens: number;
}

export const planetDetectPower = (gear: Gear) => 0.5 + 0.07 * gear.scanner;
export const traitDetectPower = (gear: Gear, quality: number) => 0.3 + 0.14 * gear.deepField + 0.12 * quality;

export function detectPlanets(planets: PlanetDef[], gear: Gear): PlanetDef[] {
  const pw = planetDetectPower(gear);
  return planets.filter((p) => p.faint <= pw);
}

export function detectTraits(p: PlanetDef, gear: Gear, quality: number): TraitId[] {
  const pw = traitDetectPower(gear, quality);
  return p.traits.filter((t) => t.signal <= pw && (!TRAIT_BY_ID[t.id].anomaly || gear.deepField >= 1)).map((t) => t.id);
}

export function rarityOf(p: PlanetDef, traits: TraitId[]): Tier {
  let pts = p.basePoints;
  for (const t of traits) pts += TRAIT_BY_ID[t].points;
  return pointsToTier(pts);
}

export function gradeOf(p: PlanetDef, gear: Gear, quality: number): number {
  const g = 8 + p.quality * 52 + quality * 26 + gear.lens * 2.6;
  return Math.max(1, Math.min(100, Math.round(g)));
}

export function planetCode(p: { g: number; s: number; p: number }) {
  return `SC-${p.g}-${p.s}-${p.p}`;
}

export function parseId(id: string): { g: number; s: number; p: number } {
  const [g, s, p] = id.split("-").map(Number);
  return { g, s, p };
}

export function getPlanet(useed: number, id: string): PlanetDef | null {
  const { g, s, p } = parseId(id);
  const gal = getGalaxies(useed)[g];
  if (!gal) return null;
  const sys = getSystems(useed, gal)[s];
  if (!sys) return null;
  return getPlanets(useed, sys)[p] ?? null;
}

export function getSystem(useed: number, g: number, s: number): SystemDef | null {
  const gal = getGalaxies(useed)[g];
  if (!gal) return null;
  return getSystems(useed, gal)[s] ?? null;
}

export { TRAITS, ARCHETYPES };

// ---------- phenomena ----------
export interface SysPhenomenon {
  id: string;
  faint: number;
}
const phenCache = new Map<string, SysPhenomenon[]>();
export function getPhenomena(useed: number, sys: SystemDef): SysPhenomenon[] {
  const key = `${useed}:${sys.g}:${sys.s}`;
  const hit = phenCache.get(key);
  if (hit) return hit;
  const g = getGalaxies(useed)[sys.g];
  const r = new Rng(hash32(sys.seed, "phen"));
  const st = sys.star;
  const out: SysPhenomenon[] = [];
  const hasGiant = () => genPlanets(useed, sys).some((p) => ARCH_BY_ID[p.archetype].giant);
  const add = (id: string, p: number) => {
    if (r.chance(Math.min(0.95, p))) out.push({ id, faint: Math.min(1.02, 0.12 * PHEN_BY_ID[id].tier + r.range(0, 0.45)) });
  };
  const young = st === "O" || st === "B" || st === "A";
  const remnant = st === "NS" || st === "PSR" || st === "MAG";
  const tb = 1 + 0.35 * g.tier;
  add("belt", 0.32);
  add("debris", 0.12);
  add("kuiper", 0.15);
  add("flare", st === "M" || st === "L" ? 0.3 : st === "MAG" ? 0.6 : 0.03);
  add("comet", 0.07);
  add("nebula", (g.shape === "irregular" ? 0.15 : 0.05) * (young ? 2 : 1));
  if (hasGiant()) add("trojans", 0.1);
  add("proto", young ? 0.12 : 0.008);
  add("pneb", st === "WD" ? 0.4 : st === "RG" || st === "C" ? 0.12 : 0);
  add("cluster", 0.025 * (young ? 2 : 1));
  add("icefall", 0.02);
  add("rmoon", 0.015 * tb);
  add("lens", st === "BH" ? 0.5 : remnant ? 0.08 : 0.002);
  add("jets", st === "BH" ? 0.35 : st === "PSR" ? 0.25 : st === "MAG" ? 0.3 : st === "WR" ? 0.12 : 0);
  add("remnant", remnant ? 0.3 : st === "BH" ? 0.15 : 0);
  add("maser", 0.01 * tb);
  add("wreck", 0.007 * tb);
  add("runaway", 0.006);
  add("dswarm", g.tier >= 2 ? 0.004 * tb : 0);
  add("halo", g.tier >= 3 ? 0.003 * tb : 0);
  phenCache.set(key, out);
  return out;
}
export function detectPhenomena(useed: number, sys: SystemDef, gear: Gear): string[] {
  const pw = planetDetectPower(gear);
  return getPhenomena(useed, sys).filter((p) => p.faint <= pw).map((p) => p.id);
}
