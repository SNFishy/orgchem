import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { MINERALS, PER_MINERAL } from "./gen/catalog";
import { ALL_FORMS, bumpCol, derived, forge, mutFormsBy, mutIndex, newSave, store } from "./game/store";
import { RECIPE, pairKey } from "./gen/catalog";
import { BAY_COST, BLOCKS, crystalsGrown, formsWithSweeps, grownOf, grownPerMineral, mutTimesAll, ownMask, sweptIn } from "./game/sweep-core";
import { blockCost, buildBay, candidates, setAuto, sweepTick } from "./game/sweep";

describe("Codex sweeps", () => {
  it("count a swept block as 8,000 forms without double counting finds", () => {
    const s = newSave(3);
    s.own[5] = 1; s.own[6] = 3; s.own[PER_MINERAL + 1] = 1;
    s.x.mf[7] = [2 * 8, 2 * 8 + 1, 4 * 8];
    const before = derived(s).codex + mutIndex(s).total;
    expect(before).toBe(3 + 2);
    s.x.swept[0] = [0, 3]; // plain and mutation 2 of mineral 0
    const d = derived(s), mi = mutIndex(s);
    expect(d.codex).toBe(PER_MINERAL + 1);
    expect(d.perMineral[0]).toBe(PER_MINERAL);
    expect(d.rawPerMineral[0]).toBe(2);
    expect(mi.total).toBe(PER_MINERAL + 1);
    expect(mi.raw[0 * 50 + 2]).toBe(1);
    expect(d.tiers.reduce((a, b) => a + b, 0)).toBe(d.codex);
    expect(formsWithSweeps(s.own, s.x.mf, s.x.swept)).toBe(d.codex + mi.total);
    expect(ownMask(s, 100)).toBe(1);
    expect(ownMask(s, PER_MINERAL + 2)).toBe(0);
  });
  it("sweeping every block reaches every form", () => {
    const s = newSave(4);
    for (let m = 0; m < MINERALS.length; m++) s.x.swept[m] = Array.from({ length: BLOCKS }, (_, b) => b);
    expect(derived(s).codex + mutIndex(s).total).toBe(ALL_FORMS);
  });
  it("runs sweeps on auto, including time away, cheapest first", () => {
    store.save = newSave(5);
    const s = store.save;
    s.minerals[0] = 1; s.minerals[1] = 1;
    s.x.mut[0] = 1;
    for (let i = 0; i < 4000; i++) s.own[PER_MINERAL + i] = 1; // half of mineral 1 found
    s.shards = BAY_COST + 1_000_000;
    expect(buildBay()).toBeNull();
    expect(candidates(s)[0]).toMatchObject({ m: 1, b: 0 });
    expect(blockCost(s, 1, 0)).toBe(200);
    setAuto(true);
    expect(s.x.bay.slots[0]).toMatchObject({ m: 1, b: 0 });
    sweepTick(s, Date.now() + 10 * 3_600_000); // ten hours later at 60 minutes a sweep: all 4 blocks done
    expect(s.x.bay.done).toBe(4);
    expect(derived(s).codex + mutIndex(s).total).toBe(4 * PER_MINERAL);
    expect(s.x.bay.slots[0]).toBeNull();
  });
  it("stats count swept forms: Normal variant and each mutation", () => {
    const s = newSave(4);
    s.own[5] = 1; s.own[6] = 2; // one Normal, one Silver-only, in mineral 0
    s.x.mf[9] = [2 * 8];
    s.x.swept[0] = [0, 3];
    const d = derived(s);
    expect(d.variantsOwned[0]).toBe(PER_MINERAL);
    expect(d.variantsOwned[1]).toBe(1);
    const mf = mutFormsBy(s);
    expect(mf[2]).toBe(PER_MINERAL);
    expect(mf[0]).toBe(0);
  });
  it("keeps Codex numbers right while forging, without recounting everything", () => {
    store.save = newSave(11);
    const s = store.save;
    s.ores[0] = s.ores[1] = 1_000_000;
    s.up.crucible = 10;
    forge({ a: 0, b: 1, trace: 0, heat: 0, batch: 40 }, 0.6);
    s.x.swept[RECIPE[pairKey(0, 1)]] = [0];
    derived(s);
    for (let i = 0; i < 80; i++) forge({ a: 0, b: 1, trace: 0, heat: 0, batch: 40 }, 0.6);
    const fast = derived(s);
    bumpCol();
    const full = derived(s);
    expect(fast).toEqual(full);
  });
  it("counts swept crystals as grown", () => {
    const s = newSave(12);
    s.cnt[5] = 3; s.counters.crystals = 3;
    s.x.mut[2] = 4;
    s.x.swept[0] = [0, 3];
    expect(grownOf(s, 5)).toBe(5);
    expect(grownOf(s, 6)).toBe(2);
    expect(grownOf(s, PER_MINERAL + 1)).toBe(0);
    expect(crystalsGrown(s)).toBe(3 + 2 * PER_MINERAL);
    expect(grownPerMineral(s)[0]).toBe(3 + 2 * PER_MINERAL);
    expect(mutTimesAll(s)[2]).toBe(4 + PER_MINERAL);
    expect(sweptIn(s.x.swept)).toEqual({ crystals: 2 * PER_MINERAL, mutated: PER_MINERAL });
  });
});
