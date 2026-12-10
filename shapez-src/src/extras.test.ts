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
