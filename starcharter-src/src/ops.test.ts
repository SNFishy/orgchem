import { describe, expect, it } from "vitest";
import {
  CREW_RARITY, OUTPOST_CAP_H, SKY, TERRA_PATHS, crewLevel, crewXpFor, outpostPending, recruitsFor, rivalScore, rivalsFor, skyEvents, wormGates, weekStart,
} from "./game/opscore";
import { ARCH_BY_ID } from "./gen/catalog";

describe("frontier operations", () => {
  it("outposts fill up and stop at the cap", () => {
    const op = { id: 1, pid: "0-0-0", arch: "terran" as const, tier: 2, lvl: 1, last: 0, built: 0, made: 0 };
    const half = outpostPending(op, 0, 6 * 3600_000);
    const full = outpostPending(op, 0, 40 * 3600_000);
    expect(half.dust).toBeGreaterThan(0);
    expect(full.hours).toBe(OUTPOST_CAP_H);
    expect(full.dust).toBe(half.dust * 2);
    expect(outpostPending(op, 0.2, 6 * 3600_000).dust).toBeGreaterThan(half.dust);
  });
  it("terraform paths use real world kinds and are unique", () => {
    const ids = new Set(TERRA_PATHS.map((p) => p.id));
    expect(ids.size).toBe(TERRA_PATHS.length);
    for (const p of TERRA_PATHS) { expect(ARCH_BY_ID[p.from]).toBeTruthy(); expect(ARCH_BY_ID[p.to]).toBeTruthy(); }
  });
  it("sky events are stable for a window and land in open galaxies", () => {
    const a = skyEvents(42, [0, 3], [100, 80, 80, 90], 1234);
    expect(skyEvents(42, [0, 3], [100, 80, 80, 90], 1234)).toEqual(a);
    expect(a.length).toBeGreaterThanOrEqual(2);
    for (const e of a) { expect([0, 3]).toContain(e.g); expect(SKY.some((d) => d.id === e.type)).toBe(true); }
  });
  it("wormhole gates get riskier with depth and a navigator helps", () => {
    const g0 = wormGates(7, 0, 0), g8 = wormGates(7, 8, 0), gn = wormGates(7, 8, 0.2);
    expect(g8[0].risk).toBeGreaterThan(g0[0].risk);
    expect(gn[2].risk).toBeLessThan(g8[2].risk);
    expect(g0[0].risk).toBeLessThan(g0[2].risk);
  });
  it("crew levels and recruits", () => {
    expect(crewLevel(0)).toBe(1);
    expect(crewLevel(crewXpFor(5))).toBe(5);
    expect(crewLevel(1e9)).toBe(10);
    const r = recruitsFor(9, "2026-12-11");
    expect(r).toHaveLength(4);
    expect(r[0].cost).toBe(CREW_RARITY[r[0].rarity].cost);
  });
  it("rivals are three distinct crews whose scores grow through the week", () => {
    const rv = rivalsFor(5, 0);
    expect(new Set(rv.map((r) => r.name)).size).toBe(3);
    const ws = weekStart(new Date(2026, 11, 9));
    expect(rivalScore(5, "w", rv[0], 0, 10, ws + 6 * 86400_000, ws)).toBeGreaterThan(rivalScore(5, "w", rv[0], 0, 10, ws + 86400_000, ws));
  });
});

import "fake-indexeddb/auto";
import { profileRow, skyKey, syncDecision } from "./net/online";
import { newSave } from "./game/store";
describe("online play", () => {
  it("builds a public profile row from a save", () => {
    const s = newSave(0, "Tester", 7);
    const r = profileRow(s, "Cap");
    expect(r.name).toBe("Cap");
    expect(r.rank).toBeGreaterThanOrEqual(1);
    expect(r.cards).toBe(0);
    expect(r.look.hull).toBe("survey");
  });
  it("shares sky event keys per window and type", () => {
    expect(skyKey("nova", 0)).toBe("0:nova");
    expect(skyKey("nova", 3 * 3600_000 + 5)).toBe("1:nova");
  });
});

describe("automatic sync between devices", () => {
  it("uploads, downloads or asks", () => {
    expect(syncDecision(null, 0, 5000, false)).toBe("push"); // nothing in the cloud yet
    expect(syncDecision(1000, 1000, 1000, false)).toBe("none"); // nothing changed anywhere
    expect(syncDecision(1000, 1000, 90_000, false)).toBe("push"); // played here
    expect(syncDecision(90_000, 1000, 1000, false)).toBe("pull"); // played on another device
    expect(syncDecision(90_000, 0, 50_000, true)).toBe("pull"); // brand new device
    expect(syncDecision(90_000, 1000, 50_000, false)).toBe("ask"); // played on both
  });
});
