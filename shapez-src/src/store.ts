// App state: snapshots of your progress, a manual log, and settings. Saved in this browser and synced to Supabase.
import { useSyncExternalStore } from "react";
import { ScenarioId, SCENARIOS, cumulative, requirement } from "./data/game";

export interface LineState { level: number; progress: number }
export interface Snapshot {
  id: string; t: number; source: "save" | "manual";
  saveName?: string; gameVersion?: string; scenario: ScenarioId;
  operatorLevel?: number; milestone?: number;
  lines: Record<string, LineState>;
  shapeCounts: Record<string, number>;
  /** Goal lines copied from the previous update because the save didn't include them. They're left out of rates. */
  carried?: string[];
}

/** Snapshots that really measured this goal line (not ones that just copied the old value forward). */
export const measured = (snaps: Snapshot[], id: string) => snaps.filter(x => x.lines[id] && !x.carried?.includes(id));
export interface LogEntry { id: string; t: number; code: string; amount: number }
export interface State {
  v: 1; t: number;
  scenario: ScenarioId; mainSave?: string; colorBlind: boolean;
  snapshots: Snapshot[]; log: LogEntry[]; favourites: string[];
  /** Current Random Operator Shape per ROS goal line, typed in or read from a save. */
  ros: Record<string, string>;
  /** Daily challenges: date (YYYY-MM-DD) -> when solved and how long it took. */
  challenges: Record<string, { t: number; secs: number }>;
  steamId?: string;
  plan?: { target: number; by: string; hoursPerDay: number };
  machineSpeed: number;
  /** Every other game stat: latest value and its history (for records and charts). */
  stats: Record<string, { v: number; t: number; src: "save" | "manual" }>;
  statHistory: Record<string, [number, number][]>;
  shop: Record<string, boolean>;
  achieved: Record<string, boolean>;
  seenXp: number;
  /** When each shape first entered your collection, and whether you've looked at it yet. */
  collected: Record<string, { t: number; seen?: boolean }>;
  /** XP from quests and quizzes. */
  bonusXp: number;
  quests: Record<string, boolean>;
  quiz: { best: number; played: number; right: number };
  theme: string;
  blueprints: { id: string; t: number; name: string; tags: string[]; code: string; image?: string; shapes: string[]; notes: string }[];
  layouts: { id: string; name: string; cells: Record<string, string>; links: [string, string][] }[];
  myRecipes: Record<string, { steps: string; count: number; t: number }>;
  live: boolean;
  notify: boolean;
  displayName?: string;
  shareStats?: boolean;
  friends?: string[];
  /** Play session in progress: when it started and the shape total at that moment. */
  session?: { start: number; base: number };
  sessions: { id: string; t: number; end: number; shapes: number }[];
  homeLayout?: { order: string[]; hidden: string[] };
  /** Album set tiers and seasonal events already claimed. */
  claimed: Record<string, boolean>;
  /** Cards friends sent you to go and make. */
  wanted: Record<string, { from: string; t: number; id?: number }>;
  /** Up to 6 cards shown on your leaderboard entry. */
  showcase?: string[];
}

// Each difficulty is tracked as its own separate site: its own saved state, its own sync row.
// Regular keeps the original key so earlier data carries over.
export const DIFFICULTIES: ScenarioId[] = ["regular", "hard", "insane", "hexagonal"];
export const keyFor = (d: ScenarioId) => (d === "regular" ? "s2:state" : `s2:state:${d}`);
const ACTIVE = "s2:difficulty";
/** Preferences that follow you between difficulties. */
const SHARED = ["theme", "colorBlind", "displayName", "notify", "live", "machineSpeed", "friends", "steamId", "shareStats"] as const;
let difficulty: ScenarioId = (() => { const d = localStorage.getItem(ACTIVE) as ScenarioId | null; return d && DIFFICULTIES.includes(d) ? d : "regular"; })();
let KEY = keyFor(difficulty);
export const currentDifficulty = () => difficulty;
const blank = (): State => ({ v: 1, t: 0, scenario: "regular", colorBlind: false, snapshots: [], log: [], favourites: [], ros: {}, challenges: {}, machineSpeed: 60, stats: {}, statHistory: {}, shop: {}, achieved: {}, seenXp: 0, collected: {}, bonusXp: 0, quests: {}, quiz: { best: 0, played: 0, right: 0 }, theme: "vortex", blueprints: [], layouts: [], myRecipes: {}, live: false, notify: false, sessions: [], claimed: {}, wanted: {} });

function loadKey(d: ScenarioId): State {
  try { const s = JSON.parse(localStorage.getItem(keyFor(d)) || "null"); if (s && s.v === 1) return { ...blank(), ...s, scenario: d }; } catch { /* ignore */ }
  return { ...blank(), scenario: d };
}
const load = () => loadKey(difficulty);

/** One-off: older versions kept every difficulty in one store. Move other difficulties' updates into their own stores. */
function splitOld() {
  if (localStorage.getItem("s2:split")) return;
  localStorage.setItem("s2:split", "1");
  try {
    const old = JSON.parse(localStorage.getItem("s2:state") || "null") as State | null;
    if (!old?.snapshots?.length) return;
    for (const d of DIFFICULTIES) {
      if (d === "regular") continue;
      const mine = old.snapshots.filter(x => x.scenario === d);
      if (!mine.length) continue;
      const cur = loadKey(d);
      localStorage.setItem(keyFor(d), JSON.stringify({ ...cur, t: Date.now(), snapshots: [...cur.snapshots, ...mine] }));
    }
    localStorage.setItem("s2:state", JSON.stringify({ ...old, scenario: "regular", snapshots: old.snapshots.filter(x => x.scenario === "regular" || !x.scenario) }));
    if (old.scenario && old.scenario !== "regular" && !localStorage.getItem(ACTIVE)) { difficulty = old.scenario; KEY = keyFor(difficulty); }
  } catch { /* leave it */ }
}
splitOld();

let state = load();
/** Read another difficulty's data without switching to it. */
export const peekDifficulty = (d: ScenarioId): State => (d === difficulty ? state : loadKey(d));
const diffSubs = new Set<(d: ScenarioId) => void>();
export const onDifficulty = (f: (d: ScenarioId) => void) => { diffSubs.add(f); return () => { diffSubs.delete(f); }; };

/** Switch the whole app to another difficulty. Preferences come along; progress stays separate. */
export function switchDifficulty(d: ScenarioId) {
  if (d === difficulty) return;
  const prefs = Object.fromEntries(SHARED.map(k => [k, state[k]]));
  difficulty = d; KEY = keyFor(d);
  localStorage.setItem(ACTIVE, d);
  state = { ...loadKey(d), ...prefs, scenario: d } as State;
  localStorage.setItem(KEY, JSON.stringify(state));
  subs.forEach(f => f());
  diffSubs.forEach(f => f(d));
}
const subs = new Set<() => void>();
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function getState() { return state; }
export function setState(fn: (s: State) => State, opts: { touch?: boolean } = {}) {
  state = { ...fn(state), scenario: difficulty };
  if (opts.touch !== false) state = { ...state, t: Date.now() };
  localStorage.setItem(KEY, JSON.stringify(state));
  subs.forEach(f => f());
  onChange?.(state);
}
let onChange: ((s: State) => void) | null = null;
export function onStateChange(f: (s: State) => void) { onChange = f; }
export function useStore<T>(sel: (s: State) => T): T {
  return useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, () => sel(state));
}

/** Merge another copy (from sync) into ours: snapshots and log entries are unioned, settings follow the newer copy. */
export function merge(a: State, b: State): State {
  const newer = b.t > a.t ? b : a;
  const byId = <T extends { id: string; t: number }>(x: T[], y: T[]) => {
    const m = new Map<string, T>();
    [...x, ...y].forEach(e => m.set(e.id, e));
    return [...m.values()].sort((p, q) => p.t - q.t);
  };
  return { ...blank(), ...newer, snapshots: byId(a.snapshots, b.snapshots), log: byId(a.log, b.log), favourites: [...new Set([...(a.favourites ?? []), ...(b.favourites ?? [])])], challenges: { ...(a.challenges ?? {}), ...(b.challenges ?? {}) }, ros: { ...(a.ros ?? {}), ...(b.ros ?? {}) },
    stats: mergeStats(a.stats ?? {}, b.stats ?? {}), shop: { ...(a.shop ?? {}), ...(b.shop ?? {}) }, achieved: { ...(a.achieved ?? {}), ...(b.achieved ?? {}) }, collected: { ...(b.collected ?? {}), ...(a.collected ?? {}) }, quests: { ...(a.quests ?? {}), ...(b.quests ?? {}) }, bonusXp: Math.max(a.bonusXp ?? 0, b.bonusXp ?? 0),
    blueprints: byId(a.blueprints ?? [], b.blueprints ?? []), myRecipes: { ...(a.myRecipes ?? {}), ...(b.myRecipes ?? {}) },
    statHistory: mergeHist(a.statHistory ?? {}, b.statHistory ?? {}),
    sessions: byId(a.sessions ?? [], b.sessions ?? []), claimed: { ...(a.claimed ?? {}), ...(b.claimed ?? {}) }, wanted: { ...(b.wanted ?? {}), ...(a.wanted ?? {}) } };
}

function mergeStats(a: State["stats"], b: State["stats"]) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) if (!out[k] || v.t > out[k].t) out[k] = v;
  return out;
}
function mergeHist(a: State["statHistory"], b: State["statHistory"]) {
  const out: State["statHistory"] = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const m = new Map<number, number>();
    [...(a[k] ?? []), ...(b[k] ?? [])].forEach(([t, v]) => m.set(t, v));
    out[k] = [...m.entries()].sort((x, y) => x[0] - y[0]).slice(-200);
  }
  return out;
}

/** Record new stat values (keeps history for personal records). */
export function setStats(values: Record<string, number>, src: "save" | "manual") {
  const t = Date.now();
  setState(st => {
    const stats = { ...st.stats }, hist = { ...st.statHistory };
    for (const [k, v] of Object.entries(values)) {
      if (!isFinite(v)) continue;
      stats[k] = { v, t, src };
      hist[k] = [...(hist[k] ?? []), [t, v] as [number, number]].slice(-200);
    }
    return { ...st, stats, statHistory: hist };
  });
}

// ---------- derived numbers ----------
export const scenarioOf = (s: State) => SCENARIOS[s.scenario];
export const latest = (s: State) => s.snapshots.filter(x => x.scenario === s.scenario).at(-1);

/** The shape a goal line asks for: fixed for most lines, typed in for the random (ROS) lines. */
export const lineShape = (s: State, id: string) => SCENARIOS[s.scenario].lines.find(l => l.id === id)?.shape ?? s.ros?.[id];

export function operatorLevel(snap?: Snapshot): number {
  if (!snap) return 0;
  if (snap.operatorLevel !== undefined) return snap.operatorLevel;
  return Object.values(snap.lines).reduce((a, l) => a + l.level, 0);
}

/** Shapes delivered to a goal line since level 0. */
export function lineDelivered(scn: ScenarioId, lineId: string, ls?: LineState) {
  const def = SCENARIOS[scn].lines.find(l => l.id === lineId);
  if (!def || !ls) return 0;
  return cumulative(def, ls.level) + ls.progress;
}

export function operatorDelivered(snap?: Snapshot) {
  if (!snap) return 0;
  return Object.entries(snap.lines).reduce((a, [id, ls]) => a + lineDelivered(snap.scenario, id, ls), 0);
}

/** Shapes per minute for each line, from the last two snapshots that have it. */
export function lineRates(s: State): Record<string, number> {
  const snaps = s.snapshots.filter(x => x.scenario === s.scenario);
  const out: Record<string, number> = {};
  for (const def of SCENARIOS[s.scenario].lines) {
    const has = measured(snaps, def.id);
    if (has.length < 2) continue;
    const a = has[has.length - 2], b = has[has.length - 1];
    const mins = (b.t - a.t) / 60000;
    if (mins <= 0) continue;
    out[def.id] = Math.max(0, (lineDelivered(s.scenario, def.id, b.lines[def.id]) - lineDelivered(s.scenario, def.id, a.lines[def.id])) / mins);
  }
  return out;
}

export interface ShapeTotal { code: string; total: number; week: number; fromSave: number; fromLog: number; fromOperator: number; history: number[] }

/** Running total for each shape. Counter resets between snapshots are added on, never subtracted. */
export function shapeTotals(s: State): ShapeTotal[] {
  const snaps = s.snapshots.filter(x => x.scenario === s.scenario);
  const weekAgo = Date.now() - 7 * 864e5;
  const m = new Map<string, ShapeTotal>();
  const get = (code: string) => { let e = m.get(code); if (!e) { e = { code, total: 0, week: 0, fromSave: 0, fromLog: 0, fromOperator: 0, history: [] }; m.set(code, e); } return e; };
  const prev: Record<string, number> = {};
  for (const sn of snaps) {
    for (const [code, v] of Object.entries(sn.shapeCounts)) {
      const p = prev[code];
      const add = p === undefined ? v : v >= p ? v - p : v;
      prev[code] = v;
      const e = get(code);
      e.fromSave += add;
      if (sn.t >= weekAgo && p !== undefined) e.week += add;
      e.history.push(e.fromSave);
    }
  }
  for (const l of s.log) { const e = get(l.code); e.fromLog += l.amount; if (l.t >= weekAgo) e.week += l.amount; }
  const last = latest(s);
  if (last) for (const def of SCENARIOS[s.scenario].lines) {
    if (!def.shape || !last.lines[def.id]) continue;
    get(def.shape).fromOperator = lineDelivered(s.scenario, def.id, last.lines[def.id]);
  }
  // Goal-line totals already include what the save reports for that shape, so take the larger, not both.
  for (const e of m.values()) e.total = (e.fromOperator ? Math.max(e.fromOperator, e.fromSave) : e.fromSave) + e.fromLog;
  return [...m.values()].sort((a, b) => b.total - a.total);
}

export function streak(s: State): number {
  const days = new Set([...s.snapshots.map(x => x.t), ...s.log.map(x => x.t), ...Object.values(s.challenges ?? {}).map(x => x.t)].map(t => new Date(t).toDateString()));
  let n = 0;
  const d = new Date();
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export interface Badge { id: string; name: string; desc: string; got: boolean; icon: string }
export function badges(s: State): Badge[] {
  const snap = latest(s);
  const lvl = operatorLevel(snap);
  const totals = shapeTotals(s);
  const grand = totals.reduce((a, t) => a + t.total, 0);
  const lines = snap ? Object.values(snap.lines) : [];
  const ros = snap ? Object.entries(snap.lines).filter(([id]) => id.startsWith("ros")).map(([, l]) => l.level) : [];
  const b = (id: string, name: string, desc: string, got: boolean, icon: string) => ({ id, name, desc, got, icon });
  return [
    b("first-import", "Connected", "Import your first save or log progress by hand", s.snapshots.length > 0, "CuCuCuCu"),
    b("lvl10", "Operator 10", "Reach Operator Level 10", lvl >= 10, "RbRbRbRb:CrCrCrCr"),
    b("lvl25", "Operator 25", "Reach Operator Level 25 (top reward tier)", lvl >= 25, "RuRgRuRg:SbSbSbSb"),
    b("lvl100", "Operator 100", "Reach Operator Level 100", lvl >= 100, "cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc"),
    b("million", "Megafactory", "1,000,000 shapes counted", grand >= 1e6, "WyWyWyWy"),
    b("billion", "Gigafactory", "1,000,000,000 shapes counted", grand >= 1e9, "WwWwWwWw:WwWwWwWw"),
    b("crystal", "Crystal clear", "Count a shape with crystals in it", totals.some(t => t.total > 0 && hasCrystal(t.code)), "RrcrWrcr:CwcwCwcw"),
    b("all-lines", "Every line running", "Every goal line at level 1 or higher", lines.length > 0 && lines.every(l => l.level > 0), "RyP-RyP-:SwRuSwRu"),
    b("ros10", "Random master", "Both Random Operator Shape lines at level 10+", ros.length >= 2 && ros.every(l => l >= 10), "SbSbSbSb"),
    b("streak7", "Week streak", "Log progress or solve a challenge 7 days in a row", streak(s) >= 7, "CrCgCbCy"),
    b("challenge1", "Puzzler", "Solve a daily shape challenge", Object.keys(s.challenges ?? {}).length > 0, "SrSgSbSy"),
    b("challenge7", "Shape detective", "Solve 7 daily challenges", Object.keys(s.challenges ?? {}).length >= 7, "WmWcWmWc"),
    b("speedy", "Speed builder", "Solve a daily challenge in under 60 seconds", Object.values(s.challenges ?? {}).some(c => c.secs < 60), "SySySySy"),
  ];
}

export const hasCrystal = (code: string) => code.split(":").some(l => { for (let i = 0; i < l.length; i += 2) if (l[i] === "c") return true; return false; });

export function rank(total: number) {
  const tiers = [[0, "Trainee"], [1e4, "Belt Wrangler"], [1e5, "Line Builder"], [1e6, "Factory Lead"], [1e7, "Platform Architect"], [1e8, "Space Engineer"], [1e9, "Vortex Overlord"]] as const;
  let i = 0;
  while (i + 1 < tiers.length && total >= tiers[i + 1][0]) i++;
  const next = tiers[i + 1];
  return { name: tiers[i][1], next: next?.[1], progress: next ? (Math.log10(Math.max(1, total)) - Math.log10(Math.max(1, tiers[i][0]))) / (Math.log10(next[0]) - Math.log10(Math.max(1, tiers[i][0]))) : 1 };
}

export { requirement };
