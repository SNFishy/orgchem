// The collection layer: specials (mutations, sizes, Void, first editions, mint), seeds and the
import { techGrow, techMut } from "./tech";
// garden, moons, creatures, minerals, rings, constellations, myths, seasonal worlds, fusion,
// lore, card frames, the museum, collectors and auctions.
import { crewBonus } from "./opscore";
import { realmGrowth, realmVoid, rollLimited, rollPet, rollRift } from "./mvcore";
import { LIMITED, RIFTS } from "../gen/multi";
import { hash32, Rng } from "../gen/rng";
import { ARCH_BY_ID, CODEX, CODEX_BY_ID, STRAINS, VARIANTS, VARIANT_VALUE, type ArchetypeId } from "../gen/catalog";
import { getGalaxies, getPlanet, getSystems, type PlanetDef } from "../gen/universe";
import {
  COLLECTORS, CREATURES, FRAMES, HYBRIDS, LORE, MINERALS, MINI_TOTAL, MINIS_PER_SEED, MINT_GRADE, MOON_TYPES, MUSEUM_CAP_H, MUTATIONS, MYTHS, MYTH_CLUES,
  CON_COUNT, PEDESTALS, RING_STYLES, SEASONAL, SEASONAL_ODDS, SEEDS, SEED_DROP_CHANCE, SIZES, VOID_ODDS, constellations, creatureOf, hybridFor, hybridRarity,
  hybridForm, mineralOf, miniTier, moonTypeOf, mutationOf, ringStyleOf, rollMiniIdx, rollMutation, rollSeed,
} from "../gen/collect";
import { dayKey } from "./economy";
import { POTION_BY_ID, addMat, ensurePot, learn, unknownRecipe, type PotionType } from "./potions";
import { TIER_REWARD, checkHallTiers, hallBonus, tierColor, tierName } from "./museum";
import { addDust, codexCount, store, sysKey } from "./store";
import type { CollectState, PendingScan, Plot, SaveData, Special } from "./types";

export function newCollect(): CollectState {
  return {
    mutsSeen: {}, specials: [], nextSpecial: 1, seeds: {}, mseeds: {}, sbag: { "0:0:0": 2, "3:0:0": 1 }, combos: {}, hallTier: {}, plots: [null, null, null], minis: {}, miniInv: {}, harvests: 0,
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
  // old seed bags -> sbag (a mutated seed gets a fixed mutation)
  for (const [k, n] of Object.entries(s.col.seeds)) if (n > 0) s.col.sbag[`${k}:0:0`] = (s.col.sbag[`${k}:0:0`] ?? 0) + n;
  for (const [k, n] of Object.entries(s.col.mseeds)) if (n > 0) { const m = rollMutation(new Rng(hash32("mseed", k)), 1, true); s.col.sbag[`${k}:0:${m}`] = (s.col.sbag[`${k}:0:${m}`] ?? 0) + n; }
  s.col.seeds = {};
  s.col.mseeds = {};
  if (!s.col.combosInit) backfillCombos(s);
}

// ---------------------------------------------------------------- combos: every variant x mutation ever owned
export const M1 = MUTATIONS.length + 1;
export const planetCombo = (strain: number, v: number, mut: number) => (strain * 8 + v) * M1 + mut;
export const decodePlanet = (code: number) => ({ strain: Math.floor(code / M1 / 8), v: Math.floor(code / M1) % 8, mut: code % M1 });
export const vmCombo = (v: number, mut: number) => v * M1 + mut;
export const decodeVM = (code: number) => ({ v: Math.floor(code / M1), mut: code % M1 });
/** combos possible for one codex entry (20 strains x 8 variants x mutations+none) */
export const PLANET_COMBOS_PER = STRAINS.length * 8 * M1;
export const VM_PER = 8 * M1;
export function addCombo(c: CollectState, key: string, code: number): boolean {
  const a = (c.combos[key] ??= []);
  let lo = 0, hi = a.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (a[mid] < code) lo = mid + 1; else hi = mid; }
  if (a[lo] === code) return false;
  a.splice(lo, 0, code);
  return true;
}
export const hasCombo = (c: CollectState, key: string, code: number) => { const a = c.combos[key]; if (!a) return false; let lo = 0, hi = a.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (a[mid] < code) lo = mid + 1; else hi = mid; } return a[lo] === code; };
export function comboTotals(c: CollectState) {
  let planets = 0, seeds = 0, minis = 0, forms = 0;
  for (const [k, a] of Object.entries(c.combos)) {
    if (k[0] === "p") { planets += a.length; forms += new Set(a.map((x) => Math.floor(x / M1 / 8))).size; }
    else if (k[0] === "s") seeds += a.length;
    else minis += a.length;
  }
  return { planets, seeds, minis, forms };
}
function backfillCombos(s: SaveData) {
  const c = s.col;
  c.combosInit = 1;
  // every logged find (with its planet's colour form) and every special
  for (const f of s.log.finds) {
    const p = getPlanet(s.seed, f[1]);
    if (!p || f[5] === 3) continue;
    addCombo(c, `p:${f[2]}`, planetCombo(p.strain ?? 0, f[10] ?? 0, 0));
  }
  for (const [cid, mask] of Object.entries(s.vars)) for (let v = 0; v < 8; v++) if (mask & (1 << v) && !(c.combos[`p:${cid}`] ?? []).some((x) => decodePlanet(x).v === v)) addCombo(c, `p:${cid}`, planetCombo(0, v, 0));
  for (const sp of c.specials) {
    if (sp.kind === "planet") addCombo(c, `p:${sp.ref}`, planetCombo(sp.st ?? (sp.pid ? getPlanet(s.seed, sp.pid)?.strain ?? 0 : 0), sp.v, sp.mut));
    else addCombo(c, `m:${sp.ref}`, vmCombo(sp.v, sp.mut));
  }
  for (const k of Object.keys(c.miniInv)) addCombo(c, `m:${k}`, vmCombo(0, 0));
  for (const k of Object.keys(c.sbag)) { const [id, v, m] = k.split(":").map(Number); addCombo(c, `s:${id}`, vmCombo(v, m)); }
}

const luckFactor = (s: SaveData) => (1 + 0.1 * (s.up.luck ?? 0) + (s.boosts.b_lucky ? 0.5 : 0)) * (ensurePot(s).active.elixir?.m ?? 1);
/** Potion multipliers without the Elixir (already inside luckFactor). */
const pot = (s: SaveData, t: Exclude<PotionType, "elixir">) => ensurePot(s).active[t]?.m ?? 1;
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
  forms: number; combos: number;
  minis: number; muts: number; moons: number; creatures: number; minerals: number; rings: number; consts: number; myths: number; seasonal: number;
  hybrids: number; lore: number; specials: number; codex: number; frames: number; level: number;
}
export function colStats(s: SaveData): ColStats {
  const c = s.col;
  const ct = comboTotals(c);
  const st = {
    forms: ct.forms, combos: ct.planets + ct.seeds + ct.minis,
    minis: miniCount(c), muts: count(c.mutsSeen), moons: count(c.moons), creatures: count(c.creatures), minerals: count(c.minerals), rings: count(c.rings),
    consts: count(c.consts), myths: count(c.myths), seasonal: count(c.seasonal), hybrids: count(c.hybrids), lore: c.lore, specials: c.specials.length,
    codex: codexCount(s), frames: count(c.frames), level: 0,
  };
  st.level = st.codex + Math.floor(st.forms / 2) + Math.floor(st.combos / 10) + Math.floor(st.minis / 4) + st.muts * 3 + st.moons + st.creatures + st.minerals + st.rings + st.consts * 3 + st.myths * 10 + st.seasonal * 4 + st.hybrids * 2 + st.lore + Math.floor(st.specials / 3) + st.frames;
  return st;
}
export const COLLECTION_TOTALS = {
  minis: MINI_TOTAL, muts: MUTATIONS.length, moons: MOON_TYPES.length, creatures: CREATURES.length, minerals: MINERALS.length, rings: RING_STYLES.length,
  consts: CON_COUNT, seeds: SEEDS.length, myths: MYTHS.length, seasonal: SEASONAL.length, hybrids: HYBRIDS.length, lore: LORE.length, frames: FRAMES.length,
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
  if (sp.st) bits.push(STRAINS[sp.st].name);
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
type Toast = (t: { kind: "info" | "good" | "variant"; title: string; body?: string; tier?: number; variant?: number; icon?: string }) => void;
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
    const mut = rollMutation(r, L * pot(s, "mutation") * techMut(s), false, L * pot(s, "mutation") * techMut(s) * pot(s, "raremut"));
    let size = 0;
    const LS = L * pot(s, "size");
    const sz = r.next();
    if (sz < LS / SIZES[3].odds) size = 3;
    else if (sz < LS / SIZES[2].odds) size = 2;
    else if (sz < LS / SIZES[1].odds) size = 1;
    const isVoid = r.next() < (LS * realmVoid()) / VOID_ODDS;
    // weekly event: a limited mutation on this find
    const lim = rollLimited(s, new Rng(hash32(f.pid, "limited", pend.id)), L);
    if (lim !== null) toast({ kind: "variant", title: `Limited mutation: ${LIMITED[lim].name}!`, body: `${CODEX_BY_ID[p.codexId]?.name ?? "A planet"} · this week only`, variant: 3 });
    // potion ingredients
    if (f.tier >= 3) addMat(s, "stardrop", f.tier >= 5 ? 2 : 1);
    if (f.tier >= 5 || isVoid || size === 3) addMat(s, "voidink");
    const fe = outcomes.get(f.pid) === 0;
    const mint = f.grade >= MINT_GRADE;
    const strain = p.strain ?? 0;
    if (addCombo(c, `p:${p.codexId}`, planetCombo(strain, f.variant, mut)) && (mut || strain)) {
      if (strain && !(c.combos[`p:${p.codexId}`] ?? []).some((x) => decodePlanet(x).strain === strain && x !== planetCombo(strain, f.variant, mut)))
        toast({ kind: STRAINS[strain].rarity >= 2 ? "variant" : "good", title: `New form: ${STRAINS[strain].name} ${CODEX_BY_ID[p.codexId].name}`, body: `${STRAINS[strain].name} is one of 20 colour forms`, icon: `strain:${strain}` });
    }
    if (mut || size || isVoid || fe || mint) {
      const sp = addSpecial(s, { kind: "planet", ref: p.codexId, pid: f.pid, st: strain || undefined, v: f.variant, mut, size, void: isVoid ? 1 : undefined, fe: fe ? 1 : undefined, mint: mint ? 1 : undefined, grade: f.grade });
      if (mut || size || isVoid) toast({ kind: "variant", title: isVoid ? "VOID planet!" : mut ? `Mutation: ${mutationOf(mut)!.name}!` : `${SIZES[size].name} planet!`, body: `${specialTitle(sp)} ${CODEX_BY_ID[p.codexId].name}`, variant: f.variant, icon: mut ? `mut:${mut}` : "g:mountain" });
    }
    // moons, creatures, minerals, rings
    p.moons.forEach((_, i) => {
      const m = moonTypeOf(f.pid, i);
      if (!c.moons[m]) toast({ kind: "good", title: `New moon: ${MOON_TYPES[m].name}`, body: p.name, icon: `moon:${m}` });
      c.moons[m] = (c.moons[m] ?? 0) + 1;
      addMat(s, "moondust");
      if (MOON_TYPES[m].rarity >= 3 && r.chance(0.5)) addMat(s, "stardrop");
    });
    const cr = creatureOf(f.pid, p.archetype);
    if (cr !== null) {
      if (!c.creatures[cr]) toast({ kind: "good", title: `New creature: ${CREATURES[cr].name}`, body: "On " + p.name, icon: `cr:${cr}` });
      c.creatures[cr] = (c.creatures[cr] ?? 0) + 1;
      addMat(s, "biogel", 2);
      if (CREATURES[cr].rarity >= 3 && r.chance(0.5)) addMat(s, "stardrop");
      if (CREATURES[cr].rarity >= 5 && r.chance(0.5)) addMat(s, "voidink");
    }
    const mi = mineralOf(f.pid, p.archetype);
    if (mi !== null) {
      if (!c.minerals[mi]) toast({ kind: "good", title: `New mineral: ${MINERALS[mi].name}`, body: p.name, icon: `min:${mi}` });
      c.minerals[mi] = (c.minerals[mi] ?? 0) + 1;
      addMat(s, "crystal", 2);
      if (MINERALS[mi].rarity >= 3 && r.chance(0.5)) addMat(s, "stardrop");
      if (MINERALS[mi].rarity >= 5 && r.chance(0.5)) addMat(s, "voidink");
    }
    if (p.rings) {
      const rs = ringStyleOf(f.pid);
      if (!c.rings[rs]) toast({ kind: "good", title: `New ring style: ${RING_STYLES[rs].name}`, body: p.name, icon: `ring:${rs}` });
      c.rings[rs] = (c.rings[rs] ?? 0) + 1;
      addMat(s, "ringice", 2);
    }
    // myth clues from anomalies
    if (f.traits.some((t) => ["ruins", "lights", "livingocean", "rogue", "hollow", "beacon", "singing", "dyson", "wormhole", "derelict", "fossil", "monolith", "garden", "mirror", "echo"].includes(t)) && r.chance(0.4)) giveClue(s, toast);
    // seasonal worlds
    if (r.next() < L / SEASONAL_ODDS) {
      const pool = SEASONAL.filter((x) => x.month === now.getMonth());
      const w = pool[r.next() < 0.4 ? 0 : Math.floor(r.next() * pool.length)];
      if (!c.seasonal[w.id]) toast({ kind: "variant", title: `Seasonal world: ${w.name}!`, body: w.blurb, variant: 3 });
      c.seasonal[w.id] = (c.seasonal[w.id] ?? 0) + 1;
    }
  }
  // per system: seeds, lore, myths, constellations
  for (const { g, s: si } of pend.systems) {
    const first = !s.scanned[sysKey(g, si)];
    const r = new Rng(hash32(s.seed, "sysdrop", g, si, pend.id));
    if (first && r.next() < Math.min(0.9, SEED_DROP_CHANCE * (s.boosts.b_lucky ? 1.5 : 1) * pot(s, "seeds"))) {
      const sd = rollSeed(r, L * pot(s, "seeds"));
      const mutated = r.chance(1 / 40);
      const sv = rollSeedVariant(r, L);
      const got = giveSeed(s, sd, mutated, 1, sv);
      toast({ kind: SEEDS[sd].rarity >= 3 || sv ? "variant" : "good", title: `${got.mut ? mutationOf(got.mut)!.name + " " : ""}${sv ? VARIANTS[sv].name + " " : ""}${SEEDS[sd].name} found!`, icon: `seed:${sd}`, body: `${["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic", "SECRET"][SEEDS[sd].rarity]} seed · plant it in the Garden`, variant: SEEDS[sd].rarity >= 4 ? 3 : undefined });
    }
    if (first && r.chance(1 / 25)) givePage(s, toast);
    if (first) {
      const rift = rollRift(s, new Rng(hash32(s.seed, "rift", g, si, pend.id)), L);
      if (rift !== null) toast({ kind: "variant", title: `RIFT WORLD: ${RIFTS[rift].name}!`, body: RIFTS[rift].blurb, variant: 7 });
    }
    if (first && r.chance(1 / 30)) {
      const rt = unknownRecipe(s, r.next());
      if (rt && learn(s, rt)) toast({ kind: "variant", title: `Recipe scroll: ${POTION_BY_ID[rt].name}`, body: "A new recipe for the Potion Lab", icon: `pot:${rt}:0` });
    }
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
  for (const up of checkHallTiers(s, pend.systems.map((x) => x.g), dust))
    toast({ kind: "variant", title: `${up.name} hall reached ${tierName(up.tier)}!`, body: `+${TIER_REWARD[up.tier].toLocaleString()} Stardust · Museum`, icon: `g:museum:${tierColor(up.tier)}`, variant: up.tier >= 8 ? 7 : up.tier >= 5 ? 3 : 2 });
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
  toast({ kind: "good", title: `Lore page ${s.col.lore}: ${LORE[s.col.lore - 1].title}`, body: "Read it in the Codex, under Legends" });
}
/** Seeds roll variants a little less often than planets. */
export function rollSeedVariant(r: Rng, L = 1): number {
  let v = 0;
  const x = r.next();
  if (x < L / 1200) v = 3;
  else if (x < L / 200) v = 2;
  else if (x < L / 30) v = 1;
  if (r.next() < L / 300) v |= 4;
  return v;
}
/** Adds seeds to the bag. `mut` true rolls a mutation; a number is that mutation. */
export function giveSeed(s: SaveData, seed: number, mut: boolean | number, n: number, v = 0): { key: string; mut: number } {
  const m = typeof mut === "number" ? mut : mut ? rollMutation(new Rng(hash32(s.seed, "seedmut", seed, s.col.harvests, Object.keys(s.col.sbag).length, Date.now())), 1, true) : 0;
  const key = `${seed}:${v}:${m}`;
  s.col.sbag[key] = (s.col.sbag[key] ?? 0) + n;
  addCombo(s.col, `s:${seed}`, vmCombo(v, m));
  return { key, mut: m };
}
export const seedsHeld = (c: CollectState) => Object.values(c.sbag).reduce((a, b) => a + b, 0);
export const parseSeedKey = (k: string) => { const [id, v, mut] = k.split(":").map(Number); return { id, v, mut }; };

export function constellationsFor(s: SaveData) {
  const gals = getGalaxies(s.seed);
  return constellations(s.seed, gals.length, (g) => gals[g].baseCount);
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
export function plant(plot: number, key: string): string | null {
  const s = store.save;
  const c = s.col;
  if (!c.sbag[key]) return "You don't have that seed.";
  if (c.plots[plot]) return "That plot is busy.";
  const { id: seed, v, mut } = parseSeedKey(key);
  c.sbag[key]--;
  if (!c.sbag[key]) delete c.sbag[key];
  const now = Date.now();
  const p: Plot = { seed, mutated: mut > 0, v, mut, start: now, end: now + Math.round((SEEDS[seed].grow * 60000 * realmGrowth()) / (pot(s, "growth") * (1 + crewBonus(s, "botanist")) * techGrow(s))), watered: false };
  c.plots[plot] = p;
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
export interface Harvest { seed: number; idx: number; isNew: boolean; v: number; mut: number; size: number; special: Special | null; newCombo: boolean }
export function harvest(plot: number): Harvest | null {
  const s = store.save;
  const c = s.col;
  const p = c.plots[plot];
  if (!p || Date.now() < p.end) return null;
  const L = luckFactor(s);
  const r = new Rng(hash32(s.seed, "harvest", p.start, plot, c.harvests));
  const LM = L * pot(s, "mini");
  const idx = rollMiniIdx(r, p.seed, L);
  addMat(s, "husk", 2);
  const isNew = setMini(c, p.seed, idx);
  const key = `${p.seed}-${idx}`;
  c.miniInv[key] = (c.miniInv[key] ?? 0) + 1;
  // minis roll variants at roughly twice planet odds
  let v = 0;
  const x = r.next();
  if (x < LM / 450) v = 3;
  else if (x < LM / 75) v = 2;
  else if (x < LM / 12) v = 1;
  if (r.next() < (LM * pot(s, "shiny")) / 125) v |= 4;
  // a Silver, Gold or Rainbow seed passes its material on; a Shiny seed passes its shine
  if (p.v) v = Math.max(v & 3, p.v & 3) | ((v | p.v) & 4);
  const MM = LM * pot(s, "mutation") * techMut(s), MT = MM * pot(s, "raremut");
  const mut = p.mut ? p.mut : p.mutated ? rollMutation(r, MM * 1.5, true, MT * 1.5) : rollMutation(r, MM * 2.5, false, MT * 2.5);
  let size = 0;
  const LZ = L * pot(s, "size");
  const z = r.next();
  if (z < LZ / 1500) size = 3;
  else if (z < LZ / 120) size = 2;
  else if (z < LZ / 25) size = 1;
  if (miniTier(p.seed, idx) >= 4) addMat(s, "stardrop");
  if (miniTier(p.seed, idx) >= 5 || size === 3) addMat(s, "voidink");
  const special = v || mut || size ? addSpecial(s, { kind: "mini", ref: key, v, mut, size }) : null;
  const newCombo = addCombo(c, `m:${key}`, vmCombo(v, mut));
  c.plots[plot] = null;
  c.harvests++;
  const pet = rollPet(s, new Rng(hash32(s.seed, "pet", p.start, c.harvests)), L);
  if (pet) store.toast({ kind: "variant", title: `A companion found you: ${pet.name}!`, body: `${["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic"][pet.rarity]} · ${pet.blurb}`, icon: `g:${pet.glyph}:${pet.color}` });
  const tier = miniTier(p.seed, idx);
  addDust(s, (isNew ? 6 : 2) * (Math.min(5, tier) + 1) * (tier === 6 ? 10 : 1), "garden");
  s.xp += isNew ? 3 + tier * 2 : 1;
  store.emit();
  return { seed: p.seed, idx, isNew, v, mut, size, special, newCombo };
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
  const form = hybridForm(h, new Rng(hash32(s.seed, "fuse", s.col.fusions, a, b)), luckFactor(s));
  const isNew = !s.col.hybrids[form.id];
  s.col.hybrids[form.id] = (s.col.hybrids[form.id] ?? 0) + 1;
  s.col.fusions++;
  store.emit();
  return { hybrid: form.id, isNew };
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
export const museumRate = (s: SaveData) => s.col.museum.reduce((a, _, i) => a + slotRate(s, i), 0) * hallBonus(s);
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
  if (k === "seed") { const key = ref.slice(5); const n = s.col.sbag[key] ?? 0; if (dir < 0 && !n) return false; s.col.sbag[key] = n + dir; if (!s.col.sbag[key]) delete s.col.sbag[key]; return true; }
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
  const ids: number[] = [];
  while (ids.length < 3) { const x = Math.floor(r.next() * COLLECTORS.length); if (!ids.includes(x)) ids.push(x); }
  return ids.map((cid) => {
    const col = COLLECTORS[cid];
    const archs = Object.keys(ARCH_BY_ID) as ArchetypeId[];
    switch (col.likes) {
      case "planets": {
        const a = r.pick(archs);
        return { collector: cid, text: `Any ${ARCH_BY_ID[a].name.toLowerCase()} copy`, need: (s) => findCopy(s, (cid2) => CODEX_BY_ID[cid2]?.archetype === a, 0), reward: { dust: 120, seedRarity: 1 } };
      }
      case "minis": {
        const seed = r.int(0, 21) + SEEDS.length * 0;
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
      case "seeds": {
        const t = r.int(0, 2);
        return { collector: cid, text: `Any ${["Common", "Uncommon", "Rare"][t]} seed`, need: (s) => { const k = Object.keys(s.col.sbag).find((k) => s.col.sbag[k] > 0 && SEEDS[parseSeedKey(k).id].rarity === t); return k ? `seed:${k}` : null; }, reward: { dust: 90 * (t + 1), seedRarity: t + 1 } };
      }
      case "forms":
        return { collector: cid, text: "Any planet you've found in a non-Classic colour form", need: (s) => { for (const [k, a] of Object.entries(s.col.combos)) if (k[0] === "p" && a.some((x) => decodePlanet(x).strain > 0)) { const cid2 = k.slice(2); if ((s.inv[cid2]?.[0] ?? 0) > 1) return `copy:${cid2}:0`; } return null; }, reward: { dust: 400, seedRarity: 2, frame: "holo" } };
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
  store.toast({ kind: "good", title: `${COLLECTORS[q.collector].name} is delighted`, body: `+${q.reward.dust} Stardust · ${SEEDS[sd].name}${q.reward.frame ? ` · ${q.reward.frame} card frame` : ""}` });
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
    if (k < 0.4) { const sd = rollSeed(r, 3, 2); lot = { i, kind: "seed", label: SEEDS[sd].name, icon: `seed:${sd}`, base: 150 * (SEEDS[sd].rarity + 1) ** 2, npcMax: 0, seed: sd }; }
    else if (k < 0.55) { const sd = rollSeed(r, 2, 1); lot = { i, kind: "mseed", label: `Mutated ${SEEDS[sd].name}`, icon: `seed:${sd}:1`, base: 300 * (SEEDS[sd].rarity + 1) ** 2, npcMax: 0, seed: sd }; }
    else if (k < 0.75) { const f = FRAMES[1 + Math.floor(r.next() * (FRAMES.length - 1))]; lot = { i, kind: "frame", label: `${f.name} card frame`, icon: "g:cards:#ff9fe0", base: 200 * (f.rarity + 1) ** 2, npcMax: 0, frame: f.id }; }
    else if (k < 0.88) lot = { i, kind: "clue", label: "Myth clue", icon: "g:scroll:#e8d8b0", base: 1200, npcMax: 0 };
    else lot = { i, kind: "special", label: "Mystery mutated planet", icon: "g:dice:#ff9fe0", base: 900, npcMax: 0 };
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
  ["green", "Green Thumb", "g:sprout:#5fd39a", "Harvest your first mini planet", (s) => s.col.harvests >= 1],
  ["gardener", "Gardener", "g:plant:#5fd39a", "Harvest 50 mini planets", (s) => s.col.harvests >= 50],
  ["arborist", "Master Gardener", "g:tree:#3f8f3a", "Harvest 500 mini planets", (s) => s.col.harvests >= 500],
  ["mini100", "Tiny Worlds", "g:bubble:#9fd8ff", "Collect 100 different mini planets", (_, c) => c.minis >= 100],
  ["mini1000", "Mini Hoarder", "g:harvest:#c0a060", "Collect 1,000 different mini planets", (_, c) => c.minis >= 1000],
  ["secret", "Keeper of Secrets", "g:hole:#9a6bff", "Grow a secret mini planet", (s) => SEEDS.some((sd) => sd.rarity === 6 && miniCountSeed(s.col, sd.id) > 0)],
  ["mut1", "Mutant", "g:dna:#7dffb5", "Find your first mutation", (_, c) => c.muts >= 1],
  ["mut10", "Lab Coat", "g:flask:#a8ff3a", "Find 10 different mutations", (_, c) => c.muts >= 10],
  ["mut50", "Mutation Master", "g:radiation:#b6ff4a", "Find 50 different mutations", (_, c) => c.muts >= 50],
  ["moon", "Moonwatcher", "g:moon:#d9d9e6", "Find 10 moon types", (_, c) => c.moons >= 10],
  ["beast", "Naturalist", "g:paw:#ff9a5a", "Find 10 creatures", (_, c) => c.creatures >= 10],
  ["zoo", "Zookeeper", "g:paw:#ffc247", "Find 30 creatures", (_, c) => c.creatures >= 30],
  ["rock", "Rockhound", "g:rock:#a09a90", "Find 15 minerals", (_, c) => c.minerals >= 15],
  ["ring", "Ringmaster", "g:ring:#ffd36b", "Find every ring style", (_, c) => c.rings >= RING_STYLES.length],
  ["star", "Stargazer", "g:sparkle:#fff3a0", "Complete a constellation", (_, c) => c.consts >= 1],
  ["sky", "Sky Painter", "g:galaxy:#9a6bff", "Complete 10 constellations", (_, c) => c.consts >= 10],
  ["myth", "Mythbuster", "g:scroll:#e8d8b0", "Find a mythic world", (_, c) => c.myths >= 1],
  ["legend", "Living Legend", "g:museum:#e8d8b0", "Find every mythic world", (_, c) => c.myths >= MYTHS.length],
  ["season", "Seasonal", "g:leaf:#ff9a3a", "Find a seasonal world", (_, c) => c.seasonal >= 1],
  ["fuse", "Mad Scientist", "g:fuse:#b27cff", "Make your first hybrid", (_, c) => c.hybrids >= 1],
  ["fuse25", "Hybrid Theory", "g:flask:#ff9fe0", "Discover 25 hybrids", (_, c) => c.hybrids >= 25],
  ["lore", "Bookworm", "g:book:#b9a6ff", "Read 20 lore pages", (_, c) => c.lore >= 20],
  ["lore2", "Historian", "g:book:#e8d8b0", "Read every lore page", (_, c) => c.lore >= LORE.length],
  ["huge", "Big Game", "g:mountain:#9fb3c8", "Find a Huge planet", (s) => s.col.specials.some((x) => x.size === 2)],
  ["titan", "Titanic", "g:mountain:#cfefff", "Find a Titanic planet", (s) => s.col.specials.some((x) => x.size === 3)],
  ["void", "Into the Void", "g:hole:#9a6bff", "Find a Void planet", (s) => s.col.specials.some((x) => x.void)],
  ["mint", "Mint Condition", "g:medal:#5fd39a", "Find a mint grade planet", (s) => s.col.specials.some((x) => x.mint)],
  ["museum", "Curator", "g:card:#e8d8b0", "Put 10 items in your museum", (s) => s.col.museum.filter(Boolean).length >= 10],
  ["museum2", "Grand Museum", "g:museum:#e8d8b0", "Unlock a Celestial pedestal", (_, c) => c.level >= PEDESTALS[6].need],
  ["earner", "Patron", "g:bag:#ffcf4a", "Earn 10,000 Stardust from the museum", (s) => s.col.museumEarned >= 10000],
  ["auction", "Gavel", "g:gavel:#c0a060", "Win an auction", (s) => s.col.auctionsWon >= 1],
  ["frames", "Card Shark", "g:cards:#ff9fe0", "Own 5 card frames", (_, c) => c.frames >= 5],
  ["level100", "Collector", "g:bag:#c0a060", "Reach collection level 100", (_, c) => c.level >= 100],
  ["level500", "Grand Collector", "g:crown:#ffcf4a", "Reach collection level 500", (_, c) => c.level >= 500],
  ["level1500", "Completionist", "g:star:#fff6c0", "Reach collection level 1,500", (_, c) => c.level >= 1500],
  ["passport", "Globetrotter", "g:passport:#5ec8ff", "Get passport stamps from 5 galaxies", (s) => new Set(Object.keys(s.scanned).map((k) => k.split("-")[0])).size >= 5],
  ["orrery", "System Builder", "g:ringed:#a8c8ff", "Place 5 planets in your own solar system", (s) => s.col.orrery.items.length >= 5],
  ["collector", "Favourite Customer", "g:hand:#ffcf4a", "Fulfil 10 collector requests", (s) => (s.counters as unknown as Record<string, number>).collectorDone >= 10],
  ["seeds", "Seed Bank", "g:seed:#a0703a", "Hold 20 seeds at once", (s) => seedsHeld(s.col) >= 20],
  ["first", "First Edition", "g:medal:#ffcf4a", "Own 50 first edition planets", (s) => s.col.specials.filter((x) => x.fe).length >= 50],
];
// 20x: tiered badges for every collection, Bronze to Prismatic colours
const BADGE_METRICS: [string, string, string, number, (s: SaveData, c: ColStats) => number][] = [
  ["minis", "Mini Worlds", "bubble", MINI_TOTAL, (_, c) => c.minis], ["muts", "Mutations", "dna", MUTATIONS.length, (_, c) => c.muts], ["moons", "Moons", "moon", MOON_TYPES.length, (_, c) => c.moons],
  ["creatures", "Bestiary", "paw", CREATURES.length, (_, c) => c.creatures], ["minerals", "Minerals", "rock", MINERALS.length, (_, c) => c.minerals], ["rings", "Rings", "ring", RING_STYLES.length, (_, c) => c.rings],
  ["consts", "Constellations", "constellation", CON_COUNT, (_, c) => c.consts], ["myths", "Myths", "scroll", MYTHS.length, (_, c) => c.myths], ["seasonal", "Seasons", "leaf", SEASONAL.length, (_, c) => c.seasonal],
  ["hybrids", "Hybrids", "fuse", HYBRIDS.length, (_, c) => c.hybrids], ["lore", "Lore", "book", LORE.length, (_, c) => c.lore], ["specials", "Specials", "sparkle", 5000, (_, c) => c.specials],
  ["codex", "Codex", "book", CODEX.length, (_, c) => c.codex], ["frames", "Frames", "cards", FRAMES.length, (_, c) => c.frames], ["level", "Collection Level", "crown", 20000, (_, c) => c.level],
  ["harvests", "Harvests", "harvest", 50000, (s) => s.col.harvests], ["forms", "Colour Forms", "layers", CODEX.length * STRAINS.length, (_, c) => c.forms], ["combos", "Combos", "grid", 100000, (_, c) => c.combos],
  ["earned", "Museum Patron", "museum", 10000000, (s) => s.col.museumEarned], ["fusions", "Fusions", "flask", 10000, (s) => s.col.fusions],
];
const BADGE_TIER_COL = ["#c9814a", "#c9d1dc", "#ffcf4a", "#9ff3ff", "#3fd18a", "#4e7bff", "#ff3a5a", "#b27cff", "#e8fbff", "#ff9fe0"];
const BADGE_STEPS = 38;
const GEN_BADGES: Badge[] = BADGE_METRICS.flatMap(([key, title, glyph, max, val]) =>
  Array.from({ length: BADGE_STEPS }, (_, i) => {
    const need = Math.max(1, Math.round(Math.pow(max, (i + 1) / BADGE_STEPS)));
    return { id: `${key}-${i + 1}`, name: `${title} ${i + 1}`, icon: `g:${glyph}:${BADGE_TIER_COL[Math.floor((i / BADGE_STEPS) * 10)]}`, desc: `Reach ${need.toLocaleString()} ${title.toLowerCase()}`, test: (s: SaveData, c: ColStats) => val(s, c) >= need };
  }),
);
export const BADGES: Badge[] = [...BADGE_ROWS.map(([id, name, icon, desc, test]) => ({ id, name, icon, desc, test })), ...GEN_BADGES];
export function togglePin(ref: string) {
  const c = store.save.col;
  const l = (c.pins ??= []);
  const i = l.indexOf(ref);
  if (i >= 0) l.splice(i, 1);
  else l.push(ref);
  store.emit();
}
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
