// Potions: brewed in the Lab from spare copies and shards, drunk to boost the odds for a number of forges.
import { HABITS, MINERALS, TINTS, crystal, tintOf } from "../gen/catalog";
import type { Rng } from "../gen/rng";
import { DYE_CHANCE, ITEM_BY_ID, POTIONS, POTION_BY_KIND, STRENGTHS, potionId, parsePotion, variantOdds, type Luck, type PotionKind } from "./defs";
import { MUTATIONS } from "./extras-data";
import { addCopy, addShards, afterChange, give, guard, habitWeights, isLocked, isSpecLocked, store, take, tintWeights, toneWeights, type OddsCtx } from "./store";
import { mutChance } from "./extras";
import type { Find, MutSpec, SaveData } from "./types";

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
    case "dye": return v === 0;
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
      if (isSpecLocked(s, sp)) continue;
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
      if (use > 0 && !isLocked(s, id, v) && copyFits(kind, id, v)) pool.push([id, v, use]);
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

/** Colours you can dye: any colour (with its tone) you've found on some crystal. */
export const dyeable = (s: SaveData, t: number) => (s.agg.tint[t] ?? 0) > 0;
export function setDye(t: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  if (t >= 0 && !dyeable(s, t)) return false;
  s.x.dyeTint = t;
  store.emit();
  return true;
}
/** The dye working on forges right now: chance and tint, or null. */
export function activeDye(s: SaveData): { p: number; t: number } | null {
  const on = s.x.potions.dye;
  return on && s.x.dyeTint >= 0 ? { p: DYE_CHANCE[on.lvl], t: s.x.dyeTint } : null;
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

/** Potions that would help find this crystal (or its missing variants), most useful first. */
export function suggestPotions(s: SaveData, id: number): PotionKind[] {
  const c = crystal(id);
  const mask = s.own[id] ?? 0;
  const out: PotionKind[] = [];
  if (c.habit.rar >= 2) out.push("shape");
  if (c.tint.rar >= 2) out.push("colour");
  if (mask) {
    if (!(mask & 0b10)) out.push("silver");
    else if (!(mask & 0b100)) out.push("gold");
    else if (!(mask & 0b1000)) out.push("rainbow");
    if (!(mask >> 4)) out.push("shiny");
    if (!s.x.mf[id]?.length) out.push("mutation");
  }
  return out.slice(0, 3);
}

/** Drink the strongest one you hold, or brew the strongest you can afford and drink it. Returns what happened. */
export function brewAndDrink(kind: PotionKind, keepOne = true): string | null {
  const s = store.save;
  for (let lvl = 2; lvl >= 0; lvl--) {
    const id = potionId(kind, lvl);
    if (s.items[id] > 0 && !drinkBlock(s, id)) return drinkPotion(id) ? `Drank a ${ITEM_BY_ID[id].name}` : null;
  }
  for (let lvl = 2; lvl >= 0; lvl--) {
    const id = potionId(kind, lvl);
    const on = s.x.potions[kind];
    if (on && on.lvl > lvl) break;
    const ing = ingredients(s, kind, lvl, keepOne);
    if (ing.have >= ing.need && s.shards >= ing.shards && brewPotion(kind, lvl, keepOne)) return drinkPotion(id) ? `Brewed and drank a ${ITEM_BY_ID[id].name}` : null;
  }
  return null;
}
/** Whether brewAndDrink() could do anything right now. */
export function canBrewAndDrink(s: SaveData, kind: PotionKind, keepOne = true): boolean {
  for (let lvl = 2; lvl >= 0; lvl--) {
    const id = potionId(kind, lvl);
    if (s.items[id] > 0 && !drinkBlock(s, id)) return true;
    const on = s.x.potions[kind];
    if (on && on.lvl > lvl) return false;
    const ing = ingredients(s, kind, lvl, keepOne);
    if (ing.have >= ing.need && s.shards >= ing.shards) return true;
  }
  return false;
}

const share = (w: number[], ok: (i: number) => boolean) => { const tot = w.reduce((a, b) => a + b, 0); return w.reduce((a, x, i) => a + (ok(i) ? x : 0), 0) / tot; };
/** Record what each active potion got you on this forge, and what you'd expect without it. */
export function logPotions(s: SaveData, finds: Find[], L: Luck, ctx: OddsCtx, mineral: number, trace: number) {
  const n = finds.length;
  if (!n) return;
  for (const k in s.x.potions) {
    const kind = k as PotionKind;
    const mult = STRENGTHS[s.x.potions[kind].lvl].mult;
    let hits = 0, exp = 0;
    const count = (f: (x: Find) => boolean) => finds.reduce((a, x) => a + (f(x) ? 1 : 0), 0);
    if (kind === "silver" || kind === "gold" || kind === "rainbow") {
      const vi = kind === "silver" ? 1 : kind === "gold" ? 2 : 3;
      hits = count((x) => (x.variant & 3) === vi);
      const L0: Luck = { ...L, [kind]: ((L[kind] ?? 1) as number) / mult };
      exp = n * variantOdds(L0)[vi - 1];
    } else if (kind === "luck") {
      hits = count((x) => (x.variant & 3) > 0);
      exp = n * variantOdds({ ...L, variant: L.variant / mult }).reduce((a, b) => a + b, 0);
    } else if (kind === "shiny") {
      hits = count((x) => x.variant >= 4);
      exp = n * Math.min(1, L.shiny / mult / 300);
    } else if (kind === "mutation") {
      hits = count((x) => x.mut >= 0);
      exp = (n * mutChance(s)) / mult;
    } else if (kind === "shape") {
      if (s.focus.habit >= 0) continue;
      hits = count((x) => crystal(x.id).habit.rar >= 2);
      exp = n * share(habitWeights(MINERALS[mineral], { ...ctx, shapeK: 1 }), (i) => HABITS[i].rar >= 2);
    } else if (kind === "dye") {
      const t = s.x.dyeTint;
      if (t < 0) continue;
      hits = count((x) => crystal(x.id).tint.id === t);
      const tw = tintWeights(trace, ctx), nw = toneWeights(ctx);
      const tt = tw.reduce((a, b) => a + b, 0), nt = nw.reduce((a, b) => a + b, 0);
      const c = Math.floor(t / 5);
      exp = Math.floor(c / 5) === trace ? n * (tw[c % 5] / tt) * (nw[t % 5] / nt) : 0;
    } else if (kind === "colour") {
      if (s.focus.tint >= 0) continue;
      hits = count((x) => crystal(x.id).tint.rar >= 2);
      const c0 = { ...ctx, colourK: 1 };
      const tw = tintWeights(trace, c0), nw = toneWeights(c0);
      const tt = tw.reduce((a, b) => a + b, 0), nt = nw.reduce((a, b) => a + b, 0);
      for (let c = 0; c < 5; c++) for (let t = 0; t < 5; t++) if (TINTS[tintOf(trace * 5 + c, t)].rar >= 2) exp += n * (tw[c] / tt) * (nw[t] / nt);
    }
    const row = (s.x.potionLog[kind] ??= [0, 0, 0, 0]);
    row[0]++; row[1] += n; row[2] += hits; row[3] += exp;
  }
}

