import "fake-indexeddb/auto";
import { CODEX_SIZE, HABITS, MINERALS, PAIRS, RECIPE, TINTS, TIER_TOTALS, crystal, crystalId, decode, pairKey } from "./gen/catalog";
import { SETS, setProgress } from "./game/defs";
import { ACHIEVEMENTS } from "./game/achievements";
import {
  canAfford, crackGeode, derived, forge, fuse, meltSpares, newSave, store, tickMine, tapRock, crystalOdds, habitWeights, oddsCtx,
  tierProbs, variantProbs, luckOf, recordMilestones,
} from "./game/store";
import { exportText, migrate, parseImport } from "./game/persist";

beforeEach(() => {
  store.save = newSave(0);
  store.save.tutorial = 1;
});

describe("catalogue", () => {
  test("exactly 100,000 unique crystals", () => {
    expect(MINERALS.length).toBe(125);
    expect(HABITS.length * TINTS.length).toBe(800);
    expect(CODEX_SIZE).toBe(100000);
    const names = new Set<string>();
    for (let id = 0; id < CODEX_SIZE; id++) names.add(crystal(id).name);
    expect(names.size).toBe(CODEX_SIZE);
    expect(TIER_TOTALS.reduce((a, b) => a + b, 0)).toBe(CODEX_SIZE);
  });
  test("ids round-trip", () => {
    for (const id of [0, 1, 799, 800, 54321, 99999]) {
      const { m, h, t } = decode(id);
      expect(crystalId(m, h, t)).toBe(id);
    }
  });
  test("every ore pair makes a mineral and every mineral has a pair", () => {
    expect(Object.keys(RECIPE).length).toBe(PAIRS.length);
    const made = new Set(Object.values(RECIPE));
    expect(made.size).toBe(MINERALS.length);
    expect(RECIPE[pairKey(14, 14)]).toBe(MINERALS.find((m) => m.name === "Diamond")!.id);
  });
});

describe("forging", () => {
  test("a forge spends ore and adds crystals", () => {
    const s = store.save;
    const r = { a: 0, b: 0, trace: 0, heat: 1, batch: 1 };
    expect(canAfford(s, r)).toBeNull();
    const before = s.ores[0];
    const res = forge(r, 1)!;
    expect(res.finds.length).toBe(1);
    expect(s.ores[0]).toBe(before - 2);
    expect(derived(s).codex).toBe(1);
    expect(s.minerals[0]).toBeTruthy();
    const f = res.finds[0];
    expect(Math.floor(f.id / 800)).toBe(0);
    expect(crystal(f.id).tint.trace).toBe(0);
  });
  test("locked heats and layers are refused", () => {
    const s = store.save;
    expect(canAfford(s, { a: 0, b: 1, trace: 0, heat: 3, batch: 1 })).toMatch(/Bellows/);
    expect(canAfford(s, { a: 0, b: 15, trace: 0, heat: 1, batch: 1 })).toMatch(/layer/);
  });
  test("odds sum to one over all crystals of a recipe", () => {
    const s = store.save;
    const r = { a: 0, b: 1, trace: 1, heat: 1, batch: 1 };
    const m = RECIPE[pairKey(0, 1)];
    let p = 0;
    for (let h = 0; h < 20; h++) for (let k = 0; k < 5; k++) p += crystalOdds(s, r, crystalId(m, h, 5 + k));
    expect(p).toBeCloseTo(1, 6);
    expect(habitWeights(MINERALS[m], oddsCtx(s, 1)).every((w) => w > 0)).toBe(true);
  });
  test("many forges: copies melt beyond the keep limit and fusing works", () => {
    const s = store.save;
    s.ores[0] = s.ores[1] = 100000;
    s.up.crucible = 10;
    for (let i = 0; i < 60; i++) forge({ a: 0, b: 1, trace: 0, heat: 0, batch: 40 }, 0.6);
    expect(s.counters.crystals).toBe(2400);
    for (const k in s.inv) expect(s.inv[+k][0]).toBeLessThanOrEqual(s.settings.keepCopies);
    const id = +Object.keys(s.inv).find((k) => s.inv[+k][0] >= 5)!;
    expect(fuse(id, 0)).toBe(true);
    expect(s.own[id] & 2).toBeTruthy();
    const r = meltSpares(1);
    expect(r.n).toBeGreaterThan(0);
  });
});

describe("stats", () => {
  test("rarity and variant odds sum to one", () => {
    const s = store.save;
    for (let m = 0; m < MINERALS.length; m += 13) for (let heat = 0; heat < 4; heat++) {
      const p = tierProbs(s, m, 2, oddsCtx(s, heat));
      expect(p.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 6);
    }
    expect(variantProbs(luckOf(s)).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9);
  });
  test("every forged crystal lands in each stats bucket exactly once", () => {
    const s = store.save;
    s.ores[0] = s.ores[1] = 100000;
    s.up.crucible = 10;
    for (let i = 0; i < 30; i++) forge({ a: 0, b: 1, trace: 0, heat: 0, batch: 40 }, 0.6);
    const n = s.counters.crystals;
    const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
    expect(n).toBe(1200);
    expect(sum(s.agg.outcome)).toBe(n);
    expect(sum(s.agg.clarity)).toBe(n);
    expect(sum(s.agg.carats)).toBe(n);
    expect(sum(s.agg.forgeVar)).toBe(n);
    expect(sum(s.agg.tier)).toBe(n);
    expect(sum(s.agg.expTier)).toBeCloseTo(n, 6);
    expect(sum(s.agg.expVar)).toBeCloseTo(n, 6);
    expect(s.agg.batch[40]).toBe(30);
    expect(s.agg.outcome[0]).toBe(derived(s).codex);
    for (let j = 0; j < 4; j++) expect(s.agg.dry[j]).toBeGreaterThanOrEqual(s.agg.since[j]);
    const day = Object.values(s.agg.days)[0];
    expect(day[1]).toBe(n);
    expect(day[4]).toBe(sum(s.agg.forgeVar) - s.agg.forgeVar[0]);
    recordMilestones(s);
    expect(s.agg.ms["codex:1"]).toBeGreaterThan(0);
    expect(s.agg.ms["minerals:1"]).toBeGreaterThan(0);
    expect(Object.values(s.agg.snap)[0][0]).toBe(derived(s).codex);
  });
  test("ore sources add up to ore mined", () => {
    const s = store.save;
    s.drills[0] = 5;
    s.lastTick = Date.now() - 600_000;
    tickMine(s, Date.now());
    for (let i = 0; i < 20; i++) tapRock(0);
    const mined = s.oreMined.reduce((a, b) => a + b, 0);
    expect(s.agg.oreSrc.reduce((a, b) => a + b, 0)).toBeCloseTo(mined, 6);
  });
  test("old saves get the new stats fields", () => {
    const s = migrate({ seed: 5, own: {}, name: "Old", agg: { days: { "2026-01-01": [1, 2, 3, 4] } } });
    expect(s.agg.expVar.length).toBe(8);
    expect(s.agg.oreSrc.length).toBe(3);
    expect(Array.isArray(s.agg.buys)).toBe(true);
  });
});

describe("mine and geodes", () => {
  test("drills produce ore over time, capped", () => {
    const s = store.save;
    s.ores[0] = 0;
    s.lastTick = Date.now() - 10 * 60_000;
    tickMine(s, Date.now());
    expect(s.ores[0]).toBeGreaterThan(10);
    s.lastTick = Date.now() - 1000 * 3600_000;
    tickMine(s, Date.now());
    expect(s.ores[0]).toBeLessThanOrEqual(400);
  });
  test("taps and geodes", () => {
    const r = tapRock(0)!;
    expect(r.amount).toBeGreaterThan(0);
    forge({ a: 0, b: 0, trace: 0, heat: 1, batch: 1 }, 0.5);
    const loot = crackGeode("g_rough")!;
    expect(loot.length).toBeGreaterThanOrEqual(3);
  });
});

describe("sets and achievements", () => {
  test("set progress counts are within bounds", () => {
    const s = store.save;
    for (const st of SETS) {
      const p = setProgress(st, s.own);
      expect(p).toBeGreaterThanOrEqual(0);
      expect(p).toBeLessThanOrEqual(st.need);
    }
    expect(SETS.length).toBeGreaterThan(150);
    expect(new Set(ACHIEVEMENTS.map((a) => a.id)).size).toBe(ACHIEVEMENTS.length);
  });
});

describe("saving", () => {
  test("export and import round-trip", () => {
    forge({ a: 0, b: 2, trace: 1, heat: 1, batch: 1 }, 1);
    const code = exportText();
    const p = parseImport(code);
    expect(p.codex).toBe(1);
    expect(p.data.own).toEqual(store.save.own);
  });
  test("tampered codes are rejected", () => {
    const code = exportText();
    const bad = code.slice(0, -6) + "AAAAAA";
    expect(() => parseImport(bad)).toThrow();
  });
  test("partial saves are migrated", () => {
    const s = migrate({ seed: 5, own: {}, name: "Old" });
    expect(s.ores.length).toBe(16);
    expect(s.settings.keepCopies).toBe(5);
    expect(s.gallery.length).toBe(12);
  });
});
