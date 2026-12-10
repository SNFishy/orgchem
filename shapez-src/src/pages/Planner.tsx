import { useMemo } from "react";
import { useStore, setState, latest, operatorLevel, lineRates, lineShape } from "../store";
import { SCENARIOS, requirement } from "../data/game";
import { Card, Shape, fmt, duration } from "../ui/common";

export function Planner() {
  const s = useStore(x => x);
  const scn = SCENARIOS[s.scenario];
  const snap = latest(s);
  const now = operatorLevel(snap);
  const plan = s.plan ?? { target: now + 10, by: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10), hoursPerDay: 2 };
  const set = (p: Partial<typeof plan>) => setState(st => ({ ...st, plan: { ...plan, ...p } }));
  const rates = lineRates(s);

  const result = useMemo(() => {
    const levels: Record<string, number> = {};
    const add: Record<string, number> = {};
    const shapes: Record<string, number> = {};
    scn.lines.forEach(l => { levels[l.id] = snap?.lines[l.id]?.level ?? 0; add[l.id] = 0; shapes[l.id] = 0; });
    let need = Math.max(0, plan.target - now);
    // Cheapest next level first: that's the fastest way to raise the Operator Level.
    let guard = 0;
    while (need > 0 && guard++ < 5000) {
      let best = scn.lines[0], cost = Infinity;
      for (const l of scn.lines) {
        const c = requirement(l, levels[l.id]) - (add[l.id] === 0 ? snap?.lines[l.id]?.progress ?? 0 : 0);
        if (c < cost) { cost = c; best = l; }
      }
      shapes[best.id] += Math.max(0, cost);
      levels[best.id]++; add[best.id]++; need--;
    }
    const days = Math.max(0.01, (new Date(plan.by + "T23:59").getTime() - Date.now()) / 864e5);
    const minutes = days * plan.hoursPerDay * 60;
    return { add, shapes, minutes, days, total: Object.values(shapes).reduce((a, b) => a + b, 0) };
  }, [s, plan.target, plan.by, plan.hoursPerDay]);

  return (
    <div className="page">
      <div className="page-h"><div><h1>Goal planner</h1><p className="muted">Pick a target Operator Level and a date. The plan finishes the cheapest levels first, then works out the shapes per minute each line needs.</p></div></div>
      <Card>
        <div className="row wrap gap">
          <label className="field">Target Operator Level<input type="number" min={now + 1} value={plan.target} onChange={e => set({ target: Number(e.target.value) })} /></label>
          <label className="field">By<input type="date" value={plan.by} onChange={e => set({ by: e.target.value })} /></label>
          <label className="field">Hours you play per day<input type="number" min={0.25} step={0.25} value={plan.hoursPerDay} onChange={e => set({ hoursPerDay: Number(e.target.value) })} /></label>
        </div>
        <div className="stats top-s">
          <div className="stat"><div><div className="stat-v">{now} → {plan.target}</div><div className="stat-l">Operator Level</div></div></div>
          <div className="stat"><div><div className="stat-v">{fmt(result.total)}</div><div className="stat-l">Shapes to deliver</div></div></div>
          <div className="stat"><div><div className="stat-v">{duration(result.minutes)}</div><div className="stat-l">Play time left ({Math.ceil(result.days)} days)</div></div></div>
          <div className="stat"><div><div className="stat-v">{fmt(result.total / result.minutes)}/min</div><div className="stat-l">Needed in total</div></div></div>
        </div>
        {!snap && <p className="muted small">Add your current levels on the Operator page first, so the plan starts from where you are.</p>}
      </Card>
      <Card title="Per goal line">
        <div className="table-wrap">
          <table className="totals">
            <thead><tr><th></th><th>Goal line</th><th className="num">+ Levels</th><th className="num">Shapes</th><th className="num">Need/min</th><th className="num hide-s">You now</th><th className="hide-s"></th></tr></thead>
            <tbody>
              {scn.lines.filter(l => result.add[l.id] > 0).map(l => {
                const needRate = result.shapes[l.id] / result.minutes;
                const have = rates[l.id];
                const code = lineShape(s, l.id);
                return (
                  <tr key={l.id}>
                    <td>{code ? <Shape code={code} size={36} /> : <div className="ros small">?</div>}</td>
                    <td>{l.name}<div className="muted small">Lv {snap?.lines[l.id]?.level ?? 0} → {(snap?.lines[l.id]?.level ?? 0) + result.add[l.id]}</div></td>
                    <td className="num">+{result.add[l.id]}</td>
                    <td className="num">{fmt(result.shapes[l.id])}</td>
                    <td className="num"><b>{fmt(needRate)}</b></td>
                    <td className="num hide-s">{have !== undefined ? fmt(have) : "—"}</td>
                    <td className="hide-s small">{have === undefined ? <span className="muted">no rate yet</span> : have >= needRate ? <span className="pill good">on track</span> : <span className="pill warn">×{(needRate / Math.max(have, 0.01)).toFixed(1)} needed</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="muted small">"You now" is your delivery rate between your last two updates. To get the "Need/min" rate, build more copies of that line (use the production calculator on its shape page).</p>
      </Card>
    </div>
  );
}
