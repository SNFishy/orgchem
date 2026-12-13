// Progress overview for the current difficulty: where you are, what's next, and how every goal line is doing.
import { useMemo, useState } from "react";
import { useStore, setState, operatorLevel, operatorDelivered, lineDelivered, lineShape, lineRates, DIFFICULTIES, peekDifficulty, switchDifficulty, shapeTotals, latest } from "../store";
import { SCENARIOS, MILESTONES_BY, ScenarioId, requirement } from "../data/game";
import { playerLevel } from "../progress";
import { collection } from "../collection";
import { Shape, fmt, ago, duration } from "../ui/common";
import { ShapeIcon } from "../shape/ShapeIcon";
import { shapesPerHour } from "./Session";

export const MS_STAT: Record<ScenarioId, string> = { regular: "msRegular", hard: "msHard", insane: "msInsane", hexagonal: "msHex" };
export const ICON: Record<ScenarioId, string> = { regular: "CuCuCuCu", hard: "RrRuRrRu:RuRrRuRr:SrSgSrSg", insane: "CuRbCuRb:CrRuCrRu:CuRbCuRb:CuRuCuRu", hexagonal: "HrHgHbHyHcHm" };

export function Difficulty() {
  const s = useStore(x => x);
  const scn = s.scenario;
  const def = SCENARIOS[scn];
  const snap = latest(s);
  const ms = MILESTONES_BY[scn];
  const msDone = snap?.milestone ?? s.stats?.[MS_STAT[scn]]?.v ?? -1;
  const lv = useMemo(() => playerLevel(s), [s]);
  const totals = useMemo(() => new Map(shapeTotals(s).map(t => [t.code, t.total])), [s]);
  const owned = useMemo(() => new Set(collection(s).map(c => c.code)), [s]);
  const rates = lineRates(s);
  const perHour = useMemo(() => shapesPerHour(s), [s]);
  const [sel, setSel] = useState<number | null>(null);
  const nextMs = ms.list.find(m => m.n > msDone);
  const shown = ms.list.find(m => m.n === (sel ?? nextMs?.n)) ?? nextMs;
  const setMs = (n: number) => setState(x => ({ ...x, stats: { ...x.stats, [MS_STAT[scn]]: { v: n, t: Date.now(), src: "manual" } } }));

  const lines = def.lines.map(l => {
    const ls = snap?.lines[l.id] ?? { level: 0, progress: 0 };
    const need = requirement(l, ls.level);
    const rate = rates[l.id] ?? 0;
    return { l, ls, need, frac: Math.min(1, ls.progress / need), rate, eta: rate > 0 ? (need - ls.progress) / rate : Infinity, code: lineShape(s, l.id) };
  });
  const closest = [...lines].sort((a, b) => b.frac - a.frac)[0];

  return (
    <div className="page">
      <section className="prog-head">
        <div className="ph-id">
          <ShapeIcon code={ICON[scn]} size={64} />
          <div>
            <div className="eyebrow">{snap?.saveName ? `${snap.saveName} · ` : ""}{snap ? `updated ${ago(snap.t)}` : "no save loaded yet"}</div>
            <h1>{def.name}</h1>
          </div>
        </div>
        <a className="btn primary" href="#/import">{snap ? "Update from save" : "Load your save"}</a>
      </section>

      <div className="kpis">
        <div className="kpi accent"><span>Operator level</span><b>{snap ? operatorLevel(snap) : "—"}</b><small>{closest && snap ? `${closest.l.name} is ${Math.round(closest.frac * 100)}% to the next` : "load a save to see it"}</small></div>
        <div className="kpi"><span>Milestone</span><b>{msDone >= 0 ? `${msDone} / ${Math.max(11, ms.list.length - 1)}` : "—"}</b><small>{nextMs ? `next: ${nextMs.name}` : msDone >= 0 ? "all done" : "set it below"}</small></div>
        <div className="kpi"><span>Delivered to goal lines</span><b>{snap ? fmt(operatorDelivered(snap)) : "—"}</b><small>{perHour ? `${fmt(perHour)} shapes/hour lately` : " "}</small></div>
        <div className="kpi"><span>Player level</span><b>{lv.level}</b><small>{lv.title}</small></div>
      </div>

      {ms.list.length > 0 ? (
        <section className="card roadmap">
          <div className="card-h"><h2>Milestones</h2><span className="muted small">{ms.note ?? "Tap a milestone to see what it needs."}</span></div>
          <div className="rm-track">
            {ms.list.map(m => {
              const st = m.n <= msDone ? "done" : m.n === nextMs?.n ? "current" : "locked";
              return (
                <button key={m.n} className={`rm-node ${st} ${shown?.n === m.n ? "sel" : ""}`} onClick={() => setSel(m.n)} title={`#${m.n} ${m.name}`}>
                  <span className="rm-dot">{st === "done" ? "✓" : m.n}</span><span className="rm-l">{m.name}</span>
                </button>
              );
            })}
          </div>
          {shown && (
            <div className="rm-detail">
              <div className="rm-dh">
                <div><div className="eyebrow">Milestone #{shown.n}{shown.n <= msDone ? " · done" : shown.n === nextMs?.n ? " · up next" : ""}</div><h3>{shown.name}</h3><div className="muted small">Unlocks {shown.unlocks.join(", ")}</div></div>
                {shown.n > msDone ? <button className="btn" onClick={() => setMs(shown.n)}>I've finished this</button> : <button className="btn" onClick={() => setMs(shown.n - 1)}>Not finished yet</button>}
              </div>
              {shown.shapes.length > 0 && (
                <div className="rm-shapes">
                  {shown.shapes.map(x => {
                    const have = Math.min(x.amount, totals.get(x.code) ?? 0);
                    const done = shown.n <= msDone || have >= x.amount;
                    return (
                      <div key={x.code} className={`rm-shape ${done ? "done" : ""}`}>
                        <Shape code={x.code} size={54} />
                        <div className="grow"><div className="bar"><div style={{ width: `${(done ? 1 : have / x.amount) * 100}%` }} /></div>
                          <small>{done ? "✓ done" : `${fmt(have)} / ${fmt(x.amount)}`}{owned.has(x.code) ? " · in collection" : ""}{x.goalLine ? " · becomes a goal line" : ""}</small></div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      ) : <section className="card"><p className="muted">{ms.note}</p></section>}

      <div className="section-h"><h2>Goal lines</h2><a href="#/operator">Edit levels →</a></div>
      <div className="gl-grid">
        {lines.map(x => (
          <a key={x.l.id} href="#/operator" className="gl">
            <div className="gl-top">{x.code ? <ShapeIcon code={x.code} size={46} /> : <span className="gl-q">?</span>}<div className="grow"><b>{x.l.name}</b><span>{fmt(lineDelivered(scn, x.l.id, x.ls))} delivered</span></div><span className="gl-lv">{x.ls.level}</span></div>
            <div className="bar"><div style={{ width: `${x.frac * 100}%` }} /></div>
            <small>{fmt(x.ls.progress)} / {fmt(x.need)}{x.ls.progress >= x.need ? " · ready" : isFinite(x.eta) ? ` · ~${duration(x.eta)}` : ""}</small>
          </a>
        ))}
      </div>

      <div className="section-h"><h2>Other difficulties</h2><span className="muted small">Each one is tracked separately</span></div>
      <div className="diff-strip">
        {DIFFICULTIES.map(id => {
          const o = peekDifficulty(id);
          const sn = o.snapshots.at(-1);
          return (
            <button key={id} className={`ds d-${id} ${id === scn ? "on" : ""}`} onClick={() => switchDifficulty(id)}>
              <ShapeIcon code={ICON[id]} size={34} />
              <span><b>{SCENARIOS[id].name}</b><small>{sn ? `Operator ${operatorLevel(sn)} · ${ago(sn.t)}` : "not started"}</small></span>
            </button>
          );
        })}
      </div>
      <p className="muted small">More: <a href="#/plan">goal planner</a> · <a href="#/totals">shape totals</a> · <a href="#/session">play session</a> · <a href="#/records">records</a> · <a href="#/wrapped">Factory Wrapped</a></p>
    </div>
  );
}
