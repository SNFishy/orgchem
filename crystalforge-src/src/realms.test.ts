import { expect, test, vi } from "vitest";
import "fake-indexeddb/auto";

test("Skyreach bridges and Clockwork research open their mines", async () => {
  (globalThis as unknown as { localStorage: unknown }).localStorage = { getItem: () => "0", setItem() {}, removeItem() {} };
  vi.resetModules();
  const { store, newSave } = await import("./game/store");
  const { openBlock, isOpen, openWorld } = await import("./game/mines");
  const R = await import("./game/realms");
  const s = newSave(0);
  store.save = s;
  s.opened = [0, 1, 2];
  expect(openBlock(s, 4)).toMatch(/Open Abyssal Trench first/);
  s.opened = [0, 1, 2, 3];
  expect(openBlock(s, 4)).toMatch(/Cloudtop Bridge/);
  expect(openWorld(4)).toBe(false);
  expect(R.buildBridge(4)).toMatch(/Needs more/);
  // an airship voyage brings parts back
  expect(R.launchShip(0, 0, 0)).toBeNull();
  realmShip(s).at = 0;
  const loot = R.claimShip(0)!;
  expect(loot.parts.length).toBe(2);
  R.realmOf(s).parts.plank = 30; R.realmOf(s).parts.rope = 15;
  expect(R.buildBridge(4)).toBeNull();
  expect(isOpen(s, 4)).toBe(true);
  expect(R.realmOf(s).parts.plank).toBe(0);
  expect(openBlock(s, 5)).toMatch(/Stormspire Span/);
  // research
  s.opened = [0, 1, 2, 3, 4, 5, 6];
  expect(R.researchBlock(s, "gears")).toMatch(/Open Stardust Isle first/);
  s.opened.push(7);
  R.realmOf(s).insight = 1000;
  expect(R.researchBlock(s, "gate8")).toMatch(/Gear Theory/);
  expect(R.doResearch("gears")).toBeNull();
  expect(R.doResearch("gate8")).toBeNull();
  expect(isOpen(s, 8)).toBe(true);
  expect(R.realmOf(s).insight).toBe(450);
  expect(openBlock(s, 9)).toMatch(/Quicksilver Locks/);
});
const realmShip = (s: { realm?: { ships: ({ at: number } | null)[] } }) => s.realm!.ships[0]!;

test("collections give set bonuses and runes count only when equipped", async () => {
  (globalThis as unknown as { localStorage: unknown }).localStorage = { getItem: () => "0", setItem() {}, removeItem() {} };
  vi.resetModules();
  const { store, newSave } = await import("./game/store");
  const { bonuses } = await import("./game/extras");
  const R = await import("./game/realms");
  const D = await import("./game/realms-data");
  const s = newSave(0);
  store.save = s;
  const ore0 = bonuses(s).ore;
  for (let i = 0; i < 4; i++) R.giveCollectible(s, "fossils", 1, i);
  expect(D.collTier(R.realmOf(s), "fossils")).toBe(1);
  expect(bonuses(s).ore).toBeCloseTo(ore0 * 1.03);
  R.giveCollectible(s, "runes", 1, 0);
  expect(bonuses(s).ore).toBeCloseTo(ore0 * 1.03);
  expect(R.toggleRune(0)).toBeNull();
  expect(bonuses(s).ore).toBeCloseTo(ore0 * 1.13);
  R.giveCollectible(s, "runes", 1, 1);
  expect(R.toggleRune(1)).toMatch(/full/);
  // new discoveries give Insight
  const before = R.realmOf(s).insight;
  R.realmProgress(s, "mineral", 1);
  expect(R.realmOf(s).insight).toBe(before + 10);
});

test("old saves get a one-off Insight grant and keep realm progress when moving mines", async () => {
  (globalThis as unknown as { localStorage: unknown }).localStorage = { getItem: () => "0", setItem() {}, removeItem() {} };
  vi.resetModules();
  const { newSave } = await import("./game/store");
  const { migrate } = await import("./game/persist");
  const { stashOf } = await import("./game/mines");
  const old = newSave(0) as unknown as Record<string, unknown>;
  delete old.realm;
  old.own = Object.fromEntries(Array.from({ length: 2000 }, (_, i) => [i, 1]));
  old.minerals = Object.fromEntries(Array.from({ length: 50 }, (_, i) => [i, 1]));
  const m = migrate(JSON.parse(JSON.stringify(old)));
  expect(m.realm!.insight).toBe(200);
  expect((stashOf(m) as Record<string, unknown>).realm).toBeUndefined();
  const again = migrate(JSON.parse(JSON.stringify(m)));
  expect(again.realm!.insight).toBe(200);
});
