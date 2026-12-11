// Flat emblems for each mine and small game-style pieces shared by the Mine, the mine menu and Stats.
import type { ReactNode } from "react";
import { WORLDS } from "../gen/worlds";

const EMBLEMS: ((c: string) => ReactNode)[] = [
  // Greystone: a mountain with a mine mouth
  (c) => <>
    <path d="M4 40 L18 16 L26 27 L32 19 L44 40 Z" fill={c} opacity=".28" />
    <path d="M4 40 L18 16 L26 27 L32 19 L44 40" fill="none" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M20 40 v-7 a4 4 0 0 1 8 0 v7" fill="#0b0d12" stroke={c} strokeWidth="2" />
    <path d="M14 22 L18 16 L22 22" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" strokeLinejoin="round" />
  </>,
  // Frostdeep: ice peaks and a snowflake
  (c) => <>
    <path d="M3 40 L15 20 L22 30 L30 12 L45 40 Z" fill={c} opacity=".25" />
    <path d="M3 40 L15 20 L22 30 L30 12 L45 40" fill="none" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M26 19 L30 12 L34 19 L30 17 Z" fill="#fff" opacity=".8" />
    <g stroke={c} strokeWidth="1.6" strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} d="M12 5 v12" transform={`rotate(${a} 12 11)`} />)}</g>
  </>,
  // Ember Rift: a volcano with a lava stream
  (c) => <>
    <path d="M4 40 L18 18 H30 L44 40 Z" fill={c} opacity=".25" />
    <path d="M4 40 L18 18 H30 L44 40" fill="none" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M22 18 c0 8 -4 10 -3 22 M26 18 c1 6 4 9 3 22" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" />
    <circle cx="19" cy="9" r="2.4" fill={c} /><circle cx="27" cy="6" r="1.8" fill={c} opacity=".8" /><circle cx="31" cy="11" r="1.4" fill={c} opacity=".6" />
  </>,
  // Abyssal Trench: waves over a deep trench and a shell
  (c) => <>
    <path d="M3 12 q5 -5 10 0 t10 0 t10 0 t10 0" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M3 19 q5 -5 10 0 t10 0 t10 0 t10 0" fill="none" stroke={c} strokeOpacity=".55" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M6 42 L16 26 L22 34 L24 30 L32 26 L42 42 Z" fill={c} opacity=".25" />
    <path d="M18 42 a6 6 0 0 1 12 0 Z" fill={c} /><path d="M24 36 v6 M21 37 l1.5 5 M27 37 l-1.5 5" stroke="#0b0d12" strokeWidth="1.1" />
  </>,
];

export function MineEmblem({ world, size = 44, dim }: { world: number; size?: number; dim?: boolean }) {
  const w = WORLDS[world];
  return (
    <span className={`mine-emblem ${dim ? "dim" : ""}`} style={{ ["--c" as string]: w.color, width: size, height: size }}>
      <svg viewBox="0 0 48 48" width={size * 0.78} height={size * 0.78} aria-hidden="true">{EMBLEMS[world](dim ? "#5d6474" : w.color)}</svg>
    </span>
  );
}

/** A thin labelled bar for progress toward a goal. */
export function Meter({ label, value, max, color, right }: { label: ReactNode; value: number; max: number; color?: string; right?: ReactNode }) {
  const f = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <div className="meter">
      <div className="meter-t"><span>{label}</span><span className="num">{right}</span></div>
      <div className="meter-b"><span style={{ width: `${f * 100}%`, background: color }} /></div>
    </div>
  );
}

/** A row of pips, e.g. drill level out of 25. */
export function Pips({ n, of, color }: { n: number; of: number; color?: string }) {
  return (
    <span className="pips" aria-label={`${n} of ${of}`}>
      {Array.from({ length: of }, (_, i) => <i key={i} className={i < n ? "on" : ""} style={i < n && color ? { background: color } : undefined} />)}
    </span>
  );
}
