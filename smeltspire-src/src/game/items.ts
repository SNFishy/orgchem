// The item catalogue. Every name, number and look here is original to Smeltspire.
export type Kind = "dropper" | "conveyor" | "upgrader" | "furnace";
export type Source = "shop" | "reborn" | "evolved" | "crate" | "craft" | "prestige" | "ascend" | "reinc";
export type Tag = "heat" | "frost" | "charge" | "polish";
export type Shape = "spout" | "drill" | "pump" | "belt" | "arch" | "ring" | "lamp" | "press" | "prism" | "kiln" | "crucible" | "pit";

export interface ItemDef {
  id: string; name: string; kind: Kind; source: Source; rarity: number; w: number; h: number;
  desc: string; color: string; accent: string; shape: Shape;
  /** which resets it survives: 0 none, 1 Rebirth, 2 + Prestige, 3 + Ascension, 4 everything */
  proof: 0 | 1 | 2 | 3 | 4;
  cost?: number;          // shop price in cash (before the mode's price ×)
  pp?: number;            // prestige-shop price in Prestige Points
  shards?: number;        // ascension-shop price in Ascension Shards
  karma?: number;         // reincarnation-shop price in Karma
  lifeReq?: number;       // rebirth pool: lowest life it can drop at; shop: life needed to buy it
  weight?: number;        // rebirth pool weight
  crate?: number;         // crate tier it comes from
  // behaviour
  drop?: { value: number; every: number; ore: string };
  speed?: number;         // tiles per second along the item's facing (conveyors and upgraders)
  mult?: number;          // upgrader: × ore value (once per ore per upgrader type)
  tagGive?: Tag;          // upgrader: adds this tag to the ore
  tagNeed?: Tag;          // upgrader: bonus only if the ore has this tag (the tag is used up)
  tagBonus?: number;      // × applied on top when the needed tag is present
  rewind?: boolean;       // upgrader: forgets which upgraders the ore has been through (once per ore)
  sell?: number;          // furnace: × on the ore's value when sold
  minUps?: number;        // furnace: only pays for ore with at least this many upgrades (else ×0.1)
}

export const RARITY = [
  { name: "Common", color: "#a7b0bd" }, { name: "Uncommon", color: "#6fdc8c" }, { name: "Rare", color: "#4da8ff" },
  { name: "Epic", color: "#b07cff" }, { name: "Exotic", color: "#ff7ab6" }, { name: "Mythic", color: "#ffd166" },
  { name: "Celestial", color: "#7ff6ff" }, { name: "Primordial", color: "#ff8a3d" }, { name: "Eternal", color: "#ff4d6d" },
  { name: "Singular", color: "#ffffff" },
];
export const SOURCE_NAME: Record<Source, string> = {
  shop: "Shop", reborn: "Rebirth reward", evolved: "Tempered", crate: "Supply pod", craft: "Foundry", prestige: "Prestige shop", ascend: "Ascension shop", reinc: "Reincarnation shop",
};
export const PROOF_NAME = ["Lost on Rebirth", "Survives Rebirth", "Survives Prestige", "Survives Ascension", "Permanent"];
export const TAG_COLOR: Record<Tag, string> = { heat: "#ff6b35", frost: "#7fd8ff", charge: "#ffe066", polish: "#e0c3ff" };

const ITEMS: ItemDef[] = [];
const add = (d: ItemDef) => { ITEMS.push(d); return d; };
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const hue = (h: number, s = 70, l = 55) => `hsl(${((h % 360) + 360) % 360}, ${s}%, ${l}%)`;

// ---------- shop ----------
add({ id: "basic-belt", name: "Basic Belt", kind: "conveyor", source: "shop", rarity: 0, w: 1, h: 1, cost: 0, speed: 2, proof: 4, shape: "belt", color: "#3a4150", accent: "#8a93a6", desc: "Free and unlimited. Carries ore forward." });
add({ id: "quick-belt", name: "Quick Belt", kind: "conveyor", source: "shop", rarity: 0, w: 1, h: 1, cost: 250, speed: 3.5, proof: 0, shape: "belt", color: "#2f4a5c", accent: "#5fc4ff", desc: "A faster belt. Less ore piles up in transit." });
add({ id: "express-belt", name: "Express Belt", kind: "conveyor", source: "shop", rarity: 1, w: 1, h: 1, cost: 2e6, speed: 6, proof: 0, shape: "belt", color: "#4a2f5c", accent: "#d38bff", desc: "Very fast belt." });

const SHOP_DROPPERS = ["Rusty Spout", "Copper Drip", "Pebble Hopper", "Tin Funnel", "Slag Chute", "Bronze Drill", "Iron Auger", "Cobalt Bore", "Silver Siphon", "Quartz Spigot",
  "Garnet Geyser", "Jade Spring", "Titan Excavator", "Sapphire Shaft", "Ruby Vent", "Platinum Pump", "Obsidian Maw", "Aurora Well", "Nebula Driller", "Starfall Hopper"];
SHOP_DROPPERS.forEach((name, k) => add({
  id: slug(name), name, kind: "dropper", source: "shop", rarity: Math.min(4, Math.floor(k / 4)), w: 1, h: 1, proof: k === 0 ? 4 : 0,
  cost: k === 0 ? 5 : Math.round(15 * Math.pow(6, k)), lifeReq: Math.round(6 * Math.pow(Math.max(0, k - 1), 1.5)), drop: { value: Math.pow(5, k), every: 1.6 - Math.min(0.6, k * 0.03), ore: hue(20 + k * 17, 75, 58) },
  shape: (["spout", "drill", "pump"] as Shape[])[k % 3], color: hue(20 + k * 17, 30, 32), accent: hue(20 + k * 17, 75, 60),
  desc: `Drops ore worth ${Math.pow(5, k) < 1000 ? +Math.pow(5, k).toPrecision(3) : Math.pow(5, k).toExponential(2)} every ${(1.6 - Math.min(0.6, k * 0.03)).toFixed(2)}s.` + (k === 0 ? " Permanent." : ""),
}));

const SHOP_UPS: [string, Partial<ItemDef>][] = [
  ["Rinse Rail", {}], ["Sift Screen", {}], ["Heat Lamp", { tagGive: "heat" }], ["Frost Mister", { tagGive: "frost" }], ["Polishing Belt", { tagGive: "polish" }],
  ["Flux Bath", {}], ["Spark Arch", { tagGive: "charge" }], ["Quench Basin", { tagNeed: "heat", tagBonus: 2.5 }], ["Hammer Press", {}], ["Etching Laser", { tagNeed: "polish", tagBonus: 2 }],
  ["Gilding Spray", {}], ["Thaw Chamber", { tagNeed: "frost", tagBonus: 2.5 }], ["Pressure Vise", {}], ["Crystal Lattice", {}], ["Capacitor Gate", { tagNeed: "charge", tagBonus: 3 }],
  ["Plasma Ring", {}], ["Prism Gate", {}], ["Rewind Coil", { rewind: true }], ["Void Lens", {}], ["Starlight Loom", {}],
];
SHOP_UPS.forEach(([name, extra], k) => {
  const mult = extra.rewind ? 1 : +(1.3 + 0.13 * k).toFixed(2);
  const shape: Shape = extra.tagGive ? "lamp" : extra.tagNeed ? "ring" : extra.rewind ? "prism" : (["arch", "press", "ring", "prism"] as Shape[])[k % 4];
  add({
    id: slug(name), name, kind: "upgrader", source: "shop", rarity: Math.min(4, Math.floor(k / 4)), w: 1, h: 1, proof: 0, speed: 2,
    cost: Math.round(40 * Math.pow(6.5, k)), lifeReq: Math.round(6 * Math.pow(Math.max(0, k - 1), 1.5)), mult, ...extra, shape, color: hue(180 + k * 23, 30, 30), accent: hue(180 + k * 23, 80, 62),
    desc: extra.rewind ? "Makes the ore forget which upgraders it has been through, once per ore. Loop it back for a second pass." : `×${mult} ore value.` +
      (extra.tagGive ? ` Tags the ore with ${extra.tagGive}.` : "") + (extra.tagNeed ? ` ×${extra.tagBonus} more if the ore has ${extra.tagNeed} (uses it up).` : ""),
  });
});

const SHOP_FURN = ["Clay Pit", "Brick Kiln", "Bellows Furnace", "Blast Smelter", "Arc Furnace", "Induction Crucible", "Plasma Forge", "Star Crucible", "Fusion Hearth", "Quasar Oven"];
SHOP_FURN.forEach((name, k) => add({
  id: slug(name), name, kind: "furnace", source: "shop", rarity: Math.min(4, Math.floor(k / 2)), w: k >= 2 ? 2 : 1, h: k >= 2 ? 2 : 1, proof: k === 0 ? 4 : 0,
  cost: k === 0 ? 0 : Math.round(100 * Math.pow(25, k)), lifeReq: Math.round(15 * Math.pow(Math.max(0, k - 1), 1.5)), sell: +(1 + 0.6 * Math.pow(k, 1.25)).toFixed(2),
  shape: (["pit", "kiln", "crucible"] as Shape[])[k % 3], color: hue(10 + k * 9, 35, 26), accent: hue(10 + k * 9, 90, 58),
  desc: `Sells ore for ×${(1 + 0.6 * Math.pow(k, 1.25)).toFixed(2)} its value.` + (k === 0 ? " Free and permanent." : ""),
}));

// ---------- rebirth rewards (survive Rebirth, lost on Prestige) ----------
const RB_UPS = ["Cinderveil Gate", "Tidewash Arch", "Glimmer Loom", "Hollowbell Ring", "Mossback Sieve", "Thunderhead Coil", "Saltglass Lens", "Emberwhorl", "Frostfang Vise",
  "Lanternfly Grove", "Duskmetal Press", "Coralspire", "Sunken Bell", "Ashen Choir", "Whisperwind Loom", "Gravemoss Font", "Starwoven Net", "Brineheart", "Copperclock",
  "Vesper Engine", "Marrow Gate", "Riftglass Prism", "Quillstorm", "Honeycomb Matrix", "Basalt Hymn", "Aurora Sluice", "Moonmilk Basin", "Ironroot Cradle", "Solar Bellows",
  "Gloomcap Spire", "Phantom Loom", "Tessellate", "Driftwood Altar", "Nightjar Array", "Kelpforge", "Halcyon Arc", "Obelisk of Tides", "Wyrmscale Mill", "Cometwake",
  "Stellar Abacus", "Paradox Coil", "Event Horizon Gate"];
const RB_DROP = ["Boulderbreach", "Geode Cradle", "Lantern Mine", "Fossil Pump", "Gloomvein Drill", "Magma Siphon", "Skyshard Auger", "Tidepool Dredge", "Starcore Drill", "Abyss Bore", "Nova Wellspring", "Chrono Quarry"];
const RB_FURN = ["Hearthmaw", "Kilnheart", "Sunpit", "Cinder Throne", "Dragonbreath Oven", "Starforge Crucible", "Singularity Hearth", "Eclipse Smelter"];
const TAGS: Tag[] = ["heat", "frost", "charge", "polish"];
/** Rebirth-reward strength by the life it unlocks at. */
export const rbUpMult = (req: number) => +(1.5 * Math.pow(10, req / 450)).toPrecision(3);
export const rbDropValue = (req: number) => 50 * Math.pow(10, req / 40);
export const rbFurnSell = (req: number) => +(4 * Math.pow(10, req / 200)).toPrecision(3);
const rarityForReq = (req: number) => Math.min(8, Math.floor(Math.log2(1 + req / 6)));
RB_UPS.forEach((name, i) => {
  const req = Math.round(Math.pow(i / (RB_UPS.length - 1), 1.6) * 1000);
  const mult = rbUpMult(req);
  const t = i % 7 === 3 ? TAGS[i % 4] : undefined;
  const need = i % 9 === 5 ? TAGS[(i + 1) % 4] : undefined;
  add({
    id: slug(name), name, kind: "upgrader", source: "reborn", rarity: rarityForReq(req), w: 1, h: i % 5 === 4 ? 2 : 1, proof: 1, speed: 2.5,
    lifeReq: req, weight: 10, mult, tagGive: t, tagNeed: need, tagBonus: need ? 2 : undefined,
    shape: (["arch", "ring", "prism", "press", "lamp"] as Shape[])[i % 5], color: hue(i * 47, 35, 28), accent: hue(i * 47, 90, 64),
    desc: `×${mult} ore value.` + (t ? ` Tags ore with ${t}.` : "") + (need ? ` ×2 more with ${need}.` : ""),
  });
});
RB_DROP.forEach((name, i) => {
  const req = Math.round(Math.pow(i / (RB_DROP.length - 1), 1.5) * 1000);
  const value = rbDropValue(req);
  add({
    id: slug(name), name, kind: "dropper", source: "reborn", rarity: rarityForReq(req), w: 1, h: 1, proof: 1, lifeReq: req, weight: 6,
    drop: { value, every: 1.2, ore: hue(i * 61 + 30, 85, 62) }, shape: (["drill", "pump", "spout"] as Shape[])[i % 3], color: hue(i * 61 + 30, 35, 26), accent: hue(i * 61 + 30, 90, 62),
    desc: `Drops ore worth ${value.toExponential(2)} every 1.2s.`,
  });
});
RB_FURN.forEach((name, i) => {
  const req = Math.round(Math.pow(i / (RB_FURN.length - 1), 1.5) * 1000);
  const sell = rbFurnSell(req);
  add({
    id: slug(name), name, kind: "furnace", source: "reborn", rarity: rarityForReq(req), w: 2, h: 2, proof: 1, lifeReq: req, weight: 4, sell,
    shape: (["kiln", "crucible", "pit"] as Shape[])[i % 3], color: hue(i * 37 + 5, 40, 24), accent: hue(i * 37 + 5, 95, 60), desc: `Sells ore for ×${sell}.`,
  });
});
// Tempered versions: fuse 3 copies of a rebirth reward in the Foundry. Survive Ascension.
for (const b of ITEMS.filter((x) => x.source === "reborn")) {
  add({
    ...b, id: "tempered-" + b.id, name: "Tempered " + b.name, source: "evolved", rarity: Math.min(9, b.rarity + 1), proof: 3, lifeReq: undefined, weight: undefined,
    mult: b.mult ? +(b.mult * 1.8).toFixed(2) : undefined, sell: b.sell ? +(b.sell * 1.8).toFixed(2) : undefined,
    drop: b.drop ? { ...b.drop, value: b.drop.value * 25, every: 1 } : undefined,
    desc: "Tempered: " + (b.mult ? `×${(b.mult * 1.8).toFixed(2)} ore value.` : b.sell ? `Sells ore for ×${(b.sell * 1.8).toFixed(2)}.` : `Drops ore worth ${(b.drop!.value * 25).toExponential(2)} every 1s.`) + " Survives Ascension.",
  });
}

// ---------- supply pods (crates) ----------
export const CRATES = [
  { tier: 0, name: "Timber Pod", color: "#b0804a", every: 1 },
  { tier: 1, name: "Iron Pod", color: "#9aa7b8", every: 4 },
  { tier: 2, name: "Gilded Pod", color: "#ffcf4a", every: 15 },
  { tier: 3, name: "Prismatic Pod", color: "#7ff6ff", every: 60 },
  { tier: 4, name: "Void Pod", color: "#c56cff", every: 250 },
];
const CRATE_ITEMS: [string, number, Kind, number][] = [
  ["Scrapheap Spout", 0, "dropper", 1], ["Patchwork Arch", 0, "upgrader", 1.8], ["Tinker's Kiln", 0, "furnace", 2.5], ["Jury-Rig Ring", 0, "upgrader", 2],
  ["Rivet Drill", 1, "dropper", 1], ["Steamjet Arch", 1, "upgrader", 3], ["Boiler Pit", 1, "furnace", 5], ["Gearwheel Lens", 1, "upgrader", 3.5],
  ["Gilt Auger", 2, "dropper", 1], ["Sovereign Polisher", 2, "upgrader", 6], ["Treasury Crucible", 2, "furnace", 12], ["Coinfall Gate", 2, "upgrader", 7],
  ["Rainbow Bore", 3, "dropper", 1], ["Spectrum Loom", 3, "upgrader", 14], ["Prism Hearth", 3, "furnace", 30], ["Refraction Arch", 3, "upgrader", 16],
  ["Nullspace Drill", 4, "dropper", 1], ["Umbral Choir", 4, "upgrader", 40], ["Voidmaw Furnace", 4, "furnace", 90], ["Event Shroud", 4, "upgrader", 45],
];
CRATE_ITEMS.forEach(([name, tier, kind, p], i) => add({
  id: slug(name), name, kind, source: "crate", rarity: tier * 2 + (i % 2), w: kind === "furnace" ? 2 : 1, h: kind === "furnace" ? 2 : 1, proof: 2, crate: tier, speed: kind === "upgrader" ? 2.5 : undefined,
  mult: kind === "upgrader" ? p : undefined, sell: kind === "furnace" ? p : undefined,
  drop: kind === "dropper" ? { value: 30 * Math.pow(1000, tier + 1), every: 1.3, ore: CRATES[tier].color } : undefined,
  shape: kind === "dropper" ? "drill" : kind === "furnace" ? "crucible" : (["arch", "ring", "prism", "lamp"] as Shape[])[i % 4],
  color: "#2a2633", accent: CRATES[tier].color,
  desc: (kind === "upgrader" ? `×${p} ore value.` : kind === "furnace" ? `Sells ore for ×${p}.` : `Drops ore worth ${(30 * Math.pow(1000, tier + 1)).toExponential(1)} every 1.3s.`) + " Survives Prestige.",
}));

// ---------- prestige shop (Prestige Points; survive Prestige) ----------
const PRESTIGE_ITEMS: [string, Kind, number, number][] = [
  ["Laurel Arch", "upgrader", 4, 1], ["Gilded Spindle", "upgrader", 6, 3], ["Halo Drill", "dropper", 1e6, 5], ["Paragon Kiln", "furnace", 10, 8], ["Crown Press", "upgrader", 10, 15],
  ["Aether Funnel", "dropper", 1e12, 30], ["Mantle Loom", "upgrader", 18, 60], ["Regal Crucible", "furnace", 30, 120], ["Sovereign Lens", "upgrader", 35, 250], ["Victor's Vise", "upgrader", 60, 600],
  ["Imperial Bore", "dropper", 1e24, 1500], ["Throne Hearth", "furnace", 80, 4000],
];
PRESTIGE_ITEMS.forEach(([name, kind, p, pp], i) => add({
  id: slug(name), name, kind, source: "prestige", rarity: 3 + Math.floor(i / 3), w: kind === "furnace" ? 2 : 1, h: kind === "furnace" ? 2 : 1, proof: 2, pp, speed: kind === "upgrader" ? 3 : undefined,
  mult: kind === "upgrader" ? p : undefined, sell: kind === "furnace" ? p : undefined, drop: kind === "dropper" ? { value: p, every: 1, ore: "#ffe28a" } : undefined,
  shape: kind === "dropper" ? "spout" : kind === "furnace" ? "kiln" : (["arch", "ring", "press"] as Shape[])[i % 3], color: "#3a2f14", accent: "#ffd166",
  desc: (kind === "upgrader" ? `×${p} ore value.` : kind === "furnace" ? `Sells ore for ×${p}.` : `Drops ore worth ${p.toExponential(0)} every 1s.`) + " Survives Prestige.",
}));
// ---------- ascension shop (Ascension Shards; survive Ascension) ----------
const ASC_ITEMS: [string, Kind, number, number][] = [
  ["Seraph Coil", "upgrader", 250, 1], ["Empyrean Drill", "dropper", 1e40, 2], ["Celestine Forge", "furnace", 400, 4], ["Zenith Prism", "upgrader", 600, 8],
  ["Choir of Stars", "upgrader", 1500, 20], ["Ascendant Furnace", "furnace", 2500, 50], ["Firmament Bore", "dropper", 1e80, 120], ["Halo of Ages", "upgrader", 8000, 300],
];
ASC_ITEMS.forEach(([name, kind, p, sh], i) => add({
  id: slug(name), name, kind, source: "ascend", rarity: 6 + Math.floor(i / 3), w: kind === "furnace" ? 2 : 1, h: kind === "furnace" ? 2 : 1, proof: 3, shards: sh, speed: kind === "upgrader" ? 3.5 : undefined,
  mult: kind === "upgrader" ? p : undefined, sell: kind === "furnace" ? p : undefined, drop: kind === "dropper" ? { value: p, every: 1, ore: "#bff7ff" } : undefined,
  shape: kind === "dropper" ? "drill" : kind === "furnace" ? "crucible" : (["prism", "ring", "arch"] as Shape[])[i % 3], color: "#14303a", accent: "#7ff6ff",
  desc: (kind === "upgrader" ? `×${p} ore value.` : kind === "furnace" ? `Sells ore for ×${p}.` : `Drops ore worth ${p.toExponential(0)} every 1s.`) + " Survives Ascension.",
}));
// ---------- reincarnation shop (Karma; permanent) ----------
const REINC_ITEMS: [string, Kind, number, number][] = [
  ["Samsara Wheel", "upgrader", 1e5, 1], ["Lotus Engine", "dropper", 1e150, 3], ["Karma Crucible", "furnace", 1e5, 6], ["Rebirth Bloom", "upgrader", 1e7, 15], ["Ouroboros Gate", "upgrader", 1e9, 40],
];
REINC_ITEMS.forEach(([name, kind, p, k], i) => add({
  id: slug(name), name, kind, source: "reinc", rarity: 8 + (i >= 3 ? 1 : 0), w: kind === "furnace" ? 2 : 1, h: kind === "furnace" ? 2 : 1, proof: 4, karma: k, speed: kind === "upgrader" ? 4 : undefined,
  mult: kind === "upgrader" ? p : undefined, sell: kind === "furnace" ? p : undefined, drop: kind === "dropper" ? { value: p, every: 1, ore: "#ff9de2" } : undefined,
  shape: kind === "dropper" ? "pump" : kind === "furnace" ? "pit" : (["ring", "prism", "arch"] as Shape[])[i % 3], color: "#3a1430", accent: "#ff7ab6",
  desc: (kind === "upgrader" ? `×${p.toExponential(0)} ore value.` : kind === "furnace" ? `Sells ore for ×${p.toExponential(0)}.` : `Drops ore worth ${p.toExponential(0)} every 1s.`) + " Permanent.",
}));

// ---------- foundry recipes (crafted items survive Prestige) ----------
export interface Recipe { id: string; out: string; needs: [string, number][]; cash?: number; pp?: number }
const CRAFTED: [string, Kind, number, [string, number][], number][] = [
  ["Twinflame Kiln", "furnace", 8, [["bellows-furnace", 2], ["heat-lamp", 2]], 1e6],
  ["Copperwork Arch", "upgrader", 5, [["patchwork-arch", 1], ["hammer-press", 2]], 1e8],
  ["Tidal Drill", "dropper", 1e9, [["rivet-drill", 1], ["sapphire-shaft", 1]], 1e14],
  ["Cryoquench Ring", "upgrader", 12, [["frost-mister", 2], ["quench-basin", 2], ["frostfang-vise", 1]], 1e12],
  ["Sunforged Crucible", "furnace", 40, [["sunpit", 1], ["boiler-pit", 1]], 1e20],
  ["Auric Loom", "upgrader", 25, [["gilding-spray", 3], ["sovereign-polisher", 1]], 1e18],
  ["Stormglass Prism", "upgrader", 60, [["thunderhead-coil", 1], ["spectrum-loom", 1], ["capacitor-gate", 2]], 1e30],
  ["Leviathan Bore", "dropper", 1e30, [["tidepool-dredge", 1], ["gilt-auger", 1]], 1e40],
  ["Nebula Crucible", "furnace", 150, [["starforge-crucible", 1], ["prism-hearth", 1]], 1e60],
  ["Oblivion Loom", "upgrader", 200, [["umbral-choir", 1], ["phantom-loom", 1], ["void-lens", 3]], 1e80],
  ["Worldtree Arch", "upgrader", 500, [["ironroot-cradle", 1], ["lanternfly-grove", 1], ["mossback-sieve", 2]], 1e100],
  ["Genesis Drill", "dropper", 1e60, [["nullspace-drill", 1], ["chrono-quarry", 1]], 1e150],
];
export const RECIPES: Recipe[] = [];
CRAFTED.forEach(([name, kind, p, needs, cash], i) => {
  const d = add({
    id: slug(name), name, kind, source: "craft", rarity: 2 + Math.floor(i / 2), w: kind === "furnace" ? 2 : 1, h: kind === "furnace" ? 2 : 1, proof: 2, speed: kind === "upgrader" ? 3 : undefined,
    mult: kind === "upgrader" ? p : undefined, sell: kind === "furnace" ? p : undefined, drop: kind === "dropper" ? { value: p, every: 1, ore: hue(i * 33, 90, 70) } : undefined,
    shape: kind === "dropper" ? "drill" : kind === "furnace" ? "kiln" : (["arch", "prism", "ring"] as Shape[])[i % 3], color: "#1e2a24", accent: hue(i * 33 + 100, 80, 62),
    desc: (kind === "upgrader" ? `×${p} ore value.` : kind === "furnace" ? `Sells ore for ×${p}.` : `Drops ore worth ${p.toExponential(0)} every 1s.`) + " Crafted. Survives Prestige.",
  });
  RECIPES.push({ id: "r-" + d.id, out: d.id, needs, cash });
});
for (const t of ITEMS.filter((x) => x.source === "evolved")) RECIPES.push({ id: "r-" + t.id, out: t.id, needs: [[t.id.replace(/^tempered-/, ""), 3]], pp: 1 + Math.round((ITEMS.find((b) => b.id === t.id.replace(/^tempered-/, ""))!.lifeReq ?? 0) / 50) });

export const ALL_ITEMS = ITEMS;
export const ITEM: Record<string, ItemDef> = Object.fromEntries(ITEMS.map((d) => [d.id, d]));
export const item = (id: string) => ITEM[id];
export const SHOP = ITEMS.filter((d) => d.source === "shop");
export const REBORN_POOL = ITEMS.filter((d) => d.source === "reborn");
export const kindLabel: Record<Kind, string> = { dropper: "Dropper", conveyor: "Conveyor", upgrader: "Upgrader", furnace: "Furnace" };
