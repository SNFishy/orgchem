import { memo } from "react";
import { Shape, Part, COLOR_HEX, isEmpty, isPin, isCrystal, parse, partsOf } from "./code";

const SCALES = [1, 0.78, 0.58, 0.41, 0.27, 0.16];

const pt = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`;

function partPath(type: string, r: number, a0: number, a1: number): string {
  const mid = (a0 + a1) / 2, span = a1 - a0;
  switch (type) {
    case "C": return `M0,0 L${pt(r, a0)} A${r},${r} 0 0 1 ${pt(r, a1)} Z`;
    case "R": return `M0,0 L${pt(r, a0)} L${pt(r / Math.cos(span / 2), mid)} L${pt(r, a1)} Z`;
    case "S": return `M0,0 L${pt(r * 0.52, a0)} L${pt(r * 1.12, a0 + span * 0.5)} L${pt(r * 0.52, a1)} Z`;
    case "W": return `M0,0 L${pt(r * 0.62, a0)} L${pt(r * 1.12, a1 - span * 0.1)} L${pt(r, a1)} Z`;
    case "H": return `M0,0 L${pt(r, a0)} L${pt(r, a1)} Z`;
    case "F": return `M0,0 L${pt(r * 0.35, a0)} Q${pt(r * 1.45, mid)} ${pt(r * 0.35, a1)} Z`;
    case "G": {
      const d = span * 0.22;
      return `M0,0 L${pt(r * 0.82, a0)} L${pt(r * 0.82, a0 + d)} L${pt(r * 1.04, a0 + d)} L${pt(r * 1.04, a1 - d)} L${pt(r * 0.82, a1 - d)} L${pt(r * 0.82, a1)} Z`;
    }
    case "c": return `M0,0 L${pt(r * 0.7, a0)} L${pt(r * 0.95, a0 + span * 0.3)} L${pt(r * 0.95, a1 - span * 0.3)} L${pt(r * 0.7, a1)} Z`;
  }
  return "";
}

function PartView({ part, r, a0, a1, onClick, highlight }: { part: Part; r: number; a0: number; a1: number; onClick?: () => void; highlight?: boolean }) {
  const mid = (a0 + a1) / 2;
  const hit = onClick ? <path d={`M0,0 L${pt(r, a0)} A${r},${r} 0 0 1 ${pt(r, a1)} Z`} fill={highlight ? "rgba(63,230,240,.12)" : "transparent"} stroke="rgba(255,255,255,.12)" strokeDasharray="3 3" style={{ cursor: "pointer" }} onClick={onClick} /> : null;
  if (isEmpty(part)) return hit;
  if (isPin(part)) {
    const [x, y] = pt(r * 0.55, mid).split(",").map(Number);
    return <g style={{ pointerEvents: onClick ? "none" : undefined }}>{hit}<circle cx={x} cy={y} r={Math.max(2.2, r * 0.14)} fill="#4a4f5c" stroke="#15171d" strokeWidth={r * 0.04} /></g>;
  }
  const color = COLOR_HEX[part[1]] ?? "#999";
  const crystal = isCrystal(part);
  return (
    <g>
      <path d={partPath(crystal ? "c" : part[0], r, a0, a1)} fill={color} fillOpacity={crystal ? 0.82 : 1}
        stroke={crystal ? "rgba(255,255,255,.85)" : "#15171d"} strokeWidth={Math.max(0.8, r * 0.035)} strokeLinejoin="round"
        style={onClick ? { cursor: "pointer" } : undefined} onClick={onClick} />
      {crystal && <path d={`M0,0 L${pt(r * 0.95, mid)}`} stroke="rgba(255,255,255,.7)" strokeWidth={r * 0.02} />}
      {onClick && hit}
    </g>
  );
}

export interface ShapeIconProps {
  code?: string; shape?: Shape; size?: number; className?: string; title?: string;
  onPart?: (layer: number, index: number) => void; activeLayer?: number; showLetters?: boolean;
}

/** Top-down picture of a shape, like the in-game icons. Layers get smaller as they go up. */
export const ShapeIcon = memo(function ShapeIcon({ code, shape, size = 64, className, title, onPart, activeLayer, showLetters }: ShapeIconProps) {
  const s = shape ?? (code ? parse(code).shape : undefined);
  if (!s || !s.length) {
    return <svg width={size} height={size} viewBox="-50 -50 100 100" className={className}><circle r="44" fill="none" stroke="rgba(255,255,255,.15)" strokeDasharray="4 4" /></svg>;
  }
  const n = partsOf(s);
  const step = (Math.PI * 2) / n;
  const R = 34;
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" className={className} role="img" aria-label={title ?? code}>
      {title && <title>{title}</title>}
      <circle r="47" fill="rgba(10,14,30,.55)" stroke="rgba(120,160,255,.18)" />
      {s.map((layer, li) => {
        const r = R * (SCALES[li] ?? 0.12);
        // While editing, layers below the active one are faded and layers above are almost hidden.
        const op = activeLayer === undefined || !onPart || li === activeLayer ? 1 : li < activeLayer ? 0.45 : 0.1;
        return (
          <g key={li} opacity={op} style={op < 1 ? { pointerEvents: "none" } : undefined}>
            {layer.map((p, i) => {
              const a0 = -Math.PI / 2 + i * step, a1 = a0 + step;
              return <PartView key={i} part={p} r={r} a0={a0} a1={a1} highlight={activeLayer === li} onClick={onPart && activeLayer === li ? () => onPart(li, i) : undefined} />;
            })}
          </g>
        );
      })}
      {showLetters && s.map((layer, li) => layer.map((p, i) => {
        if (isEmpty(p)) return null;
        const r = R * (SCALES[li] ?? 0.12) * 0.62, a = -Math.PI / 2 + (i + 0.5) * step;
        return <text key={`${li}-${i}`} x={r * Math.cos(a)} y={r * Math.sin(a) + 2.5} fontSize="7" textAnchor="middle" fill="#000" fontWeight="700" style={{ pointerEvents: "none" }}>{p === "P-" ? "P" : p[1].toUpperCase()}</text>;
      }))}
    </svg>
  );
});
