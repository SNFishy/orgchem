import { useMemo } from "react";
import { useStore, setState, operatorLevel, operatorDelivered, lineDelivered, Snapshot, DIFFICULTIES, peekDifficulty, switchDifficulty, shapeTotals } from "../store";
import { SCENARIOS, MILESTONES_BY, ScenarioId, requirement } from "../data/game";
import { allStats } from "../progress";
import { collection } from "../collection";
import { Card, Bar, Shape, fmt, ago } from "../ui/common";
import { ShapeIcon } from "../shape/ShapeIcon";
import { Countdown } from "./Session";

const MS_STAT: Record<ScenarioId, string> = { regular: "msRegular", hard: "msHard", insane: "msInsane", hexagonal: "msHex" };
export const ICON: Record<ScenarioId, string> = { regular: "CuCuCuCu", hard: "RrRuRrRu:RuRrRuRr:SrSgSrSg", insane: "CuRbCuRb:CrRuCrRu:CuRbCuRb:CuRuCuRu", hexagonal: "HrHgHbHyHcHm" };

export function Difficulty() {
  const s = useStore(x => x);
  const scn = s.scenario;
  const def = SCENARIOS[scn];
  const snaps: Snapshot[] = s.snapshots.filter(x => x.scenario === scn);
  const snap = snaps.at(-1);
  const ms = MILESTONES_BY[scn];
  const msDone = snap?.milestone ?? s.stats?.[MS_STAT[scn]]?.v ?? -1;
  const owned = useMemo(() => new Set(collection(s).map(c => c.code)), [s]);
  const stat = allStats(s).find(x => x.def.id === MS_STAT[scn]);
  const allShapes = ms.list.flatMap(m => m.shapes.map(x => x.code));
  const got = allShapes.filter(c => owned.has(c)).length;

  return (
    <div className="page">
      <div className="page-h">
        <div><h1>{def.name} overview</h1><p className="muted">Each difficulty is tracked separately, like its own site. Everything in the app now shows {def.name} only.</p></div>
      </div>
      <div className="diff-tabs">
        {DIFFICULTIES.map(id => {
          const other = peekDifficulty(id);
          const sn = other.snapshots.at(-1);
          const shapes = shapeTotals(other).reduce((a, t) => a + t.total, 0);
          return (
            <button key={id} className={`diff-tab d-${id} ${scn === id ? "on" : ""}`} onClick={() => switchDifficulty(id)}>
              <ShapeIcon code={ICON[id]} size={44} />
              <span><b>{SCENARIOS[id].name}</b><small>{sn ? `Operator ${operatorLevel(sn)} · ${fmt(shapes)} shapes` : "Not started"}</small></span>
            </button>
          );
        })}
      </div>

      <div className="stats">
        <div className="stat"><div><div className="stat-v">{snap ? operatorLevel(snap) : "—"}</div><div className="stat-l">Operator Level</div></div></div>
        <div className="stat"><div><div className="stat-v">{msDone >= 0 ? `#${msDone}` : "—"}</div><div className="stat-l">Last milestone</div></div></div>
        <div className="stat"><div><div className="stat-v">{snap ? fmt(operatorDelivered(snap)) : "—"}</div><div className="stat-l">Delivered to goal lines</div></div></div>
        <div className="stat"><div><div className="stat-v">{got}/{allShapes.length || "?"}</div><div className="stat-l">Milestone shapes collected</div></div></div>
      </div>

      <Card title="Scenario rules">
        <div className="row wrap gap-s">
          <span className="tag">{def.parts} parts per layer</span><span className="tag">Up to {def.maxLayers} layers</span>
          <span className="tag">{def.lines.length} goal lines</span><span className="tag">{snaps.length} updates logged</span>
          {snap && <span className="tag">Last update {ago(snap.t)}</span>}
          {stat && stat.reached > 0 && <span className="tag">🏅 {stat.def.tiers[stat.reached - 1].name}</span>}
        </div>
      </Card>

      <Countdown />
      <Card title="Goal lines" action={<a className="link" href="#/operator" onClick={() => setState(x => ({ ...x, scenario: scn }))}>Update levels →</a>}>
        <div className="lines">
          {def.lines.map(l => {
            const ls = snap?.lines[l.id] ?? { level: 0, progress: 0 };
            const need = requirement(l, ls.level);
            return (
              <div key={l.id} className="row gap-s center diff-line">
                {l.shape ? <Shape code={l.shape} size={40} /> : <div className="ros small">?</div>}
                <div className="grow">
                  <div className="row between small"><b>{l.name}</b><span className="pill">Lv {ls.level}</span></div>
                  <Bar value={ls.progress / need} />
                  <div className="small muted">{fmt(lineDelivered(scn, l.id, ls))} delivered in total</div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="Milestones">
        {ms.note && <p className="muted small">{ms.note}</p>}
        <ol className="timeline">
          {ms.list.map(m => (
            <li key={m.n} className={msDone >= m.n ? "done" : ""}>
              <div className="tl-dot">{msDone >= m.n ? "✓" : m.n}</div>
              <div className="grow">
                <b>#{m.n} {m.name}</b>
                <div className="row wrap gap-s top-s">{m.shapes.map(x => <span key={x.code} className={`ms-shape ${owned.has(x.code) ? "owned" : ""}`} title={owned.has(x.code) ? "In your collection" : "Not delivered yet"}><Shape code={x.code} size={38} /><small>×{fmt(x.amount)}</small></span>)}</div>
              </div>
            </li>
          ))}
        </ol>
        <label className="field top-s">Best milestone reached in {def.name}
          <select value={s.stats?.[MS_STAT[scn]]?.v ?? -1} onChange={e => setState(x => ({ ...x, stats: { ...x.stats, [MS_STAT[scn]]: { v: Number(e.target.value), t: Date.now(), src: "manual" } } }))}>
            <option value={-1}>Not started</option>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i}>#{i}</option>)}
          </select>
        </label>
      </Card>
    </div>
  );
}
