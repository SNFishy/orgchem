import { memo, useId } from "react";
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

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

function PartView({ part, r, a0, a1, onClick, highlight, uid }: { part: Part; r: number; a0: number; a1: number; onClick?: () => void; highlight?: boolean; uid: string }) {
  const mid = (a0 + a1) / 2;
  const gap = 0.025;
  const hit = onClick ? <path d={`M0,0 L${pt(r, a0)} A${r},${r} 0 0 1 ${pt(r, a1)} Z`} fill={highlight ? "rgba(63,230,240,.10)" : "transparent"} stroke="rgba(255,255,255,.14)" strokeDasharray="3 3" style={{ cursor: "pointer" }} onClick={onClick} /> : null;
  if (isEmpty(part)) return hit;
  if (isPin(part)) {
    const [x, y] = pt(r * 0.55, mid).split(",").map(Number);
    const pr = Math.max(2.4, r * 0.15);
    return <g style={{ pointerEvents: onClick ? "none" : undefined }}>{hit}
      <ellipse cx={x} cy={y + pr * 0.35} rx={pr} ry={pr * 0.8} fill="rgba(0,0,0,.45)" />
      <circle cx={x} cy={y} r={pr} fill={`url(#${uid}-pin)`} stroke="#14161c" strokeWidth={Math.max(0.6, r * 0.03)} />
    </g>;
  }
  const color = COLOR_HEX[part[1]] ?? "#999";
  const crystal = isCrystal(part);
  const d = partPath(crystal ? "c" : part[0], r, a0 + gap, a1 - gap);
  const sw = Math.max(0.8, r * 0.045);
  return (
    <g>
      <path d={d} fill={crystal ? `url(#${uid}-cr-${part[1]})` : `url(#${uid}-c-${part[1]})`} fillOpacity={crystal ? 0.9 : 1}
        stroke={crystal ? shade(color, 0.55) : "#101218"} strokeWidth={sw} strokeLinejoin="round"
        style={onClick ? { cursor: "pointer" } : undefined} onClick={onClick} />
      {!crystal && <path d={d} fill={`url(#${uid}-shine)`} style={{ pointerEvents: "none" }} />}
      {crystal && <g stroke="rgba(255,255,255,.75)" strokeWidth={r * 0.022} style={{ pointerEvents: "none" }}>
        <path d={`M0,0 L${pt(r * 0.95, a0 + (a1 - a0) * 0.3)}`} /><path d={`M0,0 L${pt(r * 0.95, a1 - (a1 - a0) * 0.3)}`} />
        <path d={`M${pt(r * 0.7, a0 + gap)} L${pt(r * 0.95, a0 + (a1 - a0) * 0.3)} L${pt(r * 0.95, a1 - (a1 - a0) * 0.3)}`} fill="none" stroke="rgba(255,255,255,.5)" />
      </g>}
      {onClick && hit}
    </g>
  );
}

function Defs({ uid, colors }: { uid: string; colors: string[] }) {
  return (
    <defs>
      {Object.entries(COLOR_HEX).filter(([k]) => colors.includes(k)).map(([k, c]) => (
        <g key={k}>
          <radialGradient id={`${uid}-c-${k}`} cx="0" cy="0" r="50" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={shade(c, -0.18)} /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={shade(c, 0.12)} />
          </radialGradient>
          <linearGradient id={`${uid}-cr-${k}`} x1="-40" y1="-40" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={shade(c, 0.55)} stopOpacity=".95" /><stop offset=".5" stopColor={c} stopOpacity=".7" /><stop offset="1" stopColor={shade(c, -0.2)} stopOpacity=".9" />
          </linearGradient>
        </g>
      ))}
      <linearGradient id={`${uid}-shine`} x1="-30" y1="-40" x2="25" y2="35" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff" stopOpacity=".32" /><stop offset=".45" stopColor="#fff" stopOpacity=".04" /><stop offset="1" stopColor="#000" stopOpacity=".18" />
      </linearGradient>
      <radialGradient id={`${uid}-pin`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#d9dde8" /><stop offset=".5" stopColor="#7d8394" /><stop offset="1" stopColor="#3a3e4a" /></radialGradient>
      <radialGradient id={`${uid}-base`} cx=".5" cy=".45" r=".6"><stop offset="0" stopColor="#1c2550" /><stop offset="1" stopColor="#0a0f24" /></radialGradient>
      <filter id={`${uid}-drop`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.4" floodColor="#000" floodOpacity=".55" /></filter>
    </defs>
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
  const uid = "s" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const n = partsOf(s);
  const step = (Math.PI * 2) / n;
  const R = 34;
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" className={className} role="img" aria-label={title ?? code}>
      {title && <title>{title}</title>}
      <Defs uid={uid} colors={[...new Set(s.flat().filter(p => !isEmpty(p) && !isPin(p)).map(p => p[1]))]} />
      <circle r="47" fill={`url(#${uid}-base)`} stroke="rgba(120,160,255,.22)" strokeWidth="1.2" />
      <circle r="43" fill="none" stroke="rgba(120,160,255,.08)" strokeWidth="1" />
      {s.map((layer, li) => {
        const r = R * (SCALES[li] ?? 0.12);
        // While editing, layers below the active one are faded and layers above are almost hidden.
        const op = activeLayer === undefined || !onPart || li === activeLayer ? 1 : li < activeLayer ? 0.45 : 0.1;
        return (
          <g key={li} opacity={op} style={op < 1 ? { pointerEvents: "none" } : undefined} filter={li > 0 && size >= 40 ? `url(#${uid}-drop)` : undefined}>
            {layer.map((p, i) => {
              const a0 = -Math.PI / 2 + i * step, a1 = a0 + step;
              return <PartView key={i} uid={uid} part={p} r={r} a0={a0} a1={a1} highlight={activeLayer === li} onClick={onPart && activeLayer === li ? () => onPart(li, i) : undefined} />;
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
