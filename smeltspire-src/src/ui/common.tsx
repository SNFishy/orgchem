import { useEffect, useRef, type ReactNode } from "react";
import { ITEM, RARITY, SOURCE_NAME, PROOF_NAME, kindLabel, type ItemDef } from "../game/items";
import { drawItem } from "../render/Factory2D";
import { footprint } from "../game/store";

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
export const RarityTag = ({ d }: { d: ItemDef }) => <span className="rarity" style={{ color: RARITY[d.rarity].color, borderColor: RARITY[d.rarity].color + "66" }}>{RARITY[d.rarity].name}</span>;
export const ItemMeta = ({ d }: { d: ItemDef }) => (
  <div className="meta"><RarityTag d={d} /> <span>{kindLabel[d.kind]}</span> · <span>{SOURCE_NAME[d.source]}</span> · <span className={d.proof ? "proof" : "noproof"}>{PROOF_NAME[d.proof]}</span>{d.w * d.h > 1 ? <> · <span>{d.w}×{d.h}</span></> : null}</div>
);
export function Section({ title, children, right }: { title: ReactNode; children: ReactNode; right?: ReactNode }) {
  return <section className="section"><header><h3>{title}</h3>{right}</header>{children}</section>;
}
export function Bar({ value, color = "var(--accent)", label }: { value: number; color?: string; label?: ReactNode }) {
  return <div className="bar"><div className="fill" style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%`, background: color }} />{label ? <span>{label}</span> : null}</div>;
}
export function Chips<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return <div className="chips">{options.map(([k, l]) => <button key={k} className={k === value ? "on" : ""} onClick={() => onChange(k)}>{l}</button>)}</div>;
}
export function Stat({ k, v, sub }: { k: ReactNode; v: ReactNode; sub?: ReactNode }) {
  return <div className="stat"><div className="k">{k}</div><div className="v">{v}</div>{sub ? <div className="s">{sub}</div> : null}</div>;
}
