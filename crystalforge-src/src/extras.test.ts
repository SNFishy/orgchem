import "fake-indexeddb/auto";
import { CODEX_SIZE, crystal, crystalId } from "./gen/catalog";
import { MUTATIONS, SEEDS, PEDESTALS, pedestalOf, DONATE_WEIGHT, CHALLENGE_SIZE, challengeMedal } from "./game/extras-data";
import {
  bonuses, challenge, chalForge, claimExpedition, donate, fits, harvest, invalidateBonuses, migrateExtras, museumPoints,
  plantSeed, reforge, reforgePreview, startExpedition, grantSeed, newExtras,
} from "./game/extras";
import { addCopy, derived, forge, newSave, store } from "./game/store";
import { migrate } from "./game/persist";
import type { Order } from "./game/types";

beforeEach(() => {
  store.save = newSave(0);
  store.save.tutorial = 1;
  invalidateBonuses();
});

describe("data", () => {
  test("50 mutations and 50 seeds with unique keys", () => {
    expect(MUTATIONS.length).toBe(50);
    expect(new Set(MUTATIONS.map((m) => m.key)).size).toBe(50);
    expect(SEEDS.length).toBe(50);
    expect(new Set(SEEDS.map((s) => s.key)).size).toBe(50);
    SEEDS.forEach((s, i) => expect(s.id).toBe(i));
  });
  test("pedestal tiers rise with copies", () => {
    expect(pedestalOf(0)).toBe(-1);
    expect(pedestalOf(1)).toBe(0);
    expect(pedestalOf(PEDESTALS[5].need)).toBe(5);
    expect(DONATE_WEIGHT(0)).toBe(1);
    expect(DONATE_WEIGHT(3)).toBe(125);
    expect(DONATE_WEIGHT(4)).toBe(2);
  });
});

describe("growth chamber", () => {
  test("a planted seed can't be harvested early, then grows a crystal", () => {
    const s = store.save;
    grantSeed(s, 0, 1);
    expect(plantSeed(0, 0)).toBe(true);
    expect(s.x.seeds[0] ?? 0).toBe(0);
    expect(harvest(0)).toBeNull();
    s.x.chambers[0]!.at -= SEEDS[0].grow * 60_000 * 1.01;
    const h = harvest(0)!;
    expect(h).toBeTruthy();
    expect(h.id).toBeGreaterThanOrEqual(0);
    expect(h.id).toBeLessThan(CODEX_SIZE);
    expect(crystal(h.id).mineral.family).toBe(SEEDS[0].family);
    expect(s.own[h.id]).toBeTruthy();
    expect(s.x.harvests.length).toBe(1);
    expect(s.x.chambers[0]).toBeNull();
  });
});

describe("museum", () => {
  test("donating duplicates earns pedestals and wing points", () => {
    const s = store.save;
    const id = crystalId(0, 0, 0);
    addCopy(s, id, 0, 12);
    addCopy(s, id, 1, 1);
    expect(donate(id, 0, 10)).toBe(true);
    expect(s.x.museum[id]).toBe(10);
    expect(pedestalOf(s.x.museum[id])).toBe(2); // Silver
    expect(donate(id, 1, 1)).toBe(true); // a Silver variant counts 5
    expect(s.x.museum[id]).toBe(15);
    expect(s.inv[id][0]).toBe(2);
    const pts = museumPoints(s);
    expect(pts[crystal(id).mineral.family]).toBe(PEDESTALS[2].points);
    expect(donate(id, 0, 99)).toBe(true); // capped at what you hold
    expect(s.inv[id]?.[0] ?? 0).toBe(0);
    expect(donate(id, 0, 1)).toBe(false);
  });
});

describe("expeditions", () => {
  test("only returns once the time is up", () => {
    const s = store.save;
    expect(startExpedition(0, 0, 0)).toBe(true);
    expect(claimExpedition(0)).toBeNull();
    s.x.exps[0]!.at -= 31 * 60_000;
    const loot = claimExpedition(0)!;
    expect(loot).toBeTruthy();
    expect(loot.ores.length + loot.shards).toBeGreaterThan(0);
    expect(s.x.expDone).toBe(1);
    expect(s.x.exps[0]).toBeNull();
  });
});

describe("customers", () => {
  test("orders match the right crystals", () => {
    const s = store.save;
    const id = crystalId(3, 5, 12);
    const o = (kind: string, param: number): Order => ({ id: 1, who: "x", kind, param, label: "", reward: 1, rep: 1, at: 0 });
    expect(fits(s, o("habit", 5), id, 0)).toBe(true);
    expect(fits(s, o("habit", 4), id, 0)).toBe(false);
    expect(fits(s, o("tint", 2), id, 0)).toBe(true);
    expect(fits(s, o("tint", 3), id, 0)).toBe(false);
    expect(fits(s, o("mineral", 3), id, 0)).toBe(true);
    expect(fits(s, o("variant", 1), id, 0)).toBe(false);
    expect(fits(s, o("variant", 1), id, 2)).toBe(true);
  });
});

describe("weekly challenge", () => {
  test("is the same for everyone and medals by forges", () => {
    const a = challenge("2026-W10"), b = challenge("2026-W10"), c = challenge("2026-W11");
    expect(a.targets).toEqual(b.targets);
    expect(a.targets.length).toBe(CHALLENGE_SIZE);
    expect(new Set(a.targets).size).toBe(CHALLENGE_SIZE);
    expect(a.targets).not.toEqual(c.targets);
    expect(challengeMedal(50)).toBe(3);
    expect(challengeMedal(500)).toBe(0);
  });
  test("challenge forges don't touch the real Codex", () => {
    const s = store.save;
    const got = chalForge(0)!;
    expect(got.length).toBeGreaterThan(0);
    expect(derived(s).codex).toBe(0);
    expect(s.x.chal!.forges).toBe(1);
  });
});

describe("prestige", () => {
  test("reforge needs rank 20 and keeps the Codex", () => {
    const s = store.save;
    forge({ a: 0, b: 0, trace: 0, heat: 1, batch: 1 }, 1);
    expect(reforge()).toBe(0);
    s.xp = 5e7;
    s.shards = 999;
    const p = reforgePreview(s);
    expect(p.ok).toBe(true);
    const codex = derived(s).codex;
    const e = reforge();
    expect(e).toBe(p.embers);
    expect(s.shards).toBe(0);
    expect(s.x.embers).toBe(e);
    expect(derived(s).codex).toBe(codex);
    invalidateBonuses();
    expect(bonuses(s).shards).toBeGreaterThan(1);
  });
});

describe("saves", () => {
  test("old saves gain the new systems", () => {
    const old = JSON.parse(JSON.stringify(newSave(0)));
    delete old.x;
    old.agg.outcome = [1, 2, 3, 4];
    const m = migrate(old);
    expect(m.x).toEqual(newExtras());
    expect(m.agg.outcome).toEqual([1, 2, 3, 4, 0, 0]);
    const part = migrateExtras({ rep: 7 } as never);
    expect(part.rep).toBe(7);
    expect(part.chambers.length).toBeGreaterThan(0);
  });
});
