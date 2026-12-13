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

import { oneIn, rarityBand } from "./game/store";
import { pairsFor, decode } from "./gen/catalog";
describe("oneIn", () => {
  it("matches crystalOdds at standard odds and scales with variant and mutation", () => {
    const s = newSave(0);
    for (const id of [0, 12345, 777777, 1_367_224]) {
      const { m, t } = decode(id);
      const [a, b] = pairsFor(m % 125)[0];
      const p = crystalOdds(s, { a, b, trace: Math.floor(t / 25), heat: 1, batch: 1, deep: m >= 125 } as Parameters<typeof crystalOdds>[1], id);
      expect(oneIn(id)).toBe(Math.round(1 / p));
      expect(oneIn(id, 5)).toBeGreaterThan(oneIn(id, 1) * 299);
      expect(oneIn(id, 0, 0)).toBeGreaterThan(oneIn(id) * 100);
      expect(rarityBand(oneIn(id))).toBeGreaterThanOrEqual(0);
    }
    console.log("samples", [0, 12345, 1_367_224].map((id) => [oneIn(id), oneIn(id, 1), oneIn(id, 7, 49)]));
  });
});

import { buyWithTokens } from "./game/extras";
import { store } from "./game/store";
describe("trading post mutations", () => {
  it("a guaranteed purchase arrives mutated and is collected", () => {
    const s = newSave(3);
    store.save = s; store.loaded = true; store.readOnly = false;
    const id = 4321, mid = Math.floor(id / 8000);
    s.minerals[mid] = Date.now();
    s.x.tokens = 1_000_000;
    const mut = buyWithTokens(id, true);
    expect(mut).not.toBeNull();
    expect(mut!).toBeGreaterThanOrEqual(0);
    expect(s.own[id]).toBeTruthy();
    expect(s.x.mf[id]?.length).toBe(1);
  });
});

import { buySeed, buySeedWithTokens, harvest, plantSeed, seedsHeld } from "./game/extras";
import { SEEDS, SEED_TOKEN_COST } from "./game/extras-data";
describe("mutated seeds from the trading post", () => {
  it("can arrive mutated, a guaranteed one always does, and it grows its mutation", () => {
    store.save = newSave(11);
    const s = store.save;
    const sd = SEEDS.find((x) => !x.only && x.tier === 0)!;
    s.x.tokens = 100_000;
    let mutated = 0;
    for (let i = 0; i < 200; i++) if (buySeedWithTokens(sd.id)! >= 0) mutated++;
    expect(mutated).toBeGreaterThan(15);
    expect(mutated).toBeLessThan(70);
    const before = s.x.tokens;
    // a bought seed can also come as a variant (Silver, Gold, ...), which is stored with its variant
    const { mut, v } = buySeed(sd.id, true)!;
    expect(mut).toBeGreaterThanOrEqual(0);
    expect(before - s.x.tokens).toBe(SEED_TOKEN_COST(sd.tier) * 3);
    expect(seedsHeld(s, sd.id)).toBe(201);
    expect(s.x.sf[sd.id]).toContain(0);
    expect(s.x.sf[sd.id]).toContain((mut + 1) * 8 + v);
    expect(plantSeed(0, sd.id, mut, v)).toBe(true);
    s.x.chambers[0]!.at = Date.now() - 1e10;
    const h = harvest(0)!;
    expect(h).toBeTruthy();
    expect(s.x.harvests[s.x.harvests.length - 1][4]).toBe(mut);
  });
});

import { migrateExtras } from "./game/extras";
describe("seed index on load", () => {
  it("counts seeds you own or owned, and mutated seeds as their mutation", () => {
    const x = migrateExtras({ seedFirst: { 3: 1, 9: 1 }, seeds: { 3: 2 }, mseeds: { 9: { 7: 1 } }, sf: { 3: [17] }, harvests: [] } as never);
    expect(x.sf[3].sort((a, b) => a - b)).toEqual([0, 17]);
    expect(x.sf[9].sort((a, b) => a - b)).toEqual([0, 64]);
  });
});
