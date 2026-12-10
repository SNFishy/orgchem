import { useEffect, useMemo, useRef, useState } from "react";
import { useStore, operatorLevel, operatorDelivered, Snapshot, State } from "../store";
import { SCENARIOS } from "../data/game";
import { Card, fmt } from "../ui/common";

interface Pt { t: number; v: number }

/** Single-series line chart with a crosshair tooltip. */
function LineChart({ data, label, format = fmt }: { data: Pt[]; label: string; format?: (n: number) => string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(640);
  useEffect(() => {
    if (!box.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, [data.length >= 2]);
  const H = W < 500 ? 180 : 220, L = 52, R = 14, T = 14, B = 28;
  if (data.length < 2) return <p className="muted small">Needs at least two updates to draw.</p>;
  const t0 = data[0].t, t1 = data[data.length - 1].t || t0 + 1;
  const vmax = Math.max(...data.map(d => d.v)) || 1;
  const x = (t: number) => L + ((t - t0) / Math.max(1, t1 - t0)) * (W - L - R);
  const y = (v: number) => T + (1 - v / vmax) * (H - T - B);
  const ticks = [0, 0.5, 1].map(f => f * vmax);
  const path = data.map((d, i) => `${i ? "L" : "M"}${x(d.t).toFixed(1)},${y(d.v).toFixed(1)}`).join(" ");
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    let best = 0;
    data.forEach((d, i) => { if (Math.abs(x(d.t) - px) < Math.abs(x(data[best].t) - px)) best = i; });
    setHover(best);
  };
  const h = hover !== null ? data[hover] : null;
  const date = (t: number) => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  return (
    <div className="chart" ref={box}>
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {ticks.map(v => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="rgba(141,150,194,.18)" /><text x={L - 8} y={y(v) + 4} textAnchor="end" className="ax">{format(v)}</text></g>)}
        <text x={L} y={H - 8} className="ax">{date(t0)}</text>
        <text x={W - R} y={H - 8} textAnchor="end" className="ax">{date(t1)}</text>
        <path d={`${path} L${x(t1)},${y(0)} L${x(t0)},${y(0)} Z`} fill="rgba(63,230,240,.08)" />
        <path d={path} fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinejoin="round" />
        {h && <>
          <line x1={x(h.t)} x2={x(h.t)} y1={T} y2={H - B} stroke="rgba(232,236,255,.35)" />
          <circle cx={x(h.t)} cy={y(h.v)} r="5" fill="var(--cyan)" stroke="var(--bg)" strokeWidth="2" />
        </>}
      </svg>
      {h && <div className="tip" style={{ left: `${(x(h.t) / W) * 100}%` }}><b>{format(h.v)}</b><span>{new Date(h.t).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span></div>}
    </div>
  );
}

function week(s: State, from: number, to: number) {
  const snaps = s.snapshots.filter(x => x.scenario === s.scenario);
  const before = [...snaps].reverse().find(x => x.t < from);
  const inside = snaps.filter(x => x.t >= from && x.t < to);
  const end = inside.at(-1);
  const start = before ?? inside[0];
  const lv = end && start ? operatorLevel(end) - operatorLevel(start) : 0;
  const del = end && start ? operatorDelivered(end) - operatorDelivered(start) : 0;
  const logged = s.log.filter(l => l.t >= from && l.t < to).reduce((a, l) => a + l.amount, 0);
  const ch = Object.values(s.challenges ?? {}).filter(c => c.t >= from && c.t < to).length;
  let best = "", bestGain = 0;
  if (end && start) for (const d of SCENARIOS[s.scenario].lines) {
    const g = (end.lines[d.id]?.level ?? 0) - (start.lines[d.id]?.level ?? 0);
    if (g > bestGain) { bestGain = g; best = d.name; }
  }
  return { lv, del: del + logged, ch, best, bestGain, updates: inside.length };
}

export function History() {
  const s = useStore(x => x);
  const snaps: Snapshot[] = s.snapshots.filter(x => x.scenario === s.scenario);
  const lvl = snaps.map(x => ({ t: x.t, v: operatorLevel(x) }));
  const del = snaps.map(x => ({ t: x.t, v: operatorDelivered(x) }));
  const rate = snaps.slice(1).map((x, i) => ({ t: x.t, v: Math.max(0, (operatorDelivered(x) - operatorDelivered(snaps[i])) / Math.max(1, (x.t - snaps[i].t) / 60000)) }));
  const now = Date.now(), wk = 7 * 864e5;
  const startOfWeek = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }, []);
  const tw = week(s, startOfWeek, now + 1), lw = week(s, startOfWeek - wk, startOfWeek);
  const delta = (a: number, b: number) => (b === 0 ? "" : ` (${a >= b ? "+" : ""}${Math.round(((a - b) / Math.max(1, b)) * 100)}% vs last week)`);

  return (
    <div className="page">
      <div className="page-h"><div><h1>History</h1><p className="muted">Built from every update you've imported or typed in.</p></div></div>
      <Heatmap s={s} />
      <Card title="This week's factory report" className="report">
        <div className="stats">
          <div className="stat"><div><div className="stat-v">+{tw.lv}</div><div className="stat-l">Operator levels{delta(tw.lv, lw.lv)}</div></div></div>
          <div className="stat"><div><div className="stat-v">{fmt(tw.del)}</div><div className="stat-l">Shapes delivered{delta(tw.del, lw.del)}</div></div></div>
          <div className="stat"><div><div className="stat-v">{tw.ch}</div><div className="stat-l">Challenges solved</div></div></div>
          <div className="stat"><div><div className="stat-v">{tw.best || "—"}</div><div className="stat-l">{tw.best ? `Busiest line (+${tw.bestGain} levels)` : "Busiest line"}</div></div></div>
        </div>
        <p className="muted small">{tw.updates ? `${tw.updates} update${tw.updates > 1 ? "s" : ""} this week.` : "No updates yet this week. Import a save to fill this in."} The week starts on Monday.</p>
      </Card>
      <Card title="Operator Level over time"><LineChart data={lvl} label="Operator Level over time" format={n => String(Math.round(n))} /></Card>
      <Card title="Shapes delivered to goal lines (running total)"><LineChart data={del} label="Shapes delivered over time" /></Card>
      <Card title="Delivery rate between updates (shapes/min)"><LineChart data={rate} label="Shapes per minute between updates" /></Card>
      {snaps.length > 0 && (
        <Card title="All updates">
          <div className="table-wrap">
            <table className="totals">
              <thead><tr><th>When</th><th>From</th><th className="num">Operator</th><th className="num">Delivered</th></tr></thead>
              <tbody>{[...snaps].reverse().map(x => <tr key={x.id}><td>{new Date(x.t).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</td><td>{x.source === "save" ? x.saveName ?? "save" : "by hand"}</td><td className="num">{operatorLevel(x)}</td><td className="num">{fmt(operatorDelivered(x))}</td></tr>)}</tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

/** GitHub-style calendar of the days you played (updates, logged shapes, challenges and sessions). */
export function Heatmap({ s, weeks = 26 }: { s: State; weeks?: number }) {
  const [hover, setHover] = useState<{ d: Date; n: number } | null>(null);
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    const add = (t: number, n = 1) => { const k = new Date(t).toDateString(); m.set(k, (m.get(k) ?? 0) + n); };
    s.snapshots.forEach(x => add(x.t));
    s.log.forEach(x => add(x.t));
    Object.values(s.challenges ?? {}).forEach(x => add(x.t));
    (s.sessions ?? []).forEach(x => add(x.t, 1 + Math.floor((x.end - x.t) / 36e5)));
    return m;
  }, [s]);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const end = new Date(today); end.setDate(end.getDate() + (6 - ((today.getDay() + 6) % 7)));
  const start = new Date(end); start.setDate(start.getDate() - weeks * 7 + 1);
  const days: { d: Date; n: number }[] = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) days.push({ d: new Date(d), n: d > today ? -1 : counts.get(d.toDateString()) ?? 0 });
  const active = days.filter(x => x.n > 0).length;
  const lvl = (n: number) => (n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);
  const months: { i: number; label: string }[] = [];
  for (let w = 0; w < weeks; w++) { const d = days[w * 7].d; if (w === 0 || d.getDate() <= 7) months.push({ i: w, label: d.toLocaleDateString(undefined, { month: "short" }) }); }
  return (
    <Card title="Days you played" action={<span className="muted small">{active} active day{active === 1 ? "" : "s"} in {weeks} weeks</span>}>
      <div className="heat-wrap">
        <div className="heat" style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}>
          {months.map(m => <span key={m.i} className="heat-m" style={{ gridColumn: m.i + 1 }}>{m.label}</span>)}
          {days.map((x, i) => <i key={i} className={`h${x.n < 0 ? "x" : lvl(x.n)}`} style={{ gridColumn: Math.floor(i / 7) + 1, gridRow: (i % 7) + 2 }} onPointerEnter={() => x.n >= 0 && setHover(x)} onPointerLeave={() => setHover(null)} />)}
        </div>
      </div>
      <div className="row between center small top-s">
        <span className="muted">{hover ? `${hover.d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}: ${hover.n ? `${hover.n} thing${hover.n > 1 ? "s" : ""} logged` : "nothing logged"}` : "Hover a day for details"}</span>
        <span className="heat-key">Less <i className="h0" /><i className="h1" /><i className="h2" /><i className="h3" /><i className="h4" /> More</span>
      </div>
    </Card>
  );
}
