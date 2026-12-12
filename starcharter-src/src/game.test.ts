import "fake-indexeddb/auto";
import { getGalaxies, getSystems, getPlanets, getPlanet, detectPlanets, detectTraits, rarityOf, GALAXY_COUNT } from "./gen/universe";
import { generateTextures } from "./gen/texture";
import { CODEX, VARIANT_ENTRIES } from "./gen/catalog";
import { newSave, store, runScan, commitPending, claimCrate, CRATE_EVERY, PITY_GOLD, buyUpgrade, unlockCheck, tradeUp, codexCount, addCopy, addXp } from "./game/store";
import { rollVariant, luckOf, rankOf, SETS, EXPEDITIONS } from "./game/defs";
import { forge, infuse, openCrate, claimDaily, claimSet, startExpedition, claimExpedition, autopilotStep, recycle, universeCensus } from "./game/features";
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
    const t = generateTextures({ seed: p.seed, archetype: p.archetype, subtype: p.subtype, variant: 7, morph: "luminous", w: 64, h: 32 });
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
  test("duplicates go to the vault and recycle into stardust and fragments", () => {
    const s = store.save;
    s.settings.keepCopies = -1;
    const systems = getSystems(s.seed, getGalaxies(s.seed)[0]);
    for (const sys of systems.slice(0, 60)) {
      runScan({ target: sys, mode: 1 });
      commitPending();
    }
    expect(s.log.finds.some((f) => f[5] === 2 || f[5] === 1)).toBe(true);
    expect(Object.keys(s.scanned).length).toBe(60);
    const copies = Object.values(s.inv).reduce((a, inv) => a + inv.reduce((x, y) => x + y, 0), 0);
    expect(copies).toBe(s.log.finds.filter((f) => f[5] !== 3).length + s.log.finds.filter((f) => f[5] !== 3 && getPlanet(s.seed, f[1])!.colossal).length);
    const dust0 = s.stardust;
    for (const [cid, inv] of Object.entries(s.inv)) if (inv[0] > 1) recycle(cid, 0, inv[0] - 1);
    expect(s.stardust).toBeGreaterThan(dust0);
    expect(s.fragments.reduce((a, b) => a + b, 0)).toBeGreaterThan(0);
    // trade-up with 5 commons
    s.fragments[0] = 6;
    expect(tradeUp(0)).toBeNull();
    expect(s.leads.length).toBe(1);
    expect(s.fragments[0]).toBe(1);
  });
  test("the scan crate fills per new system and Gold is guaranteed by the pity counter", () => {
    const s = store.save;
    const systems = getSystems(s.seed, getGalaxies(s.seed)[0]);
    s.pity = PITY_GOLD - 1;
    let forced = false;
    for (const sys of systems.slice(0, CRATE_EVERY)) {
      const pend = runScan({ target: sys, mode: 1 })!;
      if (pend.finds.some((f) => f.pity)) {
        forced = true;
        expect(pend.finds.find((f) => f.pity)!.variant & 3).toBe(2);
      }
      commitPending();
      expect(s.pity!).toBeLessThan(PITY_GOLD);
    }
    expect(forced || systems.slice(0, CRATE_EVERY).length === 0).toBe(true);
    expect(s.crate!.n).toBe(CRATE_EVERY);
    const c0 = s.items.c_basic ?? 0;
    expect(claimCrate()).not.toBeNull();
    expect(s.items.c_basic).toBe(c0 + 1);
    expect(s.crate!.n).toBe(0);
    expect(claimCrate()).toBeNull();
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

describe("collection layer", () => {
  beforeEach(() => {
    store.save = newSave(0, "Test", 4321);
    store.readOnly = false;
  });
  test("the codex is over ten times the original 74 entries", () => {
    expect(CODEX.length).toBeGreaterThanOrEqual(740);
    expect(new Set(CODEX.map((c) => c.id)).size).toBe(CODEX.length);
    expect(VARIANT_ENTRIES.length).toBe(733);
  });
  test("every codex planet and colossal entry exists in a universe", async () => {
    const c = await universeCensus(4321);
    const missing = CODEX.filter((e) => (e.chapter === "planets" || e.chapter === "colossal" || e.chapter === "stars") && !c.by[e.id]);
    expect(missing.map((m) => m.id)).toEqual([]);
  });
  test("variant rolls are deterministic and luck raises the odds", () => {
    const s = store.save;
    const L = luckOf(s, null);
    expect(rollVariant(1, "0-1-2", L, 0)).toBe(rollVariant(1, "0-1-2", L, 0));
    let base = 0, lucky = 0;
    const big = { ...L, all: 40 };
    for (let i = 0; i < 3000; i++) {
      if (rollVariant(1, `0-${i}-0`, L, 0)) base++;
      if (rollVariant(1, `0-${i}-0`, big, 0)) lucky++;
    }
    expect(base).toBeGreaterThan(50);
    expect(base).toBeLessThan(400);
    expect(lucky).toBeGreaterThan(base * 4);
  });
  test("the forge turns 5 normal copies into a silver, and shards make it shiny", () => {
    const s = store.save;
    const cid = VARIANT_ENTRIES[0].id;
    s.found[cid] = 1;
    s.stardust = 5000;
    addCopy(s, cid, 0, 7);
    expect(forge(cid, 0, 1)).toBe(1);
    expect(s.inv[cid][0]).toBe(2);
    expect(s.inv[cid][1]).toBe(1);
    expect(s.vars[cid] & 2).toBe(2);
    expect(forge(cid, 0, 1)).toBe(0);
    s.items.shard = 10;
    expect(infuse(cid, 1)).toBe(true);
    expect(s.inv[cid][5]).toBe(1);
    expect(s.vars[cid] & (1 << 5)).toBeTruthy();
  });
  test("caches give loot, rank-ups pay out and dailies claim once", () => {
    const s = store.save;
    s.items.c_basic = 1;
    const loot = openCrate("c_basic")!;
    expect(loot.length).toBeGreaterThanOrEqual(4); // 3 rewards + a seed (sometimes fertiliser or a frame)
    expect(s.items.c_basic).toBeUndefined();
    const d0 = s.stardust;
    addXp(s, 5000);
    expect(rankOf(s.xp).rank).toBeGreaterThan(5);
    expect(s.rankPaid).toBe(rankOf(s.xp).rank);
    expect(s.stardust).toBeGreaterThan(d0);
    expect(claimDaily()).toBe(true);
    expect(claimDaily()).toBe(false);
    expect(s.daily.streak).toBe(1);
  });
  test("sets can be claimed once complete", () => {
    const s = store.save;
    const set = SETS.find((x) => x.id === "grave")!;
    for (const st of ["WD", "NS", "PSR", "MAG", "BH"]) s.found[`star.${st}`] = 1;
    expect(claimSet("grave")).toBe(true);
    expect(claimSet("grave")).toBe(false);
    expect(s.stardust).toBeGreaterThanOrEqual(set.reward.dust);
  });
  test("expeditions come home with planets to reveal, and the autopilot charts systems", () => {
    const s = store.save;
    s.xp = 2000;
    expect(startExpedition(0, 0)).toBeNull();
    s.expeditions[0].end = Date.now() - 1;
    expect(claimExpedition(s.expeditions[0].id)).toBe(true);
    expect(s.pending?.mode).toBe(4);
    expect(s.pending!.finds.length).toBeGreaterThan(0);
    expect(s.pending!.finds.length).toBeLessThanOrEqual(EXPEDITIONS[0].finds);
    commitPending();
    expect(s.counters.expeditions).toBe(1);
    expect(codexCount(s)).toBeGreaterThan(0);
    s.up.autopilot = 1;
    const r = autopilotStep();
    expect(r).not.toBeNull();
    expect(Object.keys(s.scanned).length).toBe(1);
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
    expect(m.counters.vfinds.length).toBe(8);
    expect(m.inv).toEqual({});
  });
  test("v1 saves move to morph codex ids and prismatics become rainbow", () => {
    const seed = 99;
    const sys = getSystems(seed, getGalaxies(seed)[0]).find((x) => getPlanets(seed, x).length > 0)!;
    const p = getPlanets(seed, sys)[0];
    const oldId = `${p.archetype}.${p.subtype}`;
    const v1 = {
      v: 1, seed, found: { [oldId]: 2, [`star.${sys.star}`]: 1 },
      specimens: { [oldId]: { pid: p.id, grade: 50, traits: [], tier: 0, at: 1, prismatic: true } },
      prismatic: { [oldId]: p.id },
      log: { finds: [[1, p.id, oldId, 0, 50, 0, 10, 0, 50, 1]], scans: [], dust: [] },
    };
    const m = migrate(v1);
    expect(m.v).toBe(3);
    expect(m.col.sbag["0:0:0"]).toBeGreaterThan(0);
    expect(m.found[p.codexId]).toBeGreaterThan(0);
    expect(m.found[oldId]).toBeUndefined();
    expect(m.specimens[p.codexId].v).toBe(0);
    expect(m.pv[p.id]).toBe(3);
    expect(m.vars[p.codexId] & 8).toBe(8);
    expect(m.log.finds[0][2]).toBe(p.codexId);
  });
});

describe("seeds, minis, museum and mutations", () => {
  it("20x catalogues: 1,000 mutations, 1,000 seeds, 1,000,000 minis", async () => {
    const g = await import("./gen/collect");
    const { STRAINS, VARIANT_ENTRIES } = await import("./gen/catalog");
    expect(g.MUTATIONS.length).toBe(1000);
    expect(g.MUTATIONS[0].name).toBe("Molten");
    expect(g.SEEDS.length).toBe(1000);
    expect(g.SEEDS.filter((s) => s.rarity === 6).length).toBe(60);
    expect(g.MINI_TOTAL).toBe(1000000);
    expect(g.miniTier(48, 5)).toBe(6);
    expect(g.miniBand(0, 5)[1]).toBe(1000);
    expect(g.miniPlanet(3, 10).id).toBe("mini-3-10");
    expect(g.HYBRIDS.length).toBe(3060);
    expect(g.MOON_TYPES.length).toBe(520);
    expect(g.CREATURES.length).toBe(880);
    expect(g.MINERALS.length).toBe(640);
    expect(g.RING_STYLES.length).toBe(240);
    expect(g.MYTHS.length).toBe(240);
    expect(g.SEASONAL.length).toBe(240);
    expect(g.LORE.length).toBe(760);
    expect(g.FRAMES.length).toBe(160);
    expect(g.COLLECTORS.length).toBe(120);
    expect(g.CON_COUNT).toBe(600);
    expect(STRAINS.length).toBe(20);
    expect(new Set(g.MUTATIONS.map((m) => m.name)).size).toBe(1000);
    expect(new Set(g.SEEDS.map((m) => m.name)).size).toBe(1000);
    expect(VARIANT_ENTRIES.length * STRAINS.length).toBe(14660);
    const c = await import("./game/collect");
    expect(c.BADGES.length).toBe(800);
    expect(c.PLANET_COMBOS_PER).toBe(20 * 8 * 1001);
  });
  it("combos are recorded and decoded", async () => {
    const c = await import("./game/collect");
    const col = c.newCollect();
    expect(c.addCombo(col, "p:x", c.planetCombo(3, 5, 777))).toBe(true);
    expect(c.addCombo(col, "p:x", c.planetCombo(3, 5, 777))).toBe(false);
    c.addCombo(col, "p:x", c.planetCombo(0, 0, 0));
    expect(col.combos["p:x"]).toEqual([0, c.planetCombo(3, 5, 777)]);
    expect(c.decodePlanet(c.planetCombo(19, 7, 1000))).toEqual({ strain: 19, v: 7, mut: 1000 });
    expect(c.hasCombo(col, "p:x", c.planetCombo(3, 5, 777))).toBe(true);
  });
  it("plant, grow, harvest and show in the museum", async () => {
    const { store, newSave } = await import("./game/store");
    const c = await import("./game/collect");
    store.save = newSave(0, "T", 4242);
    const s = store.save;
    expect(c.plant(0, "0:0:0")).toBeNull();
    expect(c.harvest(0)).toBeNull(); // not grown yet
    s.col.plots[0]!.end = Date.now() - 1;
    const h = c.harvest(0)!;
    expect(h.isNew).toBe(true);
    expect(c.hasMini(s.col, 0, h.idx)).toBe(true);
    expect(c.miniCount(s.col)).toBe(1);
    expect(s.col.combos[`m:0-${h.idx}`]?.length).toBe(1);
    // a gold mutated seed passes both on
    c.giveSeed(s, 5, 12, 1, 2);
    expect(c.plant(1, "5:2:12")).toBeNull();
    s.col.plots[1]!.end = Date.now() - 1;
    const h2 = c.harvest(1)!;
    expect(h2.mut).toBe(12);
    expect(h2.v & 3).toBeGreaterThanOrEqual(2);
    expect(c.placeInMuseum(0, `mini:0-${h.idx}`)).toBeNull();
    expect(c.museumRate(s)).toBeGreaterThan(0);
    expect(s.col.miniInv[`0-${h.idx}`]).toBe(0);
    expect(c.placeInMuseum(20, `mini:0-${h.idx}`)).toMatch(/collection level/);
    s.col.museumLast = Date.now() - 3600000;
    expect(c.collectMuseum()).toBeGreaterThan(0);
  });
});

describe("potions", () => {
  test("brew, drink, stack and wear off", async () => {
    const { ensurePot, pm, recipe, tickPotions, learn } = await import("./game/potions");
    const { brew, drink } = await import("./game/potionActions");
    store.save = newSave(7);
    const s = store.save;
    const p = ensurePot(s);
    expect(brew("gold", 0)).toBe(0);
    learn(s, "gold");
    const r = recipe("gold", 0);
    for (const [k, n] of Object.entries(r.ings)) p.mats[k as "crystal"] = n! * 2;
    s.stardust = r.dust * 2;
    expect(brew("gold", 0, 5)).toBe(2);
    expect(p.inv["gold:0"]).toBe(2);
    const before = luckOf(s, null).m[2];
    expect(drink("gold", 0)).toBe(true);
    expect(pm(s, "gold")).toBe(1.5);
    expect(luckOf(s, null).m[2]).toBeCloseTo(before * 1.5);
    drink("gold", 0);
    expect(p.active.gold!.left).toBe(20 * 60000);
    expect(tickPotions(s, 19 * 60000)).toEqual([]);
    expect(tickPotions(s, 2 * 60000)).toEqual(["gold"]);
    expect(pm(s, "gold")).toBe(1);
  });
  test("elixir multiplies every other potion", async () => {
    const { ensurePot, pm } = await import("./game/potions");
    store.save = newSave(8);
    const p = ensurePot(store.save);
    p.active.shiny = { str: 1, m: 2, left: 1000 };
    p.active.elixir = { str: 2, m: 2, left: 1000 };
    expect(pm(store.save, "shiny")).toBe(4);
    expect(pm(store.save, "mutation")).toBe(2);
  });
  test("experiments find recipes, requests pay out, extras sell", async () => {
    const P = await import("./game/potions");
    const A = await import("./game/potionActions");
    const { dayKey } = await import("./game/economy");
    store.save = newSave(9);
    const s = store.save;
    const p = P.ensurePot(s);
    expect(P.knownRecipes(s)).toEqual(["silver", "mutation", "seeds"]);
    p.mats = { moondust: 5, biogel: 5, crystal: 5, ringice: 5, husk: 5 };
    s.stardust = 1000;
    expect(A.canExperiment("moondust", "crystal")).toMatch(/already know/);
    const miss = A.experiment("moondust", "husk"); // seeds: known, so blocked
    expect(miss).toBeNull();
    const hit = A.experiment("crystal", "ringice");
    expect(hit?.kind).toBe("learned");
    expect(P.isKnown(s, "gold")).toBe(true);
    expect(p.inv["gold:0"]).toBe(1);
    expect(A.canExperiment("crystal", "ringice")).toMatch(/already know/);
    // requests: deterministic per day, progress and claim
    const req = P.labRequests(s, dayKey());
    expect(req.items).toHaveLength(3);
    for (const r of req.items) r.progress = r.target;
    const before = s.stardust;
    for (const r of req.items) expect(A.claimLab(r.id)).toBe(true);
    expect(s.stardust).toBeGreaterThan(before);
    expect(req.bonus).toBe(true);
    // favourites
    A.toggleFav("gold");
    expect(A.drinkFavourites()).toBe(1);
    expect(p.active.gold).toBeTruthy();
    // sell extras: plain seeds beyond 5
    s.col.sbag = { "0:0:0": 9, "1:1:0": 9 };
    p.mats.moondust = 150;
    const pv = A.extrasPreview(s);
    expect(pv.seeds).toBe(4);
    expect(pv.mats).toBe(51);
    const d0 = s.stardust;
    A.sellExtras({ seeds: true, mats: true, copies: false });
    expect(s.col.sbag["0:0:0"]).toBe(5);
    expect(s.col.sbag["1:1:0"]).toBe(9);
    expect(p.mats.moondust).toBe(99);
    expect(s.stardust).toBe(d0 + pv.seedDust + pv.matDust);
    // low-potion warning fires once
    p.active.gold!.left = 30000;
    expect(P.lowPotions(s)).toEqual(["gold"]);
    expect(P.lowPotions(s)).toEqual([]);
  });
});

describe("multiverse content", () => {
  test("every universe has a full, unique set of names", async () => {
    const R = await import("./gen/realms");
    const { MUT_BASE_COUNT, SEED_BASE_COUNT } = await import("./gen/collect");
    const { ARCHETYPES, MORPHS } = await import("./gen/catalog");
    for (const r of [1, 2, 3]) {
      expect(R.MUT_NAMES[r]).toHaveLength(MUT_BASE_COUNT);
      expect(R.SEED_NAMES[r]).toHaveLength(SEED_BASE_COUNT);
      expect(R.MUT_MOD_NAMES[r]).toHaveLength(19);
      expect(R.SEED_MOD_NAMES[r]).toHaveLength(19);
      expect(R.MORPH_NAMES[r]).toHaveLength(MORPHS.length);
      expect(R.ARCH_NAMES[r]).toHaveLength(ARCHETYPES.length);
      R.ARCH_NAMES[r].forEach((row, i) => expect(row.length - 2).toBe(ARCHETYPES[i].subtypes.length));
      expect(new Set(R.MUT_NAMES[r].map((x) => x[0])).size).toBe(MUT_BASE_COUNT);
      expect(new Set(R.SEED_NAMES[r].map((x) => x[0])).size).toBe(SEED_BASE_COUNT);
    }
  });
});

describe("multiverse saves", () => {
  test("universes keep their own progress and share the wallet", async () => {
    const M = await import("./game/multiverse");
    store.save = newSave(4);
    const s = store.save;
    s.found = { "terran.garden.pristine": 1 };
    s.stardust = 1234;
    const prime = s.seed;
    expect(M.realmLock(s, 1)).toMatch(/Rank 15/);
    expect(M.realmLock(s, 2)).toMatch(/Verdant first/);
    s.xp = 1e9;
    expect(M.realmLock(s, 1)).toBeNull();
    M.swapRealm(s, 1);
    expect(s.realm).toBe(1);
    expect(s.found).toEqual({});
    expect(s.seed).not.toBe(prime);
    expect(s.stardust).toBe(1234);
    expect(M.realmSummary(s, 0).codex).toBe(1);
    expect(M.realmLock(s, 2)).toBeNull();
    M.swapRealm(s, 0);
    expect(s.seed).toBe(prime);
    expect(s.found["terran.garden.pristine"]).toBe(1);
    expect(M.realmSummary(s, 1).visited).toBe(true);
    expect(M.MV_GOALS.find((g) => g.id === "visit1")!.progress(s, M.allSummaries(s))).toBe(1);
    expect(M.claimMv("visit1")).toBe(true);
    expect(M.claimMv("visit1")).toBe(false);
  });
  test("companions boost through the potion multiplier", async () => {
    const { pm, ensurePot } = await import("./game/potions");
    const M = await import("./game/multiverse");
    store.save = newSave(5);
    const s = store.save;
    ensurePot(s);
    M.ensureMv(s).pets[2] = 1; // Comet Kit: shiny, rare
    expect(pm(s, "shiny")).toBe(1);
    M.setPet(2);
    expect(pm(s, "shiny")).toBeCloseTo(1.2);
    expect(pm(s, "gold")).toBe(1);
  });
});

describe("endless frontier", () => {
  test("charting most of a galaxy opens another wave of systems, forever", async () => {
    const U = await import("./gen/universe");
    const S = await import("./game/store");
    store.save = newSave(6, "x", 777);
    const s = store.save;
    const g = U.getGalaxies(s.seed)[0];
    const base = g.baseCount;
    const first = U.getSystems(s.seed, g).slice(0, 5).map((x) => x.name);
    for (let i = 0; i < Math.ceil(base * U.FRONTIER_AT); i++) s.scanned[`0-${i}`] = { at: 0, best: 0, seen: {} } as never;
    expect(S.expandFrontier(s, 0)).toBe(U.frontierStep(g));
    expect(g.systemCount).toBe(base + U.frontierStep(g));
    const sys = U.getSystems(s.seed, g);
    expect(sys).toHaveLength(g.systemCount);
    expect(sys.slice(0, 5).map((x) => x.name)).toEqual(first);
    expect(U.getPlanets(s.seed, sys[sys.length - 1]).length).toBeGreaterThan(0);
    expect(S.expandFrontier(s, 0)).toBe(0);
    U.applyFrontier(s.seed, {});
    expect(g.systemCount).toBe(base);
  });
});
