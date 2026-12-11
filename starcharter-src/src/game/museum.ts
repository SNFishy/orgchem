// Museum halls: one hall per galaxy, modelled on a hall map. Each hall has sections (worlds, colour
// forms, stars, moons, life, minerals, rings, anomalies, phenomena, systems, constellations). A
// section lists everything that exists in that galaxy and what you've found there. Halls climb ten
// mastery tiers, Bronze to Prismatic, by the share of the hall you've found.
import { CODEX_BY_ID, STAR_BY_ID, STRAINS, TRAITS, PHEN_BY_ID, type StarClassId } from "../gen/catalog";
import { CREATURES, MINERALS, MOON_TYPES, RING_STYLES, creatureOf, mineralOf, moonTypeOf, ringStyleOf } from "../gen/collect";
import { getGalaxies, getPhenomena, getPlanets, getSystems } from "../gen/universe";
import { constellationsFor } from "./collect";
import type { SaveData } from "./types";

export const HALL_TIERS = [
  { name: "Bronze", at: 0.02, color: "#c9814a" },
  { name: "Silver", at: 0.05, color: "#c9d1dc" },
  { name: "Gold", at: 0.1, color: "#ffcf4a" },
  { name: "Platinum", at: 0.18, color: "#9fe8f0" },
  { name: "Jade", at: 0.28, color: "#3fd18a" },
  { name: "Sapphire", at: 0.4, color: "#4e7bff" },
  { name: "Ruby", at: 0.55, color: "#ff3a5a" },
  { name: "Amethyst", at: 0.7, color: "#b27cff" },
  { name: "Diamond", at: 0.85, color: "#e8fbff" },
  { name: "Prismatic", at: 1, color: "#ff9fe0" },
] as const;
/** 0 = not ranked yet, 1..10 = Bronze..Prismatic */
const tCache = new Map<number, number[]>();
/** The ten thresholds for a collection of size n: from 1 up to all n, each about n^(1/9) times the last. */
export function thresholds(n: number): number[] {
  const hit = tCache.get(n);
  if (hit) return hit;
  const out: number[] = [];
  const K = HALL_TIERS.length;
  for (let k = 0; k < K; k++) {
    const t = k === K - 1 ? n : Math.round(Math.pow(n, k / (K - 1)));
    out.push(Math.min(n, Math.max(k ? out[k - 1] + 1 : 1, t)));
  }
  tCache.set(n, out);
  return out;
}
/** 0 = not ranked yet, 1..10 = Bronze..Prismatic, purely from how many you have found. */
export function tierFor(found: number, total: number): number {
  if (total <= 0) return 0;
  const th = thresholds(total);
  let t = 0;
  for (let k = 0; k < th.length; k++) if (found >= th[k]) t = k + 1;
  return t;
}
/** Progress inside the current tier towards the next. */
export function toNext(found: number, total: number): { tier: number; next: number | null; need: number; frac: number; at: number } {
  const th = thresholds(Math.max(1, total));
  const tier = tierFor(found, total);
  if (tier >= HALL_TIERS.length) return { tier, next: null, need: 0, frac: 1, at: th[th.length - 1] };
  const from = tier ? th[tier - 1] : 0, to = th[tier];
  return { tier, next: tier + 1, need: to - found, frac: (found - from) / Math.max(1, to - from), at: to };
}
export const tierName = (t: number) => (t ? HALL_TIERS[t - 1].name : "Unranked");
export const tierColor = (t: number) => (t ? HALL_TIERS[t - 1].color : "#5a6478");
/** Stardust paid the first time a hall reaches each tier. */
export const TIER_REWARD = [0, 500, 1200, 2500, 5000, 9000, 15000, 25000, 40000, 65000, 120000];

export type SectionId = "worlds" | "forms" | "stars" | "moons" | "life" | "minerals" | "rings" | "anomalies" | "phenomena" | "systems" | "constellations";
export interface Row { key: string; ref?: string; name: string; found: boolean; n: number; sys: number }
export interface Section { id: SectionId; name: string; icon: string; rows: Row[]; found: number; total: number }
export interface Hall { g: number; name: string; sections: Section[]; found: number; total: number; frac: number; tier: number }

// What exists in a galaxy never changes, so it's computed once per universe.
interface Present { rows: Map<SectionId, Map<string, { ref?: string; name: string; sys: number }>> }
const presentCache = new Map<string, Present>();
function present(seed: number, g: number): Present {
  const k = `${seed}:${g}:${getGalaxies(seed)[g].systemCount}`;
  const hit = presentCache.get(k);
  if (hit) return hit;
  const gal = getGalaxies(seed)[g];
  const rows = new Map<SectionId, Map<string, { ref?: string; name: string; sys: number }>>();
  const put = (sec: SectionId, key: string, v: { ref?: string; name: string; sys: number }) => {
    const m = rows.get(sec) ?? rows.set(sec, new Map()).get(sec)!;
    if (!m.has(key)) m.set(key, v);
  };
  const systems = getSystems(seed, gal);
  for (const sys of systems) {
    put("stars", sys.star, { ref: `codex:star.${sys.star}`, name: STAR_BY_ID[sys.star as StarClassId].name, sys: sys.s });
    for (const ph of getPhenomena(seed, sys)) put("phenomena", ph.id, { ref: `codex:phen.${ph.id}`, name: PHEN_BY_ID[ph.id].name, sys: sys.s });
    for (const p of getPlanets(seed, sys)) {
      put("worlds", p.codexId, { ref: `codex:${p.codexId}`, name: CODEX_BY_ID[p.codexId]?.name ?? p.codexId, sys: sys.s });
      const st = p.strain ?? 0;
      put("forms", `${p.codexId}~${st}`, { ref: `codex:${p.codexId}`, name: `${STRAINS[st].name} ${CODEX_BY_ID[p.codexId]?.name ?? ""}`, sys: sys.s });
      p.moons.forEach((_, i) => { const m = moonTypeOf(p.id, i); put("moons", String(m), { ref: `moon:${m}`, name: MOON_TYPES[m].name, sys: sys.s }); });
      const cr = creatureOf(p.id, p.archetype);
      if (cr !== null) put("life", String(cr), { ref: `cr:${cr}`, name: CREATURES[cr].name, sys: sys.s });
      const mi = mineralOf(p.id, p.archetype);
      if (mi !== null) put("minerals", String(mi), { ref: `min:${mi}`, name: MINERALS[mi].name, sys: sys.s });
      if (p.rings) { const r = ringStyleOf(p.id); put("rings", String(r), { ref: `ring:${r}`, name: RING_STYLES[r].name, sys: sys.s }); }
      for (const t of p.traits) { const tr = TRAITS.find((x) => x.id === t.id); if (tr?.anomaly) put("anomalies", t.id, { ref: `codex:anom.${t.id}`, name: tr.name, sys: sys.s }); }
    }
  }
  const out = { rows };
  presentCache.set(k, out);
  return out;
}

const SECTIONS: { id: SectionId; name: string; icon: string }[] = [
  { id: "worlds", name: "Worlds", icon: "g:planet:#8fb8ff" },
  { id: "forms", name: "Colour forms", icon: "g:layers:#9fd8ff" },
  { id: "stars", name: "Stars", icon: "g:sun:#ffd36b" },
  { id: "moons", name: "Moons", icon: "g:moon:#d9d9e6" },
  { id: "life", name: "Life", icon: "g:paw:#ff9a5a" },
  { id: "minerals", name: "Minerals", icon: "g:gem:#b6f0ff" },
  { id: "rings", name: "Rings", icon: "g:ring:#ffd36b" },
  { id: "anomalies", name: "Anomalies", icon: "g:eye:#ff8ad8" },
  { id: "phenomena", name: "Phenomena", icon: "g:nebula:#b27cff" },
  { id: "systems", name: "Systems", icon: "g:map:#5ec8ff" },
  { id: "constellations", name: "Constellations", icon: "g:constellation:#fff3a0" },
];
export const SECTION_INFO = SECTIONS;

export function hallFor(s: SaveData, g: number): Hall {
  const gal = getGalaxies(s.seed)[g];
  const pr = present(s.seed, g);
  const found = new Map<SectionId, Set<string>>();
  const mark = (sec: SectionId, key: string) => (found.get(sec) ?? found.set(sec, new Set()).get(sec)!).add(key);
  const systems = getSystems(s.seed, gal);
  let charted = 0;
  for (const sys of systems) {
    const rec = s.scanned[`${g}-${sys.s}`];
    if (!rec) continue;
    charted++;
    mark("stars", sys.star);
    for (const ph of rec.ph ?? []) mark("phenomena", ph);
    const planets = getPlanets(s.seed, sys);
    for (const [pi, mask] of Object.entries(rec.seen)) {
      const p = planets[+pi];
      if (!p) continue;
      mark("worlds", p.codexId);
      mark("forms", `${p.codexId}~${p.strain ?? 0}`);
      p.moons.forEach((_, i) => mark("moons", String(moonTypeOf(p.id, i))));
      const cr = creatureOf(p.id, p.archetype);
      if (cr !== null) mark("life", String(cr));
      const mi = mineralOf(p.id, p.archetype);
      if (mi !== null) mark("minerals", String(mi));
      if (p.rings) mark("rings", String(ringStyleOf(p.id)));
      TRAITS.forEach((t, ti) => { if (t.anomaly && mask & (1 << ti)) mark("anomalies", t.id); });
    }
  }
  const sections: Section[] = SECTIONS.map(({ id, name, icon }) => {
    if (id === "systems") {
      return { id, name, icon, rows: [], found: charted, total: systems.length };
    }
    if (id === "constellations") {
      const list = constellationsFor(s).filter((k) => k.g === g);
      const rows = list.map((k) => ({ key: String(k.id), name: s.col.constNames[k.id] || k.name, found: !!s.col.consts[k.id], n: k.systems.filter((si) => s.scanned[`${g}-${si}`]).length, sys: k.systems.find((si) => !s.scanned[`${g}-${si}`]) ?? k.systems[0] }));
      return { id, name, icon, rows, found: rows.filter((r) => r.found).length, total: rows.length };
    }
    const m = pr.rows.get(id) ?? new Map();
    const f = found.get(id) ?? new Set();
    const rows: Row[] = [...m.entries()].map(([key, v]) => ({ key, ref: v.ref, name: v.name, found: f.has(key), n: f.has(key) ? 1 : 0, sys: v.sys }));
    // for "Go there": point at an uncharted system that holds the missing thing, if one is known
    return { id, name, icon, rows, found: rows.filter((r) => r.found).length, total: rows.length };
  });
  const tot = sections.reduce((a, x) => a + x.total, 0);
  const fnd = sections.reduce((a, x) => a + x.found, 0);
  const frac = tot ? fnd / tot : 0;
  // the frontier keeps adding to a hall, so a tier once reached is never lost
  return { g, name: gal.name, sections, found: fnd, total: tot, frac, tier: Math.max(tierFor(fnd, tot), s.col.hallTier?.[g] ?? 0) };
}

export const sectionTier = (sec: Section) => tierFor(sec.found, sec.total);

/** Pays out (once) for hall tiers reached. Returns the halls that ranked up. */
export function checkHallTiers(s: SaveData, galaxies: number[], dust: (n: number, src: string) => void): { g: number; tier: number; name: string }[] {
  const out: { g: number; tier: number; name: string }[] = [];
  for (const g of new Set(galaxies)) {
    const h = hallFor(s, g);
    const had = s.col.hallTier[g] ?? 0;
    const hist = ((s.col as unknown as { hallHist?: Record<number, [number, number][]> }).hallHist ??= {});
    const l = (hist[g] ??= []);
    const pm = Math.round(h.frac * 1000);
    if (!l.length || l[l.length - 1][1] !== pm) { l.push([Date.now(), pm]); if (l.length > 80) l.splice(1, l.length - 80); }
    if (h.tier > had) {
      for (let t = had + 1; t <= h.tier; t++) dust(TIER_REWARD[t], "museum hall");
      s.col.hallTier[g] = h.tier;
      out.push({ g, tier: h.tier, name: h.name });
    }
  }
  return out;
}
export const hallHistory = (s: SaveData, g: number): [number, number][] => (s.col as unknown as { hallHist?: Record<number, [number, number][]> }).hallHist?.[g] ?? [];
/** Museum income bonus from hall tiers: +4% per tier across every hall. */
export const hallBonus = (s: SaveData) => 1 + 0.04 * Object.values(s.col.hallTier).reduce((a, b) => a + b, 0);
