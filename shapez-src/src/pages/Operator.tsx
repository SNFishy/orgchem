import { rateDrops } from "../alerts";
import { useEffect, useState } from "react";
import { useStore, setState, lineShape, latest, operatorLevel, lineRates, uid, LineState } from "../store";
import { SCENARIOS, MILESTONES, requirement, reward, ScenarioId, LEVEL_CAP_AMOUNT } from "../data/game";
import { Card, Bar, Shape, fmt, full, duration, toast } from "../ui/common";
import { parse, toCode, trim } from "../shape/code";
import { ShapeIcon } from "../shape/ShapeIcon";

export function Operator() {
  const s = useStore(x => x);
  const scn = SCENARIOS[s.scenario];
  const snap = latest(s);
  const rates = lineRates(s);
  const [draft, setDraft] = useState<Record<string, LineState>>({});
  const [lvl, setLvl] = useState<string>("");
  const [ms, setMs] = useState<number>(snap?.milestone ?? 11);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const d: Record<string, LineState> = {};
    scn.lines.forEach(l => (d[l.id] = snap?.lines[l.id] ?? { level: 0, progress: 0 }));
    setDraft(d);
    setLvl(snap?.operatorLevel !== undefined ? String(snap.operatorLevel) : "");
    setMs(snap?.milestone ?? 11);
  }, [snap?.id, s.scenario]);

  const save = () => {
    setState(st => ({ ...st, snapshots: [...st.snapshots, {
      id: uid(), t: Date.now(), source: "manual", scenario: st.scenario,
      operatorLevel: lvl === "" ? undefined : Number(lvl), milestone: ms, lines: draft,
      shapeCounts: snap?.shapeCounts ?? {}, saveName: snap?.saveName,
    }] }));
    setEditing(false);
    toast("Progress saved");
  };

  const shown = editing ? draft : snap?.lines ?? {};
  const level = editing ? (lvl === "" ? Object.values(draft).reduce((a, l) => a + l.level, 0) : Number(lvl)) : operatorLevel(snap);

  return (
    <div className="page">
      <div className="page-h">
        <div>
          <h1>Operator</h1>
          <p className="muted">Each goal line levels up on its own. Every level you finish adds 1 to your Operator Level.</p>
        </div>
        <div className="row gap">
          {editing ? <><button className="btn" onClick={() => setEditing(false)}>Cancel</button><button className="btn primary" onClick={save}>Save progress</button></>
            : <button className="btn primary" onClick={() => setEditing(true)}>Update by hand</button>}
        </div>
      </div>

      <RateAlerts />
      <section className="op-head card">
        <div className="op-level"><ShapeIcon code="CcCcP-P-:WwWwCcCc:----WwWw" size={84} /><div><span>Operator Level</span><b>{level}</b></div></div>
        {editing && (
          <label className="field">Operator Level shown in game (optional)
            <input type="number" min={0} value={lvl} placeholder="add up the lines" onChange={e => setLvl(e.target.value)} />
          </label>
        )}
        <div className="muted small">{snap ? `Last updated ${new Date(snap.t).toLocaleString()} (${snap.source === "save" ? "from a save" : "by hand"})` : "No progress yet: press “Update by hand” or import a save."}</div>
      </section>

      <div className="lines">
        {scn.lines.map(def => {
          const ls = shown[def.id] ?? { level: 0, progress: 0 };
          const need = requirement(def, ls.level);
          const rate = rates[def.id] ?? 0;
          const eta = rate > 0 ? (need - ls.progress) / rate : Infinity;
          const rw = reward(ls.level + 1, s.scenario);
          const upd = (p: Partial<LineState>) => setDraft(d => ({ ...d, [def.id]: { ...ls, ...p } }));
          return (
            <section className="card line" key={def.id}>
              <div className="row gap center">
                {lineShape(s, def.id) ? <Shape code={lineShape(s, def.id)!} size={58} /> : <div className="ros" title="Random Operator Shape: changes per save seed">?</div>}
                <div className="grow">
                  <div className="row between"><b>{def.name}</b><span className="pill">Lv {ls.level}</span></div>
                  <Bar value={ls.progress / need} tone={ls.level >= def.capLevel ? "gold" : "cyan"} />
                  <div className="row between small"><span>{fmt(ls.progress)} / {fmt(need)}</span><span className="muted">{(100 * ls.progress / need).toFixed(1)}%</span></div>
                </div>
              </div>
              {!def.shape && <RosInput id={def.id} value={s.ros?.[def.id] ?? ""} />}
              {editing ? (
                <div className="row gap">
                  <label className="field">Level<input type="number" min={0} value={ls.level} onChange={e => upd({ level: Math.max(0, Number(e.target.value)) })} /></label>
                  <label className="field">Progress<input type="number" min={0} value={ls.progress} onChange={e => upd({ progress: Math.max(0, Number(e.target.value)) })} /></label>
                </div>
              ) : (
                <details>
                  <summary>Next levels, rewards and ETA</summary>
                  <table className="mini">
                    <tbody>
                      {[0, 1, 2, 3, 4].map(k => <tr key={k}><td>Lv {ls.level + k} → {ls.level + k + 1}</td><td>{full(requirement(def, ls.level + k))}</td></tr>)}
                    </tbody>
                  </table>
                  <div className="small">Next reward: {rw.platformUnits} platform units, {fmt(rw.blueprintPoints)} blueprint points, {rw.researchPoints} research points.</div>
                  <div className="small">Growth {def.growth}% per level, reaching the cap of {fmt(LEVEL_CAP_AMOUNT)} at level {def.capLevel}.</div>
                  <div className="small">{rate > 0 ? `Rate ${fmt(rate)}/min → next level in about ${duration(eta)}.` : "Update twice (a few hours apart) to see your rate and ETA."}</div>
                </details>
              )}
            </section>
          );
        })}
      </div>

      <Card title="Milestones">
        {editing && (
          <label className="field">Last milestone finished
            <select value={ms} onChange={e => setMs(Number(e.target.value))}>{MILESTONES.map(m => <option key={m.n} value={m.n}>#{m.n} {m.name}</option>)}</select>
          </label>
        )}
        <ol className="timeline">
          {MILESTONES.map(m => {
            const done = (editing ? ms : snap?.milestone ?? -1) >= m.n;
            return (
              <li key={m.n} className={done ? "done" : ""}>
                <div className="tl-dot">{done ? "✓" : m.n}</div>
                <div className="grow">
                  <b>#{m.n} {m.name}</b>
                  <div className="muted small">Unlocks {m.unlocks.join(", ")}</div>
                  <div className="row wrap gap-s">{m.shapes.map(x => <Shape key={x.code} code={x.code} size={36} />)}</div>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="muted small">Regular scenario milestones, from the shapez 2 wiki.</p>
      </Card>
    </div>
  );
}

function RosInput({ id, value }: { id: string; value: string }) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  const p = parse(v);
  const save = (x: string) => {
    setV(x);
    const q = parse(x);
    if (q.ok && q.shape) setState(st => ({ ...st, ros: { ...st.ros, [id]: toCode(trim(q.shape!)) } }));
    if (!x.trim()) setState(st => { const r = { ...st.ros }; delete r[id]; return { ...st, ros: r }; });
  };
  return (
    <div className="ros-in">
      <input className={`code-in ${v && !p.ok ? "bad" : ""}`} placeholder="Type the shape this line wants right now" value={v} onChange={e => save(e.target.value)} spellCheck={false} aria-label="Current random shape" />
      {p.ok && value && <a className="btn" href={`#/shape/${encodeURIComponent(value)}`}>Recipe →</a>}
    </div>
  );
}

export function RateAlerts() {
  const s = useStore(x => x);
  const drops = rateDrops(s);
  if (!drops.length) return null;
  return (
    <section className="card alert-card">
      <header className="card-h"><h2>⚠ {drops.length} goal line{drops.length > 1 ? "s" : ""} slowed down</h2><span className="muted small">since your last update</span></header>
      {drops.map(d => (
        <div key={d.id} className="row gap center alert-row">
          {d.shape ? <Shape code={d.shape} size={40} /> : null}
          <div className="grow"><b>{d.name}</b><div className="small muted">{Math.round(d.before).toLocaleString()}/min → {Math.round(d.now).toLocaleString()}/min ({Math.round(d.drop * 100)}% down). Check for a full belt, a missing colour or a stuck train.</div></div>
        </div>
      ))}
    </section>
  );
}
