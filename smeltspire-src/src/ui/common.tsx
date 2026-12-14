import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ITEM, RARITY, SOURCE_NAME, PROOF_NAME, kindLabel, type ItemDef } from "../game/items";
import { drawItem } from "../render/Factory2D";
import { footprint } from "../game/store";
import { Icon } from "./icons";

export function ItemIcon({ id, size = 40 }: { id: string; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const d = ITEM[id]; const cv = ref.current; if (!d || !cv) return;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = size * dpr; cv.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const [w, h] = footprint(d, 0);
    const t = size / Math.max(w, h);
    drawItem(ctx, d, (size - w * t) / 2, (size - h * t) / 2, t, 0, 0.3, false);
  }, [id, size]);
  return <canvas ref={ref} style={{ width: size, height: size }} className="item-icon" />;
}
/** An item picture on a dark tile, like Crystal Forge's thumbnails. */
export const Thumb = ({ id, size = 44, dim }: { id: string; size?: number; dim?: boolean }) => (
  <span className={"thumb" + (dim ? " dim" : "")} style={{ width: size, height: size, ["--c" as string]: RARITY[ITEM[id]?.rarity ?? 0].color }}><ItemIcon id={id} size={Math.round(size * 0.74)} /></span>
);
export const RarityTag = ({ d }: { d: ItemDef }) => <span className="rar" style={{ color: RARITY[d.rarity].color }}>{RARITY[d.rarity].name}</span>;
export const ItemMeta = ({ d }: { d: ItemDef }) => (
  <div className="meta"><RarityTag d={d} /><span>{kindLabel[d.kind]}</span><span>{SOURCE_NAME[d.source]}</span><span className={d.proof ? "proof" : "noproof"}>{PROOF_NAME[d.proof]}</span>{d.w * d.h > 1 ? <span>{d.w}×{d.h}</span> : null}</div>
);

export function PageHead({ icon, color, label, title, sub, children }: { icon: string; color: string; label?: ReactNode; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <div className="page-hero" style={{ ["--mc" as string]: color }}>
      <span className="emblem"><Icon name={icon} size={28} /></span>
      <div className="grow">
        {label && <div className="label">{label}</div>}
        <h1>{title}</h1>
        {sub && <p className="muted small">{sub}</p>}
      </div>
      {children && <div className="hero-act row gap-s wrap">{children}</div>}
    </div>
  );
}

export function Card({ title, right, children, className, sub }: { title?: ReactNode; right?: ReactNode; children: ReactNode; className?: string; sub?: ReactNode }) {
  return (
    <section className={"card " + (className ?? "")}>
      {(title || right) && <div className="card-head"><div className="grow"><h3>{title}</h3>{sub && <div className="muted small">{sub}</div>}</div>{right}</div>}
      {children}
    </section>
  );
}

/** A titled group of tiles with a count and a Hide switch (remembered per id). */
export function Sec({ id, title, count, children, right }: { id: string; title: ReactNode; count?: ReactNode; children: ReactNode; right?: ReactNode }) {
  const key = "ss:hide:" + id;
  const [hide, setHide] = useState(localStorage.getItem(key) === "1");
  const flip = () => { localStorage.setItem(key, hide ? "0" : "1"); setHide(!hide); };
  return (
    <section className="esec">
      <div className="esec-h"><h2>{title}</h2>{count !== undefined && <span className="esec-n">{count}</span>}<span className="grow" />{right}<button className="link-btn" onClick={flip}>{hide ? "Show" : "Hide"}</button></div>
      {!hide && children}
    </section>
  );
}

export function Bar({ value, color, label, right }: { value: number; color?: string; label?: ReactNode; right?: ReactNode }) {
  return (
    <div className="bar-wrap">
      {(label || right) && <div className="bar-l"><span>{label}</span><span>{right}</span></div>}
      <div className="progress" style={color ? { ["--c" as string]: color } : undefined}><span style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }} /></div>
    </div>
  );
}
export function Seg<T extends string>({ value, options, onChange }: { value: T; options: [T, ReactNode][]; onChange: (v: T) => void }) {
  return <div className="seg">{options.map(([k, l]) => <button key={k} className={k === value ? "on" : ""} onClick={() => onChange(k)}>{l}</button>)}</div>;
}
export function Chips<T extends string>({ value, options, onChange }: { value: T; options: [T, ReactNode][]; onChange: (v: T) => void }) {
  return <div className="chips">{options.map(([k, l]) => <button key={k} className={"chip" + (k === value ? " on" : "")} onClick={() => onChange(k)}>{l}</button>)}</div>;
}
export function Stat({ label, value, sub, c, onClick }: { label: ReactNode; value: ReactNode; sub?: ReactNode; c?: string; onClick?: () => void }) {
  const body = <><div className="stat-l">{label}</div><div className="stat-v">{value}</div>{sub !== undefined && sub !== null && sub !== false && <div className="stat-s">{sub}</div>}</>;
  const style = c ? { ["--c" as string]: c } : undefined;
  return onClick ? <button className="stat tap" style={style} onClick={onClick}>{body}</button> : <div className="stat" style={style}>{body}</div>;
}
export function Toggle({ label, sub, checked, onChange, children }: { label: ReactNode; sub?: ReactNode; checked: boolean; onChange: (v: boolean) => void; children?: ReactNode }) {
  return (
    <label className="toggle">
      <div className="grow"><div>{label}</div>{sub && <div className="muted small">{sub}</div>}</div>
      {children}
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}
export function Kv({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return <div className="kv">{rows.map(([k, v], i) => <Fragment key={i}><span>{k}</span><span>{v}</span></Fragment>)}</div>;
}
export const Empty = ({ title, children }: { title: ReactNode; children?: ReactNode }) => <div className="empty"><div className="empty-t">{title}</div>{children}</div>;
