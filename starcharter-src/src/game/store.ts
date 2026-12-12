// The game state and every action that changes it. Components read `store.save` and re-render
import { techDust, techMultiScan, techXp } from "./tech";
// when `store.rev` changes (see useGame).
import { crewBonus, opsHooks } from "./opscore";
import { addHeat, coolHeat, overheated } from "./multiverse";
import { POTION_BY_ID, bumpLab, ensurePot, lowPotions, matHook, tickPotions } from "./potions";
import { colStats, collectOnCommit, newCollect } from "./collect";
import { useSyncExternalStore } from "react";
import { hash32, newUniverseSeed } from "../gen/rng";
import {
  ARCHETYPES, CODEX, CODEX_BY_ID, PHEN_BY_ID, STAR_BY_ID, TIERS, TRAITS, TRAIT_BY_ID, VARIANTS, VARIANT_ENTRIES, VARIANT_VALUE, pointsToTier,
  type ArchetypeId, type Tier, type TraitId,
} from "../gen/catalog";
import {
  FRONTIER_AT, applyFrontier, frontierStep, GALAXY_COUNT, detectPhenomena, detectPlanets, detectTraits, getGalaxies, getPlanet, getPlanets, getSystem, getSystems,
  gradeOf, rarityOf, type Gear, type PlanetDef, type SystemDef,
} from "../gen/universe";
import { ITEM_BY_ID, SETS, XP, indexCount, luckOf, rankOf, rankReward, recycleValue, rollVariant, setProgress, type Luck } from "./defs";
import {
  ACHIEVEMENTS, CHART_REQ, CODEX_REQ, UPGRADES, UP_BY_ID, dayKey, dupDust, makeBounty, makeContracts,
  masteryLevel, masteryReward, newDust, weekKey, type AchCtx, type UpId,
} from "./economy";
import { SAVE_VERSION, type PendingFind, type PendingScan, type SaveData, type Spec } from "./types";

// Recycled copies sometimes leave a fragment; rarer ones more often.
const FRAG_CHANCE = [0.15, 0.25, 0.4, 0.6, 1, 1];
export const fragDrop = (tier: number, pid: string, salt: number) => (hash32(pid, "frag", salt) % 1000) / 1000 < FRAG_CHANCE[tier];

// ---------- trait masks ----------
const TRAIT_IDX = Object.fromEntries(TRAITS.map((t, i) => [t.id, i])) as Record<TraitId, number>;
export const traitMask = (ts: TraitId[]) => ts.reduce((m, t) => m | (1 << TRAIT_IDX[t]), 0);
export const maskTraits = (m: number) => TRAITS.filter((_, i) => m & (1 << i)).map((t) => t.id);

export function newSave(slot: number, name = "Survey Ship", seed = newUniverseSeed()): SaveData {
  const now = Date.now();
  return {
    v: SAVE_VERSION, seed, slot, name, created: now, updated: now, playMs: 0,
    stardust: 0, fragments: [0, 0, 0, 0, 0, 0],
    up: { scanner: 0, lens: 0, deep: 0, warp: 0, telescope: 0, probes: 0, cargo: 0, luck: 0, autopilot: 0 },
    unlocked: [0], galaxy: 0, scanned: {}, specimens: {}, found: {}, worlds: {}, leads: [],
    vars: {}, inv: {}, pv: {}, items: { c_basic: 1, b_lucky: 1, fert: 2 }, boosts: {}, xp: 0, rankPaid: 1,
    daily: { last: "", streak: 0, total: 0 }, trader: { day: "", bought: [] }, expeditions: [],
    sets: {}, index: {}, wish: [], showcase: [], title: "cadet", theme: "nebula",
    contracts: { day: "", items: [], week: "", bounty: null },
    ach: {}, log: { finds: [], scans: [], dust: [] }, sessions: [],
    settings: { autoKeep: false, sound: true, reducedMotion: false, quality: "auto", showOrbits: true, scanMode: "minigame", keepCopies: 6, autopilot: false, volume: 0.6 },
    counters: {
      perfect: 0, good: 0, miss: 0, streak: 0, bestStreak: 0, probes: 0, leadsUsed: 0, contracts: 0, scanId: 0, rescans: 0, warps: 0,
      forged: 0, infused: 0, recycled: 0, crates: 0, expeditions: 0, autoScans: 0, traderBuys: 0, boostsUsed: 0, vfinds: [0, 0, 0, 0, 0, 0, 0, 0],
    },
    pending: null, tutorial: 0, col: newCollect(),
  };
}

// ---------- store ----------
export interface Toast {
  id: number;
  kind: "info" | "good" | "ach" | "warn" | "mastery" | "rank" | "variant";
  title: string;
  body?: string;
  tier?: number;
  variant?: number;
  /** icon ref, see ui/icons Ico */
  icon?: string;
  at?: number;
}
const BIG = (k: Toast["kind"]) => k === "ach" || k === "mastery" || k === "rank" || k === "variant";

type Listener = () => void;
class Store {
  save: SaveData = newSave(0);
  rev = 0;
  loaded = false;
  readOnly = false;
  savedAt = 0;
  dirty = false;
  /** the toast on screen (at most one, so they never pile up over the map) */
  toasts: Toast[] = [];
  /** everything that was announced, newest first: the bell feed */
  feed: Toast[] = [];
  unread = 0;
  private queue: Toast[] = [];
  private timer: ReturnType<typeof setTimeout> | null = null;
  private listeners = new Set<Listener>();
  toastListeners = new Set<(t: Omit<Toast, "id">) => void>();
  private toastId = 0;
  subscribe = (l: Listener) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
  /** bumps only when game data changes (not for toasts or UI-only refreshes) */
  dataRev = 0;
  emit(dirty = true) {
    this.rev++;
    if (dirty) {
      this.dataRev++;
      this.dirty = true;
      this.save.updated = Date.now();
    }
    for (const l of this.listeners) l();
  }
  toast(t: Omit<Toast, "id">) {
    const full = { ...t, id: ++this.toastId, at: Date.now() };
    this.feed = [full, ...this.feed].slice(0, 120);
    this.unread++;
    this.queue.push(full);
    for (const l of this.toastListeners) l(t);
    this.pump();
    this.emit(false);
  }
  private pump() {
    if (this.toasts.length || !this.queue.length) return;
    // a burst (a big scan) collapses: the two most exciting ones show, the rest wait in the feed
    // on a phone only the single most exciting one shows; the rest wait in the feed
    const phone = typeof matchMedia !== "undefined" && matchMedia("(max-width: 820px)").matches;
    if (phone && this.queue.length > 1) {
      const best = [...this.queue].sort((a, b) => Number(BIG(b.kind)) - Number(BIG(a.kind)))[0];
      this.queue = [best];
    } else if (this.queue.length > 3) {
      const ranked = [...this.queue].sort((a, b) => Number(BIG(b.kind)) - Number(BIG(a.kind)));
      const keep = ranked.slice(0, 2);
      const rest = this.queue.length - keep.length;
      this.queue = [...keep, { id: ++this.toastId, kind: "info", title: `${rest} more update${rest === 1 ? "" : "s"}`, body: "Tap the bell to see everything", icon: "g:bell" }];
    }
    const t = this.queue.shift()!;
    this.toasts = [t];
    this.timer = setTimeout(() => this.dismiss(t.id), BIG(t.kind) ? 3800 : 2400);
  }
  dismiss(id: number) {
    if (!this.toasts.some((x) => x.id === id)) return;
    if (this.timer) clearTimeout(this.timer);
    this.toasts = [];
    this.emit(false);
    setTimeout(() => { this.pump(); this.emit(false); }, 180);
  }
  readFeed() {
    this.unread = 0;
    this.emit(false);
  }
}
export const store = new Store();

export function useGame(): SaveData {
  useSyncExternalStore(store.subscribe, () => store.rev);
  return store.save;
}
export function useStoreRev(): number {
  return useSyncExternalStore(store.subscribe, () => store.rev);
}

export function guard(): boolean {
  if (store.readOnly) {
    store.toast({ kind: "warn", title: "Read-only", body: "Star Charter is open in another tab. Use it there, or take over here." });
    return false;
  }
  return true;
}

// ---------- helpers ----------
export const gearOf = (s: SaveData): Gear => {
  const oc = s.boosts.b_overclock ? 2 : 0;
  return { scanner: s.up.scanner + oc, deepField: s.up.deep + oc, lens: s.up.lens };
};
export const sysKey = (g: number, s: number) => `${g}-${s}`;
export const codexCount = (s: SaveData) => CODEX.filter((c) => (s.found[c.id] ?? 0) > 0).length;

/** Opens the next frontier wave in a galaxy if enough of it is charted. Returns how many systems were added. */
export function expandFrontier(s: SaveData, gi: number): number {
  const g = getGalaxies(s.seed)[gi];
  if (!g || galaxyScanned(s, gi) < FRONTIER_AT * g.systemCount) return 0;
  const f = (s.frontier ??= {});
  f[gi] = (f[gi] ?? 0) + 1;
  applyFrontier(s.seed, s.frontier);
  const n = frontierStep(g);
  store.toast({ kind: "variant", title: `The frontier opens: ${n} new systems`, body: `${g.name} reaches further out. Wave ${f[gi]} is on the map.` });
  return n;
}
/** For saves from before the frontier: open every wave their charting has already earned, quietly. */
export function catchUpFrontier(s: SaveData) {
  for (const gi of s.unlocked) {
    const g = getGalaxies(s.seed)[gi];
    for (let i = 0; g && i < 50 && galaxyScanned(s, gi) >= FRONTIER_AT * g.systemCount; i++) {
      (s.frontier ??= {})[gi] = (s.frontier[gi] ?? 0) + 1;
      applyFrontier(s.seed, s.frontier);
    }
  }
}
export function galaxyScanned(s: SaveData, g: number): number {
  let n = 0;
  const pre = `${g}-`;
  for (const k in s.scanned) if (k.startsWith(pre)) n++;
  return n;
}

export function addDust(s: SaveData, amount: number, source: string) {
  if (!amount) return;
  s.stardust += amount;
  s.log.dust.push([Date.now(), amount, source]);
  const sess = s.sessions[s.sessions.length - 1];
  if (sess && amount > 0) sess.dust += amount;
}

export function contractMult(s: SaveData) {
  const lv = Object.values(s.up).reduce((a, b) => a + b, 0);
  return 1 + lv * 0.12 + (s.unlocked.length - 1) * 0.1;
}

export function ensureContracts(s: SaveData) {
  const day = dayKey();
  const week = weekKey();
  let changed = false;
  if (s.contracts.day !== day) {
    const gals = getGalaxies(s.seed);
    const seenArch = ARCHETYPES.filter((a) => CODEX.some((c) => c.archetype === a.id && c.chapter === "planets" && s.found[c.id])).map((a) => a.id);
    s.contracts.day = day;
    s.contracts.items = makeContracts(s.seed, day, s.unlocked.map((i) => ({ index: i, name: gals[i].name })), contractMult(s), seenArch);
    changed = true;
  }
  if (s.contracts.week !== week) {
    s.contracts.week = week;
    s.contracts.bounty = makeBounty(s.seed, week, contractMult(s));
    changed = true;
  }
  return changed;
}

// ---------- telescope preview ----------
export interface Preview {
  count: number | null;
  best: number | null;
  hasNew: boolean | null;
  wish?: boolean;
}
export function systemPreview(s: SaveData, sys: SystemDef): Preview {
  const t = s.up.telescope;
  if (t === 0) return { count: null, best: null, hasNew: null };
  const gear = gearOf(s);
  const ps = detectPlanets(getPlanets(s.seed, sys), gear);
  const count = ps.length;
  let best: number | null = null;
  let hasNew: boolean | null = null;
  if (t >= 2) best = ps.reduce((b, p) => Math.max(b, rarityOf(p, detectTraits(p, gear, 0.5))), -1);
  if (t >= 3) hasNew = ps.some((p) => !s.found[p.codexId]) || !s.found[`star.${sys.star}`];
  const wish = t >= 3 && s.wish.length > 0 ? ps.some((p) => s.wish.includes(p.codexId) || (p.colossal && s.wish.includes(`colossal.${p.archetype}`))) : false;
  return { count, best, hasNew, wish };
}

export function canRescan(s: SaveData, g: number, sIdx: number): boolean {
  const rec = s.scanned[sysKey(g, sIdx)];
  if (!rec) return false;
  return rec.sc < s.up.scanner || rec.df < s.up.deep;
}

// ---------- scanning ----------
/** Planets that would show up as blips for the minigame. */
export function blipsFor(s: SaveData, sys: SystemDef): PlanetDef[] {
  return detectPlanets(getPlanets(s.seed, sys), gearOf(s));
}

/** Nearest unscanned systems to a target in the same galaxy. */
export function nearestUnscanned(s: SaveData, sys: SystemDef, n: number): SystemDef[] {
  if (n <= 0) return [];
  const gal = getGalaxies(s.seed)[sys.g];
  const all = getSystems(s.seed, gal);
  const cands = all.filter((x) => x.s !== sys.s && !s.scanned[sysKey(x.g, x.s)]);
  cands.sort((a, b) => dist2(a.pos, sys.pos) - dist2(b.pos, sys.pos));
  return cands.slice(0, n);
}
const dist2 = (a: number[], b: number[]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

export interface ScanInput {
  target: SystemDef;
  mode: number; // 0 minigame, 1 quick, 2 probe volley, 3 rescan, 4 expedition, 5 autopilot
  qualities?: Record<string, number>; // pid -> 0..1 from the minigame
  perfect?: number;
  good?: number;
  miss?: number;
  duration?: number;
  probes?: SystemDef[];
}

export function runScan(inp: ScanInput): PendingScan | null {
  if (!guard()) return null;
  const s = store.save;
  if (overheated(s)) {
    store.toast({ kind: "warn", title: "Scanner overheated", body: "Wait for it to cool, or vent the heat on the map" });
    return null;
  }
  addHeat(s, 1 + (inp.probes?.length ?? 0));
  const gear = gearOf(s);
  const systems = [inp.target, ...(inp.probes ?? [])];
  // Twin-beam scanner: manual scans chart the nearest uncharted systems too
  if ((inp.mode === 0 || inp.mode === 1) && techMultiScan(s) > 0)
    for (const x of nearestUnscanned(s, inp.target, techMultiScan(s) + systems.length)) if (systems.length < 1 + (inp.probes?.length ?? 0) + techMultiScan(s) && !systems.some((y) => y.g === x.g && y.s === x.s)) systems.push(x);
  const finds: PendingFind[] = [];
  for (const sys of systems) {
    const rec = s.scanned[sysKey(sys.g, sys.s)];
    const det = detectPlanets(getPlanets(s.seed, sys), gear);
    const L = luckOf(s, sys.g);
    for (const p of det) {
      const q = sys === inp.target && inp.qualities ? inp.qualities[p.id] ?? 0.3 : 0.5;
      const traits = detectTraits(p, gear, q);
      const prevMask = rec?.seen[p.p];
      if (prevMask !== undefined) {
        const prev = maskTraits(prevMask);
        const added = traits.filter((t) => !prev.includes(t) && TRAIT_BY_ID[t].anomaly);
        const merged = Array.from(new Set([...prev, ...traits]));
        if (added.length)
          finds.push({ pid: p.id, quality: q, grade: gradeOf(p, gear, q), traits: merged, tier: rarityOf(p, merged), isNew: false, newTraits: added, keep: false, prevGrade: null, rescanOnly: true, variant: s.pv[p.id] ?? 0, newVariant: false, colossal: p.colossal });
        continue;
      }
      finds.push(makeFind(s, p, q, traits, L));
    }
  }
  return stagePending(finds, systems.map((x) => ({ g: x.g, s: x.s })), inp);
}

/** Build a pending find for a planet that hasn't been catalogued from this scan before. */
export function makeFind(s: SaveData, p: PlanetDef, q: number, traits: TraitId[], L: Luck): PendingFind {
  const gear = gearOf(s);
  const grade = gradeOf(p, gear, q);
  const tier = rarityOf(p, traits);
  const variant = s.pv[p.id] ?? rollVariant(s.seed, p.id, L, tier);
  const spec = s.specimens[p.codexId];
  return {
    pid: p.id, quality: q, grade, traits, tier, isNew: !s.found[p.codexId], newTraits: [], rescanOnly: false,
    keep: !spec || grade > spec.grade, prevGrade: spec ? spec.grade : null,
    variant, newVariant: !((s.vars[p.codexId] ?? 0) & (1 << variant)), colossal: p.colossal,
  };
}

export function stagePending(finds: PendingFind[], systems: { g: number; s: number }[], inp: Partial<ScanInput> & { mode: number }): PendingScan {
  const s = store.save;
  // several copies of one entry in a single scan: only the first counts as new, only the best becomes the specimen
  const bestBy = new Map<string, PendingFind>();
  const firstVar = new Set<string>();
  for (const f of finds) {
    if (f.rescanOnly) continue;
    const c = getPlanet(s.seed, f.pid)!.codexId;
    const cur = bestBy.get(c);
    if (!cur || f.grade > cur.grade) bestBy.set(c, f);
  }
  const sorted = [...finds].sort((a, b) => b.grade - a.grade);
  for (const f of sorted) {
    if (f.rescanOnly) continue;
    const c = getPlanet(s.seed, f.pid)!.codexId;
    const best = bestBy.get(c) === f;
    if (!s.found[c]) f.isNew = best;
    f.keep = best && (f.prevGrade === null || f.grade > f.prevGrade);
    const vk = `${c}:${f.variant}`;
    if (f.newVariant) {
      if (firstVar.has(vk)) f.newVariant = false;
      firstVar.add(vk);
    }
  }
  // Gold pity: after PITY_GOLD new planets without Gold or better, the next one is guaranteed Gold
  let pity = s.pity ?? 0;
  for (const f of finds) {
    if (f.rescanOnly || s.pv[f.pid] !== undefined) continue;
    if ((f.variant & 3) >= 2) { pity = 0; continue; }
    pity++;
    if (pity >= PITY_GOLD) {
      f.variant = (f.variant & 4) | 2;
      const c = getPlanet(s.seed, f.pid)!.codexId;
      f.newVariant = !((s.vars[c] ?? 0) & (1 << f.variant)) && !firstVar.has(`${c}:${f.variant}`);
      firstVar.add(`${c}:${f.variant}`);
      f.pity = true;
      pity = 0;
    }
  }
  finds.sort((a, b) => a.tier - b.tier || (a.variant & 3) - (b.variant & 3) || a.variant - b.variant || Number(a.isNew) - Number(b.isNew) || a.grade - b.grade);
  const pending: PendingScan = {
    id: ++s.counters.scanId,
    at: Date.now(),
    systems,
    mode: inp.mode,
    perfect: inp.perfect ?? 0,
    good: inp.good ?? 0,
    miss: inp.miss ?? 0,
    duration: inp.duration ?? 0,
    finds,
  };
  s.pending = pending;
  store.emit();
  return pending;
}

export function setDecision(idx: number, keep: boolean) {
  const p = store.save.pending;
  if (!p) return;
  p.finds[idx].keep = keep;
  store.emit();
}

export function addXp(s: SaveData, n: number, mult = 1) {
  if (n <= 0) return;
  const before = rankOf(s.xp).rank;
  s.xp += Math.round(n * mult * techXp(s));
  const after = rankOf(s.xp).rank;
  if (after > before) payRanks(s);
}
/** Pay out rank-up rewards for every rank reached and not yet paid. */
export function payRanks(s: SaveData) {
  const r = rankOf(s.xp).rank;
  while (s.rankPaid < r) {
    s.rankPaid++;
    const rw = rankReward(s.rankPaid);
    addDust(s, rw.dust, "rank");
    for (const [k, n] of Object.entries(rw.items)) s.items[k] = (s.items[k] ?? 0) + n;
    if (s.rankPaid > 1)
      store.toast({ kind: "rank", title: `Charter Rank ${s.rankPaid}`, body: [`+${rw.dust} Stardust`, ...Object.entries(rw.items).map(([k, n]) => `${n}× ${ITEM_BY_ID[k].name}`), rw.unlock ? `Unlocked: ${rw.unlock}` : ""].filter(Boolean).join(" · ") });
  }
}

export function addCopy(s: SaveData, cid: string, v: number, n = 1) {
  const inv = s.inv[cid] ?? (s.inv[cid] = [0, 0, 0, 0, 0, 0, 0, 0]);
  inv[v] += n;
  s.vars[cid] = (s.vars[cid] ?? 0) | (1 << v);
}

/** Recycle normal copies above the keep limit. Returns dust paid. */
function autoRecycle(s: SaveData, cid: string, tier: number): number {
  const inv = s.inv[cid];
  const keep = s.settings.keepCopies;
  if (!inv || keep < 0 || inv[0] <= keep) return 0;
  const extra = inv[0] - keep;
  inv[0] = keep;
  const d = recycleValue(tier, 0, s.up.cargo) * extra;
  s.counters.recycled += extra;
  return d;
}

/** Apply a finished scan to the collection. Returns a short summary. */
export function commitPending(): { dust: number; newEntries: number; xp: number } {
  const s = store.save;
  const pend = s.pending;
  if (!pend) return { dust: 0, newEntries: 0, xp: 0 };
  const gear = gearOf(s);
  const now = Date.now();
  const L = luckOf(s, pend.systems[0]?.g ?? null);
  const qm = crewBonus(s, "quartermaster");
  const xpBefore = s.xp;
  let dustTotal = 0;
  let newEntries = 0;
  let xp = 0;
  const dust = (n: number, src: string) => {
    if (!n) return;
    const amt = Math.round(n * (n > 0 && src !== "recycle" ? L.dust * (1 + qm) * techDust(s) : 1));
    addDust(s, amt, src);
    dustTotal += amt;
  };
  const sess = s.sessions[s.sessions.length - 1];
  const bump = (codexId: string, tier: number) => {
    const before = s.found[codexId] ?? 0;
    s.found[codexId] = before + 1;
    const lb = masteryLevel(before), la = masteryLevel(before + 1);
    if (la > lb && la >= 2) {
      const r = masteryReward(la, tier);
      dust(r, "mastery");
      store.toast({ kind: "mastery", title: `${la === 3 ? "Gold" : "Silver"} mastery`, body: `${CODEX_BY_ID[codexId]?.name ?? codexId} · +${r} Stardust`, tier });
    }
    if (before === 0) {
      newEntries++;
      xp += XP.newEntry(tier);
    }
  };

  // stars and phenomena
  for (const { g, s: si } of pend.systems) {
    const key = sysKey(g, si);
    if (s.scanned[key]) continue;
    const cr = (s.crate ??= { n: 0, got: 0 });
    if (cr.n < CRATE_EVERY) {
      cr.n++;
      if (cr.n === CRATE_EVERY) store.toast({ kind: "good", title: "Scan crate full", body: "Open it on the map" });
    }
    const sys = getSystem(s.seed, g, si)!;
    for (const st of [sys.star, sys.companion].filter(Boolean) as string[]) {
      const cid = `star.${st}`;
      const t = Math.min(3, STAR_BY_ID[st as keyof typeof STAR_BY_ID].bonus) as Tier;
      const isNew = !s.found[cid];
      bump(cid, t);
      if (isNew) {
        s.specimens[cid] = { pid: key, grade: 0, traits: [], tier: t, at: now, v: 0 };
        dust(newDust(t), "new");
      }
    }
  }
  for (const { g, s: si } of pend.systems) {
    const sys = getSystem(s.seed, g, si)!;
    const rec = s.scanned[sysKey(g, si)];
    for (const ph of detectPhenomena(s.seed, sys, gear)) {
      if (rec && (rec.ph ?? []).includes(ph)) continue;
      const cid = `phen.${ph}`;
      const t = PHEN_BY_ID[ph].tier;
      const isNew = !s.found[cid];
      bump(cid, t);
      if (isNew) {
        s.specimens[cid] = { pid: sysKey(g, si), grade: 0, traits: [], tier: t, at: now, v: 0 };
        dust(newDust(t), "new");
        store.toast({ kind: "good", title: `New phenomenon: ${PHEN_BY_ID[ph].name}`, body: sys.name, icon: PHEN_BY_ID[ph].icon, tier: t });
      }
    }
  }

  const sysBest = new Map<string, number>();
  const outcomes = new Map<string, number>();
  for (const f of pend.finds) {
    const p = getPlanet(s.seed, f.pid)!;
    const key = sysKey(p.g, p.s);
    sysBest.set(key, Math.max(sysBest.get(key) ?? -1, f.tier));
    const mask = traitMask(f.traits);
    // anomaly entries
    const anomalies = (f.rescanOnly ? f.newTraits : f.traits).filter((t) => TRAIT_BY_ID[t].anomaly);
    for (const t of anomalies) {
      const cid = `anom.${t}`;
      const tier = pointsToTier(TRAIT_BY_ID[t].points + 2);
      const was = s.found[cid];
      bump(cid, tier);
      const sp = s.specimens[cid];
      if (!was) dust(newDust(tier), "new");
      if (!sp || f.grade > sp.grade) s.specimens[cid] = { pid: f.pid, grade: f.grade, traits: f.traits, tier: f.tier, at: now, v: f.variant };
    }
    if (f.rescanOnly) {
      const sp = s.specimens[p.codexId];
      if (sp && sp.pid === f.pid) {
        sp.traits = f.traits;
        sp.tier = f.tier;
      }
      s.log.finds.push([now, f.pid, p.codexId, f.tier, f.grade, 3, 0, mask, Math.round(f.quality * 100), pend.id, f.variant]);
      continue;
    }
    const v = f.variant;
    if (s.pv[f.pid] === undefined) {
      s.pity = (v & 3) >= 2 ? 0 : (s.pity ?? 0) + 1;
      if (f.pity) store.toast({ kind: "good", title: "Gold guaranteed!", body: `${PITY_GOLD} planets without Gold: this one came out Gold` });
    }
    if (v) s.pv[f.pid] = v;
    const cids = p.colossal ? [p.codexId, `colossal.${p.archetype}`] : [p.codexId];
    let d = 0;
    let outcome = 2;
    for (const cid of cids) {
      const hadVar = ((s.vars[cid] ?? 0) & (1 << v)) !== 0;
      const isNewEntry = !s.found[cid];
      bump(cid, f.tier);
      addCopy(s, cid, v);
      const spec = s.specimens[cid];
      const make = (): Spec => ({ pid: f.pid, grade: f.grade, traits: f.traits, tier: f.tier, at: now, v });
      if (!spec) {
        s.specimens[cid] = make();
        d += newDust(f.tier);
        if (cid === p.codexId) outcome = 0;
      } else if (f.grade > spec.grade || (v & 3) > (spec.v & 3) || (v > spec.v && f.grade >= spec.grade - 5)) {
        s.specimens[cid] = make();
        if (cid === p.codexId) outcome = 1;
      }
      if (!hadVar && v > 0) {
        const bonus = 10 * VARIANT_VALUE[v] * (f.tier + 1);
        d += bonus;
        xp += XP.newVariant(v);
        if (!isNewEntry || v) store.toast({ kind: "variant", title: `New ${VARIANTS[v].name} variant!`, body: `${CODEX_BY_ID[cid].name} · +${bonus} Stardust`, variant: v });
      }
      d += autoRecycle(s, cid, f.tier);
    }
    s.counters.vfinds[v] = (s.counters.vfinds[v] ?? 0) + 1;
    xp += XP.find(f.tier) * (v ? 2 : 1);
    if (sess) sess.finds++;
    dust(d, outcome === 0 ? "new" : "find");
    s.log.finds.push([now, f.pid, p.codexId, f.tier, f.grade, outcome, d, mask, Math.round(f.quality * 100), pend.id, v]);
    outcomes.set(f.pid, outcome);
  }
  collectOnCommit(s, pend, outcomes, (t) => store.toast(t), dust);

  // system records + survey dust
  let bestOverall = -1;
  for (const { g, s: si } of pend.systems) {
    const key = sysKey(g, si);
    const sys = getSystem(s.seed, g, si)!;
    const det = detectPlanets(getPlanets(s.seed, sys), gear);
    const rec = s.scanned[key] ?? { t: now, last: now, sc: 0, df: 0, best: -1, seen: {}, scans: 0 };
    const first = !s.scanned[key];
    rec.last = now;
    rec.sc = s.up.scanner;
    rec.df = s.up.deep;
    rec.scans++;
    rec.ph = Array.from(new Set([...(rec.ph ?? []), ...detectPhenomena(s.seed, sys, gear)]));
    for (const p of det) {
      const f = pend.finds.find((x) => x.pid === p.id);
      const prev = rec.seen[p.p] ?? 0;
      const q = f ? f.quality : 0.5;
      rec.seen[p.p] = prev | traitMask(f ? f.traits : detectTraits(p, gear, q));
    }
    rec.best = Math.max(rec.best, sysBest.get(key) ?? -1);
    bestOverall = Math.max(bestOverall, rec.best);
    s.scanned[key] = rec;
    if (first) dust(2 + det.length, "survey");
    xp += XP.scan;
    // leads
    const li = s.leads.findIndex((l) => l.g === g && l.s === si);
    if (li >= 0) {
      s.leads.splice(li, 1);
      s.counters.leadsUsed++;
    }
    if (sess) sess.scans++;
  }

  // scan log & counters
  const mainKey = pend.systems[0];
  if (mainKey) s.log.scans.push([pend.at, mainKey.g, mainKey.s, pend.finds.length, pend.perfect, pend.good, pend.miss, pend.mode, pend.duration, bestOverall, newEntries]);
  for (let i = 1; i < pend.systems.length; i++) {
    const x = pend.systems[i];
    s.log.scans.push([pend.at, x.g, x.s, 0, 0, 0, 0, 2, 0, s.scanned[sysKey(x.g, x.s)]?.best ?? -1, 0]);
  }
  if (pend.mode === 3) s.counters.rescans++;
  if (pend.systems.length > 1) s.counters.probes++;

  // boosts tick down once per scan
  if (pend.systems.length) {
    for (const k of Object.keys(s.boosts)) {
      s.boosts[k]--;
      if (s.boosts[k] <= 0) {
        delete s.boosts[k];
        store.toast({ kind: "info", title: `${ITEM_BY_ID[k].name} ran out`, body: s.items[k] ? `You have ${s.items[k]} more.` : undefined });
      }
    }
  }

  // contracts
  ensureContracts(s);
  const items = [...s.contracts.items, ...(s.contracts.bounty ? [s.contracts.bounty] : [])];
  const newFinds = pend.finds.filter((f) => !f.rescanOnly);
  for (const c of items) {
    if (c.done) continue;
    let inc = 0;
    switch (c.kind) {
      case "scan": inc = pend.systems.length; break;
      case "tier": inc = newFinds.filter((f) => f.tier >= Number(c.arg)).length; break;
      case "arch": inc = newFinds.filter((f) => getPlanet(s.seed, f.pid)!.archetype === c.arg).length; break;
      case "perfect": inc = pend.perfect; break;
      case "galaxy": inc = pend.systems.filter((x) => x.g === c.arg).length; break;
      case "trait": inc = newFinds.filter((f) => f.traits.includes(c.arg as TraitId)).length; break;
      case "star": inc = newFinds.filter((f) => { const p = getPlanet(s.seed, f.pid)!; return getSystem(s.seed, p.g, p.s)!.star === c.arg; }).length; break;
    }
    if (inc > 0) {
      c.progress = Math.min(c.target, c.progress + inc);
      if (c.progress >= c.target) {
        c.done = true;
        store.toast({ kind: "good", title: "Contract complete", body: `${c.text} · claim ${c.reward} Stardust` });
      }
    }
  }

  // the frontier: once enough of a galaxy is charted, another wave of systems opens up, without end
  for (const gi of new Set(pend.systems.map((x) => x.g))) expandFrontier(s, gi);

  // Lab requests: lucky finds with a potion active
  if (Object.keys(ensurePot(s).active).length) {
    const lucky = newFinds.filter((f) => f.variant >= 1).length;
    if (lucky) for (const r of bumpLab(s, dayKey(), "luckyFind", lucky)) store.toast({ kind: "good", title: "Lab request done", body: `${r.text} · claim it in the Potion Lab` });
  }

  // frontier operations: crew experience, sky events seen on the way, rival race points
  opsHooks.commit?.(s, pend.systems, newFinds);

  s.pending = null;
  addXp(s, xp, L.xp);
  checkAchievements();
  store.emit();
  return { dust: dustTotal, newEntries, xp: s.xp - xpBefore };
}

export function recordLocks(perfect: number, good: number, miss: number, streakSeq: ("p" | "g" | "m")[]) {
  const c = store.save.counters;
  c.perfect += perfect;
  c.good += good;
  c.miss += miss;
  for (const r of streakSeq) {
    if (r === "p") {
      c.streak++;
      c.bestStreak = Math.max(c.bestStreak, c.streak);
    } else c.streak = 0;
  }
}

// ---------- upgrades ----------
export function upgradeCost(id: UpId, lvl: number): number | null {
  const u = UP_BY_ID[id];
  return lvl < u.costs.length ? u.costs[lvl] : null;
}
export function buyUpgrade(id: UpId): boolean {
  if (!guard()) return false;
  const s = store.save;
  const cost = upgradeCost(id, s.up[id]);
  if (cost === null || s.stardust < cost) return false;
  addDust(s, -cost, `up:${id}`);
  s.up[id]++;
  store.toast({ kind: "good", title: `${UP_BY_ID[id].name} upgraded`, body: `Level ${s.up[id]}: ${UP_BY_ID[id].levelText(s.up[id])}` });
  checkAchievements();
  store.emit();
  return true;
}

// ---------- galaxies ----------
export interface UnlockCheck {
  ok: boolean;
  warp: boolean;
  chart: { need: number; have: number; via: number | null };
  codex: { need: number; have: number };
}
export function unlockCheck(s: SaveData, gi: number): UnlockCheck {
  const g = getGalaxies(s.seed)[gi];
  const need = CHART_REQ[g.tier];
  let have = 0;
  let via: number | null = null;
  for (const l of g.links) {
    if (!s.unlocked.includes(l)) continue;
    const n = galaxyScanned(s, l);
    if (n >= have) {
      have = n;
      via = l;
    }
  }
  const cc = codexCount(s);
  const warp = s.up.warp >= g.tier;
  const chartOk = via !== null && have >= need;
  const codexOk = cc >= CODEX_REQ[g.tier];
  return { ok: warp && chartOk && codexOk, warp, chart: { need, have, via }, codex: { need: CODEX_REQ[g.tier], have: cc } };
}
export function unlockGalaxy(gi: number): boolean {
  if (!guard()) return false;
  const s = store.save;
  if (s.unlocked.includes(gi) || !unlockCheck(s, gi).ok) return false;
  s.unlocked.push(gi);
  s.counters.warps++;
  s.galaxy = gi;
  const g = getGalaxies(s.seed)[gi];
  store.toast({ kind: "good", title: `Warp route open`, body: `${g.name} is ready to chart.` });
  checkAchievements();
  store.emit();
  return true;
}
export function setGalaxy(gi: number) {
  const s = store.save;
  if (!s.unlocked.includes(gi)) return;
  s.galaxy = gi;
  store.emit();
}

// ---------- exchange ----------
function findLead(s: SaveData, pred: (p: PlanetDef, tier: number) => boolean, prefer: number): SystemDef | null {
  const gear = gearOf(s);
  const gals = getGalaxies(s.seed);
  const order = [prefer, ...s.unlocked.filter((x) => x !== prefer)];
  for (const gi of order) {
    const systems = getSystems(s.seed, gals[gi]);
    // start from a seeded offset so leads aren't always the first systems
    const off = (s.counters.scanId * 7919 + s.leads.length * 104729) % systems.length;
    for (let k = 0; k < systems.length; k++) {
      const sys = systems[(k + off) % systems.length];
      if (s.scanned[sysKey(sys.g, sys.s)] || s.leads.some((l) => l.g === sys.g && l.s === sys.s)) continue;
      for (const p of detectPlanets(getPlanets(s.seed, sys), gear)) {
        if (pred(p, rarityOf(p, detectTraits(p, gear, 0.6)))) return sys;
      }
    }
  }
  return null;
}

function findPhenLead(s: SaveData, ph: string): SystemDef | null {
  const gals = getGalaxies(s.seed);
  for (const gi of [s.galaxy, ...s.unlocked.filter((x) => x !== s.galaxy)]) {
    for (const sys of getSystems(s.seed, gals[gi])) {
      if (s.scanned[sysKey(sys.g, sys.s)] || s.leads.some((l) => l.g === sys.g && l.s === sys.s)) continue;
      if (detectPhenomena(s.seed, sys, gearOf(s)).includes(ph)) return sys;
    }
  }
  return null;
}

export function tradeUp(tier: number): string | null {
  if (!guard()) return null;
  const s = store.save;
  if (tier >= 5 || s.fragments[tier] < 5) return null;
  const target = tier + 1;
  const sys = findLead(s, (_, t) => t >= target, s.galaxy);
  if (!sys) return "No system within reach holds that rarity yet. Upgrade your scanner or unlock a galaxy.";
  s.fragments[tier] -= 5;
  s.leads.push({ g: sys.g, s: sys.s, kind: "tier", label: `${TIERS[target].name}+ signal`, at: Date.now() });
  s.log.dust.push([Date.now(), 0, `trade:${tier}`]);
  store.toast({ kind: "good", title: "Signal Lead found", body: `${sys.name} holds a ${TIERS[target].name} or rarer planet.`, tier: target });
  store.emit();
  return null;
}

export const huntCost = (codexId: string) => 60 + 70 * (CODEX_BY_ID[codexId]?.tier ?? 0) ** 1.6;

export function codexHunt(codexId: string): string | null {
  if (!guard()) return null;
  const s = store.save;
  const cost = Math.round(huntCost(codexId));
  if (s.stardust < cost) return "Not enough Stardust.";
  const e = CODEX_BY_ID[codexId];
  const sys = e.chapter === "phenomena"
    ? findPhenLead(s, e.phen!)
    : findLead(
        s,
        (p) => (e.chapter === "planets" ? p.codexId === codexId : e.chapter === "colossal" ? p.colossal && p.archetype === e.archetype : e.trait ? detectTraits(p, gearOf(s), 0.6).includes(e.trait) : false),
        s.galaxy,
      );
  if (!sys) return `No ${e.name} is detectable in your galaxies yet. A better scanner, deep-field sensor or a new galaxy may help.`;
  addDust(s, -cost, `hunt:${codexId}`);
  s.leads.push({ g: sys.g, s: sys.s, kind: "codex", label: e.name, at: Date.now() });
  store.toast({ kind: "good", title: "Codex lead found", body: `Try ${sys.name} for ${e.name}.` });
  store.emit();
  return null;
}

export const CATEGORY_LEADS: { id: string; name: string; desc: string; arch: ArchetypeId[]; cost: number[] }[] = [
  { id: "thermal", name: "Thermal module", desc: "Points to a lava, toxic, iron or hot giant world.", arch: ["lava", "toxic", "iron"], cost: [3, 1, 0, 0, 0, 0] },
  { id: "gravitic", name: "Gravitic module", desc: "Points to a gas or ice giant you haven't fully collected.", arch: ["gas", "icegiant"], cost: [3, 1, 0, 0, 0, 0] },
  { id: "bio", name: "Biosignature module", desc: "Points to a terran, jungle, ocean or living world.", arch: ["terran", "jungle", "ocean", "living"], cost: [2, 2, 1, 0, 0, 0] },
  { id: "exotic", name: "Exotic matter module", desc: "Points to a crystal, carbon, eyeball or shattered world.", arch: ["crystal", "carbon", "eyeball", "shattered"], cost: [0, 3, 2, 0, 0, 0] },
];
export function categoryLead(id: string): string | null {
  if (!guard()) return null;
  const s = store.save;
  const c = CATEGORY_LEADS.find((x) => x.id === id)!;
  if (c.cost.some((n, t) => s.fragments[t] < n)) return "Not enough fragments.";
  const sys = findLead(s, (p) => c.arch.includes(p.archetype) && (!s.found[p.codexId] || (s.found[p.codexId] ?? 0) < 5), s.galaxy) ?? findLead(s, (p) => c.arch.includes(p.archetype), s.galaxy);
  if (!sys) return "Nothing of that kind is detectable in your galaxies yet.";
  c.cost.forEach((n, t) => (s.fragments[t] -= n));
  s.leads.push({ g: sys.g, s: sys.s, kind: "cat", label: c.name.replace(" module", ""), at: Date.now() });
  store.toast({ kind: "good", title: `${c.name} lead`, body: `Scan ${sys.name}.` });
  store.emit();
  return null;
}

/** Systems to chart per scan crate, and planets per guaranteed Gold. */
export const CRATE_EVERY = 6;
export const PITY_GOLD = 100;
/** Open the full scan crate: a Signal Cache (Deep Cache every 4th) plus Stardust. */
export function claimCrate(): { item: string; dust: number } | null {
  if (!guard()) return null;
  const s = store.save;
  const cr = (s.crate ??= { n: 0, got: 0 });
  if (cr.n < CRATE_EVERY) return null;
  cr.n = 0;
  cr.got++;
  const item = cr.got % 4 === 0 ? "c_deep" : "c_basic";
  s.items[item] = (s.items[item] ?? 0) + 1;
  const dust = 40 + Math.min(200, cr.got * 10);
  addDust(s, dust, "crate");
  store.toast({ kind: "good", title: item === "c_deep" ? "Deep Cache!" : "Signal Cache", body: `+1 ${item === "c_deep" ? "Deep" : "Signal"} Cache and +${dust} Stardust · open it in the Market` });
  store.emit();
  return { item, dust };
}

export function claimContract(id: string) {
  if (!guard()) return;
  const s = store.save;
  const c = [...s.contracts.items, s.contracts.bounty].find((x) => x && x.id === id);
  if (!c || !c.done || c.claimed) return;
  c.claimed = true;
  s.counters.contracts++;
  addDust(s, c.reward, c.id.startsWith("bounty") ? "bounty" : "contract");
  addXp(s, XP.contract * (c.id.startsWith("bounty") ? 3 : 1));
  checkAchievements();
  store.emit();
}

// ---------- worlds ----------
export function setWorldMeta(pid: string, meta: Partial<{ name: string; note: string; fav: boolean }>) {
  if (!guard()) return;
  const s = store.save;
  s.worlds[pid] = { ...(s.worlds[pid] ?? {}), ...meta };
  store.emit();
}
export function worldName(s: SaveData, p: PlanetDef) {
  return s.worlds[p.id]?.name || p.name;
}

export function updateSettings(patch: Partial<SaveData["settings"]>) {
  Object.assign(store.save.settings, patch);
  store.emit();
}

// ---------- achievements ----------
export function achContext(s: SaveData): AchCtx {
  const tiersFound = [false, false, false, false, false, false];
  let planets = 0;
  let bestGrade = 0;
  for (const f of s.log.finds) {
    if (f[5] === 3) continue;
    tiersFound[f[3]] = true;
    planets++;
  }
  for (const sp of Object.values(s.specimens)) bestGrade = Math.max(bestGrade, sp.grade);
  const vals = CODEX.map((c) => s.found[c.id] ?? 0);
  const gals = getGalaxies(s.seed);
  return {
    codex: vals.filter((v) => v > 0).length,
    planetCodex: CODEX.filter((c) => c.chapter === "planets" && s.found[c.id]).length,
    vSilver: indexCount(s, 1) + indexCount(s, 5),
    vGold: indexCount(s, 2) + indexCount(s, 6),
    vRainbow: indexCount(s, 3) + indexCount(s, 7),
    vShiny: VARIANT_ENTRIES.filter((e) => (s.vars[e.id] ?? 0) & 0xf0).length,
    colossal: CODEX.filter((c) => c.chapter === "colossal" && s.found[c.id]).length,
    phenomena: CODEX.filter((c) => c.chapter === "phenomena" && s.found[c.id]).length,
    forged: s.counters.forged + s.counters.infused,
    crates: s.counters.crates,
    rank: rankOf(s.xp).rank,
    sets: SETS.filter((x) => s.sets[x.id]).length,
    expeditions: s.counters.expeditions,
    dailies: s.daily.total,
    ...(() => { const c = colStats(s); return { minis: c.minis, muts: c.muts, colLevel: c.level, hybrids: c.hybrids, harvests: s.col?.harvests ?? 0 }; })(),
    anomalies: CODEX.filter((c) => c.chapter === "anomalies" && s.found[c.id]).length,
    starsFound: CODEX.filter((c) => c.chapter === "stars" && s.found[c.id]).length,
    systems: Object.keys(s.scanned).length,
    planets,
    tiersFound,
    gold: vals.filter((v) => v >= 15).length,
    silver: vals.filter((v) => v >= 5).length,
    unlocked: s.unlocked.length,
    perfectTotal: s.counters.perfect,
    bestStreak: s.counters.bestStreak,
    dustEarned: s.log.dust.reduce((a, d) => a + (d[1] > 0 ? d[1] : 0), 0),
    maxedUpgrades: UPGRADES.filter((u) => s.up[u.id] >= u.costs.length).length,
    galaxiesComplete: gals.filter((g) => galaxyScanned(s, g.index) >= g.baseCount).length,
    archetypesComplete: ARCHETYPES.filter((a) => a.subtypes.every((st) => CODEX.some((c) => c.archetype === a.id && c.subtype === st.key && s.found[c.id]))).length,
    probes: s.counters.probes,
    leadsUsed: s.counters.leadsUsed,
    contracts: s.counters.contracts,
    bestGrade,
  };
}

export function checkAchievements() {
  const s = store.save;
  const ctx = achContext(s);
  for (const a of ACHIEVEMENTS) {
    if (s.ach[a.id]) continue;
    if (a.test(ctx)) {
      s.ach[a.id] = Date.now();
      store.toast({ kind: "ach", title: a.name, body: a.desc, icon: a.icon });
    }
  }
}

// ---------- sessions & play time ----------
let lastTick = 0;
matHook.fn = (id, n) => {
  if (!store.save) return;
  for (const r of bumpLab(store.save, dayKey(), "gather", n, id)) store.toast({ kind: "good", title: "Lab request done", body: `${r.text} · claim it in the Potion Lab` });
};
export function startSession() {
  const s = store.save;
  s.sessions.push({ start: Date.now(), end: Date.now(), scans: 0, finds: 0, dust: 0 });
  if (s.sessions.length > 400) s.sessions.splice(0, s.sessions.length - 400);
  lastTick = Date.now();
}
export function tickPlay() {
  const s = store.save;
  const now = Date.now();
  if (typeof document !== "undefined" && document.hidden) {
    lastTick = now;
    return;
  }
  const dt = Math.min(now - lastTick, 60_000);
  lastTick = now;
  s.playMs += dt;
  coolHeat(s, dt);
  for (const t of tickPotions(s, dt)) store.toast({ kind: "info", title: `${POTION_BY_ID[t].name} wore off`, body: "Brew or drink another from your Bag", icon: `pot:${t}:0` });
  for (const t of lowPotions(s)) store.toast({ kind: "info", title: `${POTION_BY_ID[t].name}: under a minute left`, body: "Drink another from your Bag to add time", icon: `pot:${t}:0` });
  // garden plots that finished since the last tick
  const ready = s.col?.plots.filter((p) => p && p.end <= now && p.end > now - dt).length ?? 0;
  if (ready) store.toast({ kind: "good", title: ready > 1 ? `${ready} garden plots are ready` : "A garden plot is ready", body: "Harvest it in the Garden", icon: "g:sprout:#a8ff3a" });
  opsHooks.tick?.(s, now);
  const sess = s.sessions[s.sessions.length - 1];
  if (sess) sess.end = now;
}

export function replaceSave(data: SaveData) {
  store.save = data;
  store.emit();
}

export { GALAXY_COUNT };
