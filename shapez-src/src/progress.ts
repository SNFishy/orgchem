// The progress system: every stat's value, which tiers it has reached, XP and your player level.
import { albumXp } from "./album";
import { State, latest, operatorLevel, operatorDelivered, shapeTotals, streak } from "./store";
import { STATS, SHOP, ACHIEVEMENTS, StatDef, tierXp, levelFromXp, titleFor } from "./data/stats";
import { SCENARIOS } from "./data/game";
import { collection, collectionXp } from "./collection";

export interface StatValue { def: StatDef; value?: number; best?: number; src: "save" | "manual" | "auto" | "none"; reached: number; next?: { at: number; name: string }; frac: number; xp: number; history: [number, number][] }

function activityDays(s: State) {
  return [...new Set([...s.snapshots.map(x => x.t), ...s.log.map(x => x.t), ...Object.values(s.challenges ?? {}).map(x => x.t), ...Object.values(s.stats ?? {}).map(x => x.t)]
    .map(t => new Date(t).toDateString()))].map(d => new Date(d).getTime()).sort((a, b) => a - b);
}

function bestStreak(s: State) {
  const days = activityDays(s);
  let best = 0, run = 0;
  days.forEach((d, i) => { run = i && Math.round((d - days[i - 1]) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); });
  return Math.max(best, streak(s));
}

export function steamCache(): { achievements: { name: string; unlocked: boolean }[] } | null {
  try { return JSON.parse(localStorage.getItem("s2:steam") || "null"); } catch { return null; }
}

export function achievementsUnlocked(s: State): Set<string> {
  const steam = steamCache();
  const got = new Set<string>(Object.entries(s.achieved ?? {}).filter(([, v]) => v).map(([k]) => k));
  steam?.achievements.forEach(a => a.unlocked && got.add(a.name));
  return got;
}

export function derived(s: State): Record<string, number | undefined> {
  const snap = latest(s);
  const lines = snap ? Object.entries(snap.lines) : [];
  const ros = lines.filter(([id]) => id.startsWith("ros")).map(([, l]) => l.level);
  const fixed = lines.filter(([id]) => !id.startsWith("ros")).map(([, l]) => l.level);
  const all = SCENARIOS[s.scenario].lines.map(d => snap?.lines[d.id]?.level ?? 0);
  const totals = shapeTotals(s);
  const ch = Object.values(s.challenges ?? {});
  return {
    operatorLevel: snap ? operatorLevel(snap) : undefined,
    bestLine: fixed.length ? Math.max(...fixed) : undefined,
    bestRos: ros.length ? Math.max(...ros) : undefined,
    lowestLine: snap ? Math.min(...all) : undefined,
    lineShapes: snap ? operatorDelivered(snap) : undefined,
    shopItems: Object.values(s.shop ?? {}).filter(Boolean).length,
    achievements: achievementsUnlocked(s).size,
    updates: s.snapshots.length,
    daysActive: activityDays(s).length,
    bestStreak: bestStreak(s),
    challengesSolved: ch.length,
    fastestChallenge: ch.length ? Math.min(...ch.map(c => c.secs)) : undefined,
    distinctShapes: totals.filter(t => t.total > 0).length,
    loggedShapes: s.log.reduce((a, l) => a + l.amount, 0),
    favourites: s.favourites.length,
    milestone: snap?.milestone ?? s.stats?.milestone?.v,
    islands: s.stats?.islands?.v,
  };
}

export function allStats(s: State): StatValue[] {
  const d = derived(s);
  return STATS.filter(def => !def.only || def.only === s.scenario).map(def => {
    const stored = s.stats?.[def.id];
    const dv = d[def.id];
    const value = def.derived || (stored === undefined && dv !== undefined) ? dv : stored?.v;
    const history = s.statHistory?.[def.id] ?? [];
    const lowerBetter = def.id === "fastestChallenge";
    const best = history.length ? (lowerBetter ? Math.min(...history.map(h => h[1])) : Math.max(...history.map(h => h[1]), value ?? 0)) : value;
    const top = lowerBetter ? value : Math.max(value ?? 0, best ?? 0);
    let reached = 0;
    def.tiers.forEach((t, i) => { if ((top ?? 0) >= t.at) reached = i + 1; });
    const next = def.tiers[reached];
    const prevAt = reached ? def.tiers[reached - 1].at : 0;
    const frac = next ? Math.max(0, Math.min(1, ((top ?? 0) - prevAt) / (next.at - prevAt))) : 1;
    const xp = def.tiers.slice(0, reached).reduce((a, t, i) => a + tierXp(i, t.achievement), 0);
    return { def, value, best, src: def.derived ? "auto" : stored ? stored.src : dv !== undefined ? "auto" : "none", reached, next, frac, xp, history };
  });
}

export function playerLevel(s: State) {
  const stats = allStats(s);
  const shopXp = Object.values(s.shop ?? {}).filter(Boolean).length * 40;
  const achXp = achievementsUnlocked(s).size * 120;
  const cards = collection(s);
  const xp = stats.reduce((a, x) => a + x.xp, 0) + shopXp + achXp + collectionXp(cards) + albumXp(cards) + (s.bonusXp ?? 0);
  const lv = levelFromXp(xp);
  const tiers = stats.reduce((a, x) => a + x.reached, 0);
  const tiersTotal = stats.reduce((a, x) => a + x.def.tiers.length, 0);
  const tracked = stats.filter(x => x.value !== undefined).length;
  return { xp, ...lv, title: titleFor(lv.level), tiers, tiersTotal, tracked, totalStats: stats.length, shopTotal: SHOP.reduce((a, g) => a + g.items.length, 0), achTotal: ACHIEVEMENTS.length };
}
