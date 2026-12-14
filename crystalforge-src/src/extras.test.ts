import "fake-indexeddb/auto";
import { CODEX_SIZE, crystal, crystalId } from "./gen/catalog";
import { MUTATIONS, SEEDS, CHALLENGE_SIZE, challengeMedal } from "./game/extras-data";
import { MASTERY, hallTiers, thresholds, tierOf, toNext } from "./game/museum";
import {
  bonuses, challenge, chalForge, checkMastery, claimExpedition, fits, harvest, invalidateBonuses, migrateExtras,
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
  test("ten mastery tiers from Bronze to Prismatic", () => {
    expect(MASTERY.length).toBe(10);
    expect(MASTERY[0].name).toBe("Bronze");
    expect(MASTERY[9].name).toBe("Prismatic");
    for (const n of [200, 8000, 176000, CODEX_SIZE]) {
      const th = thresholds(n);
      expect(th.length).toBe(10);
      expect(th[0]).toBe(1);
      expect(th[9]).toBe(n);
      for (let i = 1; i < 10; i++) expect(th[i]).toBeGreaterThan(th[i - 1]);
    }
    expect(tierOf(0, 8000)).toBe(-1);
    expect(tierOf(1, 8000)).toBe(0);
    expect(tierOf(8000, 8000)).toBe(9);
    const n = toNext(1, 8000);
    expect(n.next).toBe(1);
    expect(n.need).toBe(thresholds(8000)[1] - 1);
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
  test("mastery comes from crystals found, not donations", () => {
    const s = store.save;
    expect(hallTiers(derived(s).perMineral).every((t) => t === -1)).toBe(true);
    const before = bonuses(s).wingLevels[crystal(crystalId(0, 0, 0)).mineral.family];
    s.ores[0] = s.ores[1] = 100000;
    forge({ a: 0, b: 1, trace: 0, heat: 0, batch: 1 }, 0.6);
    checkMastery(s);
    const fam = crystal(Number(Object.keys(s.own)[0])).mineral.family;
    expect(hallTiers(derived(s).perMineral)[fam]).toBe(0); // Bronze from the first crystal
    expect(bonuses(s).wingLevels[fam]).toBe(1);
    expect(before).toBe(0);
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

describe("variant seeds", () => {
  it("buying seeds can give variant seeds that grow at least their variant", async () => {
    const { buySeed, specialSeeds } = await import("./game/extras");
    const { store } = await import("./game/store");
    const { SEEDS } = await import("./game/extras-data");
    const s = store.save;
    s.x.tokens = 1e9;
    const sd = SEEDS.find((x) => !x.only && x.tier === 0)!;
    let got: { mut: number; v: number } | null = null;
    for (let i = 0; i < 2000 && !(got && got.v === 1); i++) got = buySeed(sd.id);
    expect(got!.v).toBe(1);
    const sp = specialSeeds(s, sd.id).find((f) => f.v === 1 && f.mut === got!.mut)!;
    expect(sp.n).toBeGreaterThan(0);
    expect(s.x.sf[sd.id]).toContain((got!.mut + 1) * 8 + 1);
    s.x.chambers = [null];
    expect(plantSeed(0, sd.id, got!.mut, 1)).toBe(true);
    s.x.chambers[0]!.at = 0;
    const h = harvest(0)!;
    expect(h.v & 3).toBeGreaterThanOrEqual(1);
    if (got!.mut >= 0) expect(h.mut).toBe(got!.mut);
  });
});

describe("cutting stats", () => {
  it("records every cut and sale, and backfills older saves from held gems", async () => {
    const { cutGem, sellGem } = await import("./game/extras");
    const s = store.save;
    const id = crystalId(0, 0, 0);
    addCopy(s, id, 1, 3);
    s.own[id] = 3;
    s.shards = 1e9;
    expect(cutGem(id, 1, 2)).not.toBeNull();
    expect(cutGem(id, 1, 0)).not.toBeNull();
    const c = s.x.cuts;
    expect(c.byCut[2]).toBe(1);
    expect(c.byVariant[1]).toBe(2);
    expect(c.byGrade.reduce((a, b) => a + b, 0)).toBe(2);
    expect(c.spent).toBeGreaterThan(0);
    expect(c.log.length).toBe(2);
    expect(c.best![1]).toBe(id);
    const v = sellGem(0);
    expect(c.earned).toBe(v);
    const x = migrateExtras({ gems: [[1, id, 2, 3, 4, 120, -1, 1]], cutTotal: 5 } as never);
    expect(x.cuts.byCut[3]).toBe(1);
    expect(x.cuts.byGrade[4]).toBe(1);
    expect(x.cuts.byVariant[2]).toBe(1);
  });
});
