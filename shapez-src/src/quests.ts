// Weekly quests: three goals each week, picked from the week number. Progress is measured since Monday.
import { State, operatorLevel, operatorDelivered } from "./store";
import { collection } from "./collection";
import { rng, hashStr } from "./shape/enumerate";

export interface Quest { id: string; text: string; goal: number; progress: number; xp: number; done: boolean; claimed: boolean }

export function weekStart(t = Date.now()) {
  const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
}
export const weekKey = (t = Date.now()) => new Date(weekStart(t)).toLocaleDateString("en-CA");

interface Template { id: string; text: (n: number) => string; goals: number[]; xp: number; measure: (s: State, from: number) => number }

const TEMPLATES: Template[] = [
  { id: "levels", text: n => `Gain ${n} Operator levels`, goals: [2, 4, 6], xp: 400, measure: (s, from) => {
    const sn = s.snapshots.filter(x => x.scenario === s.scenario);
    const before = [...sn].reverse().find(x => x.t < from) ?? sn.find(x => x.t >= from);
    const now = sn.at(-1);
    return before && now ? operatorLevel(now) - operatorLevel(before) : 0;
  } },
  { id: "deliver", text: n => `Deliver ${n.toLocaleString()} shapes to goal lines`, goals: [100000, 500000, 2000000], xp: 400, measure: (s, from) => {
    const sn = s.snapshots.filter(x => x.scenario === s.scenario);
    const before = [...sn].reverse().find(x => x.t < from) ?? sn.find(x => x.t >= from);
    const now = sn.at(-1);
    return before && now ? operatorDelivered(now) - operatorDelivered(before) : 0;
  } },
  { id: "collect", text: n => `Add ${n} new cards to your collection`, goals: [2, 4, 8], xp: 350, measure: (s, from) => Object.values(s.collected ?? {}).filter(c => c.t >= from).length },
  { id: "daily", text: n => `Solve ${n} daily challenges`, goals: [2, 3, 5], xp: 300, measure: (s, from) => Object.values(s.challenges ?? {}).filter(c => c.t >= from).length },
  { id: "updates", text: n => `Update your progress on ${n} different days`, goals: [2, 3, 5], xp: 250, measure: (s, from) => new Set(s.snapshots.filter(x => x.t >= from).map(x => new Date(x.t).toDateString())).size },
  { id: "mastery", text: n => `Have ${n} cards at mastery tier V or higher`, goals: [1, 3, 6], xp: 350, measure: s => collection(s).filter(c => c.mastery.tier >= 5).length },
  { id: "quiz", text: n => `Score ${n} in one shape quiz`, goals: [5, 8, 12], xp: 250, measure: s => s.quiz?.best ?? 0 },
  { id: "rare", text: n => `Own ${n} Rare-or-better cards`, goals: [1, 3, 6], xp: 350, measure: s => collection(s).filter(c => ["rare", "epic", "legendary", "mythic"].includes(c.rarity.id)).length },
];

export function weeklyQuests(s: State, t = Date.now()): Quest[] {
  const key = weekKey(t), from = weekStart(t);
  const r = rng(hashStr("quests-" + key));
  const pool = [...TEMPLATES];
  const out: Quest[] = [];
  for (let i = 0; i < 3; i++) {
    const tpl = pool.splice(Math.floor(r() * pool.length), 1)[0];
    const goal = tpl.goals[i];
    const progress = Math.max(0, tpl.measure(s, from));
    const id = `${key}:${tpl.id}`;
    out.push({ id, text: tpl.text(goal), goal, progress, xp: tpl.xp * (i + 1), done: progress >= goal, claimed: !!s.quests?.[id] });
  }
  return out;
}
