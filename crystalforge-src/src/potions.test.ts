import "fake-indexeddb/auto";
import { crystalId } from "./gen/catalog";
import { ITEM_BY_ID, POTIONS, STRENGTHS, potionId, variantOdds } from "./game/defs";
import { invalidateBonuses, migrateExtras, mutChance } from "./game/extras";
import { brewPotion, drinkPotion, ingredients } from "./game/potions";
import { addCopy, forge, luckOf, newSave, oddsCtx, store, tintWeights, habitWeights } from "./game/store";
import { MINERALS } from "./gen/catalog";

beforeEach(() => {
  store.save = newSave(0);
  store.save.tutorial = 1;
  invalidateBonuses();
});

describe("potions", () => {
  test("8 kinds × 3 strengths, all items", () => {
    expect(POTIONS.length).toBe(8);
    for (const p of POTIONS) for (let l = 0; l < 3; l++) expect(ITEM_BY_ID[potionId(p.kind, l)].kind).toBe("potion");
    expect(STRENGTHS.map((s) => s.mult)).toEqual([1.5, 2, 3]);
  });
  test("old saves get an empty potion rack", () => {
    const x = migrateExtras({} as never);
    expect(x.potions).toEqual({});
  });
  test("drinking boosts the right odds, and stacking rules hold", () => {
    const s = store.save;
    const base = variantOdds(luckOf(s));
    const shiny0 = luckOf(s).shiny, mut0 = mutChance(s);
    s.items[potionId("gold", 1)] = 1;
    s.items[potionId("shiny", 2)] = 1;
    s.items[potionId("mutation", 0)] = 1;
    expect(drinkPotion(potionId("gold", 1))).toBe(true);
    expect(drinkPotion(potionId("shiny", 2))).toBe(true);
    expect(drinkPotion(potionId("mutation", 0))).toBe(true);
    const now = variantOdds(luckOf(s));
    expect(now[0]).toBeCloseTo(base[0]);
    expect(now[1]).toBeCloseTo(base[1] * 2);
    expect(luckOf(s).shiny).toBeCloseTo(shiny0 * 3);
    expect(mutChance(s)).toBeCloseTo(mut0 * 1.5);
    // a weaker one can't replace a stronger one; the same strength adds forges
    s.items[potionId("gold", 0)] = 1;
    expect(drinkPotion(potionId("gold", 0))).toBe(false);
    s.items[potionId("gold", 1)] = 1;
    drinkPotion(potionId("gold", 1));
    expect(s.x.potions.gold.left).toBe(STRENGTHS[1].forges * 2);
  });
  test("shape and colour potions favour rarer shapes and colours", () => {
    const s = store.save;
    const h0 = habitWeights(MINERALS[0], oddsCtx(s, 1)), t0 = tintWeights(1, oddsCtx(s, 1));
    s.x.potions.shape = { lvl: 2, left: 5 };
    s.x.potions.colour = { lvl: 2, left: 5 };
    const h1 = habitWeights(MINERALS[0], oddsCtx(s, 1)), t1 = tintWeights(1, oddsCtx(s, 1));
    const share = (w: number[], i: number) => w[i] / w.reduce((a, b) => a + b, 0);
    expect(share(h1, h1.length - 1)).toBeGreaterThan(share(h0, h0.length - 1));
    expect(share(t1, 4)).toBeGreaterThan(share(t0, 4));
  });
  test("each forge uses one up, and they wear off", () => {
    const s = store.save;
    s.x.potions.luck = { lvl: 0, left: 2 };
    s.ores = s.ores.map(() => 1e6);
    forge({ ...s.last, batch: 1 }, 0.6, true);
    expect(s.x.potions.luck.left).toBe(1);
    forge({ ...s.last, batch: 1 }, 0.6, true);
    expect(s.x.potions.luck).toBeUndefined();
  });
  test("brewing uses spare copies and shards, keeping one of each", () => {
    const s = store.save;
    const a = crystalId(0, 0, 0), b = crystalId(1, 0, 0);
    addCopy(s, a, 1, 3);
    addCopy(s, b, 1, 2);
    s.shards = 1e6;
    const ing = ingredients(s, "silver", 0, true);
    expect(ing.have).toBe(3); // 2 from a, 1 from b
    expect(brewPotion("silver", 0, true)).toBe(true);
    expect(s.items[potionId("silver", 0)]).toBe(1);
    expect(s.inv[a][1] + s.inv[b][1]).toBe(2);
    expect(s.inv[a][1]).toBeGreaterThanOrEqual(1);
    expect(s.inv[b][1]).toBeGreaterThanOrEqual(1);
    expect(brewPotion("silver", 0, true)).toBe(false); // nothing spare left
  });
});
