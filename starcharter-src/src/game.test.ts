import "fake-indexeddb/auto";
import { getGalaxies, getSystems, getPlanets, getPlanet, detectPlanets, detectTraits, rarityOf, GALAXY_COUNT } from "./gen/universe";
import { generateTextures } from "./gen/texture";
import { CODEX } from "./gen/catalog";
import { newSave, store, runScan, commitPending, buyUpgrade, unlockCheck, tradeUp, codexCount } from "./game/store";
import { migrate, parseImport, exportText } from "./game/persist";

describe("universe generation", () => {
  test("is deterministic for a seed", () => {
    const a = getGalaxies(42), b = getGalaxies(42);
    expect(a.map((g) => g.name)).toEqual(b.map((g) => g.name));
    const s1 = getSystems(42, a[3])[17];
    const p1 = getPlanets(42, s1);
    expect(getPlanet(42, p1[0].id)).toEqual(p1[0]);
  });
  test("different seeds differ", () => {
    expect(getGalaxies(1).map((g) => g.name)).not.toEqual(getGalaxies(2).map((g) => g.name));
  });
  test("12 galaxies with a single home and a final shattered galaxy", () => {
    const g = getGalaxies(7);
    expect(g.length).toBe(GALAXY_COUNT);
    expect(GALAXY_COUNT).toBe(12);
    expect(g[0].tier).toBe(0);
    expect(g[11].shape).toBe("shattered");
    for (const x of g.slice(1)) expect(x.links.length).toBeGreaterThan(0);
    const total = g.reduce((a, x) => a + x.systemCount, 0);
    expect(total).toBeGreaterThan(6000);
  });
  test("rarity mix in the home galaxy is mostly common, with rare finds possible", () => {
    const g = getGalaxies(99)[0];
    const counts = [0, 0, 0, 0, 0, 0];
    const gear = { scanner: 4, deepField: 2, lens: 2 };
    for (const s of getSystems(99, g)) for (const p of detectPlanets(getPlanets(99, s), gear)) counts[rarityOf(p, detectTraits(p, gear, 0.6))]++;
    const n = counts.reduce((a, b) => a + b, 0);
    expect(counts[0] / n).toBeGreaterThan(0.4);
    expect(counts[2] + counts[3] + counts[4] + counts[5]).toBeGreaterThan(0);
  });
  test("every planet codex entry exists in the catalogue", () => {
    const ids = new Set(CODEX.map((c) => c.id));
    for (const g of getGalaxies(5).slice(0, 3)) for (const s of getSystems(5, g).slice(0, 80)) for (const p of getPlanets(5, s)) expect(ids.has(p.codexId)).toBe(true);
  });
  test("textures are generated with the right size", () => {
    const p = getPlanets(3, getSystems(3, getGalaxies(3)[0])[0])[0];
    const t = generateTextures({ seed: p.seed, archetype: p.archetype, subtype: p.subtype, prismatic: false, w: 64, h: 32 });
    expect(t.color.length).toBe(64 * 32 * 4);
  });
});

describe("game loop", () => {
  beforeEach(() => {
    store.save = newSave(0, "Test", 1234);
    store.readOnly = false;
    store.save.sessions.push({ start: Date.now(), end: Date.now(), scans: 0, finds: 0, dust: 0 });
  });
  test("scanning catalogues planets, the star and earns stardust", () => {
    const s = store.save;
    const sys = getSystems(s.seed, getGalaxies(s.seed)[0]).find((x) => detectPlanets(getPlanets(s.seed, x), { scanner: 0, deepField: 0, lens: 0 }).length >= 2)!;
    const pend = runScan({ target: sys, mode: 1 })!;
    expect(pend.finds.length).toBeGreaterThan(0);
    commitPending();
    expect(s.scanned[`0-${sys.s}`]).toBeTruthy();
    expect(s.found[`star.${sys.star}`]).toBe(1);
    expect(s.stardust).toBeGreaterThan(0);
    expect(codexCount(s)).toBeGreaterThan(1);
    expect(s.pending).toBeNull();
    // scanning again finds nothing new
    const again = runScan({ target: sys, mode: 3 })!;
    expect(again.finds.length).toBe(0);
    commitPending();
  });
  test("duplicates convert into stardust and fragments", () => {
    const s = store.save;
    const systems = getSystems(s.seed, getGalaxies(s.seed)[0]);
    for (const sys of systems.slice(0, 60)) {
      runScan({ target: sys, mode: 1 });
      commitPending();
    }
    const frags = s.fragments.reduce((a, b) => a + b, 0);
    expect(frags).toBeGreaterThan(0);
    expect(s.log.finds.some((f) => f[5] === 2 || f[5] === 1)).toBe(true);
    expect(Object.keys(s.scanned).length).toBe(60);
    // trade-up with 5 commons
    s.fragments[0] = 6;
    expect(tradeUp(0)).toBeNull();
    expect(s.leads.length).toBe(1);
    expect(s.fragments[0]).toBe(1);
  });
  test("upgrades cost stardust and galaxy unlock needs warp", () => {
    const s = store.save;
    s.stardust = 10000;
    expect(buyUpgrade("warp")).toBe(true);
    expect(s.up.warp).toBe(1);
    expect(s.stardust).toBe(10000 - 200);
    const g1 = getGalaxies(s.seed).find((g) => g.tier === 1)!;
    expect(unlockCheck(s, g1.index).ok).toBe(false); // needs charting + codex
  });
});

describe("saves", () => {
  test("export and import round-trip", () => {
    const s = newSave(0, "Round Trip", 777);
    s.stardust = 321;
    const code = exportText(s);
    const pv = parseImport(code);
    expect(pv.data.stardust).toBe(321);
    expect(pv.name).toBe("Round Trip");
  });
  test("tampered save codes are rejected", () => {
    const s = newSave(0, "X", 1);
    const json = JSON.stringify({ app: "starcharter", v: 1, sum: 1, data: JSON.stringify(s) });
    expect(() => parseImport(json)).toThrow(/damaged/);
  });
  test("migration fills in missing fields", () => {
    const m = migrate({ seed: 5, stardust: 10, up: { scanner: 2 } });
    expect(m.up.scanner).toBe(2);
    expect(m.up.warp).toBe(0);
    expect(m.settings.scanMode).toBe("minigame");
    expect(m.unlocked).toEqual([0]);
  });
});
