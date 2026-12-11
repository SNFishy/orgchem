import "fake-indexeddb/auto";
import { newSave, progress, store } from "./game/store";
import { claimQuest, chestReady, ensureBoss, ensureQuests, openChest, strikeBoss } from "./game/quests";
import { checkRecords } from "./game/records";

beforeEach(() => {
  store.save = newSave(0);
  store.save.tutorial = 1;
});

describe("mine quests", () => {
  test("three quests a day, finishing all opens the chest", () => {
    const s = store.save;
    const q = ensureQuests(s);
    expect(q.list.length).toBe(3);
    expect(new Set(q.list.map((c) => c.kind)).size).toBe(3);
    for (const c of q.list) {
      if (c.kind === "boss") { while (!c.done) strikeBoss(); }
      else progress(s, c.kind, c.target, c.kind === "tier" ? 5 : c.param);
      expect(c.done).toBe(true);
      claimQuest(c.id);
    }
    expect(chestReady(q)).toBe(true);
    const before = s.shards;
    expect(openChest()).not.toBeNull();
    expect(s.shards).toBeGreaterThan(before);
    expect(q.chests).toBe(1);
    expect(openChest()).toBeNull();
  });
});

describe("mine boss", () => {
  test("striking wears it down and beating it pays out once", () => {
    const s = store.save;
    const b = ensureBoss(s);
    const max = b.max;
    expect(b.hp).toBe(max);
    strikeBoss();
    expect(b.hp).toBeLessThan(max);
    let guardN = 0;
    while (!b.won && guardN++ < 100000) strikeBoss();
    expect(b.won).toBe(true);
    expect(s.x.bossWins?.[0]).toBe(1);
    expect(s.items.g_royal).toBe(1);
    expect(strikeBoss()).toBe(0);
  });
});

describe("records", () => {
  test("a running record is cheered and logged once per period", () => {
    const s = store.save;
    const day = (s.agg.days["2000-01-01"] = [0, 10, 0, 0, 0, 0]);
    checkRecords(s, false);
    expect(s.x.records.dayCrystals[0]).toBe(10);
    const k = Object.keys(s.agg.days).find((x) => x !== "2000-01-01");
    const today = (s.agg.days[k ?? new Date().toISOString().slice(0, 10)] ??= [0, 0, 0, 0, 0, 0]);
    void day;
    for (let i = 11; i <= 20; i++) { today[1] = i; checkRecords(s, false); }
    expect(s.x.records.dayCrystals[0]).toBe(20);
    expect(s.x.recordLog.filter((e) => e[1] === "dayCrystals").length).toBe(1);
  });
});
