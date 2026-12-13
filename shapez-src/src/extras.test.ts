import { describe, it, expect } from "vitest";
import { readBlueprint, pasteCost, buildingName } from "./blueprint";
import { album, currentEvent } from "./album";
import { rarityOf, mastery } from "./collection";

describe("blueprints", () => {
  it("reads a gzip+base64 blueprint and counts buildings", async () => {
    const info = await readBlueprint("SHAPEZ2-1-H4sIAAAAAAAAA5XLuwoCMRBG4Xf5sUxhYpdyvYCdqCyKWAxulGCIMk4QCXl3MSrYbGFzqvNltLBaG6PQLGAzBvK4Olg0yYfOxxMUplHYuxvsLmMDO1TY1i5r16/ZBZm4I6Ugswvfibt5FMeRQkvsKQqKqlZ/7V/K/KpxEnH8cT1g9F5XQodz/7sv5QkWnnnp/wAAAA==$");
    expect(info?.total).toBe(4);
    expect(info?.buildings.Belt).toBe(2);
    expect(info?.buildings.Cutter).toBe(1);
  });
  it("rejects junk", async () => { expect(await readBlueprint("hello")).toBeNull(); });
  it("uses the wiki paste cost formula", () => {
    expect(pasteCost(1)).toBe(0);
    expect(pasteCost(2)).toBe(1);
    expect(pasteCost(101)).toBe(Math.ceil(Math.pow(100, 1.3)));
    expect(pasteCost(101, 0)).toBe(0);
  });
  it("names buildings", () => { expect(buildingName("StackerDefaultInternalVariant")).toBe("Stacker"); });
});

describe("album and events", () => {
  const card = (code: string) => ({ code, count: 10, rarity: rarityOf(code), name: code, firstSeen: Date.now(), no: 1, mastery: mastery(10, rarityOf(code)) });
  it("puts cards in the right sets", () => {
    const a = album([card("SySySySy"), card("CrCgCbCy"), card("crcrcrcr")]);
    expect(a.find(x => x.set.id === "stars")!.members.length).toBe(1);
    expect(a.find(x => x.set.id === "rainbow")!.members.length).toBe(1);
    expect(a.find(x => x.set.id === "crystal")!.members.length).toBe(1);
  });
  it("has an event every month", () => {
    for (let m = 0; m < 12; m++) expect(currentEvent(new Date(2026, m, 15).getTime()).name).toBeTruthy();
  });
});

import { optimise, lineWeight } from "./shape/solver";
describe("recipe optimiser", () => {
  for (const code of ["Cu------", "RrRr----:--CbCb--", "CrRgSbWy", "SrSgSbSy:RuRuRuRu", "Cu--Cu--:Cr--Cr--"]) {
    it(`never worse than the standard line for ${code}`, () => {
      const { best, standard } = optimise(code, 4);
      expect(best.ok).toBe(true);
      expect(best.verified).toBe(true);
      expect(lineWeight(best)).toBeLessThanOrEqual(lineWeight(standard) + 1e-9);
    });
  }
});

import { rateDrops } from "./alerts";
describe("rate alerts", () => {
  it("flags a goal line that slowed down by more than half", () => {
    const mk = (t: number, p: number) => ({ id: "s" + t, t: t * 6e4, source: "manual" as const, scenario: "regular" as const, lines: { "fluids-painting": { level: 20, progress: p } }, shapeCounts: {} });
    const s = { scenario: "regular", ros: {}, snapshots: [mk(0, 0), mk(10, 1000), mk(20, 1200)] } as unknown as Parameters<typeof rateDrops>[0];
    const d = rateDrops(s);
    expect(d.length).toBe(1);
    expect(Math.round(d[0].drop * 100)).toBe(80);
  });
  it("ignores goal lines a save only carried forward", () => {
    const mk = (t: number, p: number, carried?: string[]) => ({ id: "s" + t, t: t * 6e4, source: "save" as const, scenario: "regular" as const, lines: { "fluids-painting": { level: 20, progress: p } }, shapeCounts: {}, carried });
    const s = { scenario: "regular", ros: {}, snapshots: [mk(0, 0), mk(10, 1000), mk(20, 2000), mk(30, 2000, ["fluids-painting"])] } as unknown as Parameters<typeof rateDrops>[0];
    expect(rateDrops(s)).toEqual([]);
  });
});

import { autoImport, undoImport } from "./live";
import { getState, setState } from "./store";
describe("one-step save import", () => {
  it("adds a snapshot, reports what it found, and can be undone", () => {
    setState(x => ({ ...x, snapshots: [] }));
    const parsed = { name: "Mine.spz2", files: [], interesting: [], numbers: [], shapeHits: [{ code: "CuCuCuCu", path: "x", numbers: {} }], operatorLevel: 12 } as unknown as Parameters<typeof autoImport>[0];
    const sum = autoImport(parsed);
    expect(sum.operatorLevel).toBe(12);
    expect(sum.shapesSeen).toBe(1);
    expect(getState().snapshots.at(-1)?.carried?.length).toBeGreaterThan(0);
    undoImport(sum.snapshotId);
    expect(getState().snapshots.find(x => x.id === sum.snapshotId)).toBeUndefined();
  });
});
