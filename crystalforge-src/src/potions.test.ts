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
  test("9 kinds × 3 strengths, all items", () => {
    expect(POTIONS.length).toBe(9);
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

import { fuse, melt, meltSpares, setLock, saveView, deleteView, derived, bumpCol } from "./game/store";
import { checkGoals, goalState, pinGoal } from "./game/goals";
import { thresholds } from "./game/museum";
import { PER_MINERAL } from "./gen/catalog";

describe("locks, views, goals and the potion log", () => {
  test("locked copies are never melted, fused or brewed", () => {
    const s = store.save;
    const a = crystalId(0, 0, 0);
    addCopy(s, a, 0, 10);
    addCopy(s, a, 1, 5);
    setLock(a, 0, true);
    setLock(a, 1, true);
    expect(melt(a, 0, 3)).toBe(0);
    expect(meltSpares(1).n).toBe(0);
    expect(fuse(a, 0)).toBe(false);
    expect(ingredients(s, "silver", 0, false).have).toBe(0);
    setLock(a, 0, false);
    expect(melt(a, 0, 3)).toBeGreaterThan(0);
    expect(s.inv[a][0]).toBe(7);
  });
  test("saved views", () => {
    saveView("codex", "Gold quartz", { q: "quartz", vf: 2 });
    expect(store.save.x.views[0].name).toBe("Gold quartz");
    deleteView(store.save.x.views[0].id);
    expect(store.save.x.views.length).toBe(0);
  });
  test("goals pay out and move to the next tier", () => {
    const s = store.save;
    s.minerals[0] = Date.now();
    expect(pinGoal("mineral", 0)).toBeNull();
    expect(s.x.goals[0].tier).toBe(0);
    const need = thresholds(PER_MINERAL)[0];
    for (let i = 0; i < need; i++) s.own[crystalId(0, 0, i)] = 1;
    s.own[crystalId(0, 1, 0)] = 1;
    const shards = s.shards;
    // derived() caches by a revision counter: tell it the collection changed
    bumpCol();
    expect(goalState(s, s.x.goals[0]).found).toBe(derived(s).perMineral[0]);
    checkGoals(s);
    expect(s.shards).toBeGreaterThan(shards);
    expect(s.x.goalsDone).toBeGreaterThan(0);
    expect(s.x.goals[0].tier).toBeGreaterThan(0);
  });
  test("the potion log counts boosted forges", () => {
    const s = store.save;
    s.x.potions.luck = { lvl: 2, left: 5 };
    s.ores = s.ores.map(() => 1e6);
    forge({ ...s.last, batch: 1 }, 0.6, true);
    const row = s.x.potionLog.luck;
    expect(row[0]).toBe(1);
    expect(row[1]).toBeGreaterThanOrEqual(1);
    expect(row[3]).toBeGreaterThan(0);
  });
});

describe("colour dye", () => {
  test("a Grand dye paints about half of forged crystals the chosen colour", async () => {
    const { setDye } = await import("./game/potions");
    const s = store.save;
    s.ores = s.ores.map(() => 1e9);
    s.agg.tint[123] = 1; // found once, so it can be dyed
    expect(setDye(150)).toBe(false); // never found: can't pick it
    expect(setDye(123)).toBe(true);
    s.items[potionId("dye", 2)] = 1;
    expect(drinkPotion(potionId("dye", 2))).toBe(true);
    let dyed = 0, n = 0;
    s.x.potions.dye.left = 1000;
    for (let i = 0; i < 120; i++) {
      const res = forge({ ...s.last, batch: 1 }, 0.6, true);
      for (const f of res?.finds ?? []) { n++; if (f.id % 200 === 123) dyed++; }
    }
    expect(n).toBeGreaterThan(100);
    expect(dyed / n).toBeGreaterThan(0.3);
    expect(dyed / n).toBeLessThan(0.7);
  });
});
