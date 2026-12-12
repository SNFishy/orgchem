import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { MINERALS, PER_MINERAL, RECIPE, pairKey } from "./gen/catalog";
import { BATCH, upgradeCost } from "./game/defs";
import { bumpCol, crackGeode, dayKey, derived, forge, newSave, store } from "./game/store";
import { migrate } from "./game/persist";

describe("stats add up", () => {
  it("every crystal, from the forge or a geode, counts in every tally", () => {
    store.save = newSave(21);
    const s = store.save;
    s.ores[0] = s.ores[1] = 1_000_000;
    s.traces[1] = 1_000_000;
    s.up.crucible = 10;
    for (let i = 0; i < 30; i++) forge({ a: 0, b: 1, trace: i % 2, heat: i % 2, batch: 40 }, 0.6);
    s.items.g_rough = 20; s.items.g_fine = 10;
    for (let i = 0; i < 20; i++) crackGeode("g_rough");
    for (let i = 0; i < 10; i++) crackGeode("g_fine");
    const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
    const grown = Object.values(s.cnt).reduce((a, b) => a + b, 0);
    expect(grown).toBeGreaterThan(1200); // some geodes gave crystals
    expect(s.counters.crystals).toBe(grown);
    expect(sum(s.agg.tier)).toBe(grown);
    expect(sum(s.agg.variant)).toBe(grown);
    expect(sum(s.agg.habit)).toBe(grown);
    expect(sum(s.agg.tint)).toBe(grown);
    expect(sum(s.agg.family)).toBe(grown);
    expect(sum(s.agg.outcome)).toBe(grown);
    expect(s.agg.days[dayKey()][1]).toBe(grown);
    const perMineral = new Array(MINERALS.length).fill(0);
    for (const k in s.cnt) perMineral[Math.floor(+k / PER_MINERAL)] += s.cnt[+k];
    expect(sum(perMineral)).toBe(grown);
  });
  it("keeps Codex numbers right while forging, without recounting everything", () => {
    store.save = newSave(11);
    const s = store.save;
    s.ores[0] = s.ores[1] = 1_000_000;
    s.up.crucible = 10;
    forge({ a: 0, b: 1, trace: 0, heat: 0, batch: 40 }, 0.6);
    derived(s);
    for (let i = 0; i < 80; i++) forge({ a: 0, b: 1, trace: 0, heat: 0, batch: 40 }, 0.6);
    const fast = derived(s);
    bumpCol();
    expect(fast).toEqual(derived(s));
    expect(fast.perMineral[RECIPE[pairKey(0, 1)]]).toBeGreaterThan(0);
  });
  it("older saves get their tallies rebuilt to match the crystals they hold", () => {
    const s = newSave(22);
    s.cnt[5] = 4; s.cnt[PER_MINERAL + 3] = 2;
    s.counters.crystals = 3; // only the forged ones were counted
    s.agg.tier = [3, 0, 0, 0, 0, 0];
    const m = migrate(JSON.parse(JSON.stringify(s)));
    expect(m.counters.crystals).toBe(6);
    expect(m.agg.tier.reduce((a, b) => a + b, 0)).toBe(6);
    expect(m.agg.family.reduce((a, b) => a + b, 0)).toBe(6);
    expect(m.agg.variant.reduce((a, b) => a + b, 0)).toBe(6);
  });
});

describe("Codex sweeper removal", () => {
  it("strips charted blocks in every mine and refunds every shard spent on it", () => {
    const s = newSave(23) as unknown as Record<string, any>;
    s.shards = 10;
    s.x.swept = { 0: [0, 1, 2], 4: [0] };
    s.x.bay = { open: true, slots: [null, null, { m: 1, b: 0 }], speed: 2, auto: true, done: 4, spent: 5000 };
    s.counters.shardsSpent = 3_000_000;
    s.worlds = { 3: { x: { swept: { 2: [0] }, bay: { open: true, slots: [null], speed: 0, spent: 800 } }, counters: { shardsSpent: 100_900 } } };
    const m = migrate(JSON.parse(JSON.stringify(s)));
    const here = 100_000 + 250_000 + 600_000 + 300_000 + 900_000 + 5000;
    const there = 100_000 + 800;
    expect(m.shards).toBe(10 + here + there);
    expect("swept" in m.x).toBe(false);
    expect("bay" in m.x).toBe(false);
    expect(m.counters.shardsSpent).toBe(3_000_000 - here);
    const w3 = m.worlds![3] as unknown as Record<string, any>;
    expect("swept" in w3.x).toBe(false);
    expect(w3.counters.shardsSpent).toBe(100);
    expect(derived(m).codex).toBe(0);
    // a second load changes nothing
    const again = migrate(JSON.parse(JSON.stringify(m)));
    expect(again.shards).toBe(m.shards);
  });
});

describe("big crucibles", () => {
  it("go up to 2,000 crystals a forge", () => {
    expect(BATCH[BATCH.length - 1]).toBe(2000);
    expect(upgradeCost("crucible", 9)).toBeGreaterThan(0);
    expect(upgradeCost("crucible", 10)!).toBeGreaterThan(upgradeCost("crucible", 9)!);
    expect(upgradeCost("crucible", BATCH.length - 1)).toBeNull();
    store.save = newSave(24);
    const s = store.save;
    s.up.crucible = BATCH.length - 1;
    s.ores[0] = s.ores[1] = 100_000;
    const t = performance.now();
    const r = forge({ a: 0, b: 1, trace: 0, heat: 1, batch: 2000 }, 0.6);
    expect(r?.finds.length).toBe(2000);
    expect(s.counters.crystals).toBe(2000);
    expect(performance.now() - t).toBeLessThan(3000);
  });
});
