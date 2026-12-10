// Goal-line rate alerts: if a line's delivery rate drops a lot between your last two updates, something
// upstream has probably jammed (a full belt, a missing colour, a broken train route).
import { State, lineDelivered, measured } from "./store";
import { SCENARIOS } from "./data/game";

export interface RateDrop { id: string; name: string; shape?: string; before: number; now: number; drop: number; at: number }

export function rateDrops(s: State, threshold = 0.5): RateDrop[] {
  const snaps = s.snapshots.filter(x => x.scenario === s.scenario);
  const out: RateDrop[] = [];
  for (const def of SCENARIOS[s.scenario].lines) {
    const m = measured(snaps, def.id);
    if (m.length < 3) continue;
    const [a, b, c] = m.slice(-3);
    const mins1 = (b.t - a.t) / 6e4, mins2 = (c.t - b.t) / 6e4;
    if (mins1 < 1 || mins2 < 1) continue;
    const r1 = (lineDelivered(s.scenario, def.id, b.lines[def.id]) - lineDelivered(s.scenario, def.id, a.lines[def.id])) / mins1;
    const r2 = (lineDelivered(s.scenario, def.id, c.lines[def.id]) - lineDelivered(s.scenario, def.id, b.lines[def.id])) / mins2;
    if (r1 > 1 && r2 < r1 * (1 - threshold)) out.push({ id: def.id, name: def.name, shape: def.shape ?? s.ros?.[def.id], before: r1, now: Math.max(0, r2), drop: 1 - Math.max(0, r2) / r1, at: c.t });
  }
  return out.sort((x, y) => y.drop - x.drop);
}
