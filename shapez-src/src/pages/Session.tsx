import { useEffect, useMemo, useState } from "react";
import { useStore, setState, shapeTotals, latest, uid, State } from "../store";
import { MILESTONES_BY } from "../data/game";
import { Card, Shape, Bar, fmt, duration, toast } from "../ui/common";
import { liveStatus, onLive } from "../live";

const totalShapes = (s: State) => shapeTotals(s).reduce((a, t) => a + t.total, 0);
const hms = (ms: number) => { const t = Math.floor(ms / 1000); return `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };

/** Shapes per hour from your history: total growth between the first and latest update (last 14 days). */
export function shapesPerHour(s: State) {
  const snaps = s.snapshots.filter(x => x.t > Date.now() - 14 * 864e5);
  const sessions = (s.sessions ?? []).filter(x => x.end > x.t);
  const sHours = sessions.reduce((a, x) => a + (x.end - x.t) / 36e5, 0);
  if (sHours > 0.5) return sessions.reduce((a, x) => a + x.shapes, 0) / sHours;
  if (snaps.length < 2) return 0;
  const tot = (sn: typeof snaps[0]) => Object.values(sn.shapeCounts ?? {}).reduce((a, b) => a + b, 0);
  const gain = tot(snaps.at(-1)!) - tot(snaps[0]);
  const days = (snaps.at(-1)!.t - snaps[0].t) / 864e5;
  // Without session data, assume about 2 hours of play a day.
  return days > 0 && gain > 0 ? gain / (days * 2) : 0;
}

export function Session() {
  const s = useStore(x => x);
  const [now, setNow] = useState(Date.now());
  const [live, setLive] = useState(liveStatus());
  useEffect(() => onLive(() => setLive(liveStatus())), []);
  useEffect(() => { if (!s.session) return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, [s.session]);
  const total = useMemo(() => totalShapes(s), [s]);
  const made = s.session ? Math.max(0, total - s.session.base) : 0;
  const el = s.session ? now - s.session.start : 0;
  const rate = el > 60_000 ? made / (el / 36e5) : 0;
  const start = () => setState(x => ({ ...x, session: { start: Date.now(), base: totalShapes(x) } }));
  const stop = () => {
    const ss = s.session!;
    setState(x => ({ ...x, session: undefined, sessions: [...(x.sessions ?? []), { id: uid(), t: ss.start, end: Date.now(), shapes: made }].slice(-200) }));
    toast(`Session saved: ${fmt(made)} shapes in ${duration((Date.now() - ss.start) / 60000)}`);
  };
  const past = [...(s.sessions ?? [])].reverse().slice(0, 12);
  const bestRate = Math.max(0, ...(s.sessions ?? []).filter(x => x.end - x.t > 6e5).map(x => x.shapes / ((x.end - x.t) / 36e5)));

  return (
    <div className="page">
      <div className="page-h"><div><h1>Play session</h1><p className="muted">Start the timer when you start playing. With live mode on, new saves come in every minute and the shape count climbs on its own.</p></div></div>
      <section className={`session card glow ${s.session ? "running" : ""}`}>
        <div className="sess-clock">{hms(el)}</div>
        <div className="stats">
          <div className="stat"><div><div className="stat-v">{fmt(made)}</div><div className="stat-l">Shapes this session</div></div></div>
          <div className="stat"><div><div className="stat-v">{rate ? fmt(rate) : "—"}</div><div className="stat-l">Shapes per hour</div></div></div>
          <div className="stat"><div><div className="stat-v">{bestRate ? fmt(bestRate) : "—"}</div><div className="stat-l">Best rate</div></div></div>
        </div>
        <div className="row gap-s center">
          {s.session ? <button className="btn danger" onClick={stop}>Stop and save</button> : <button className="btn primary big" onClick={start}>▶ Start session</button>}
          <span className="small muted">{s.live ? `Live mode: ${live.msg}` : <>Live mode is off. <a href="#/settings">Turn it on</a> on your PC, or <a href="#/import">import a save</a> before you stop.</>}</span>
        </div>
      </section>
      <Countdown />
      <Card title="Past sessions">
        {past.length ? (
          <table className="mini wide"><thead><tr><th>Started</th><th>Length</th><th>Shapes</th><th>Per hour</th></tr></thead><tbody>
            {past.map(x => <tr key={x.id}><td>{new Date(x.t).toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td><td>{duration((x.end - x.t) / 60000)}</td><td>{fmt(x.shapes)}</td><td>{fmt(x.shapes / Math.max(1 / 60, (x.end - x.t) / 36e5))}</td></tr>)}
          </tbody></table>
        ) : <p className="muted">No sessions yet.</p>}
      </Card>
    </div>
  );
}

/** Estimated finish date for the next milestone on this difficulty. */
export function Countdown() {
  const s = useStore(x => x);
  const list = MILESTONES_BY[s.scenario].list;
  const snap = latest(s);
  const msKey = { regular: "msRegular", hard: "msHard", insane: "msInsane", hexagonal: "msHex" }[s.scenario];
  const done = snap?.milestone ?? s.stats?.[msKey]?.v ?? -1;
  const next = list.find(m => m.n > done && m.shapes.length > 0);
  const totals = useMemo(() => new Map(shapeTotals(s).map(t => [t.code, t.total])), [s]);
  const rate = useMemo(() => shapesPerHour(s), [s]);
  if (!list.length) return <Card title="Milestone countdown"><p className="muted small">{MILESTONES_BY[s.scenario].note}</p></Card>;
  if (!next) return <Card title="Milestone countdown"><p>Every milestone is done on this difficulty. 🎉</p></Card>;
  const rows = next.shapes.map(x => ({ ...x, have: Math.min(x.amount, totals.get(x.code) ?? 0) }));
  const need = rows.reduce((a, r) => a + r.amount, 0), have = rows.reduce((a, r) => a + r.have, 0);
  if (need === 0) return null;
  const hours = rate > 0 ? (need - have) / rate : Infinity;
  const per = (s.plan?.hoursPerDay ?? 2);
  const eta = isFinite(hours) ? new Date(Date.now() + (hours / per) * 864e5) : null;
  return (
    <Card title={`Countdown to milestone #${next.n}: ${next.name}`} action={<span className="pill">{Math.round((100 * have) / need)}%</span>}>
      <Bar value={have / need} tone="magenta" />
      <p className="small">{eta ? <>About <b>{duration(hours * 60)}</b> of play at {fmt(rate)} shapes/hour. At {per} hours a day that's <b>{eta.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</b>.</> : "Play a session or import a couple of saves to get an estimate."}</p>
      <div className="row wrap gap">{rows.map(r => <div key={r.code} className="cd-shape"><Shape code={r.code} size={44} /><small>{fmt(r.have)} / {fmt(r.amount)}</small></div>)}</div>
      {done < 0 && <p className="small">Counting from the start. <a href="#/difficulty">Set the milestone you're on</a> for an accurate countdown.</p>}
      <p className="muted small">Unlocks: {next.unlocks.join(", ")}. Hours a day come from the <a href="#/plan">goal planner</a>.</p>
    </Card>
  );
}
