// Upgrades, galaxy unlock rules, contracts and achievements.
import { Rng, hash32 } from "../gen/rng";
import { ARCHETYPES, CODEX, STARS, TIERS, type ArchetypeId, type StarClassId, type TraitId } from "../gen/catalog";

export type UpId = "scanner" | "lens" | "deep" | "warp" | "telescope" | "probes" | "cargo" | "luck" | "autopilot";
export interface Upgrade {
  id: UpId;
  name: string;
  icon: string;
  costs: number[];
  blurb: string;
  levelText: (lvl: number) => string;
}
export const UPGRADES: Upgrade[] = [
  { id: "scanner", name: "Scanner array", icon: "g:dish:#7fd0ff", costs: [100, 250, 600, 1200, 2200, 3800, 6000, 9500], blurb: "Picks up fainter planets. Rare worlds give off the faintest signals.", levelText: (l) => `Detects signals down to ${Math.round((0.5 + 0.07 * l) * 100)}% faintness` },
  { id: "lens", name: "Resolution lens", icon: "g:telescope:#b9a6ff", costs: [80, 220, 500, 1000, 1900, 3400], blurb: "Sharper readings raise every planet's specimen grade.", levelText: (l) => `+${(l * 2.6).toFixed(1)} grade on every scan` },
  { id: "deep", name: "Deep-field sensor", icon: "g:satellite:#9ad0ff", costs: [150, 450, 1000, 2000, 3800], blurb: "Detects traits. Anomalies cannot be detected at all until level 1.", levelText: (l) => (l === 0 ? "Common traits only, no anomalies" : `Trait sensitivity ${Math.round((0.3 + 0.14 * l) * 100)}%, anomalies on`) },
  { id: "warp", name: "Warp drive", icon: "g:warp:#7fa8ff", costs: [200, 600, 1400, 2800, 5000, 8500], blurb: "Each level reaches one tier further along the warp routes.", levelText: (l) => `Reaches tier ${l} galaxies` },
  { id: "telescope", name: "Long-range telescope", icon: "g:search:#d9f2ff", costs: [120, 400, 1100, 2500], blurb: "Read a system before you scan it.", levelText: (l) => ["Nothing before scanning", "Shows planet count", "Shows best rarity", "Flags new Codex entries", "Marks rarity on the map"][l] },
  { id: "probes", name: "Survey probes", icon: "g:rocket:#ff8a5a", costs: [300, 800, 1800, 3600, 6500], blurb: "Quick-scan nearby systems at the same time as your target.", levelText: (l) => (l === 0 ? "No probes" : `${l} extra system${l > 1 ? "s" : ""} per probe launch`) },
  { id: "cargo", name: "Cargo hold", icon: "g:crate:#5fd39a", costs: [200, 650, 1600, 3500], blurb: "More Stardust from every recycled copy.", levelText: (l) => `+${l * 15}% Stardust from recycling` },
  { id: "luck", name: "Quantum resonator", icon: "g:clover:#7dffb5", costs: [400, 1000, 2200, 4200, 7500, 12000], blurb: "Tunes your scanner to rare variants: Silver, Gold, Rainbow and Shiny.", levelText: (l) => `+${l * 10}% variant luck` },
  { id: "autopilot", name: "Autopilot", icon: "g:robot:#9fb3c8", costs: [800, 2500, 6000], blurb: "Quick-scans the nearest uncharted system on its own while the map is open.", levelText: (l) => (l === 0 ? "Not installed" : `One system every ${[0, 30, 18, 10][l]} seconds`) },
];
export const UP_BY_ID = Object.fromEntries(UPGRADES.map((u) => [u.id, u])) as Record<UpId, Upgrade>;

export const CHART_REQ = [0, 20, 30, 40, 50, 60, 80];
export const CODEX_REQ = [0, 12, 30, 55, 85, 120, 170];

export const dupDust = (tier: number, cargo: number) => Math.round(TIERS[tier].dust * (1 + 0.15 * cargo));
export const newDust = (tier: number) => [3, 6, 12, 35, 70, 110][tier] ?? 110;
export const MASTERY = [1, 5, 15];
export const masteryLevel = (n: number) => (n >= 15 ? 3 : n >= 5 ? 2 : n >= 1 ? 1 : 0);
export const masteryReward = (lvl: number, tier: number) => (lvl === 2 ? 25 : lvl === 3 ? 80 : 0) * (tier + 1);

// ---------- contracts ----------
export type ContractKind = "scan" | "tier" | "arch" | "perfect" | "galaxy" | "trait" | "star";
export interface Contract {
  id: string;
  kind: ContractKind;
  text: string;
  target: number;
  progress: number;
  reward: number;
  arg?: string | number;
  done: boolean;
  claimed: boolean;
}

export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function weekKey(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const wk = Math.ceil(((t.getTime() - y0.getTime()) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${wk}`;
}

export function makeContracts(seed: number, day: string, unlocked: { index: number; name: string }[], mult: number, seenArch: ArchetypeId[]): Contract[] {
  const r = new Rng(hash32(seed, "contracts", day));
  const kinds: ContractKind[] = ["scan", "tier", "arch", "perfect", "galaxy", "trait", "star"];
  const chosen: ContractKind[] = [];
  while (chosen.length < 3) {
    const k = r.pick(kinds);
    if (!chosen.includes(k)) chosen.push(k);
  }
  return chosen.map((kind, i) => {
    const base = { id: `${day}-${i}`, kind, progress: 0, done: false, claimed: false };
    const rw = (n: number) => Math.round((n * mult) / 5) * 5;
    switch (kind) {
      case "scan": {
        const n = r.int(5, 12);
        return { ...base, text: `Scan ${n} star systems`, target: n, reward: rw(8 * n) };
      }
      case "tier": {
        const t = r.int(1, 3);
        const n = t === 3 ? 1 : r.int(1, 3);
        return { ...base, text: `Find ${n} ${TIERS[t].name} or rarer planet${n > 1 ? "s" : ""}`, target: n, arg: t, reward: rw([0, 40, 90, 220][t] * n) };
      }
      case "arch": {
        const pool = ARCHETYPES.filter((a) => a.base <= 3 && (seenArch.length < 3 || seenArch.includes(a.id) || a.base <= 1));
        const a = r.pick(pool);
        const n = a.base >= 2 ? 1 : r.int(1, 3);
        return { ...base, text: `Find ${n === 1 ? "a" : n} ${a.name}${n > 1 ? "s" : ""}`, target: n, arg: a.id, reward: rw((40 + a.base * 30) * n) };
      }
      case "perfect": {
        const n = r.int(4, 10);
        return { ...base, text: `Land ${n} perfect signal locks`, target: n, reward: rw(12 * n) };
      }
      case "galaxy": {
        const g = r.pick(unlocked);
        const n = r.int(4, 8);
        return { ...base, text: `Scan ${n} systems in ${g.name}`, target: n, arg: g.index, reward: rw(10 * n) };
      }
      case "trait": {
        const t = r.pick(["rings", "moons", "aurora", "supercell"] as TraitId[]);
        const nm = { rings: "a ringed planet", moons: "a planet with 4+ moons", aurora: "a planet with auroras", supercell: "a planet with supercell storms" } as Record<string, string>;
        return { ...base, kind, text: `Find ${nm[t]}`, target: 1, arg: t, reward: rw(70) };
      }
      case "star": {
        const s = r.pick(["M", "K", "G", "F", "A"] as StarClassId[]);
        const st = STARS.find((x) => x.id === s)!;
        const n = r.int(2, 4);
        return { ...base, text: `Catalogue ${n} planets around ${st.name.toLowerCase()}s`, target: n, arg: s, reward: rw(15 * n) };
      }
    }
  });
}

export function makeBounty(seed: number, week: string, mult: number): Contract {
  const r = new Rng(hash32(seed, "bounty", week));
  const t = r.pick([2, 3, 3, 4]);
  const n = t === 4 ? 1 : t === 3 ? r.int(2, 3) : r.int(6, 10);
  return {
    id: `bounty-${week}`, kind: "tier", arg: t, target: n, progress: 0, done: false, claimed: false,
    text: `Weekly bounty: find ${n} ${TIERS[t].name} or rarer planet${n > 1 ? "s" : ""}`,
    reward: Math.round((n * [0, 0, 60, 260, 900][t] * mult) / 10) * 10,
  };
}

// ---------- achievements ----------
export interface AchCtx {
  codex: number;
  planetCodex: number;
  anomalies: number;
  starsFound: number;
  systems: number;
  planets: number;
  tiersFound: boolean[];
  gold: number;
  silver: number;
  unlocked: number;
  perfectTotal: number;
  bestStreak: number;
  dustEarned: number;
  maxedUpgrades: number;
  galaxiesComplete: number;
  archetypesComplete: number;
  probes: number;
  leadsUsed: number;
  contracts: number;
  bestGrade: number;
  vSilver: number;
  vGold: number;
  vRainbow: number;
  vShiny: number;
  colossal: number;
  phenomena: number;
  forged: number;
  crates: number;
  rank: number;
  sets: number;
  expeditions: number;
  dailies: number;
  minis: number;
  muts: number;
  colLevel: number;
  hybrids: number;
  harvests: number;
}
export interface Achievement {
  id: string;
  name: string;
  desc: string;
  icon: string;
  test: (c: AchCtx) => boolean;
  progress?: (c: AchCtx) => [number, number];
}

const A: Achievement[] = [];
const ladder = (key: keyof AchCtx, steps: number[], name: (n: number) => string, desc: (n: number) => string, icon: string) => {
  for (const n of steps)
    A.push({ id: `${String(key)}-${n}`, name: name(n), desc: desc(n), icon, test: (c) => (c[key] as number) >= n, progress: (c) => [Math.min(c[key] as number, n), n] });
};
ladder("systems", [1, 10, 50, 100, 250, 500, 1000, 2500], (n) => (n === 1 ? "First Light" : `Surveyor ${n}`), (n) => `Scan ${n} star system${n > 1 ? "s" : ""}`, "g:dish:#7fd0ff");
ladder("planets", [10, 100, 500, 1000, 2500, 5000], (n) => `Cartographer ${n}`, (n) => `Catalogue ${n} planets`, "g:ringed:#a8c8ff");
ladder("codex", [10, 50, 100, 200, 350, 500, CODEX.length], (n) => (n === CODEX.length ? "The Complete Atlas" : `Codex ${n}`), (n) => `Fill ${n} Codex entries`, "g:book:#e8d8b0");
ladder("anomalies", [1, 4, 8, 12, 16], (n) => (n === 16 ? "Truth Is Out There" : `Anomalous ${n}`), (n) => `Find ${n} anomaly type${n > 1 ? "s" : ""}`, "g:eye:#ff8ad8");
ladder("starsFound", [3, 8, 12, 16], (n) => (n === 16 ? "Stellar Taxonomist" : `Star Spotter ${n}`), (n) => `Catalogue ${n} star classes`, "g:star:#ffd36b");
ladder("vSilver", [1, 10, 50, 200], (n) => (n === 1 ? "Sterling" : `Silver Hoard ${n}`), (n) => `Own ${n} Codex entr${n > 1 ? "ies" : "y"} in Silver`, "g:medal:#dfe6f0");
ladder("vGold", [1, 10, 50, 150], (n) => (n === 1 ? "Struck Gold" : `Gold Hoard ${n}`), (n) => `Own ${n} Codex entr${n > 1 ? "ies" : "y"} in Gold`, "g:medal:#ffcf4a");
ladder("vRainbow", [1, 5, 25, 100], (n) => (n === 1 ? "Somewhere Over" : `Rainbow Hoard ${n}`), (n) => `Own ${n} Codex entr${n > 1 ? "ies" : "y"} in Rainbow`, "g:rainbow:#ff7ae0");
ladder("vShiny", [1, 5, 25, 100], (n) => (n === 1 ? "Ooh, Shiny" : `Shiny Hoard ${n}`), (n) => `Own ${n} Shiny Codex entr${n > 1 ? "ies" : "y"}`, "g:sparkle:#fff3a0");
ladder("colossal", [1, 5, 18], (n) => (n === 18 ? "Land of Giants" : `Colossus ${n}`), (n) => `Find ${n} kind${n > 1 ? "s" : ""} of Colossal world`, "g:monolith:#9a979e");
ladder("phenomena", [1, 5, 10, 20], (n) => (n === 20 ? "Seen It All" : `Stargazer ${n}`), (n) => `Catalogue ${n} kind${n > 1 ? "s" : ""} of phenomenon`, "g:comet:#b27cff");
ladder("forged", [1, 10, 50, 200], (n) => `Forgemaster ${n}`, (n) => `Forge or infuse ${n} variant${n > 1 ? "s" : ""}`, "g:hammer:#c0a060");
ladder("crates", [1, 10, 50, 200], (n) => `Unboxer ${n}`, (n) => `Open ${n} cache${n > 1 ? "s" : ""}`, "g:crate:#5fd39a");
ladder("rank", [5, 10, 25, 50, 75, 100], (n) => (n === 100 ? "The Endless Charter" : `Rank ${n}`), (n) => `Reach Charter Rank ${n}`, "g:badge:#ffcf4a");
ladder("sets", [1, 5, 15, 40, 78], (n) => (n === 78 ? "Completionist" : `Set Collector ${n}`), (n) => `Complete ${n} collection set${n > 1 ? "s" : ""}`, "g:puzzle:#ff9fe0");
ladder("expeditions", [1, 10, 50], (n) => `Expedition Leader ${n}`, (n) => `Bring home ${n} expedition${n > 1 ? "s" : ""}`, "g:compass:#5ec8ff");
ladder("dailies", [3, 7, 30, 100], (n) => `Regular ${n}`, (n) => `Claim ${n} daily rewards`, "g:calendar:#9fb3c8");
ladder("harvests", [1, 10, 100, 500, 2000], (n) => (n === 1 ? "First Harvest" : `Harvester ${n}`), (n) => `Harvest ${n} mini planet${n > 1 ? "s" : ""}`, "g:sprout:#5fd39a");
ladder("minis", [25, 250, 1000, 5000, 20000, 50000], (n) => (n === 50000 ? "Fifty Thousand Worlds" : `Mini Collector ${n}`), (n) => `Collect ${n.toLocaleString()} different mini planets`, "g:bubble:#9fd8ff");
ladder("muts", [1, 10, 25, 50], (n) => (n === 50 ? "Every Mutation" : `Mutations ${n}`), (n) => `Find ${n} different mutation${n > 1 ? "s" : ""}`, "g:dna:#7dffb5");
ladder("colLevel", [50, 200, 500, 1000, 2000], (n) => `Collection Level ${n}`, (n) => `Reach collection level ${n}`, "g:museum:#e8d8b0");
ladder("hybrids", [1, 10, 50, 153], (n) => (n === 153 ? "Every Hybrid" : `Hybrids ${n}`), (n) => `Discover ${n} hybrid${n > 1 ? "s" : ""}`, "g:fuse:#b27cff");
ladder("unlocked", [2, 4, 7, 10, 12], (n) => (n === 12 ? "Edge of Everything" : `Galaxy Hopper ${n}`), (n) => `Unlock ${n} galaxies`, "g:galaxy:#9a6bff");
ladder("gold", [1, 10, 25], (n) => `Gold Standard ${n}`, (n) => `Reach gold mastery on ${n} Codex entr${n > 1 ? "ies" : "y"}`, "g:medal:#ffcf4a");
ladder("silver", [5, 20], (n) => `Silver Lining ${n}`, (n) => `Reach silver mastery on ${n} Codex entries`, "g:medal:#dfe6f0");
ladder("perfectTotal", [10, 100, 500, 2000], (n) => `Steady Hand ${n}`, (n) => `Land ${n} perfect signal locks`, "g:target:#ff5c8a");
ladder("bestStreak", [5, 15, 30], (n) => `In the Zone ${n}`, (n) => `Land ${n} perfect locks in a row`, "g:flame:#ff7a2f");
ladder("dustEarned", [1000, 10000, 50000], (n) => `Stardust ${n >= 1000 ? n / 1000 + "k" : n}`, (n) => `Earn ${n.toLocaleString()} Stardust in total`, "g:sparkle:#fff3a0");
ladder("maxedUpgrades", [1, 4, 7], (n) => (n === 7 ? "Fully Fitted" : `Overclocked ${n}`), (n) => `Max out ${n} upgrade${n > 1 ? "s" : ""}`, "g:wrench:#9fb3c8");
ladder("galaxiesComplete", [1, 3], (n) => `Every Star ${n}`, (n) => `Scan every system in ${n} galax${n > 1 ? "ies" : "y"}`, "g:map:#5ec8ff");
ladder("archetypesComplete", [1, 5, 18], (n) => (n === 18 ? "Planet Encyclopaedia" : `Archetype Expert ${n}`), (n) => `Find every subtype of ${n} archetype${n > 1 ? "s" : ""}`, "g:dna:#7dffb5");
ladder("probes", [1, 25, 100], (n) => `Probe Swarm ${n}`, (n) => `Launch ${n} probe volley${n > 1 ? "s" : ""}`, "g:rocket:#ff8a5a");
ladder("leadsUsed", [1, 10], (n) => `Following Leads ${n}`, (n) => `Scan ${n} lead${n > 1 ? "s" : ""} from the Exchange`, "g:compass:#5ec8ff");
ladder("contracts", [1, 10, 50, 150], (n) => `Contractor ${n}`, (n) => `Complete ${n} contract${n > 1 ? "s" : ""}`, "g:scroll:#e8d8b0");
ladder("bestGrade", [80, 90, 95, 100], (n) => (n === 100 ? "Flawless Specimen" : `Grade ${n}`), (n) => `Keep a specimen of grade ${n} or higher`, "g:gem:#b6f0ff");
for (let t = 1; t < 6; t++)
  A.push({ id: `tier-${t}`, name: `First ${TIERS[t].name}`, desc: `Find a ${TIERS[t].name} planet`, icon: ["", "g:dot:#5fd39a", "g:dot:#4ea8ff", "g:dot:#b27cff", "g:dot:#ffc247", "g:dot:#ff5c8a"][t], test: (c) => c.tiersFound[t] });
export const ACHIEVEMENTS = A;
