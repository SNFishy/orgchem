// Permanent upgrades bought with each layer's currency.
export type Currency = "pp" | "shards" | "karma";
export interface Upgrade { id: string; cur: Currency; name: string; desc: (lvl: number) => string; base: number; grow: number; max: number }
export const UPGRADES: Upgrade[] = [
  // Prestige Points (kept through Prestige, lost on Ascension unless Memory of Crowns)
  { id: "heat", cur: "pp", name: "Furnace Heat", desc: (l) => `×${Math.pow(3, l).toPrecision(3)} all income (×3 per level)`, base: 1, grow: 2, max: 400 },
  { id: "upcap", cur: "pp", name: "Ore Endurance", desc: (l) => `+${l} upgrade limit per ore`, base: 2, grow: 3, max: 20 },
  { id: "grid", cur: "pp", name: "Floor Space", desc: (l) => `+${l} tiles of base width and height`, base: 3, grow: 4, max: 8 },
  { id: "start", cur: "pp", name: "Seed Money", desc: (l) => `Start every life with ×${Math.pow(10, l * 0.5).toPrecision(3)} more cash`, base: 1, grow: 2, max: 14 },
  { id: "momentum", cur: "pp", name: "Momentum", desc: (l) => `+${l} extra lives per rebirth`, base: 4, grow: 2.6, max: 25 },
  { id: "luck", cur: "pp", name: "Lucky Smelter", desc: (l) => `+${l * 15}% luck on rebirth rewards`, base: 2, grow: 2, max: 30 },
  { id: "bounty", cur: "pp", name: "Bounty", desc: (l) => `+${l} reward rolls per rebirth`, base: 6, grow: 4, max: 6 },
  { id: "night", cur: "pp", name: "Night Shift", desc: (l) => `Offline: ${25 + l * 7.5}% of your rate for up to ${2 + l}h`, base: 2, grow: 2, max: 10 },
  { id: "head", cur: "pp", name: "Head Start", desc: (l) => `Begin each Prestige at life ${Math.min(900, l * 30)}`, base: 3, grow: 1.8, max: 30 },
  { id: "pods", cur: "pp", name: "Pod Beacon", desc: (l) => `Supply pods land ${l * 20}% more often`, base: 2, grow: 2, max: 10 },
  { id: "orecap", cur: "pp", name: "Bigger Floor", desc: (l) => `+${l * 100} ore on the floor at once`, base: 2, grow: 2, max: 10 },
  // Ascension Shards (kept through Ascension)
  { id: "a-income", cur: "shards", name: "Celestial Furnaces", desc: (l) => `×1e${l * 4} all income`, base: 1, grow: 2, max: 200 },
  { id: "a-pp", cur: "shards", name: "Crowned Points", desc: (l) => `×${Math.pow(2, l)} Prestige Points`, base: 2, grow: 2.5, max: 40 },
  { id: "a-keep", cur: "shards", name: "Heirlooms", desc: () => "Keep rebirth rewards when you Prestige", base: 5, grow: 1, max: 1 },
  { id: "a-memory", cur: "shards", name: "Memory of Crowns", desc: (l) => `Keep ${l * 10}% of Prestige upgrade levels on Ascension`, base: 3, grow: 2, max: 10 },
  { id: "a-head", cur: "shards", name: "Royal Lineage", desc: (l) => `Begin each Ascension with ${l * 25} prestiges`, base: 2, grow: 2, max: 30 },
  { id: "a-auto", cur: "shards", name: "Autoprestige", desc: () => "Prestige automatically (set the target in the Rebirth tab)", base: 3, grow: 1, max: 1 },
  { id: "a-thin", cur: "shards", name: "Thinner Walls", desc: (l) => `Rebirth prices climb ${l * 2}% slower per life`, base: 4, grow: 3, max: 10 },
  // Karma (permanent)
  { id: "k-income", cur: "karma", name: "Enlightened Hearth", desc: (l) => `×1e${l * 12} all income`, base: 1, grow: 2, max: 100 },
  { id: "k-shards", cur: "karma", name: "Shard Bloom", desc: (l) => `×${Math.pow(2, l)} Ascension Shards`, base: 2, grow: 2.5, max: 30 },
  { id: "k-keep", cur: "karma", name: "Eternal Memory", desc: () => "Keep Ascension upgrades when you Reincarnate", base: 10, grow: 1, max: 1 },
  { id: "k-auto", cur: "karma", name: "Autoascend", desc: () => "Ascend automatically", base: 5, grow: 1, max: 1 },
];
export const UPG: Record<string, Upgrade> = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));
export const upgCost = (u: Upgrade, lvl: number) => Math.ceil(u.base * Math.pow(u.grow, lvl));
export const CUR_NAME: Record<Currency, string> = { pp: "Prestige Points", shards: "Ascension Shards", karma: "Karma" };
export const CUR_SHORT: Record<Currency, string> = { pp: "PP", shards: "AS", karma: "Karma" };
