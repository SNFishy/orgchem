import "fake-indexeddb/auto";
import { CODEX_SIZE, HABITS, MINERALS, PAIRS, RECIPE, TINTS, TIER_TOTALS, crystal, crystalId, decode, pairKey } from "./gen/catalog";
import { SETS, setProgress } from "./game/defs";
import { ACHIEVEMENTS } from "./game/achievements";
import {
  canAfford, crackGeode, derived, forge, fuse, meltSpares, newSave, store, tickMine, tapRock, crystalOdds, habitWeights, oddsCtx,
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
