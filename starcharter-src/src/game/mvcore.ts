// The pure part of the multiverse: no store access, so the generators and collection code can use it
// without import cycles.
import { REALMS, REALM } from "../gen/realms";
import { RIFTS, RIFT_ODDS, LIMITED_ODDS, featuredLimited, PETS, PET_MULT, PET_ODDS, type Pet, type PetBoost } from "../gen/multi";
import type { Rng } from "../gen/rng";
import type { SaveData } from "./types";

export type MV = NonNullable<SaveData["mv"]>;
export function ensureMv(s: SaveData): MV {
  return (s.mv ??= { claimed: [], rifts: {}, limited: {}, pets: {}, petsFound: 0 });
}
export const realmOf = (s: SaveData) => s.realm ?? 0;
export function visitedOf(s: SaveData): number[] {
  const v = (s.visited ??= [0]);
  if (!v.includes(realmOf(s))) v.push(realmOf(s));
  return v;
}

// ---------------------------------------------------------------- universe twists in numbers
/** Garden growth time multiplier: Verdant grows twice as fast. */
export const realmGrowth = () => (REALM === 1 ? 0.5 : 1);
/** Extra luck by universe: Ember doubles Gold, Abyss doubles Shiny and Void. */
export const realmGold = () => (REALM === 2 ? 2 : 1);
export const realmShiny = () => (REALM === 3 ? 2 : 1);
export const realmVoid = () => (REALM === 3 ? 2 : 1);

// ---------------------------------------------------------------- companions
export function activePet(s: SaveData): Pet | null {
  const id = s.mv?.pet;
  return id !== undefined && s.mv?.pets[id] ? PETS[id] : null;
}
export function petMult(s: SaveData, boost: PetBoost): number {
  const p = activePet(s);
  return p && p.boost === boost ? PET_MULT[p.rarity] : 1;
}
/** Called after a harvest: sometimes a companion from this universe turns up. */
export function rollPet(s: SaveData, r: Rng, luck: number): Pet | null {
  if (!r.chance(Math.min(0.3, luck / PET_ODDS))) return null;
  const pool = PETS.filter((p) => p.realm === REALM);
  const w = [10, 5, 2.5, 1, 0.4, 0.12];
  let x = r.next() * pool.reduce((a, p) => a + w[p.rarity], 0);
  let pet = pool[0];
  for (const p of pool) if ((x -= w[p.rarity]) < 0) { pet = p; break; }
  const mv = ensureMv(s);
  const isNew = !mv.pets[pet.id];
  mv.pets[pet.id] = (mv.pets[pet.id] ?? 0) + 1;
  mv.petsFound++;
  if (isNew && mv.pet === undefined) mv.pet = pet.id;
  return pet;
}

// ---------------------------------------------------------------- rift worlds and limited mutations
export const allVisited = (s: SaveData) => REALMS.every((m) => visitedOf(s).includes(m.id));
/** Called for each newly scanned system. */
export function rollRift(s: SaveData, r: Rng, luck: number): number | null {
  if (!allVisited(s) || !r.chance(Math.min(0.2, luck / RIFT_ODDS))) return null;
  const mv = ensureMv(s);
  const unfound = RIFTS.filter((x) => !mv.rifts[x.id]);
  const w = (unfound.length ? unfound : RIFTS)[Math.floor(r.next() * (unfound.length || RIFTS.length))];
  mv.rifts[w.id] = (mv.rifts[w.id] ?? 0) + 1;
  return w.id;
}
/** Called for each new find. Returns the limited mutation it carries this week, if any. */
export function rollLimited(s: SaveData, r: Rng, luck: number, now = Date.now()): number | null {
  if (!r.chance(Math.min(0.25, luck / LIMITED_ODDS))) return null;
  const f = featuredLimited(now);
  const m = f[r.next() < 0.6 ? 0 : 1];
  const mv = ensureMv(s);
  mv.limited[m.id] = (mv.limited[m.id] ?? 0) + 1;
  return m.id;
}

