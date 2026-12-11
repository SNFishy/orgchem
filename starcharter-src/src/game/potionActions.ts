// Brewing, drinking and buying potions.
import { addDust, guard, store } from "./store";
import { parseSeedKey } from "./collect";
import { SEEDS } from "../gen/collect";
import { recycleValue } from "./defs";
import { entryTier, recycleExtras } from "./features";
import { dayKey } from "./economy";
import {
  EXPERIMENT_DUST, ING_BY_ID, POTIONS, POTION_BY_ID, STRENGTHS, addPotion, bumpLab, ensurePot, isKnown, knownRecipes, labRequests, learn, pairKey,
  potKey, potionMultOf, potionPrice, recipe, recipeFor, unknownRecipe, type IngId, type LabReq, type PotionType,
} from "./potions";

export function labToast(done: LabReq[]) {
  for (const r of done) store.toast({ kind: "good", title: "Lab request done", body: `${r.text} · claim it in the Potion Lab`, icon: "g:flask:#ff9fe0" });
}

export function canBrew(type: PotionType, str: number): string | null {
  const s = store.save;
  const p = ensurePot(s);
  const r = recipe(type, str);
  if (!isKnown(s, type)) return "Recipe not found yet";
  if (s.stardust < r.dust) return `Needs ✦ ${r.dust.toLocaleString()} Stardust`;
  for (const [k, n] of Object.entries(r.ings) as [IngId, number][]) if ((p.mats[k] ?? 0) < n) return `Needs ${n} ${ING_BY_ID[k].name}`;
  return null;
}
export function brew(type: PotionType, str: number, times = 1): number {
  if (!guard()) return 0;
  const s = store.save;
  const p = ensurePot(s);
  let made = 0;
  for (let i = 0; i < times && !canBrew(type, str); i++) {
    const r = recipe(type, str);
    s.stardust -= r.dust;
    s.log.dust.push([Date.now(), -r.dust, "brew"]);
    for (const [k, n] of Object.entries(r.ings) as [IngId, number][]) p.mats[k] = (p.mats[k] ?? 0) - n;
    addPotion(s, type, str);
    p.brewed++;
    (p.made ??= {})[type] = (p.made[type] ?? 0) + 1;
    made++;
  }
  if (made) labToast([...bumpLab(s, dayKey(), "brew", made), ...(str >= 1 ? bumpLab(s, dayKey(), "brewGreater", made) : [])]);
  if (made) store.toast({ kind: str >= 2 ? "variant" : "good", title: `Brewed ${made > 1 ? `${made} × ` : ""}${STRENGTHS[str].name} ${POTION_BY_ID[type].name}`, body: "It's in your Bag", icon: `pot:${type}:${str}` });
  store.emit();
  return made;
}
export function drink(type: PotionType, str: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  const p = ensurePot(s);
  const k = potKey(type, str);
  if (!p.inv[k]) return false;
  p.inv[k]--;
  if (!p.inv[k]) delete p.inv[k];
  const m = potionMultOf(type, str);
  const add = STRENGTHS[str].min * 60000;
  const cur = p.active[type];
  p.active[type] = cur ? { str: Math.max(cur.str, str), m: Math.max(cur.m, m), left: cur.left + add } : { str, m, left: add };
  p.drunk++;
  labToast(bumpLab(s, dayKey(), "drink"));
  store.toast({ kind: "good", title: `${POTION_BY_ID[type].name} active`, body: `×${p.active[type]!.m} ${POTION_BY_ID[type].effect.toLowerCase()} · ${Math.round(p.active[type]!.left / 60000)} min`, icon: `pot:${type}:${str}` });
  store.emit();
  return true;
}
export function buyPotion(type: PotionType): string | null {
  if (!guard()) return "Read-only";
  const s = store.save;
  const price = potionPrice(type);
  if (s.stardust < price) return `You need ✦ ${price.toLocaleString()} Stardust.`;
  s.stardust -= price;
  s.log.dust.push([Date.now(), -price, "shop"]);
  addPotion(s, type, 0);
  store.toast({ kind: "good", title: `Bought a Minor ${POTION_BY_ID[type].name}`, body: "It's in your Bag", icon: `pot:${type}:0` });
  store.emit();
  return null;
}

// ---------- experiments ----------
export interface ExperimentResult { kind: "learned" | "fizzled"; type?: PotionType; hint?: string }
export function canExperiment(a: IngId, b: IngId): string | null {
  const s = store.save;
  const p = ensurePot(s);
  if (a === b) return "Pick two different ingredients";
  const r = recipeFor(a, b);
  if (r && isKnown(s, r)) return `You already know this one: ${POTION_BY_ID[r].name}`;
  if ((p.tried ?? []).includes(pairKey(a, b))) return "You've tried this pair";
  if ((p.mats[a] ?? 0) < 1 || (p.mats[b] ?? 0) < 1) return "You need one of each";
  if (s.stardust < EXPERIMENT_DUST) return `Needs ✦ ${EXPERIMENT_DUST} Stardust`;
  return null;
}
/** Mix two ingredients. A matching pair teaches its recipe and gives you a free Minor potion. */
export function experiment(a: IngId, b: IngId): ExperimentResult | null {
  if (!guard() || canExperiment(a, b)) return null;
  const s = store.save;
  const p = ensurePot(s);
  s.stardust -= EXPERIMENT_DUST;
  s.log.dust.push([Date.now(), -EXPERIMENT_DUST, "brew"]);
  p.mats[a]! -= 1;
  p.mats[b]! -= 1;
  (p.tried ??= []).push(pairKey(a, b));
  labToast(bumpLab(s, dayKey(), "experiment"));
  const r = recipeFor(a, b);
  let res: ExperimentResult;
  if (r) {
    learn(s, r);
    addPotion(s, r, 0);
    store.toast({ kind: "variant", title: `New recipe: ${POTION_BY_ID[r].name}`, body: "You brewed a free Minor one. It's in your Bag.", icon: `pot:${r}:0` });
    res = { kind: "learned", type: r };
  } else {
    const k = knownRecipes(s);
    const hot = POTIONS.filter((x) => !k.includes(x.id) && (x.ings.includes(a) || x.ings.includes(b))).length;
    res = { kind: "fizzled", hint: hot ? `It fizzled, but it smelled promising: ${ING_BY_ID[a].name} or ${ING_BY_ID[b].name} is in ${hot} recipe${hot > 1 ? "s" : ""} you haven't found.` : "It fizzled. Neither ingredient is in a recipe you haven't found." };
  }
  store.emit();
  return res;
}
/** A recipe scroll: teaches a random unknown recipe, or turns into Stardrops when you know them all. */
export function readScroll(roll: number): PotionType | null {
  const s = store.save;
  const t = unknownRecipe(s, roll);
  if (!t) { ensurePot(s).mats.stardrop = (ensurePot(s).mats.stardrop ?? 0) + 2; return null; }
  learn(s, t);
  store.toast({ kind: "variant", title: `Recipe scroll: ${POTION_BY_ID[t].name}`, body: "A new recipe for the Potion Lab", icon: `pot:${t}:0` });
  return t;
}

// ---------- favourites ----------
export function toggleFav(t: PotionType) {
  const p = ensurePot(store.save);
  const f = (p.fav ??= []);
  if (f.includes(t)) f.splice(f.indexOf(t), 1); else f.push(t);
  store.emit();
}
/** Drinks the strongest held potion of each favourite. Returns how many were drunk. */
export function drinkFavourites(): number {
  const p = ensurePot(store.save);
  let n = 0;
  for (const t of p.fav ?? []) {
    for (let str = 2; str >= 0; str--) if (p.inv[potKey(t, str)]) { if (drink(t, str)) n++; break; }
  }
  return n;
}

// ---------- Lab requests ----------
export function claimLab(id: string): boolean {
  if (!guard()) return false;
  const s = store.save;
  const p = ensurePot(s);
  const req = labRequests(s, dayKey());
  const r = req.items.find((x) => x.id === id);
  if (!r || r.claimed || r.progress < r.target) return false;
  r.claimed = true;
  s.stardust += r.reward.dust;
  s.log.dust.push([Date.now(), r.reward.dust, "contract"]);
  p.mats[r.reward.ing] = (p.mats[r.reward.ing] ?? 0) + r.reward.n;
  if (!req.bonus && req.items.every((x) => x.claimed)) {
    req.bonus = true;
    const k = knownRecipes(s).filter((x) => x !== "elixir");
    const t = k[Math.floor(Math.random() * k.length)] ?? "silver";
    addPotion(s, t, 1);
    store.toast({ kind: "variant", title: "All Lab requests done", body: `Bonus: a Greater ${POTION_BY_ID[t].name}`, icon: `pot:${t}:1` });
  }
  store.emit();
  return true;
}

// ---------- tidy up: sell what you have too much of ----------
export const SEED_KEEP = 5;
export const MAT_KEEP = 99;
const seedValue = (rarity: number) => 10 * (rarity + 1) * (rarity + 1);
const matValue = (rarity: number) => (rarity >= 3 ? 0 : 2 + rarity * 2);
/** What "Sell extras" would sell: plain seeds beyond SEED_KEEP of a kind, common ingredients beyond MAT_KEEP, and planet copies beyond keepCopies. */
export function extrasPreview(s = store.save) {
  const p = ensurePot(s);
  let seeds = 0, seedDust = 0, mats = 0, matDust = 0, copies = 0, copyDust = 0;
  for (const [k, n] of Object.entries(s.col.sbag)) {
    const { id, v, mut } = parseSeedKey(k);
    if (v || mut || n <= SEED_KEEP || !SEEDS[id]) continue;
    seeds += n - SEED_KEEP;
    seedDust += (n - SEED_KEEP) * seedValue(SEEDS[id].rarity);
  }
  for (const g of Object.values(ING_BY_ID)) {
    const n = p.mats[g.id] ?? 0;
    if (n > MAT_KEEP && matValue(g.rarity)) { mats += n - MAT_KEEP; matDust += (n - MAT_KEEP) * matValue(g.rarity); }
  }
  const keep = Math.max(5, s.settings.keepCopies < 0 ? 5 : s.settings.keepCopies);
  for (const [cid, inv] of Object.entries(s.inv)) if (inv[0] > keep) { copies += inv[0] - keep; copyDust += recycleValue(entryTier(s, cid), 0, s.up.cargo) * (inv[0] - keep); }
  return { seeds, seedDust, mats, matDust, copies, copyDust, keep };
}
export function sellExtras(what: { seeds: boolean; mats: boolean; copies: boolean }): number {
  if (!guard()) return 0;
  const s = store.save;
  const p = ensurePot(s);
  const pv = extrasPreview(s);
  let dust = 0;
  if (what.seeds && pv.seeds) {
    for (const [k, n] of Object.entries(s.col.sbag)) {
      const { v, mut } = parseSeedKey(k);
      if (!v && !mut && n > SEED_KEEP) s.col.sbag[k] = SEED_KEEP;
    }
    dust += pv.seedDust;
  }
  if (what.mats && pv.mats) {
    for (const g of Object.values(ING_BY_ID)) if ((p.mats[g.id] ?? 0) > MAT_KEEP && matValue(g.rarity)) p.mats[g.id] = MAT_KEEP;
    dust += pv.matDust;
  }
  if (dust) {
    addDust(s, dust, "recycle");
    store.toast({ kind: "good", title: "Sold extras", body: `+${dust.toLocaleString()} Stardust` });
  }
  if (what.copies && pv.copies) dust += recycleExtras(pv.keep).dust;
  store.emit();
  return dust;
}
