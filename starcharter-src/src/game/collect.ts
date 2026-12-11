// The collection layer: specials (mutations, sizes, Void, first editions, mint), seeds and the
// garden, moons, creatures, minerals, rings, constellations, myths, seasonal worlds, fusion,
// lore, card frames, the museum, collectors and auctions.
import { hash32, Rng } from "../gen/rng";
import { ARCH_BY_ID, CODEX, CODEX_BY_ID, VARIANTS, VARIANT_VALUE, type ArchetypeId } from "../gen/catalog";
import { getGalaxies, getPlanet, getSystems, type PlanetDef } from "../gen/universe";
import {
  COLLECTORS, CREATURES, FRAMES, HYBRIDS, LORE, MINERALS, MINI_TOTAL, MINIS_PER_SEED, MINT_GRADE, MOON_TYPES, MUSEUM_CAP_H, MUTATIONS, MYTHS, MYTH_CLUES,
  PEDESTALS, RING_STYLES, SEASONAL, SEASONAL_ODDS, SEEDS, SEED_DROP_CHANCE, SIZES, VOID_ODDS, constellations, creatureOf, hybridFor, hybridRarity,
  mineralOf, miniTier, moonTypeOf, mutationOf, ringStyleOf, rollMiniIdx, rollMutation, rollSeed,
} from "../gen/collect";
import { dayKey } from "./economy";
import { addDust, codexCount, store, sysKey } from "./store";
import type { CollectState, PendingScan, SaveData, Special } from "./types";

export function newCollect(): CollectState {
  return {
    mutsSeen: {}, specials: [], nextSpecial: 1, seeds: { 0: 2, 3: 1 }, mseeds: {}, plots: [null, null, null], minis: {}, miniInv: {}, harvests: 0,
    moons: {}, creatures: {}, minerals: {}, rings: {}, consts: {}, constNames: {}, mythClues: {}, mythLoc: {}, myths: {}, seasonal: {}, hybrids: {}, lore: 1,
    frames: { std: 1 }, cardFrame: {}, badges: [], orrery: { star: "G", items: [] }, museum: Array(PEDESTALS.reduce((a, p) => a + p.slots, 0)).fill(null),
    museumLast: Date.now(), museumEarned: 0, collectors: { day: "", done: [] }, auction: { block: 0, bids: {} }, auctionsWon: 0, fusions: 0,
  };
}
export function ensureCollect(s: SaveData) {
  const d = newCollect();
  if (!s.col) s.col = d;
  for (const k of Object.keys(d) as (keyof CollectState)[]) if (s.col[k] === undefined) (s.col as unknown as Record<string, unknown>)[k] = d[k];
  const slots = d.museum.length;
  while (s.col.museum.length < slots) s.col.museum.push(null);
}

const luckFactor = (s: SaveData) => 1 + 0.1 * (s.up.luck ?? 0) + (s.boosts.b_lucky ? 0.5 : 0);
const count = (m: Record<number | string, number>) => Object.values(m).filter((n) => n > 0).length;

// ---------------------------------------------------------------- minis bitset
export function hasMini(c: CollectState, seed: number, idx: number) {
  const w = c.minis[seed];
  return !!w && ((w[idx >> 5] >>> (idx & 31)) & 1) === 1;
}
function setMini(c: CollectState, seed: number, idx: number): boolean {
  const w = (c.minis[seed] ??= Array(Math.ceil(MINIS_PER_SEED / 32)).fill(0));
  const had = ((w[idx >> 5] >>> (idx & 31)) & 1) === 1;
  w[idx >> 5] = (w[idx >> 5] | (1 << (idx & 31))) >>> 0;
  return !had;
}
export function miniCountSeed(c: CollectState, seed: number): number {
  const w = c.minis[seed];
  if (!w) return 0;
  let n = 0;
  for (let x of w) while (x) { x &= x - 1; n++; }
  return n;
}
export const miniCount = (c: CollectState) => SEEDS.reduce((a, sd) => a + miniCountSeed(c, sd.id), 0);

// ---------------------------------------------------------------- collection level
export interface ColStats {
  minis: number; muts: number; moons: number; creatures: number; minerals: number; rings: number; consts: number; myths: number; seasonal: number;
  hybrids: number; lore: number; specials: number; codex: number; frames: number; level: number;
}
export function colStats(s: SaveData): ColStats {
  const c = s.col;
  const st = {
    minis: miniCount(c), muts: count(c.mutsSeen), moons: count(c.moons), creatures: count(c.creatures), minerals: count(c.minerals), rings: count(c.rings),
    consts: count(c.consts), myths: count(c.myths), seasonal: count(c.seasonal), hybrids: count(c.hybrids), lore: c.lore, specials: c.specials.length,
    codex: codexCount(s), frames: count(c.frames), level: 0,
  };
  st.level = st.codex + Math.floor(st.minis / 4) + st.muts * 3 + st.moons + st.creatures + st.minerals + st.rings + st.consts * 3 + st.myths * 10 + st.seasonal * 4 + st.hybrids * 2 + st.lore + Math.floor(st.specials / 3) + st.frames;
  return st;
}
export const COLLECTION_TOTALS = {
  minis: MINI_TOTAL, muts: MUTATIONS.length, moons: MOON_TYPES.length, creatures: CREATURES.length, minerals: MINERALS.length, rings: RING_STYLES.length,
  consts: 30, myths: MYTHS.length, seasonal: SEASONAL.length, hybrids: HYBRIDS.length, lore: LORE.length, frames: FRAMES.length,
};

// ---------------------------------------------------------------- specials
function addSpecial(s: SaveData, sp: Omit<Special, "id" | "at">): Special {
  const full: Special = { ...sp, id: s.col.nextSpecial++, at: Date.now() };
  s.col.specials.push(full);
  if (sp.mut) s.col.mutsSeen[sp.mut] = (s.col.mutsSeen[sp.mut] ?? 0) + 1;
  return full;
}
export function specialTitle(sp: Special): string {
  const bits: string[] = [];
  if (sp.void) bits.push("Void");
  if (sp.size) bits.push(SIZES[sp.size].name);
  const m = mutationOf(sp.mut);
  if (m) bits.push(m.name);
  if (sp.v) bits.push(VARIANTS[sp.v].name);
  return bits.join(" ");
}
export function specialName(sp: Special): string {
  if (sp.kind === "mini") {
    const [a, b] = sp.ref.split("-").map(Number);
    return `${SEEDS[a] ? miniLabel(a, b) : sp.ref}`;
  }
  return CODEX_BY_ID[sp.ref]?.name ?? sp.ref;
}
const miniLabel = (seed: number, idx: number) => `Mini #${idx + 1} from ${SEEDS[seed].name}`;
export function specialTier(sp: Special): number {
  if (sp.kind === "mini") { const [a, b] = sp.ref.split("-").map(Number); return Math.min(5, miniTier(a, b)); }
  return CODEX_BY_ID[sp.ref]?.tier ?? 0;
}
export function specialValue(sp: Special): number {
  const base = VARIANT_VALUE[sp.v] * (specialTier(sp) + 1);
  return Math.round(base * (mutationOf(sp.mut)?.mult ?? 1) * SIZES[sp.size].mult * (sp.void ? 50 : 1) * (sp.fe ? 2 : 1) * (sp.mint ? 1.5 : 1));
}

// ---------------------------------------------------------------- commit hook
type Toast = (t: { kind: "info" | "good" | "variant"; title: string; body?: string; tier?: number; variant?: number }) => void;
/** Called from commitPending, before the pending scan is cleared. */
export function collectOnCommit(s: SaveData, pend: PendingScan, outcomes: Map<string, number>, toast: Toast, dust: (n: number, src: string) => void) {
  ensureCollect(s);
  const c = s.col;
  const L = luckFactor(s);
  const now = new Date();
  for (const f of pend.finds) {
    if (f.rescanOnly) continue;
    const p = getPlanet(s.seed, f.pid);
    if (!p) continue;
    const r = new Rng(hash32(f.pid, "collect", pend.id));
    // specials
    const mut = rollMutation(r, L);
    let size = 0;
    const sz = r.next();
    if (sz < L / SIZES[3].odds) size = 3;
    else if (sz < L / SIZES[2].odds) size = 2;
    else if (sz < L / SIZES[1].odds) size = 1;
    const isVoid = r.next() < L / VOID_ODDS;
    const fe = outcomes.get(f.pid) === 0;
    const mint = f.grade >= MINT_GRADE;
    if (mut || size || isVoid || fe || mint) {
      const sp = addSpecial(s, { kind: "planet", ref: p.codexId, pid: f.pid, v: f.variant, mut, size, void: isVoid ? 1 : undefined, fe: fe ? 1 : undefined, mint: mint ? 1 : undefined, grade: f.grade });
      if (mut || size || isVoid) toast({ kind: "variant", title: isVoid ? "VOID planet!" : mut ? `Mutation: ${mutationOf(mut)!.name}!` : `${SIZES[size].name} planet!`, body: `${specialTitle(sp)} ${CODEX_BY_ID[p.codexId].name}`, variant: f.variant });
    }
    // moons, creatures, minerals, rings
    p.moons.forEach((_, i) => {
      const m = moonTypeOf(f.pid, i);
      if (!c.moons[m]) toast({ kind: "good", title: `New moon: ${MOON_TYPES[m].name}`, body: MOON_TYPES[m].icon + " " + p.name });
      c.moons[m] = (c.moons[m] ?? 0) + 1;
    });
    const cr = creatureOf(f.pid, p.archetype);
    if (cr !== null) {
      if (!c.creatures[cr]) toast({ kind: "good", title: `New creature: ${CREATURES[cr].name}`, body: CREATURES[cr].icon + " on " + p.name });
      c.creatures[cr] = (c.creatures[cr] ?? 0) + 1;
    }
    const mi = mineralOf(f.pid, p.archetype);
    if (mi !== null) {
      if (!c.minerals[mi]) toast({ kind: "good", title: `New mineral: ${MINERALS[mi].name}`, body: MINERALS[mi].icon });
      c.minerals[mi] = (c.minerals[mi] ?? 0) + 1;
    }
    if (p.rings) {
      const rs = ringStyleOf(f.pid);
      if (!c.rings[rs]) toast({ kind: "good", title: `New ring style: ${RING_STYLES[rs].name}`, body: RING_STYLES[rs].icon });
      c.rings[rs] = (c.rings[rs] ?? 0) + 1;
    }
    // myth clues from anomalies
    if (f.traits.some((t) => ["ruins", "lights", "livingocean", "rogue", "hollow", "beacon", "singing", "dyson", "wormhole", "derelict", "fossil", "monolith", "garden", "mirror", "echo"].includes(t)) && r.chance(0.4)) giveClue(s, toast);
    // seasonal worlds
    if (r.next() < L / SEASONAL_ODDS) {
      const w = SEASONAL.find((x) => x.month === now.getMonth())!;
      if (!c.seasonal[w.id]) toast({ kind: "variant", title: `Seasonal world: ${w.name}!`, body: w.blurb, variant: 3 });
      c.seasonal[w.id] = (c.seasonal[w.id] ?? 0) + 1;
    }
  }
  // per system: seeds, lore, myths, constellations
  for (const { g, s: si } of pend.systems) {
    const first = !s.scanned[sysKey(g, si)];
    const r = new Rng(hash32(s.seed, "sysdrop", g, si, pend.id));
    if (first && r.next() < SEED_DROP_CHANCE * (s.boosts.b_lucky ? 1.5 : 1)) {
      const sd = rollSeed(r, L);
      const mutated = r.chance(1 / 40);
      giveSeed(s, sd, mutated, 1);
      toast({ kind: SEEDS[sd].rarity >= 3 ? "variant" : "good", title: `${mutated ? "Mutated " : ""}${SEEDS[sd].name} found!`, body: `${SEEDS[sd].icon} ${["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic", "SECRET"][SEEDS[sd].rarity]} seed · plant it in the Garden`, variant: SEEDS[sd].rarity >= 4 ? 3 : undefined });
    }
    if (first && r.chance(1 / 25)) givePage(s, toast);
    for (const [id, loc] of Object.entries(c.mythLoc)) {
      if (loc[0] === g && loc[1] === si && !c.myths[+id]) {
        c.myths[+id] = Date.now();
        dust(2500, "myth");
        toast({ kind: "variant", title: `MYTHIC WORLD: ${MYTHS[+id].name}!`, body: MYTHS[+id].blurb, variant: 7 });
        givePage(s, toast);
      }
    }
  }
  checkConstellations(s, pend, toast, dust);
}

function giveClue(s: SaveData, toast: Toast) {
  const c = s.col;
  const m = MYTHS.find((x) => !c.myths[x.id] && (c.mythClues[x.id] ?? 0) < MYTH_CLUES);
  if (!m) return;
  c.mythClues[m.id] = (c.mythClues[m.id] ?? 0) + 1;
  if (c.mythClues[m.id] >= MYTH_CLUES) {
    const loc = mythLocation(s, m.id);
    c.mythLoc[m.id] = loc;
    s.leads.push({ g: loc[0], s: loc[1], kind: "codex", label: `Mythic world: ${m.name}`, at: Date.now() });
    toast({ kind: "variant", title: `${m.name} located!`, body: "All three clues found. It's marked on your map as a lead.", variant: 3 });
  } else toast({ kind: "good", title: `Myth clue found (${c.mythClues[m.id]}/${MYTH_CLUES})`, body: `A clue to ${m.name}` });
}
function mythLocation(s: SaveData, id: number): [number, number] {
  const gals = getGalaxies(s.seed);
  const pool = s.unlocked.length ? s.unlocked : [0];
  const r = new Rng(hash32(s.seed, "mythloc", id));
  const g = pool[Math.floor(r.next() * pool.length)];
  const sys = getSystems(s.seed, gals[g]);
  // prefer an uncharted system so the trip is worth it
  for (let k = 0; k < 50; k++) {
    const si = Math.floor(r.next() * sys.length);
    if (!s.scanned[sysKey(g, si)]) return [g, si];
  }
  return [g, Math.floor(r.next() * sys.length)];
}
function givePage(s: SaveData, toast: Toast) {
  if (s.col.lore >= LORE.length) return;
  s.col.lore++;
  toast({ kind: "good", title: `Lore page ${s.col.lore}: ${LORE[s.col.lore - 1].title}`, body: "Read it in Collections · Lore" });
}
export function giveSeed(s: SaveData, seed: number, mutated: boolean, n: number) {
  const bag = mutated ? s.col.mseeds : s.col.seeds;
  bag[seed] = (bag[seed] ?? 0) + n;
}

export function constellationsFor(s: SaveData) {
  const gals = getGalaxies(s.seed);
  return constellations(s.seed, gals.length, (g) => getSystems(s.seed, gals[g]).length);
}
function checkConstellations(s: SaveData, pend: PendingScan, toast: Toast, dust: (n: number, src: string) => void) {
  const touched = new Set(pend.systems.map((x) => x.g));
  for (const k of constellationsFor(s)) {
    if (s.col.consts[k.id] || !touched.has(k.g)) continue;
    const done = k.systems.every((si) => s.scanned[sysKey(k.g, si)] || pend.systems.some((x) => x.g === k.g && x.s === si));
    if (done) {
      s.col.consts[k.id] = Date.now();
      const reward = 300 * (k.rarity + 1);
      dust(reward, "constellation");
      giveSeed(s, rollSeed(new Rng(hash32("conseed", k.id)), 2, Math.min(4, k.rarity)), false, 1);
      toast({ kind: "variant", title: `Constellation complete: ${k.name}`, body: `+${reward} Stardust and a seed`, variant: 1 });
    }
  }
}

// ---------------------------------------------------------------- garden
export const PLOT_COST = [0, 0, 0, 500, 1500, 4000, 9000, 15000, 25000, 40000, 60000, 90000];
export const MAX_PLOTS = PLOT_COST.length;
export function buyPlot(): string | null {
  const s = store.save;
  ensureCollect(s);
  const n = s.col.plots.length;
  if (n >= MAX_PLOTS) return "All plots bought.";
  if (s.stardust < PLOT_COST[n]) return "Not enough Stardust.";
  addDust(s, -PLOT_COST[n], "plot");
  s.col.plots.push(null);
  store.emit();
  return null;
}
export function plant(plot: number, seed: number, mutated: boolean): string | null {
  const s = store.save;
  const c = s.col;
  const bag = mutated ? c.mseeds : c.seeds;
  if (!bag[seed]) return "You don't have that seed.";
  if (c.plots[plot]) return "That plot is busy.";
  bag[seed]--;
  const now = Date.now();
  c.plots[plot] = { seed, mutated, start: now, end: now + SEEDS[seed].grow * 60000, watered: false };
  store.emit();
  return null;
}
export function water(plot: number) {
  const p = store.save.col.plots[plot];
  if (!p || p.watered) return;
  const now = Date.now();
  p.end = now + Math.max(0, p.end - now) * 0.75;
  p.watered = true;
  store.emit();
}
export function fertilise(plot: number): boolean {
  const s = store.save;
  const p = s.col.plots[plot];
  if (!p || !s.items.fert) return false;
  s.items.fert--;
  const now = Date.now();
  p.end = now + Math.max(0, p.end - now) * 0.5;
  store.emit();
  return true;
}
export interface Harvest { seed: number; idx: number; isNew: boolean; v: number; mut: number; size: number; special: Special | null }
export function harvest(plot: number): Harvest | null {
  const s = store.save;
  const c = s.col;
  const p = c.plots[plot];
  if (!p || Date.now() < p.end) return null;
  const L = luckFactor(s);
  const r = new Rng(hash32(s.seed, "harvest", p.start, plot, c.harvests));
  const idx = rollMiniIdx(r, p.seed, L);
  const isNew = setMini(c, p.seed, idx);
  const key = `${p.seed}-${idx}`;
  c.miniInv[key] = (c.miniInv[key] ?? 0) + 1;
  // minis roll variants at roughly twice planet odds
  let v = 0;
  const x = r.next();
  if (x < L / 450) v = 3;
  else if (x < L / 75) v = 2;
  else if (x < L / 12) v = 1;
  if (r.next() < L / 125) v |= 4;
  const mut = p.mutated ? rollMutation(r, L * 1.5, true) : rollMutation(r, L * 2.5);
  let size = 0;
  const z = r.next();
  if (z < L / 1500) size = 3;
  else if (z < L / 120) size = 2;
  else if (z < L / 25) size = 1;
  const special = v || mut || size ? addSpecial(s, { kind: "mini", ref: key, v, mut, size }) : null;
  c.plots[plot] = null;
  c.harvests++;
  const tier = miniTier(p.seed, idx);
  addDust(s, (isNew ? 6 : 2) * (Math.min(5, tier) + 1) * (tier === 6 ? 10 : 1), "garden");
  s.xp += isNew ? 3 + tier * 2 : 1;
  store.emit();
  return { seed: p.seed, idx, isNew, v, mut, size, special };
}

// ---------------------------------------------------------------- fusion
export function fusionCandidates(s: SaveData): Partial<Record<ArchetypeId, string[]>> {
  const out: Partial<Record<ArchetypeId, string[]>> = {};
  for (const e of CODEX) {
    if (e.chapter !== "planets" || !e.archetype) continue;
    if ((s.inv[e.id]?.[0] ?? 0) >= 2) (out[e.archetype as ArchetypeId] ??= []).push(e.id);
  }
  return out;
}
export const FUSE_COPIES = 2;
export function fuse(a: string, b: string): { hybrid: number; isNew: boolean } | string {
  const s = store.save;
  const ea = CODEX_BY_ID[a], eb = CODEX_BY_ID[b];
  if (!ea?.archetype || !eb?.archetype) return "Pick two planets.";
  if (ea.archetype === eb.archetype) return "Pick planets of two different kinds.";
  if ((s.inv[a]?.[0] ?? 0) < FUSE_COPIES || (s.inv[b]?.[0] ?? 0) < FUSE_COPIES) return `You need ${FUSE_COPIES} Normal copies of each.`;
  const h = hybridFor(ea.archetype as ArchetypeId, eb.archetype as ArchetypeId);
  if (!h) return "These can't be fused.";
  const cost = 50 * (hybridRarity(h) + 1);
  if (s.stardust < cost) return `Fusion costs ${cost} Stardust.`;
  s.inv[a][0] -= FUSE_COPIES;
  s.inv[b][0] -= FUSE_COPIES;
  addDust(s, -cost, "fusion");
  const isNew = !s.col.hybrids[h.id];
  s.col.hybrids[h.id] = (s.col.hybrids[h.id] ?? 0) + 1;
  s.col.fusions++;
  store.emit();
  return { hybrid: h.id, isNew };
}
export const fusionCost = (a: ArchetypeId, b: ArchetypeId) => { const h = hybridFor(a, b); return h ? 50 * (hybridRarity(h) + 1) : 0; };

// ---------------------------------------------------------------- museum
export interface MuseumItem { ref: string; name: string; value: number; tier: number; planet: PlanetDef | null; v: number; mut: number; icon?: string; sub: string }
export function museumItem(s: SaveData, ref: string): MuseumItem | null {
  const [k, a, b] = ref.split(":");
  if (k === "copy") {
    const e = CODEX_BY_ID[a];
    if (!e) return null;
    const v = Number(b);
    const sp = s.specimens[a];
    return { ref, name: e.name, value: VARIANT_VALUE[v] * (e.tier + 1), tier: e.tier, planet: sp ? getPlanet(s.seed, sp.pid) : null, v, mut: 0, sub: VARIANTS[v].name };
  }
  if (k === "sp") {
    const sp = s.col.specials.find((x) => x.id === Number(a));
    if (!sp) return null;
    let planet: PlanetDef | null = null;
    if (sp.kind === "planet") planet = sp.pid ? getPlanet(s.seed, sp.pid) : null;
    return { ref, name: specialName(sp), value: specialValue(sp), tier: specialTier(sp), planet, v: sp.v, mut: sp.mut, sub: specialTitle(sp) || "Special", icon: sp.kind === "mini" ? sp.ref : undefined };
  }
  if (k === "mini") {
    const [sd, idx] = a.split("-").map(Number);
    const t = miniTier(sd, idx);
    return { ref, name: `Mini #${idx + 1}`, value: (Math.min(5, t) + 1) * 2 * (t === 6 ? 15 : 1), tier: Math.min(5, t), planet: null, v: 0, mut: 0, sub: SEEDS[sd].name, icon: a };
  }
  if (k === "myth") return { ref, name: MYTHS[+a].name, value: 400, tier: 5, planet: null, v: MYTHS[+a].variant, mut: MYTHS[+a].mut, sub: "Mythic world" };
  if (k === "season") return { ref, name: SEASONAL[+a].name, value: 80, tier: 4, planet: null, v: 0, mut: SEASONAL[+a].mut, sub: "Seasonal world" };
  if (k === "hybrid") { const h = HYBRIDS[+a]; return { ref, name: h.name, value: 25 * (hybridRarity(h) + 1), tier: hybridRarity(h), planet: null, v: h.variant, mut: h.mut, sub: "Hybrid" }; }
  return null;
}
export const pedestalOf = (slot: number) => {
  let i = slot;
  for (const p of PEDESTALS) { if (i < p.slots) return p; i -= p.slots; }
  return PEDESTALS[PEDESTALS.length - 1];
};
export const slotRate = (s: SaveData, slot: number) => {
  const ref = s.col.museum[slot];
  if (!ref) return 0;
  const it = museumItem(s, ref);
  return it ? Math.max(1, it.value * pedestalOf(slot).mult * 0.25) : 0;
};
export const museumRate = (s: SaveData) => s.col.museum.reduce((a, _, i) => a + slotRate(s, i), 0);
export function museumPending(s: SaveData, now = Date.now()) {
  const h = Math.min(MUSEUM_CAP_H, Math.max(0, (now - s.col.museumLast) / 3600000));
  return Math.floor(museumRate(s) * h);
}
export function collectMuseum(): number {
  const s = store.save;
  const n = museumPending(s);
  s.col.museumLast = Date.now();
  if (n > 0) {
    addDust(s, n, "museum");
    s.col.museumEarned += n;
  }
  store.emit();
  return n;
}
/** Owned things that can go on a pedestal, best first. */
export function museumOptions(s: SaveData): MuseumItem[] {
  const out: MuseumItem[] = [];
  const shown = new Set(s.col.museum.filter(Boolean) as string[]);
  for (const sp of s.col.specials) if (!shown.has(`sp:${sp.id}`)) { const it = museumItem(s, `sp:${sp.id}`); if (it) out.push(it); }
  for (const [cid, arr] of Object.entries(s.inv)) arr.forEach((n, v) => { if (n > 0) { const it = museumItem(s, `copy:${cid}:${v}`); if (it) out.push(it); } });
  for (const [k, n] of Object.entries(s.col.miniInv)) if (n > 0) { const it = museumItem(s, `mini:${k}`); if (it) out.push(it); }
  for (const [id, n] of Object.entries(s.col.myths)) if (n && !shown.has(`myth:${id}`)) out.push(museumItem(s, `myth:${id}`)!);
  for (const [id, n] of Object.entries(s.col.seasonal)) if (n > 0) out.push(museumItem(s, `season:${id}`)!);
  for (const [id, n] of Object.entries(s.col.hybrids)) if (n > 0) out.push(museumItem(s, `hybrid:${id}`)!);
  return out.sort((a, b) => b.value - a.value);
}
function takeItem(s: SaveData, ref: string, dir: -1 | 1): boolean {
  const [k, a, b] = ref.split(":");
  if (k === "copy") { const arr = s.inv[a]; if (!arr) return false; if (dir < 0 && !arr[+b]) return false; arr[+b] += dir; return true; }
  if (k === "sp") { const sp = s.col.specials.find((x) => x.id === +a); if (!sp) return false; sp.shown = dir < 0 ? 1 : undefined; return true; }
  if (k === "mini") { const n = s.col.miniInv[a] ?? 0; if (dir < 0 && !n) return false; s.col.miniInv[a] = n + dir; return true; }
  if (k === "season" || k === "hybrid") { const m = k === "season" ? s.col.seasonal : s.col.hybrids; const n = m[+a] ?? 0; if (dir < 0 && !n) return false; m[+a] = n + dir; return true; }
  return k === "myth";
}
export function placeInMuseum(slot: number, ref: string | null): string | null {
  const s = store.save;
  ensureCollect(s);
  const ped = pedestalOf(slot);
  if (colStats(s).level < ped.need) return `Reach collection level ${ped.need} to unlock ${ped.name} pedestals.`;
  collectMuseum();
  const old = s.col.museum[slot];
  if (old) takeItem(s, old, 1);
  s.col.museum[slot] = null;
  if (ref) {
    if (!takeItem(s, ref, -1)) { store.emit(); return "You don't have that any more."; }
    s.col.museum[slot] = ref;
  }
  store.emit();
  return null;
}

// ---------------------------------------------------------------- collectors
export interface Request { collector: number; text: string; need: (s: SaveData) => string | null; reward: { dust: number; seedRarity: number; frame?: string } }
function requestsFor(s: SaveData, day: string): Request[] {
  const r = new Rng(hash32(s.seed, "collectors", day));
  const ids = [0, 1, 2, 3, 4, 5].sort(() => r.next() - 0.5).slice(0, 3);
  return ids.map((cid) => {
    const col = COLLECTORS[cid];
    const archs = Object.keys(ARCH_BY_ID) as ArchetypeId[];
    switch (col.likes) {
      case "planets": {
        const a = r.pick(archs);
        return { collector: cid, text: `Any ${ARCH_BY_ID[a].name.toLowerCase()} copy`, need: (s) => findCopy(s, (cid2) => CODEX_BY_ID[cid2]?.archetype === a, 0), reward: { dust: 120, seedRarity: 1 } };
      }
      case "minis": {
        const seed = r.int(0, 21);
        return { collector: cid, text: `Any mini planet from a ${SEEDS[seed].name}`, need: (s) => Object.keys(s.col.miniInv).find((k) => s.col.miniInv[k] > 0 && k.startsWith(`${seed}-`)) ? `mini:${Object.keys(s.col.miniInv).find((k) => s.col.miniInv[k] > 0 && k.startsWith(`${seed}-`))}` : null, reward: { dust: 150, seedRarity: 2 } };
      }
      case "variants": {
        const m = r.chance(0.7) ? 1 : 2;
        return { collector: cid, text: `Any ${m === 1 ? "Silver" : "Gold"} copy`, need: (s) => findCopy(s, () => true, m), reward: { dust: m === 1 ? 250 : 900, seedRarity: m + 1, frame: m === 2 ? "gold" : "foil" } };
      }
      case "mutations":
        return { collector: cid, text: "Any mutated special", need: (s) => { const sp = s.col.specials.find((x) => x.mut && !x.shown); return sp ? `sp:${sp.id}` : null; }, reward: { dust: 600, seedRarity: 3, frame: "holo" } };
      case "rare": {
        const t = r.int(2, 3);
        return { collector: cid, text: `Any ${["", "", "Rare", "Epic"][t]} or better planet copy`, need: (s) => findCopy(s, (c) => (CODEX_BY_ID[c]?.tier ?? 0) >= t, 0), reward: { dust: t === 3 ? 700 : 300, seedRarity: t, frame: t === 3 ? "galaxy" : undefined } };
      }
      default:
        return { collector: cid, text: "Any planet copy at all", need: (s) => findCopy(s, () => true, 0), reward: { dust: 60, seedRarity: 0 } };
    }
  });
}
function findCopy(s: SaveData, pred: (cid: string) => boolean, mat: number): string | null {
  for (const [cid, arr] of Object.entries(s.inv)) {
    if (!pred(cid) || CODEX_BY_ID[cid]?.chapter !== "planets") continue;
    for (let v = 0; v < 8; v++) if ((v & 3) === mat && (arr[v] ?? 0) > (mat === 0 && v === 0 ? 1 : 0)) return `copy:${cid}:${v}`;
  }
  return null;
}
export function collectorRequests(s: SaveData) {
  const day = dayKey(new Date());
  if (s.col.collectors.day !== day) s.col.collectors = { day, done: [] };
  return requestsFor(s, day);
}
export function fulfil(i: number): string | null {
  const s = store.save;
  const reqs = collectorRequests(s);
  const q = reqs[i];
  if (!q || s.col.collectors.done.includes(i)) return "Already done.";
  const ref = q.need(s);
  if (!ref) return "You don't have anything that fits yet.";
  if (ref.startsWith("sp:")) s.col.specials = s.col.specials.filter((x) => `sp:${x.id}` !== ref);
  else takeItem(s, ref, -1);
  addDust(s, q.reward.dust, "collector");
  const sd = rollSeed(new Rng(hash32(s.seed, "colseed", s.col.collectors.day, i)), 1, q.reward.seedRarity);
  giveSeed(s, sd, false, 1);
  if (q.reward.frame) s.col.frames[q.reward.frame] = (s.col.frames[q.reward.frame] ?? 0) + 1;
  s.col.collectors.done.push(i);
  const ctr = s.counters as unknown as Record<string, number>;
  ctr.collectorDone = (ctr.collectorDone ?? 0) + 1;
  store.toast({ kind: "good", title: `${COLLECTORS[q.collector].name} is delighted`, body: `+${q.reward.dust} Stardust · ${SEEDS[sd].icon} ${SEEDS[sd].name}${q.reward.frame ? ` · ${q.reward.frame} card frame` : ""}` });
  store.emit();
  return null;
}

// ---------------------------------------------------------------- auctions
export const AUCTION_MS = 2 * 3600000;
export interface Lot { i: number; kind: "seed" | "mseed" | "frame" | "clue" | "special"; label: string; icon: string; base: number; npcMax: number; seed?: number; frame?: string }
export function lotsFor(s: SaveData, block: number): Lot[] {
  const r = new Rng(hash32(s.seed, "auction", block));
  const out: Lot[] = [];
  for (let i = 0; i < 3; i++) {
    const k = r.next();
    let lot: Lot;
    if (k < 0.4) { const sd = rollSeed(r, 3, 2); lot = { i, kind: "seed", label: SEEDS[sd].name, icon: SEEDS[sd].icon, base: 150 * (SEEDS[sd].rarity + 1) ** 2, npcMax: 0, seed: sd }; }
    else if (k < 0.55) { const sd = rollSeed(r, 2, 1); lot = { i, kind: "mseed", label: `Mutated ${SEEDS[sd].name}`, icon: SEEDS[sd].icon, base: 300 * (SEEDS[sd].rarity + 1) ** 2, npcMax: 0, seed: sd }; }
    else if (k < 0.75) { const f = FRAMES[1 + Math.floor(r.next() * (FRAMES.length - 1))]; lot = { i, kind: "frame", label: `${f.name} card frame`, icon: "🃏", base: 200 * (f.rarity + 1) ** 2, npcMax: 0, frame: f.id }; }
    else if (k < 0.88) lot = { i, kind: "clue", label: "Myth clue", icon: "📜", base: 1200, npcMax: 0 };
    else lot = { i, kind: "special", label: "Mystery mutated planet", icon: "🎲", base: 900, npcMax: 0 };
    lot.npcMax = Math.round(lot.base * (0.8 + r.next() * 0.8));
    out.push(lot);
  }
  return out;
}
export const npcBidAt = (lot: Lot, block: number, now = Date.now()) => {
  const t = Math.min(1, Math.max(0, (now - block * AUCTION_MS) / AUCTION_MS));
  return Math.round(lot.base * 0.3 + (lot.npcMax - lot.base * 0.3) * Math.pow(t, 1.6));
};
export const currentBlock = (now = Date.now()) => Math.floor(now / AUCTION_MS);
/** Settles bids from a finished auction. Call on view and before bidding. */
export function settleAuctions(): string[] {
  const s = store.save;
  ensureCollect(s);
  const a = s.col.auction;
  const cur = currentBlock();
  const msgs: string[] = [];
  if (a.block && a.block !== cur) {
    const lots = lotsFor(s, a.block);
    for (const [i, bid] of Object.entries(a.bids)) {
      const lot = lots[+i];
      if (!lot) continue;
      if (bid >= lot.npcMax) {
        s.col.auctionsWon++;
        msgs.push(`You won ${lot.label}!`);
        if (lot.kind === "seed" || lot.kind === "mseed") giveSeed(s, lot.seed!, lot.kind === "mseed", 1);
        else if (lot.kind === "frame") s.col.frames[lot.frame!] = (s.col.frames[lot.frame!] ?? 0) + 1;
        else if (lot.kind === "clue") giveClue(s, (t) => store.toast(t));
        else {
          const owned = Object.keys(s.specimens).filter((c) => CODEX_BY_ID[c]?.variants);
          const r = new Rng(hash32(a.block, i, "lotspecial"));
          if (owned.length) addSpecial(s, { kind: "planet", ref: r.pick(owned), v: r.chance(0.3) ? 2 : 1, mut: rollMutation(r, 3, true), size: r.chance(0.2) ? 2 : 0 });
        }
      } else {
        addDust(s, bid, "auction refund");
        msgs.push(`Outbid on ${lot.label}. ${bid} Stardust refunded.`);
      }
    }
    a.bids = {};
  }
  a.block = cur;
  for (const m of msgs) store.toast({ kind: "info", title: "Auction results", body: m });
  if (msgs.length) store.emit();
  return msgs;
}
export function placeBid(i: number, amount: number): string | null {
  settleAuctions();
  const s = store.save;
  const a = s.col.auction;
  const lot = lotsFor(s, a.block)[i];
  const prev = a.bids[i] ?? 0;
  const min = Math.round(npcBidAt(lot, a.block) * 1.1);
  if (amount < min || amount <= prev) return `Bid at least ${Math.max(min, prev + 1)} Stardust.`;
  if (s.stardust < amount - prev) return "Not enough Stardust.";
  addDust(s, -(amount - prev), "auction bid");
  a.bids[i] = amount;
  store.emit();
  return null;
}

// ---------------------------------------------------------------- frames, constellation names, badges, orrery
export function setCardFrame(cid: string, frame: string) {
  const s = store.save;
  if (!s.col.frames[frame]) return;
  s.col.cardFrame[cid] = frame;
  store.emit();
}
export function nameConstellation(id: number, name: string) {
  store.save.col.constNames[id] = name.slice(0, 32);
  store.emit();
}
export interface Badge { id: string; name: string; icon: string; desc: string; test: (s: SaveData, c: ColStats) => boolean }
const BADGE_ROWS: [string, string, string, string, (s: SaveData, c: ColStats) => boolean][] = [
  ["green", "Green Thumb", "🌱", "Harvest your first mini planet", (s) => s.col.harvests >= 1],
  ["gardener", "Gardener", "🧑‍🌾", "Harvest 50 mini planets", (s) => s.col.harvests >= 50],
  ["arborist", "Master Gardener", "🌳", "Harvest 500 mini planets", (s) => s.col.harvests >= 500],
  ["mini100", "Tiny Worlds", "🫧", "Collect 100 different mini planets", (_, c) => c.minis >= 100],
  ["mini1000", "Mini Hoarder", "🧺", "Collect 1,000 different mini planets", (_, c) => c.minis >= 1000],
  ["secret", "Keeper of Secrets", "🕳️", "Grow a secret mini planet", (s) => SEEDS.some((sd) => sd.rarity === 6 && miniCountSeed(s.col, sd.id) > 0)],
  ["mut1", "Mutant", "🧬", "Find your first mutation", (_, c) => c.muts >= 1],
  ["mut10", "Lab Coat", "🧪", "Find 10 different mutations", (_, c) => c.muts >= 10],
  ["mut50", "Mutation Master", "☣️", "Find all 50 mutations", (_, c) => c.muts >= 50],
  ["moon", "Moonwatcher", "🌙", "Find 10 moon types", (_, c) => c.moons >= 10],
  ["beast", "Naturalist", "🦊", "Find 10 creatures", (_, c) => c.creatures >= 10],
  ["zoo", "Zookeeper", "🦁", "Find 30 creatures", (_, c) => c.creatures >= 30],
  ["rock", "Rockhound", "🪨", "Find 15 minerals", (_, c) => c.minerals >= 15],
  ["ring", "Ringmaster", "💍", "Find every ring style", (_, c) => c.rings >= RING_STYLES.length],
  ["star", "Stargazer", "✨", "Complete a constellation", (_, c) => c.consts >= 1],
  ["sky", "Sky Painter", "🌌", "Complete 10 constellations", (_, c) => c.consts >= 10],
  ["myth", "Mythbuster", "📜", "Find a mythic world", (_, c) => c.myths >= 1],
  ["legend", "Living Legend", "🏛️", "Find every mythic world", (_, c) => c.myths >= MYTHS.length],
  ["season", "Seasonal", "🍂", "Find a seasonal world", (_, c) => c.seasonal >= 1],
  ["fuse", "Mad Scientist", "⚗️", "Make your first hybrid", (_, c) => c.hybrids >= 1],
  ["fuse25", "Hybrid Theory", "🧫", "Discover 25 hybrids", (_, c) => c.hybrids >= 25],
  ["lore", "Bookworm", "📚", "Read 20 lore pages", (_, c) => c.lore >= 20],
  ["lore2", "Historian", "📖", "Read every lore page", (_, c) => c.lore >= LORE.length],
  ["huge", "Big Game", "🐘", "Find a Huge planet", (s) => s.col.specials.some((x) => x.size === 2)],
  ["titan", "Titanic", "🗻", "Find a Titanic planet", (s) => s.col.specials.some((x) => x.size === 3)],
  ["void", "Into the Void", "🕳️", "Find a Void planet", (s) => s.col.specials.some((x) => x.void)],
  ["mint", "Mint Condition", "🏅", "Find a mint grade planet", (s) => s.col.specials.some((x) => x.mint)],
  ["museum", "Curator", "🖼️", "Put 10 items in your museum", (s) => s.col.museum.filter(Boolean).length >= 10],
  ["museum2", "Grand Museum", "🏛️", "Unlock a Celestial pedestal", (_, c) => c.level >= PEDESTALS[6].need],
  ["earner", "Patron", "💰", "Earn 10,000 Stardust from the museum", (s) => s.col.museumEarned >= 10000],
  ["auction", "Gavel", "🔨", "Win an auction", (s) => s.col.auctionsWon >= 1],
  ["frames", "Card Shark", "🃏", "Own 5 card frames", (_, c) => c.frames >= 5],
  ["level100", "Collector", "🧳", "Reach collection level 100", (_, c) => c.level >= 100],
  ["level500", "Grand Collector", "👑", "Reach collection level 500", (_, c) => c.level >= 500],
  ["level1500", "Completionist", "🌟", "Reach collection level 1,500", (_, c) => c.level >= 1500],
  ["passport", "Globetrotter", "🛂", "Get passport stamps from 5 galaxies", (s) => new Set(Object.keys(s.scanned).map((k) => k.split("-")[0])).size >= 5],
  ["orrery", "System Builder", "🪐", "Place 5 planets in your own solar system", (s) => s.col.orrery.items.length >= 5],
  ["collector", "Favourite Customer", "🤝", "Fulfil 10 collector requests", (s) => (s.counters as unknown as Record<string, number>).collectorDone >= 10],
  ["seeds", "Seed Bank", "🌰", "Hold 20 seeds at once", (s) => Object.values(s.col.seeds).reduce((a, b) => a + b, 0) >= 20],
  ["first", "First Edition", "🥇", "Own 50 first edition planets", (s) => s.col.specials.filter((x) => x.fe).length >= 50],
];
export const BADGES: Badge[] = BADGE_ROWS.map(([id, name, icon, desc, test]) => ({ id, name, icon, desc, test }));
export function toggleBadge(id: string) {
  const s = store.save;
  const i = s.col.badges.indexOf(id);
  if (i >= 0) s.col.badges.splice(i, 1);
  else if (s.col.badges.length < 8) s.col.badges.push(id);
  store.emit();
}
export function setOrrery(star: string, items: string[]) {
  store.save.col.orrery = { star, items: items.slice(0, 8) };
  store.emit();
}
