import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { HABITS, PAIRS, crystalId, recipeOf } from "./gen/catalog";
import { crystalOdds, newCrystalChance, newSave } from "./game/store";

describe("newCrystalChance", () => {
  it("matches summing crystalOdds over the recipe's crystals", () => {
    const s = newSave(7);
    const [a, b] = PAIRS[3];
    const m = recipeOf(a, b, false);
    for (let h = 0; h < HABITS.length; h += 3) for (let t = 0; t < 25; t += 2) s.own[crystalId(m, h, 25 + t)] = 1;
    for (const focus of [-1, 4]) {
      s.focus.habit = focus;
      const r = { a, b, trace: 1, heat: 1, batch: 1, deep: false } as Parameters<typeof crystalOdds>[1];
      let want = 0;
      for (let h = 0; h < HABITS.length; h++) for (let t = 0; t < 25; t++) {
        const id = crystalId(m, h, 25 + t);
        if (!s.own[id]) want += crystalOdds(s, r, id);
      }
      expect(newCrystalChance(s, r)).toBeCloseTo(want, 10);
    }
  });
});
