// Potions: brewed in the Lab from spare copies and shards, drunk to boost the odds for a number of forges.
import { crystal } from "../gen/catalog";
import type { Rng } from "../gen/rng";
import { ITEM_BY_ID, POTIONS, POTION_BY_KIND, STRENGTHS, potionId, parsePotion, type PotionKind } from "./defs";
import { MUTATIONS } from "./extras-data";
import { addCopy, addShards, afterChange, give, guard, store, take } from "./store";
import type { MutSpec, SaveData } from "./types";

/** Which held copies a potion can be brewed from. */
export function copyFits(kind: PotionKind, id: number, v: number): boolean {
  const c = crystal(id);
  switch (kind) {
    case "silver": return v === 1;
    case "gold": return v === 2;
    case "rainbow": return v === 3;
    case "shiny": return v >= 4;
    case "luck": return v === 0 && c.tier >= 2;
    case "shape": return v === 0 && c.habit.rar >= 2;
    case "colour": return v === 0 && c.tint.rar >= 2;
    default: return false;
  }
}

export interface Ingredients {
  /** copies to use: crystal id, variant, how many */
  copies: [number, number, number][];
  /** mutated specimens to use */
  specs: MutSpec[];
  /** how many usable there are in total */
  have: number;
  need: number;
  shards: number;
}

/**
 * What brewing would use. Common, plentiful copies go first. With `keepOne`, the last copy of each crystal
 * (or the last specimen of each mutated form) is never used.
 */
export function ingredients(s: SaveData, kind: PotionKind, lvl: number, keepOne = true): Ingredients {
  const def = POTION_BY_KIND[kind];
  const need = def.count[lvl];
  const shards = Math.round(STRENGTHS[lvl].shards * def.cost);
  if (kind === "mutation") {
    const byForm = new Map<string, MutSpec[]>();
    for (const sp of s.x.mutSpecs) {
      const k = `${sp[1]}:${sp[3]}:${sp[2]}`;
      (byForm.get(k) ?? byForm.set(k, []).get(k)!).push(sp);
    }
    const pool: MutSpec[] = [];
    for (const list of byForm.values()) {
      const sorted = [...list].sort((a, b) => a[4] - b[4]); // lowest clarity first, keep the best
      pool.push(...(keepOne ? sorted.slice(0, -1) : sorted));
    }
    pool.sort((a, b) => MUTATIONS[a[3]].tier - MUTATIONS[b[3]].tier || crystal(a[1]).tier - crystal(b[1]).tier || a[0] - b[0]);
    return { copies: [], specs: pool.slice(0, need), have: pool.length, need, shards };
  }
  const pool: [number, number, number][] = [];
  for (const k in s.inv) {
    const id = +k;
    s.inv[id].forEach((n, v) => {
      const use = n - (keepOne ? 1 : 0);
      if (use > 0 && copyFits(kind, id, v)) pool.push([id, v, use]);
    });
  }
  pool.sort((a, b) => crystal(a[0]).tier - crystal(b[0]).tier || b[2] - a[2]);
  const copies: [number, number, number][] = [];
  let left = need, have = 0;
  for (const [id, v, n] of pool) {
    have += n;
    if (left > 0) {
      const t = Math.min(n, left);
      copies.push([id, v, t]);
      left -= t;
    }
  }
  return { copies, specs: [], have, need, shards };
}

export function brewPotion(kind: PotionKind, lvl: number, keepOne = true): boolean {
  if (!guard()) return false;
  const s = store.save;
  const ing = ingredients(s, kind, lvl, keepOne);
  if (ing.have < ing.need || s.shards < ing.shards) return false;
  for (const [id, v, n] of ing.copies) addCopy(s, id, v, -n);
  for (const sp of ing.specs) {
    const i = s.x.mutSpecs.indexOf(sp);
    if (i >= 0) s.x.mutSpecs.splice(i, 1);
  }
  addShards(s, -ing.shards, "brew");
  const id = potionId(kind, lvl);
  give(s, id);
  s.x.brewed++;
  store.toast({ kind: "good", title: `Brewed ${ITEM_BY_ID[id].name}`, body: "It's in your Inventory. Drink it before a run of forges." });
  afterChange(s);
  store.emit();
  return true;
}

/** Why a potion can't be drunk right now, or null. */
export function drinkBlock(s: SaveData, id: string): string | null {
  const p = parsePotion(id);
  if (!p) return "Not a potion";
  if (!(s.items[id] > 0)) return "You don't have one";
  const on = s.x.potions[p.kind];
  if (on && on.lvl > p.lvl) return `A ${STRENGTHS[on.lvl].name} one is already working`;
  return null;
}

/** Drink a potion. A stronger one replaces a weaker one of the same kind; the same strength adds its forges. */
export function drinkPotion(id: string): boolean {
  if (!guard()) return false;
  const s = store.save;
  const p = parsePotion(id);
  if (!p || drinkBlock(s, id) || !take(s, id)) return false;
  const st = STRENGTHS[p.lvl];
  const on = s.x.potions[p.kind];
  if (on && on.lvl === p.lvl) on.left += st.forges;
  else s.x.potions[p.kind] = { lvl: p.lvl, left: st.forges };
  s.x.drunk++;
  store.toast({ kind: "good", title: `${ITEM_BY_ID[id].name} active`, body: `${s.x.potions[p.kind].left} forges left` });
  afterChange(s);
  store.emit();
  return true;
}

/** A random potion for loot: `level` 0 rough, 1 fine, 2 royal or boulder. */
export function lootPotion(r: Rng, level: number): string {
  const kinds: PotionKind[] = level === 0 ? ["silver", "luck", "shape", "colour"] : POTIONS.map((p) => p.kind);
  const lvl = level >= 2 ? (r.chance(0.3) ? 2 : 1) : level === 1 ? (r.chance(0.25) ? 1 : 0) : 0;
  return potionId(r.pick(kinds), lvl);
}

export const activePotions = (s: SaveData) =>
  POTIONS.filter((p) => s.x.potions[p.kind]).map((p) => ({ def: p, ...s.x.potions[p.kind], st: STRENGTHS[s.x.potions[p.kind].lvl] }));
