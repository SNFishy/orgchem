// The Stardust tech tree: upgrades with many levels that keep Stardust worth spending.
// Pure rules only (no store import), so defs, collect and store can all read the bonuses.
import type { SaveData } from "./types";

export type TechId = "multiscan" | "wing" | "refinery" | "school" | "prism" | "mutagen" | "hydro" | "logistics" | "coolant" | "salvage";
export interface Tech { id: TechId; name: string; icon: string; max: number; base: number; grow: number; branch: "Scanning" | "Yield" | "Luck" | "Empire"; blurb: string; per: (l: number) => string; needs?: { id: TechId; lvl: number } }

export const TECH: Tech[] = [
  { id: "multiscan", name: "Twin-beam scanner", icon: "g:dish:#7fd0ff", max: 8, base: 4000, grow: 2.2, branch: "Scanning", blurb: "Every scan you run also charts the nearest uncharted systems at the same time. No extra heat.", per: (l) => (l ? `+${l} extra system${l > 1 ? "s" : ""} on every scan` : "Scans one system at a time") },
  { id: "wing", name: "Autopilot wing", icon: "g:robot:#9fb3c8", max: 5, base: 9000, grow: 2.3, branch: "Scanning", blurb: "More drones fly with the autopilot. Each tick charts extra systems.", per: (l) => `${1 + l} system${l ? "s" : ""} per autopilot tick`, needs: { id: "multiscan", lvl: 1 } },
  { id: "coolant", name: "Cryo coolant", icon: "g:snow:#9fe8f0", max: 10, base: 2500, grow: 1.7, branch: "Empire", blurb: "Your scanner sheds heat faster, so you can scan more in a row.", per: (l) => `Heat cools ${l * 12}% faster` },
  { id: "refinery", name: "Stardust refinery", icon: "g:dust:#ffd28a", max: 25, base: 2000, grow: 1.45, branch: "Yield", blurb: "Refines more Stardust out of every scan and discovery.", per: (l) => `+${l * 6}% Stardust from scans` },
  { id: "salvage", name: "Salvage rig", icon: "g:crate:#5fd39a", max: 15, base: 2500, grow: 1.5, branch: "Yield", blurb: "Recycling spare copies pays more.", per: (l) => `+${l * 8}% Stardust from recycling` },
  { id: "school", name: "Flight school", icon: "g:badge:#ffcf4a", max: 15, base: 3000, grow: 1.55, branch: "Yield", blurb: "Your crew learns faster. More XP from everything.", per: (l) => `+${l * 5}% XP` },
  { id: "prism", name: "Prism lens", icon: "g:sparkle:#fff3a0", max: 20, base: 4000, grow: 1.5, branch: "Luck", blurb: "Bends starlight toward rare variants: Silver, Gold, Rainbow and Shiny.", per: (l) => `+${l * 5}% variant luck` },
  { id: "mutagen", name: "Mutagen field", icon: "g:dna:#7dffb5", max: 15, base: 5000, grow: 1.55, branch: "Luck", blurb: "Planets you scan are more likely to be mutated.", per: (l) => `+${l * 8}% mutation chance` },
  { id: "hydro", name: "Hydroponics", icon: "g:sprout:#b8e07a", max: 15, base: 3000, grow: 1.5, branch: "Empire", blurb: "Garden plots grow faster.", per: (l) => `Plants grow ${l * 6}% faster` },
  { id: "logistics", name: "Colony logistics", icon: "g:rocket:#ff8a5a", max: 15, base: 5000, grow: 1.5, branch: "Empire", blurb: "Outposts ship more Stardust home.", per: (l) => `+${l * 8}% outpost Stardust` },
];
export const TECH_BY_ID = Object.fromEntries(TECH.map((t) => [t.id, t])) as Record<TechId, Tech>;
export const BRANCHES = ["Scanning", "Yield", "Luck", "Empire"] as const;

type WithTech = SaveData & { tech?: Partial<Record<TechId, number>> };
export const techLvl = (s: SaveData, id: TechId) => (s as WithTech).tech?.[id] ?? 0;
export const techCost = (t: Tech, lvl: number) => Math.round(t.base * Math.pow(t.grow, lvl) / 50) * 50;
export function techState(s: SaveData, id: TechId): { lvl: number; cost: number | null; locked: string | null } {
  const t = TECH_BY_ID[id];
  const lvl = techLvl(s, id);
  const locked = t.needs && techLvl(s, t.needs.id) < t.needs.lvl ? `Needs ${TECH_BY_ID[t.needs.id].name} ${t.needs.lvl}` : null;
  return { lvl, cost: lvl >= t.max ? null : techCost(t, lvl), locked };
}
export function setTech(s: SaveData, id: TechId, lvl: number) { ((s as WithTech).tech ??= {})[id] = lvl; }

// bonuses, read by the rest of the game
export const techMultiScan = (s: SaveData) => techLvl(s, "multiscan");
export const techWing = (s: SaveData) => techLvl(s, "wing");
export const techDust = (s: SaveData) => 1 + 0.06 * techLvl(s, "refinery");
export const techRecycle = (s: SaveData) => 1 + 0.08 * techLvl(s, "salvage");
export const techXp = (s: SaveData) => 1 + 0.05 * techLvl(s, "school");
export const techLuck = (s: SaveData) => 1 + 0.05 * techLvl(s, "prism");
export const techMut = (s: SaveData) => 1 + 0.08 * techLvl(s, "mutagen");
export const techGrow = (s: SaveData) => 1 + 0.06 * techLvl(s, "hydro");
export const techOutpost = (s: SaveData) => 1 + 0.08 * techLvl(s, "logistics");
export const techCool = (s: SaveData) => 1 + 0.12 * techLvl(s, "coolant");
export const techSpent = (s: SaveData) => TECH.reduce((a, t) => { let n = 0; for (let l = 0; l < techLvl(s, t.id); l++) n += techCost(t, l); return a + n; }, 0);
