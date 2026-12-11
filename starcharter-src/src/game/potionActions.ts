// Brewing, drinking and buying potions.
import { guard, store } from "./store";
import { ING_BY_ID, POTION_BY_ID, STRENGTHS, addPotion, ensurePot, potKey, potionMultOf, potionPrice, recipe, type IngId, type PotionType } from "./potions";

export function canBrew(type: PotionType, str: number): string | null {
  const s = store.save;
  const p = ensurePot(s);
  const r = recipe(type, str);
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
    made++;
  }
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
