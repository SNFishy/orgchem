import { expect, test, vi } from "vitest";
import "fake-indexeddb/auto";
test("every mine has its own complete, unique content", async () => {
  const home = await import("./gen/catalog");
  const homeNames = new Set(home.MINERALS.map((m) => m.name));
  for (const w of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) {
    (globalThis as unknown as { localStorage: unknown }).localStorage = { getItem: () => String(w), setItem() {}, removeItem() {} };
    vi.resetModules();
    await (await import("./gen/worlds")).loadWorldData(w);
    const c = await import("./gen/catalog");
    const x = await import("./game/extras-data");
    const d = await import("./game/defs");
    expect(c.WORLD).toBe(w);
    expect(c.MINERALS.length).toBe(250);
    expect(new Set(c.MINERALS.map((m) => m.name)).size).toBe(250);
    expect(c.MINERALS.filter((m) => homeNames.has(m.name)).map((m) => `${w}:${m.name}`)).toEqual([]);
    expect(new Set(c.HABITS.map((h) => h.name)).size).toBe(40);
    expect(new Set(c.TINTS.map((t) => t.name)).size).toBe(200);
    expect(new Set(x.MUTATIONS.map((m) => m.name)).size).toBe(50);
    expect(x.SEEDS.map((m) => m.name).filter((n, i, a) => a.indexOf(n) !== i).map((n) => `${w}:${n}`)).toEqual([]);
    expect(x.MUTATIONS.find((m) => m.key === "chambertwin")).toBeTruthy();
    expect(c.TIER_TOTALS.reduce((a, b) => a + b, 0)).toBe(2_000_000);
    for (const set of d.SETS) expect(set.name.length).toBeGreaterThan(0);
    expect(c.crystal(1).no.startsWith(["", "FD", "ER", "AT", "CM", "SS", "WR", "SD", "BF", "QL", "CE", "WC"][w])).toBe(true);
  }
});

test("a mine's own progress is stashed while shared progress travels", async () => {
  (globalThis as unknown as { localStorage: unknown }).localStorage = { getItem: () => "0", setItem() {}, removeItem() {} };
  vi.resetModules();
  const { newSave } = await import("./game/store");
  const { stashOf, mineSummaries, openBlock } = await import("./game/mines");
  const s = newSave(0);
  s.shards = 500; s.own[5] = 1; s.minerals[0] = 1; s.x.potions = { luck: { lvl: 1, left: 3 } };
  const st = stashOf(s);
  expect(st.own).toEqual({ 5: 1 });
  expect((st as Record<string, unknown>).shards).toBeUndefined();
  expect((st.x as unknown as Record<string, unknown>).potions).toBeUndefined();
  s.worlds = { 1: { own: { 1: 1, 2: 1 }, minerals: { 3: 1 } } };
  s.opened = [0, 1];
  const sum = mineSummaries(s);
  expect(sum[0].codex).toBe(1);
  expect(sum[1].codex).toBe(2);
  expect(sum[2].open).toBe(false);
  expect(openBlock(s, 3)).toMatch(/Open Ember Rift first/);
  expect(openBlock(s, 2)).toMatch(/rank 40/);
});
