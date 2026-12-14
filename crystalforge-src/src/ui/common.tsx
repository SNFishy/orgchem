import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { TIERS, VARIANTS, crystal } from "../gen/catalog";
import { ITEM_BY_ID } from "../game/defs";
import { store } from "../game/store";
import { pickQuality } from "../three/specimen";
import { cancelThumb, thumb, thumbCached } from "../three/thumbs";
import { Icon } from "./icons";

const NUM_F = new Intl.NumberFormat();
export const fmt = (n: number) => NUM_F.format(Math.floor(n));
const NUM_F1 = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
export const fmt1 = (n: number) => NUM_F1.format(Math.round(n * 10) / 10);
export const pct = (a: number, b: number, d = 0) => (b ? ((a / b) * 100).toFixed(d) : "0") + "%";
export function dur(ms: number) {
  const m = Math.floor(ms / 60000);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h}h ${m % 60}m`;
  return `${Math.floor(h / 24)}d ${h % 24}h`;
}
export function ago(t: number) {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}
// Intl formatters are slow to build, so make each once and reuse it.
const DATE_F = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" });
const DATETIME_F = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
export const dateStr = (t: number) => DATE_F.format(t);
export const dateTime = (t: number) => DATETIME_F.format(t);
export const carats = (c100: number) => `${(c100 / 100).toFixed(2)} ct`;
export function odds(p: number) {
  if (p <= 0) return "—";
  if (p >= 0.995) return "certain";
  if (p >= 0.1) return `${Math.round(p * 100)}%`;
  return `1 in ${fmt(1 / p)}`;
}

export function TierBadge({ tier }: { tier: number }) {
  return (
    <span className="tier" style={{ ["--c" as string]: TIERS[tier].color }}>
      {TIERS[tier].name}
    </span>
  );
}

/** Lazily rendered 3D crystal thumbnail. */
export function Thumb({ id, variant = 0, salt = 1, size = 112, dim, className = "", mut = -1, cut = -1 }: { id: number; variant?: number; salt?: number; size?: number; dim?: boolean; className?: string; mut?: number; cut?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = Math.round(size * Math.min(2, window.devicePixelRatio || 1));
  const [src, setSrc] = useState<string | undefined>(() => thumbCached(id, variant, salt, px, mut, cut));
  const [visible, setVisible] = useState(!!src);
  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setVisible(true), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);
  useEffect(() => {
    if (!visible) return;
    const hit = thumbCached(id, variant, salt, px, mut, cut);
    if (hit) {
      setSrc(hit);
      return;
    }
    setSrc(undefined);
    let live = true;
    thumb(id, variant, salt, px, pickQuality(store.save.settings.quality), mut, cut).then((u) => live && setSrc(u));
    return () => {
      live = false;
      cancelThumb(id, variant, salt, px, mut, cut);
    };
  }, [visible, id, variant, salt, px, mut, cut]);
  return (
    <div ref={ref} className={`thumb ${src ? "ready" : ""} ${dim ? "dim" : ""} ${className}`} style={{ width: size, height: size }}>
      {src ? <img src={src} alt="" draggable={false} /> : <span className="thumb-ph" style={{ ["--c" as string]: crystal(id).tint.hex }} />}
      {variant >= 4 && <span className="sparkles" aria-hidden="true"><i /><i /><i /></span>}
    </div>
  );
}

export function Modal({ onClose, children, wide, title, className = "" }: { onClose: () => void; children: ReactNode; wide?: boolean; title?: ReactNode; className?: string }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  // portalled to <body> so a moving or transformed parent (page fade-in, hover lift) can't trap or hide it
  return createPortal(
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? "wide" : ""} ${className}`} role="dialog" aria-modal="true">
        <div className="modal-head">
          <div className="modal-title">{title}</div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="close" size={14} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>,
    document.querySelector(".app") ?? document.body,
  );
}

export function Stat({ label, value, sub, onClick }: { label: string; value: ReactNode; sub?: ReactNode; onClick?: () => void }) {
  const body = <><div className="stat-l">{label}</div><div className="stat-v">{value}</div>{sub && <div className="stat-s">{sub}</div>}</>;
  return onClick ? <button className="stat tap" onClick={onClick}>{body}<span className="stat-go" aria-hidden="true">›</span></button> : <div className="stat">{body}</div>;
}

export function Progress({ value, max, color }: { value: number; max: number; color?: string }) {
  return (
    <div className="progress" style={color ? { ["--c" as string]: color } : undefined}>
      <span style={{ width: `${Math.min(100, (value / Math.max(1, max)) * 100)}%` }} />
    </div>
  );
}

export function Seg<T extends string | number>({ value, options, onChange }: { value: T; options: { id: T; label: ReactNode; disabled?: boolean }[]; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="tablist">
      {options.map((o) => (
        <button key={String(o.id)} role="tab" aria-selected={o.id === value} disabled={o.disabled} className={o.id === value ? "on" : ""} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Empty({ title, body }: { title: string; body?: ReactNode }) {
  return (
    <div className="empty">
      <div className="empty-t">{title}</div>
      {body && <div className="empty-b">{body}</div>}
    </div>
  );
}

/** Small label for a variant: Silver, Gold, Rainbow, with a sparkle for shiny. */
export function VariantTag({ v }: { v: number }) {
  if (!v) return null;
  const name = v === 4 ? "Shiny" : VARIANTS[v & 3].name;
  return <span className={`vtag vm${v & 3} ${v >= 4 ? "shiny" : ""}`}>{v >= 4 && v !== 4 ? <Icon name="shiny" size={10} /> : null}{name}</span>;
}

/** Eight pips showing which variants of an entry you own. */
export function VariantPips({ mask }: { mask: number }) {
  return (
    <span className="vpips" title={VARIANTS.filter((_, i) => mask & (1 << i)).map((v) => v.name).join(", ") || "None"}>
      {VARIANTS.map((v) => <i key={v.id} className={`vm${v.id & 3} ${v.id >= 4 ? "shiny" : ""} ${mask & (1 << v.id) ? "on" : ""}`} />)}
    </span>
  );
}

export function ItemChip({ id, n, onClick, active }: { id: string; n?: number; onClick?: () => void; active?: string }) {
  const it = ITEM_BY_ID[id];
  const inner = (
    <>
      <span className="ic-i" style={{ color: it.color }}><Icon name={it.icon} size={20} /></span>
      <span className="ic-t"><b>{it.name}</b>{active ? <small>{active}</small> : null}</span>
      {n !== undefined && <span className="ic-n">×{n}</span>}
    </>
  );
  return onClick ? <button className="item-chip" title={it.blurb} onClick={onClick}>{inner}</button> : <span className="item-chip" title={it.blurb}>{inner}</span>;
}

/** Ticks every `ms` so countdowns stay live. */
export function useNow(ms = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}
export function countdown(msLeft: number) {
  const s = Math.max(0, Math.floor(msLeft / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}:${String(sec).padStart(2, "0")}`;
}

export function RankRing({ rank, frac, size = 34 }: { rank: number; frac: number; size?: number }) {
  const r = size / 2 - 2.5, c = 2 * Math.PI * r;
  return (
    <span className="rank-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} className="rr-bg" />
        <circle cx={size / 2} cy={size / 2} r={r} className="rr-fg" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} />
      </svg>
      <b>{rank}</b>
    </span>
  );
}

export function Swatch({ color, size = 10 }: { color: string; size?: number }) {
  return <i className="swatch" style={{ background: color, width: size, height: size }} />;
}

/** Simple windowed grid for very long lists of equal-height cards. */
export function VirtualGrid<T>({ items, minCol, rowH, render, gap = 10 }: { items: T[]; minCol: number; rowH: number; render: (t: T, i: number) => ReactNode; gap?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(800);
  const [range, setRange] = useState<[number, number]>([0, 40]);
  const cols = Math.max(1, Math.floor((w + gap) / (minCol + gap)));
  const rows = Math.ceil(items.length / cols);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    const scroller = el.closest(".page") as HTMLElement | null;
    const onScroll = () => {
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const first = Math.max(0, Math.floor(-top / (rowH + gap)) - 3);
      const last = Math.ceil((vh - top) / (rowH + gap)) + 3;
      setRange([first, last]);
    };
    onScroll();
    (scroller ?? window).addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      ro.disconnect();
      (scroller ?? window).removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [rowH, gap, items.length]);
  const [r0, r1] = range;
  const cells: ReactNode[] = [];
  for (let r = r0; r < Math.min(rows, r1); r++)
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      if (i >= items.length) break;
      cells.push(
        <div key={i} className="vg-cell" style={{ position: "absolute", top: r * (rowH + gap), left: `calc(${(c / cols) * 100}% + ${(c * gap) / cols}px)`, width: `calc(${100 / cols}% - ${(gap * (cols - 1)) / cols}px)`, height: rowH }}>
          {render(items[i], i)}
        </div>,
      );
    }
  return (
    <div ref={ref} className="vgrid" style={{ position: "relative", height: rows * (rowH + gap) }}>
      {cells}
    </div>
  );
}
