import { mutationOf, rarityColor, rarityName } from "../gen/collect";
import { Ico, Glyph } from "./icons";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { TIERS, TRAIT_BY_ID, VARIANTS, type TraitId } from "../gen/catalog";
import { ITEM_BY_ID } from "../game/defs";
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
      <span className="ti"><Ico i={t.icon} size={14} /></span>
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

/** Lazily rendered planet portrait, in any variant. */
export function Portrait({ planet, size = 96, silhouette, className = "", variant = 0, mut = 0, scale = 1 }: { planet: PlanetDef | null; size?: number; silhouette?: boolean; className?: string; variant?: number; mut?: number; scale?: number }) {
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
    planetPortrait(planet, size, silhouette ? 0 : variant, silhouette ? 0 : mut).then((u) => live && setSrc(u));
    return () => {
      live = false;
    };
  }, [visible, planet?.id, planet?.morph, planet?.strain, size, variant, silhouette, mut]);
  const v = silhouette ? 0 : variant;
  return (
    <div ref={ref} className={`portrait ${silhouette ? "sil" : ""} ${src ? "ready" : ""} vm${v & 3} ${v >= 4 ? "shiny" : ""} ${mut && !silhouette ? "mutated" : ""} ${className}`} style={{ ["--s" as string]: `${size}px`, ["--mc" as string]: mutationOf(mut)?.color, ["--sc" as string]: scale }}>
      {src && <img src={src} alt="" draggable={false} />}
      {v >= 4 && <span className="sparkles" aria-hidden="true"><i /><i /><i /><i /></span>}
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
      <div className="empty-i"><Ico i={icon} size={44} /></div>
      <div className="empty-t">{title}</div>
      {body && <div className="empty-b">{body}</div>}
    </div>
  );
}

/** Small label for a variant: Silver, Gold, Rainbow, with a sparkle for shiny. */
export function VariantTag({ v, small }: { v: number; small?: boolean }) {
  if (!v) return null;
  return <span className={`vtag vm${v & 3} ${v >= 4 ? "shiny" : ""} ${small ? "sm" : ""}`}>{v >= 4 && "✦ "}{VARIANTS[v].name.replace("Shiny ", "")}{v === 4 ? "" : ""}</span>;
}

/** Eight pips showing which variants of an entry you own. */
export function VariantPips({ mask, size = 7 }: { mask: number; size?: number }) {
  return (
    <span className="vpips" style={{ ["--ps" as string]: `${size}px` }} title={VARIANTS.filter((_, i) => mask & (1 << i)).map((v) => v.name).join(", ") || "None"}>
      {VARIANTS.map((v) => <i key={v.id} className={`vm${v.id & 3} ${v.id >= 4 ? "shiny" : ""} ${mask & (1 << v.id) ? "on" : ""}`} />)}
    </span>
  );
}

export function ItemIcon({ id, n, onClick, active }: { id: string; n?: number; onClick?: () => void; active?: number }) {
  const it = ITEM_BY_ID[id];
  const inner = (
    <>
      <span className="ii-i"><Ico i={it.icon} size={22} /></span>
      {n !== undefined && <b className="ii-n">{n}</b>}
      {active ? <em className="ii-a">{active}</em> : null}
    </>
  );
  return onClick ? (
    <button className="item-icon" style={{ ["--c" as string]: it.color }} title={`${it.name}: ${it.blurb}`} onClick={onClick}>{inner}</button>
  ) : (
    <span className="item-icon" style={{ ["--c" as string]: it.color }} title={`${it.name}: ${it.blurb}`}>{inner}</span>
  );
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

/** Circular XP ring with the rank number inside. */
export function RankRing({ rank, frac, size = 40 }: { rank: number; frac: number; size?: number }) {
  const r = size / 2 - 3, c = 2 * Math.PI * r;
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

// ---------------------------------------------------------------- game-style paging
/**
 * A grid that fits its box and pages instead of scrolling: it measures the space it has,
 * shows as many cells as fit, and flips pages with arrows, the mouse wheel, arrow keys or a swipe.
 */
export function PagedGrid<T>({ items, render, min = 150, rowH = 210, gap = 12, className = "", resetKey, empty }: {
  items: T[]; render: (x: T, i: number) => ReactNode; min?: number; rowH?: number; gap?: number; className?: string; resetKey?: string | number; empty?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ w: 0, h: 0 });
  const [page, setPage] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setDim({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => setPage(0), [resetKey, items.length]);
  const cols = Math.max(1, Math.floor((dim.w + gap) / (min + gap)));
  const rows = Math.max(1, Math.floor((dim.h + gap) / (rowH + gap)));
  const per = cols * rows;
  const pages = Math.max(1, Math.ceil(items.length / per));
  const pg = Math.min(page, pages - 1);
  const go = (d: number) => setPage((p) => Math.max(0, Math.min(pages - 1, Math.min(p, pages - 1) + d)));
  const last = useRef(0);
  const touch = useRef<number | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (pages <= 1) return;
      e.preventDefault();
      const now = Date.now();
      if (now - last.current < 280 || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 8) return;
      last.current = now;
      go((Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) > 0 ? 1 : -1);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  });
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || document.querySelector(".modal-back")) return;
      if (!box.current?.offsetParent) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { go(1); e.preventDefault(); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { go(-1); e.preventDefault(); }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });
  const slice = dim.w ? items.slice(pg * per, pg * per + per) : [];
  return (
    <div className={`pgrid ${className}`}>
      <div className="pgrid-box" ref={box}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
        {!items.length && empty}
        <div key={pg} className="pgrid-cells" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridAutoRows: `${rowH}px`, gap }}>
          {slice.map((x, i) => render(x, pg * per + i))}
        </div>
      </div>
      {pages > 1 && (
        <div className="pgrid-nav">
          <button className="pg-arrow" onClick={() => go(-1)} disabled={pg === 0} aria-label="Previous page">‹</button>
          <div className="pg-dots">
            {pages <= 14
              ? Array.from({ length: pages }, (_, i) => <button key={i} className={i === pg ? "on" : ""} onClick={() => setPage(i)} aria-label={`Page ${i + 1}`} />)
              : <span className="pg-n">Page <b>{pg + 1}</b> of {pages}</span>}
          </div>
          <button className="pg-arrow" onClick={() => go(1)} disabled={pg >= pages - 1} aria-label="Next page">›</button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- tags
/** A small coloured chip: rarity, form, colour, variant, mutation, size. */
export function Chip({ c, children, kind = "", title }: { c?: string; children: ReactNode; kind?: string; title?: string }) {
  return <span className={`chip ${kind}`} style={c ? { ["--c" as string]: c } : undefined} title={title}>{children}</span>;
}
/** The tags for anything collectable, shown beside its plain name instead of folded into it. */
export function Tags({ rarity, tier, form, colour, colourC, variant, mut, size, isVoid, extra, className = "" }: {
  rarity?: number; tier?: number; form?: string; colour?: string; colourC?: string; variant?: number; mut?: number; size?: string; isVoid?: boolean; extra?: ReactNode; className?: string;
}) {
  const m = mutationOf(mut);
  return (
    <span className={`tags ${className}`}>
      {tier !== undefined && <Chip kind="rar" c={TIERS[tier].color}>{TIERS[tier].name}</Chip>}
      {rarity !== undefined && <Chip kind="rar" c={rarityColor(rarity)}>{rarityName(rarity)}</Chip>}
      {variant ? <Chip kind={`var vm${variant & 3} ${variant >= 4 ? "shiny" : ""}`}>{variant >= 4 ? "✦ " : ""}{VARIANTS[variant].name}</Chip> : null}
      {m && <Chip kind="mut" c={m.color}><Ico i={`mut:${m.id}`} size={12} /> {m.name}</Chip>}
      {form && <Chip kind="form">{form}</Chip>}
      {colour && <Chip kind="colour" c={colourC}>{colourC && <i className="chip-dot" />}{colour}</Chip>}
      {size && <Chip kind="size">{size}</Chip>}
      {isVoid && <Chip kind="void" c="#8a5aff">Void</Chip>}
      {extra}
    </span>
  );
}
