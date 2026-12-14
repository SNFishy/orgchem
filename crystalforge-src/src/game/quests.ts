// Mine quests (three a day, themed to the mine you're in, with a chest for finishing all three)
// and the weekly mine boss (a big rock you wear down by forging, finding and striking).
import { Rng, hash32 } from "../gen/rng";
import { FAMILIES, HABITS, HEATS, TIERS, TRACES, WORLD, crystal, crystalId } from "../gen/catalog";
import { heatsOpen, rankOf, rollVariant, tapPower } from "./defs";
import { addShards, addXp, afterChange, commitCrystal, dayKey, give, guard, luckOf, store, weekKey } from "./store";
import { grantSeed, randomSeed } from "./extras";
import { lootPotion } from "./potions";
import type { SaveData } from "./types";

// ---------- themes ----------
export interface MineTheme { giver: string; giverRole: string; heat: number; boss: string; bossShort: string; bossBlurb: string; badge: string; color: string }
export const THEMES: MineTheme[] = [
  { giver: "Ada", giverRole: "the Greystone foreman", heat: 1, boss: "The Granite Colossus", bossShort: "Colossus", bossBlurb: "A walking hill of granite that wanders into the mine every Monday.", badge: "Colossus Breaker", color: "#a99bff" },
  { giver: "Bo", giverRole: "the Frostdeep ice-warden", heat: 0, boss: "Rimeheart", bossShort: "Rimeheart", bossBlurb: "A glacier with a frozen heart, grown back every week.", badge: "Rimebreaker", color: "#8fd8ff" },
  { giver: "Ignis", giverRole: "the Ember Rift smith", heat: 3, boss: "The Cinder Titan", bossShort: "Titan", bossBlurb: "A giant of cooling lava that wakes up hungry every week.", badge: "Titan Quencher", color: "#ff7a3d" },
  { giver: "Maren", giverRole: "the Abyssal diver", heat: 2, boss: "The Pressure King", bossShort: "King", bossBlurb: "A crushing knot of deep-sea rock that rises from the trench each week.", badge: "Kingsfall", color: "#3ad0c0" },
  { giver: "Wren", giverRole: "the Cloudtop shepherd", heat: 0, boss: "The Cumulus Giant", bossShort: "Giant", bossBlurb: "A cloud the size of a castle that settles on the meadow each week.", badge: "Cloudburster", color: "#bfe9ff" },
  { giver: "Volt", giverRole: "the Stormspire keeper", heat: 2, boss: "The Thunderhead", bossShort: "Thunderhead", bossBlurb: "A storm with a rocky heart that crashes into the spire every week.", badge: "Stormbreaker", color: "#8a9cff" },
  { giver: "Sefa", giverRole: "the ruin explorer", heat: 1, boss: "The Stone Sentinel", bossShort: "Sentinel", bossBlurb: "An ancient temple guardian that wakes up every Monday.", badge: "Sentinel's End", color: "#d8c39a" },
  { giver: "Lyra", giverRole: "the Stardust astronomer", heat: 3, boss: "The Fallen Star", bossShort: "Star", bossBlurb: "A burning meteor that lands on the isle once a week.", badge: "Starcatcher", color: "#ffd6ff" },
  { giver: "Cogsworth", giverRole: "the Foundry foreman", heat: 3, boss: "The Iron Golem", bossShort: "Golem", bossBlurb: "A runaway furnace robot that rebuilds itself every week.", badge: "Golem Scrapper", color: "#e0b25a" },
  { giver: "Mira", giverRole: "the Quicksilver ferry pilot", heat: 1, boss: "The Mercury Serpent", bossShort: "Serpent", bossBlurb: "A sea snake made of liquid metal that rises from the lake.", badge: "Serpent Tamer", color: "#c9d3dc" },
  { giver: "Tesla", giverRole: "the Engine technician", heat: 2, boss: "The Overloaded Dynamo", bossShort: "Dynamo", bossBlurb: "A crystal generator that sparks out of control each week.", badge: "Circuit Breaker", color: "#7ef0d0" },
  { giver: "Ember", giverRole: "the Core warden", heat: 3, boss: "The Heart of the World", bossShort: "Heart", bossBlurb: "A beating ball of core fire. Calm it down every week.", badge: "Heartcalmer", color: "#ff5a7a" },
];
export const theme = (w = WORLD) => THEMES[w] ?? THEMES[0];

// ---------- quests ----------
export interface Quest { id: string; kind: string; label: string; target: number; param?: number; progress: number; done: boolean; claimed: boolean; shards: number }
export interface QuestState { day: string; list: Quest[]; chest: boolean; done: number; chests: number; log: [number, string][] }

function questState(s: SaveData): QuestState {
  return (s.x.quests ??= { day: "", list: [], chest: false, done: 0, chests: 0, log: [] });
}

export function ensureQuests(s: SaveData): QuestState {
  const q = questState(s);
  const today = dayKey();
  if (q.day === today) return q;
  const r = new Rng(hash32(s.seed, "quest", WORLD, today));
  const rank = rankOf(s.xp).rank;
  const th = theme();
  const heat = Math.min(th.heat, heatsOpen(s.up.bellows) - 1);
  const traces = TRACES.filter((t) => t.id > 0 && t.layer < s.layers);
  const fam = r.int(0, FAMILIES.length - 1);
  const k = 1 + Math.min(3, rank / 25);
  const pool: Omit<Quest, "id" | "progress" | "done" | "claimed" | "shards">[] = [
    { kind: "family", label: `Grow ${Math.round(12 * k)} crystals from the ${FAMILIES[fam].name.toLowerCase()}`, target: Math.round(12 * k), param: fam },
    { kind: "heat", label: `Forge ${Math.round(6 * k)} times at ${HEATS[heat].name} heat`, target: Math.round(6 * k), param: heat },
    { kind: "new", label: `Add ${Math.round(10 * k)} new crystals to this mine's Codex`, target: Math.round(10 * k) },
    { kind: "variant", label: `Find ${Math.round(2 * k)} Silver crystals or better`, target: Math.round(2 * k) },
    { kind: "tier", label: `Grow ${Math.round(3 * k)} ${TIERS[Math.min(3, 2 + Math.floor(rank / 40))].name} crystals or better`, target: Math.round(3 * k), param: Math.min(3, 2 + Math.floor(rank / 40)) },
    { kind: "mine", label: `Mine ${Math.round(400 * k)} ore by hand`, target: Math.round(400 * k) },
    { kind: "boss", label: `Deal ${Math.round(600 * k)} damage to ${th.boss}`, target: Math.round(600 * k) },
    ...(traces.length ? [(() => { const t = r.pick(traces); return { kind: "trace", label: `Grow ${Math.round(10 * k)} crystals with ${t.name.toLowerCase()}`, target: Math.round(10 * k), param: t.id }; })()] : []),
  ];
  const list: Quest[] = [];
  const used = new Set<string>();
  while (list.length < 3 && used.size < pool.length) {
    const t = r.pick(pool);
    if (used.has(t.kind)) continue;
    used.add(t.kind);
    list.push({ ...t, id: `${today}-${list.length}`, progress: 0, done: false, claimed: false, shards: Math.round((150 * Math.pow(Math.max(1, rank), 1.2) * (1 + list.length * 0.2)) / 10) * 10 });
  }
  q.day = today;
  q.list = list;
  q.chest = false;
  return q;
}

/** Called from store.progress for every tracked action. */
export function questProgress(s: SaveData, kind: string, n: number, param?: number) {
  const q = questState(s);
  if (q.day === dayKey()) {
    for (const c of q.list) {
      if (c.done || c.kind !== kind) continue;
      if (kind === "tier") { if ((param ?? 0) < (c.param ?? 0)) continue; }
      else if (c.param !== undefined && c.param !== param) continue;
      c.progress = Math.min(c.target, c.progress + n);
      if (c.progress >= c.target) {
        c.done = true;
        q.done++;
        q.log.push([Date.now(), c.label]);
        if (q.log.length > 60) q.log.splice(0, q.log.length - 60);
        store.toast({ kind: "good", title: "Quest complete", body: c.label, group: "quest", groupTitle: "{n} quests complete" });
        bossDamage(s, Math.round(bossState(s).max * 0.06), true);
      }
    }
  }
  // the boss takes damage from forging and finding
  if (kind === "tier") bossDamage(s, 1 + (param ?? 0));
  else if (kind === "new") bossDamage(s, 5 * n);
  else if (kind === "variant") bossDamage(s, 12 * n);
}

export function claimQuest(id: string) {
  if (!guard()) return;
  const s = store.save;
  const q = ensureQuests(s);
  const c = q.list.find((x) => x.id === id);
  if (!c || !c.done || c.claimed) return;
  c.claimed = true;
  addShards(s, c.shards, "quest");
  addXp(s, 60);
  afterChange(s);
  store.emit();
}
export const chestReady = (q: QuestState) => !q.chest && q.list.length > 0 && q.list.every((c) => c.claimed);
export function openChest(): { shards: number; potion: string; geode: string } | null {
  if (!guard()) return null;
  const s = store.save;
  const q = ensureQuests(s);
  if (!chestReady(q)) return null;
  q.chest = true;
  q.chests++;
  const r = new Rng(hash32(s.seed, "chest", q.chests, Date.now()));
  const rank = rankOf(s.xp).rank;
  const shards = Math.round((500 * Math.pow(Math.max(1, rank), 1.25)) / 10) * 10;
  addShards(s, shards, "quest");
  addXp(s, 150);
  const potion = lootPotion(r, rank >= 40 ? 2 : 1);
  give(s, potion);
  const geode = rank >= 30 ? "g_fine" : "g_rough";
  give(s, geode);
  bossDamage(s, Math.round(bossState(s).max * 0.12), true);
  store.toast({ kind: "rank", title: "Quest chest opened", body: `+${shards.toLocaleString()} shards, a potion and a geode` });
  afterChange(s);
  store.emit();
  return { shards, potion, geode };
}

// ---------- boss ----------
export interface BossState { week: string; hp: number; max: number; dmg: number; strikes: number; beaten: number; won: boolean; best: number; log: [number, number, string][] }
function bossState(s: SaveData): BossState {
  return (s.x.boss ??= { week: "", hp: 0, max: 0, dmg: 0, strikes: 0, beaten: 0, won: false, best: 0, log: [] });
}
export const bossMax = (rank: number, beaten: number) => Math.round((10000 * (1 + rank * 0.12) * (1 + 0.25 * Math.min(8, beaten))) / 100) * 100;
export function ensureBoss(s: SaveData): BossState {
  const b = bossState(s);
  const wk = weekKey();
  if (b.week === wk) return b;
  const max = bossMax(rankOf(s.xp).rank, b.beaten);
  Object.assign(b, { week: wk, hp: max, max, dmg: 0, strikes: 0, won: false });
  return b;
}
export interface BossLoot { id: number; v: number; shards: number; seed: number; potion: string }
let lastLoot: BossLoot | null = null;
export const takeBossLoot = () => { const l = lastLoot; lastLoot = null; return l; };

function bossDamage(s: SaveData, d: number, _quiet = false) {
  const b = ensureBoss(s);
  if (b.won || d <= 0) return;
  b.hp = Math.max(0, b.hp - d);
  b.dmg += d;
  questProgressBoss(s, d);
  if (b.hp <= 0) defeatBoss(s);
}
function questProgressBoss(s: SaveData, d: number) {
  const q = questState(s);
  if (q.day !== dayKey()) return;
  for (const c of q.list) {
    if (c.done || c.kind !== "boss") continue;
    c.progress = Math.min(c.target, c.progress + d);
    if (c.progress >= c.target) {
      c.done = true;
      q.done++;
      q.log.push([Date.now(), c.label]);
      store.toast({ kind: "good", title: "Quest complete", body: c.label, group: "quest", groupTitle: "{n} quests complete" });
    }
  }
}
export function strikeBoss(): number {
  if (!guard()) return 0;
  const s = store.save;
  const b = ensureBoss(s);
  if (b.won) return 0;
  const crit = Math.random() < 0.08;
  const d = Math.max(1, Math.round(tapPower(s.up.hammer) * 4 * (crit ? 5 : 1)));
  b.strikes++;
  s.counters.taps++;
  bossDamage(s, d);
  store.emit();
  return crit ? -d : d;
}
function defeatBoss(s: SaveData) {
  const b = bossState(s);
  b.won = true;
  b.beaten++;
  const r = new Rng(hash32(s.seed, "boss", WORLD, b.beaten, Date.now()));
  const ks = Object.keys(s.minerals).map(Number);
  let id = 0;
  for (let i = 0; i < 500; i++) {
    const mid = ks.length ? r.pick(ks) : 0;
    const tr = TRACES.filter((t) => t.layer < s.layers);
    id = crystalId(mid, r.int(0, HABITS.length - 1), r.pick(tr).id * 25 + r.int(0, 24));
    if (crystal(id).tier >= 3 && (i > 250 || !s.own[id])) break;
  }
  const v = Math.max(1, rollVariant(r, { ...luckOf(s), variant: luckOf(s).variant * 8 }));
  commitCrystal(s, id, v, Math.round(r.range(80, 99)), Math.round(r.range(400, 1200)), r.int(1, 9999), -6, -6, Date.now());
  const shards = Math.round(b.max * 1.5);
  addShards(s, shards, "boss");
  addXp(s, 400);
  give(s, "g_royal");
  const potion = lootPotion(r, 2);
  give(s, potion);
  const seed = randomSeed(s, r, 4).id;
  grantSeed(s, seed);
  const wins = (s.x.bossWins ??= {});
  wins[WORLD] = (wins[WORLD] ?? 0) + 1;
  b.log.push([Date.now(), b.max, crystal(id).name]);
  if (b.log.length > 52) b.log.splice(0, b.log.length - 52);
  lastLoot = { id, v, shards, seed, potion };
  store.toast({ kind: "rank", title: `${theme().boss} defeated!`, body: `${crystal(id).name} · +${shards.toLocaleString()} shards · "${theme().badge}" badge` });
  afterChange(s);
}

// ---------- set bonus ----------
/** Every 5 sets claimed adds 1% to variant odds and shards, up to 30%. */
export const setBonusPct = (setsDone: number) => Math.min(30, Math.floor(setsDone / 5));
