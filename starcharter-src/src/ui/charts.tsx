// Small hand-rolled SVG charts with hover readouts.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

function useWidth(ref: React.RefObject<HTMLElement | null>, fallback = 640) {
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.max(200, Math.round(el.clientWidth))));
    ro.observe(el);
    setW(Math.max(200, Math.round(el.clientWidth)));
    return () => ro.disconnect();
  }, []);
  return w;
}

export interface Series {
  name: string;
  color: string;
  points: [number, number][];
  dashed?: boolean;
}

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

export function LineChart({ series, height = 200, xFmt, yFmt, step }: { series: Series[]; height?: number; xFmt: (x: number) => string; yFmt?: (y: number) => string; step?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hx, setHx] = useState<number | null>(null);
  const W = useWidth(ref), H = height, L = 48, R = 12, T = 12, B = 26;
  const all = series.flatMap((s) => s.points);
  if (all.length < 2) return <div className="chart" ref={ref}><div className="chart-empty">Not enough data yet. Keep exploring.</div></div>;
  const x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0]));
  const yMin = Math.min(0, ...all.map((p) => p[1]));
  const yMax = niceMax(Math.max(...all.map((p) => p[1])));
  const sx = (x: number) => L + ((x - x0) / Math.max(1e-9, x1 - x0)) * (W - L - R);
  const sy = (y: number) => T + (1 - (y - yMin) / Math.max(1e-9, yMax - yMin)) * (H - T - B);
  const yf = yFmt ?? ((y: number) => Math.round(y).toLocaleString());
  const path = (pts: [number, number][]) => {
    let d = "";
    pts.forEach((p, i) => {
      if (i === 0) d += `M${sx(p[0])},${sy(p[1])}`;
      else if (step) d += `H${sx(p[0])}V${sy(p[1])}`;
      else d += `L${sx(p[0])},${sy(p[1])}`;
    });
    return d;
  };
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((k) => yMin + (yMax - yMin) * k);
  const xticks = [0, 0.33, 0.66, 1].map((k) => x0 + (x1 - x0) * k);
  const hover = hx !== null ? series.map((s) => {
    let best = s.points[0];
    for (const p of s.points) if (p[0] <= hx) best = p;
    return { s, p: best };
  }) : null;
  return (
    <div className="chart" ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} onMouseMove={(e) => {
        const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * W;
        setHx(x0 + ((x - L) / (W - L - R)) * (x1 - x0));
      }} onMouseLeave={() => setHx(null)}>
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} className="grid" />
            <text x={L - 6} y={sy(t) + 4} className="axis" textAnchor="end">{yf(t)}</text>
          </g>
        ))}
        {xticks.map((t, i) => <text key={i} x={sx(t)} y={H - 6} className="axis" textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"}>{xFmt(t)}</text>)}
        {series.map((s) => (
          <g key={s.name}>
            {!s.dashed && series.length === 1 && <path d={`${path(s.points)}V${sy(yMin)}H${sx(s.points[0][0])}Z`} fill={s.color} opacity={0.12} />}
            <path d={path(s.points)} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeDasharray={s.dashed ? "5 4" : undefined} />
          </g>
        ))}
        {hx !== null && hx >= x0 && hx <= x1 && <line x1={sx(hx)} x2={sx(hx)} y1={T} y2={H - B} className="cursor" />}
      </svg>
      {series.length > 1 && <div className="legend">{series.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name}</span>)}</div>}
      {hover && hx !== null && hx >= x0 && hx <= x1 && (
        <div className="chart-tip">
          <b>{xFmt(hx)}</b>
          {hover.map(({ s, p }) => <div key={s.name}><i style={{ background: s.color }} />{s.name}: {yf(p[1])}</div>)}
        </div>
      )}
    </div>
  );
}

export interface BarRow {
  label: ReactNode;
  value: number;
  color?: string;
  sub?: ReactNode;
  right?: ReactNode;
  compare?: number; // ghost marker (e.g. expected)
  onClick?: () => void;
}

export function HBars({ rows, fmtV, max }: { rows: BarRow[]; fmtV?: (v: number) => string; max?: number }) {
  const m = max ?? Math.max(1, ...rows.map((r) => Math.max(r.value, r.compare ?? 0)));
  const f = fmtV ?? ((v: number) => Math.round(v).toLocaleString());
  if (!rows.length) return <div className="chart-empty">No data yet.</div>;
  return (
    <div className="hbars">
      {rows.map((r, i) => (
        <div key={i} className={`hbar ${r.onClick ? "click" : ""}`} onClick={r.onClick} role={r.onClick ? "button" : undefined} tabIndex={r.onClick ? 0 : undefined}>
          <div className="hb-label">{r.label}{r.sub && <span className="hb-sub">{r.sub}</span>}</div>
          <div className="hb-track">
            <span className="hb-fill" style={{ width: `${(r.value / m) * 100}%`, background: r.color ?? "var(--accent)" }} />
            {r.compare !== undefined && <i className="hb-cmp" style={{ left: `${(r.compare / m) * 100}%` }} title={`Expected ${f(r.compare)}`} />}
          </div>
          <div className="hb-val">{r.right ?? f(r.value)}{r.onClick && <span className="hb-chev">›</span>}</div>
        </div>
      ))}
    </div>
  );
}

export function Columns({ values, labels, color = "var(--accent)", height = 140, fmtV, highlight }: { values: number[]; labels: string[]; color?: string | string[]; height?: number; fmtV?: (v: number) => string; highlight?: number }) {
  const [h, setH] = useState<number | null>(null);
  const m = Math.max(1, ...values);
  const f = fmtV ?? ((v: number) => Math.round(v).toLocaleString());
  return (
    <div className="columns" style={{ height }}>
      {values.map((v, i) => (
        <div key={i} className={`col ${highlight === i ? "hl" : ""}`} onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)}>
          <span className="col-fill" style={{ height: `${(v / m) * 100}%`, background: Array.isArray(color) ? color[i] : color }} />
          {(labels.length <= 16 || i % Math.ceil(labels.length / 12) === 0) && <span className="col-l">{labels[i]}</span>}
          {h === i && <span className="col-tip">{labels[i]}: {f(v)}</span>}
        </div>
      ))}
    </div>
  );
}

export function Heatmap({ grid, rowLabels, colLabels, color = "94,200,255" }: { grid: number[][]; rowLabels: string[]; colLabels: string[]; color?: string }) {
  const m = Math.max(1, ...grid.flat());
  const [h, setH] = useState<string | null>(null);
  return (
    <div className="heatmap">
      <div className="hm-grid" style={{ gridTemplateColumns: `40px repeat(${colLabels.length}, 1fr)` }}>
        <span />
        {colLabels.map((c, i) => <span key={i} className="hm-cl">{i % 3 === 0 ? c : ""}</span>)}
        {grid.map((row, r) => (
          <FragmentRow key={r} label={rowLabels[r]}>
            {row.map((v, c) => (
              <span key={c} className="hm-cell" style={{ background: v ? `rgba(${color},${0.12 + (v / m) * 0.88})` : undefined }} onMouseEnter={() => setH(`${rowLabels[r]} ${colLabels[c]}:00 · ${v} scan${v === 1 ? "" : "s"}`)} onMouseLeave={() => setH(null)} />
            ))}
          </FragmentRow>
        ))}
      </div>
      <div className="muted small hm-h">{h ?? "Hover a cell"}</div>
    </div>
  );
}
function FragmentRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <span className="hm-rl">{label}</span>
      {children}
    </>
  );
}

export function StackBar({ parts }: { parts: { label: string; value: number; color: string }[] }) {
  const total = parts.reduce((a, b) => a + b.value, 0);
  if (!total) return <div className="chart-empty">No data yet.</div>;
  return (
    <div className="stackbar-wrap">
      <div className="stackbar">
        {parts.map((p) => p.value > 0 && <span key={p.label} style={{ flex: p.value, background: p.color }} title={`${p.label}: ${p.value}`} />)}
      </div>
      <div className="legend">
        {parts.map((p) => <span key={p.label}><i style={{ background: p.color }} />{p.label} {((p.value / total) * 100).toFixed(1)}%</span>)}
      </div>
    </div>
  );
}

export function useMemoOnce<T>(fn: () => T, deps: unknown[]) {
  return useMemo(fn, deps);
}
