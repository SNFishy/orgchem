import { ReactNode, useEffect, useState } from "react";
import { ShapeIcon } from "../shape/ShapeIcon";
import { useStore } from "../store";

export const fmt = (n: number) => {
  if (!isFinite(n)) return "∞";
  const a = Math.abs(n);
  if (a >= 1e9) return (n / 1e9).toFixed(a >= 1e10 ? 1 : 2).replace(/\.0+$/, "") + "B";
  if (a >= 1e6) return (n / 1e6).toFixed(a >= 1e7 ? 1 : 2).replace(/\.0+$/, "") + "M";
  if (a >= 1e4) return (n / 1e3).toFixed(a >= 1e5 ? 0 : 1).replace(/\.0$/, "") + "k";
  return Math.round(n).toLocaleString();
};
export const full = (n: number) => Math.round(n).toLocaleString();

export function duration(mins: number) {
  if (!isFinite(mins) || mins <= 0) return "—";
  if (mins < 60) return `${Math.ceil(mins)} min`;
  if (mins < 60 * 48) return `${(mins / 60).toFixed(1).replace(/\.0$/, "")} h`;
  return `${Math.round(mins / 1440)} days`;
}

export function ago(t: number) {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

export function useRoute(): string[] {
  const [h, setH] = useState(location.hash);
  useEffect(() => { const f = () => { setH(location.hash); window.scrollTo(0, 0); }; addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  return h.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
}
export const go = (path: string) => { location.hash = "#/" + path; };

export function Shape({ code, size = 56, link = true, letters }: { code: string; size?: number; link?: boolean; letters?: boolean }) {
  const cb = useStore(s => s.colorBlind);
  const icon = <ShapeIcon code={code} size={size} title={code} showLetters={letters ?? cb} />;
  const hover = size < 120 ? {
    onMouseEnter: (e: React.MouseEvent) => showPreview(code, (e.currentTarget as HTMLElement).getBoundingClientRect()),
    onMouseLeave: () => showPreview(null),
  } : {};
  return link ? <a href={`#/shape/${encodeURIComponent(code)}`} className="shape-link" title={code} {...hover}>{icon}</a> : <span className="shape-wrap" {...hover}>{icon}</span>;
}

// ---------- Big preview when hovering any small shape (mouse only) ----------
type Prev = { code: string; rect: DOMRect } | null;
let prevTimer: number | undefined;
export function showPreview(code: string | null, rect?: DOMRect) {
  clearTimeout(prevTimer);
  if (!code || !matchMedia("(hover: hover)").matches) { dispatchEvent(new CustomEvent("s2preview", { detail: null })); return; }
  prevTimer = window.setTimeout(() => dispatchEvent(new CustomEvent("s2preview", { detail: { code, rect } })), 280);
}
export function HoverPreview() {
  const [p, setP] = useState<Prev>(null);
  useEffect(() => {
    const f = (e: Event) => setP((e as CustomEvent).detail);
    const h = () => setP(null);
    addEventListener("s2preview", f); addEventListener("hashchange", h); addEventListener("scroll", h, true);
    return () => { removeEventListener("s2preview", f); removeEventListener("hashchange", h); removeEventListener("scroll", h, true); };
  }, []);
  if (!p) return null;
  const W = 230, right = p.rect.right + W + 16 < innerWidth;
  const left = right ? p.rect.right + 12 : Math.max(8, p.rect.left - W - 12);
  const top = Math.min(Math.max(8, p.rect.top + p.rect.height / 2 - 130), innerHeight - 270);
  return (
    <div className="hover-prev" style={{ left, top, width: W }} aria-hidden>
      <ShapeIcon code={p.code} size={180} />
      <code>{p.code}</code>
    </div>
  );
}

/** Numbers that count up when they first appear. */
export function CountUp({ value, format = fmt, ms = 900 }: { value: number; format?: (n: number) => string; ms?: number }) {
  const [v, setV] = useState(matchMedia("(prefers-reduced-motion: reduce)").matches ? value : 0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(value); return; }
    let raf = 0; const start = performance.now(); const from = 0;
    const tick = (t: number) => { const k = Math.min(1, (t - start) / ms); const e = 1 - Math.pow(1 - k, 3); setV(from + (value - from) * e); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{format(Number.isInteger(value) ? Math.round(v) : v)}</>;
}

export function Bar({ value, tone = "cyan" }: { value: number; tone?: "cyan" | "magenta" | "gold" }) {
  const v = Math.max(0, Math.min(1, value));
  return <div className={`bar bar-${tone}`} role="progressbar" aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100}><div style={{ width: `${v * 100}%` }} /></div>;
}

export function Card({ title, action, children, className = "" }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && <header className="card-h"><h2>{title}</h2>{action}</header>}
      {children}
    </section>
  );
}

export function Stat({ label, value, sub, icon }: { label: string; value: ReactNode; sub?: ReactNode; icon?: ReactNode }) {
  return <div className="stat">{icon && <div className="stat-i">{icon}</div>}<div><div className="stat-v">{value}</div><div className="stat-l">{label}</div>{sub && <div className="stat-s">{sub}</div>}</div></div>;
}

export function Spark({ values, w = 90, h = 26 }: { values: number[]; w?: number; h?: number }) {
  if (values.length < 2) return <span className="muted">—</span>;
  const min = Math.min(...values), max = Math.max(...values), span = max - min || 1;
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * w},${h - 2 - ((v - min) / span) * (h - 4)}`).join(" ");
  return <svg width={w} height={h} className="spark"><polyline points={pts} fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinejoin="round" /></svg>;
}

export function Toast() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { const f = (e: Event) => { setMsg((e as CustomEvent).detail); setTimeout(() => setMsg(null), 2600); }; addEventListener("s2toast", f); return () => removeEventListener("s2toast", f); }, []);
  return msg ? <div className="toast" role="status">{msg}</div> : null;
}
export const toast = (m: string) => dispatchEvent(new CustomEvent("s2toast", { detail: m }));

export function copy(text: string) {
  navigator.clipboard?.writeText(text).then(() => toast(`Copied ${text}`), () => toast("Couldn't copy"));
}
