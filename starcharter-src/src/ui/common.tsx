import { useEffect, useRef, useState, type ReactNode } from "react";
import { TIERS, TRAIT_BY_ID, type TraitId } from "../gen/catalog";
import { planetPortrait } from "../gen/texClient";
import type { PlanetDef } from "../gen/universe";

export const fmt = (n: number) => Math.round(n).toLocaleString();
export const fmt1 = (n: number) => (Math.round(n * 10) / 10).toLocaleString();
export const pct = (a: number, b: number, d = 0) => (b ? ((a / b) * 100).toFixed(d) : "0") + "%";
export function dur(ms: number) {
  const m = Math.floor(ms / 60000);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}
export function ago(t: number) {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}
export const dateStr = (t: number) => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
export const dateTime = (t: number) => new Date(t).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export function TierBadge({ tier, small }: { tier: number; small?: boolean }) {
  return (
    <span className={`tier-badge t${tier} ${small ? "sm" : ""}`} style={{ ["--c" as string]: TIERS[tier].color }}>
      {TIERS[tier].name}
    </span>
  );
}

export function TraitChip({ id }: { id: TraitId }) {
  const t = TRAIT_BY_ID[id];
  return (
    <span className={`trait-chip ${t.anomaly ? "anom" : ""}`} title={t.blurb}>
      <span className="ti">{t.icon}</span>
      {t.name}
    </span>
  );
}

export function GradeMeter({ grade, prev }: { grade: number; prev?: number | null }) {
  return (
    <span className="grade">
      <span className="grade-num">{grade}</span>
      <span className="grade-bar">
        <span style={{ width: `${grade}%` }} />
        {prev != null && <i style={{ left: `${prev}%` }} title={`Your specimen: ${prev}`} />}
      </span>
    </span>
  );
}

/** Lazily rendered planet portrait. */
export function Portrait({ planet, size = 96, silhouette, className = "", prismatic = true }: { planet: PlanetDef | null; size?: number; silhouette?: boolean; className?: string; prismatic?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setVisible(true), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || !planet) return;
    let live = true;
    planetPortrait(planet, size, prismatic).then((u) => live && setSrc(u));
    return () => {
      live = false;
    };
  }, [visible, planet?.id, size, prismatic]);
  return (
    <div ref={ref} className={`portrait ${silhouette ? "sil" : ""} ${src ? "ready" : ""} ${className}`} style={{ ["--s" as string]: `${size}px` }}>
      {src && <img src={src} alt="" draggable={false} />}
    </div>
  );
}

export function Modal({ onClose, children, wide, title, className = "" }: { onClose: () => void; children: ReactNode; wide?: boolean; title?: ReactNode; className?: string }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? "wide" : ""} ${className}`} role="dialog" aria-modal="true">
        <div className="modal-head">
          <div className="modal-title">{title}</div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function Stat({ label, value, sub, accent }: { label: string; value: ReactNode; sub?: ReactNode; accent?: string }) {
  return (
    <div className="stat" style={accent ? { ["--c" as string]: accent } : undefined}>
      <div className="stat-v">{value}</div>
      <div className="stat-l">{label}</div>
      {sub && <div className="stat-s">{sub}</div>}
    </div>
  );
}

export function Progress({ value, max, color }: { value: number; max: number; color?: string }) {
  return (
    <div className="progress" style={color ? { ["--c" as string]: color } : undefined}>
      <span style={{ width: `${Math.min(100, (value / Math.max(1, max)) * 100)}%` }} />
    </div>
  );
}

export function Seg<T extends string>({ value, options, onChange }: { value: T; options: { id: T; label: ReactNode }[]; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="tablist">
      {options.map((o) => (
        <button key={o.id} role="tab" aria-selected={o.id === value} className={o.id === value ? "on" : ""} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Empty({ icon, title, body }: { icon: string; title: string; body?: ReactNode }) {
  return (
    <div className="empty">
      <div className="empty-i">{icon}</div>
      <div className="empty-t">{title}</div>
      {body && <div className="empty-b">{body}</div>}
    </div>
  );
}
