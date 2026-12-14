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
  // Cloudtop Meadows: a floating island with grass and a cloud
  (c) => <>
    <path d="M8 26 H40 L30 40 H18 Z" fill={c} opacity=".28" />
    <path d="M8 26 H40 L30 40 H18 Z" fill="none" stroke={c} strokeWidth="2" strokeLinejoin="round" />
    <path d="M12 26 l2 -4 l2 4 M22 26 l2 -5 l2 5 M32 26 l2 -4 l2 4" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M14 14 a5 5 0 0 1 9 -3 a5 5 0 0 1 9 2 a4 4 0 0 1 0 8 H15 a4 4 0 0 1 -1 -7 Z" fill="#fff" opacity=".75" />
  </>,
  // Stormspire: a rock needle and a lightning bolt
  (c) => <>
    <path d="M18 42 L22 10 L26 10 L30 42 Z" fill={c} opacity=".28" />
    <path d="M18 42 L22 10 L26 10 L30 42" fill="none" stroke={c} strokeWidth="2" strokeLinejoin="round" />
    <path d="M6 10 a6 5 0 0 1 12 -2 a5 4 0 0 1 8 4 H6 Z M28 12 a6 5 0 0 1 14 0 Z" fill={c} opacity=".5" />
    <path d="M36 16 L31 26 H36 L32 36" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
  </>,
  // Windworn Ruins: broken temple columns
  (c) => <>
    <path d="M6 42 H42 M8 38 H40" stroke={c} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M11 38 V14 H17 V38 M21 38 V18 L24 15 L27 19 V38 M31 38 V24 L34 21 L37 25 V38" fill={c} fillOpacity=".25" stroke={c} strokeWidth="2" strokeLinejoin="round" />
    <path d="M8 14 H20" stroke={c} strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="14" cy="26" r="2" fill="#fff" opacity=".8" />
  </>,
  // Stardust Isle: an island under a big star
  (c) => <>
    <path d="M10 36 H38 L30 44 H18 Z" fill={c} opacity=".3" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M24 4 L27 13 L36 13 L29 19 L32 28 L24 22 L16 28 L19 19 L12 13 L21 13 Z" fill={c} opacity=".85" />
    <circle cx="8" cy="8" r="1.4" fill="#fff" /><circle cx="40" cy="24" r="1.2" fill="#fff" /><circle cx="42" cy="6" r="1" fill="#fff" />
  </>,
  // Brass Foundry: a big gear
  (c) => <>
    <g fill={c} opacity=".9">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="21.5" y="5" width="5" height="8" rx="1" transform={`rotate(${a} 24 24)`} />)}</g>
    <circle cx="24" cy="24" r="13" fill={c} opacity=".3" stroke={c} strokeWidth="2.2" />
    <circle cx="24" cy="24" r="4.5" fill="#0b0d12" stroke={c} strokeWidth="2" />
  </>,
  // Quicksilver Lake: a drop over ripples
  (c) => <>
    <path d="M24 5 C30 14 34 19 34 25 a10 10 0 0 1 -20 0 C14 19 18 14 24 5 Z" fill={c} opacity=".35" stroke={c} strokeWidth="2" />
    <path d="M19 22 a6 6 0 0 0 3 8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity=".8" />
    <ellipse cx="24" cy="41" rx="18" ry="3" fill="none" stroke={c} strokeWidth="1.8" />
    <ellipse cx="24" cy="41" rx="10" ry="1.6" fill="none" stroke={c} strokeOpacity=".6" strokeWidth="1.4" />
  </>,
  // Crystal Engine: a crystal inside a ring of sparks
  (c) => <>
    <circle cx="24" cy="24" r="17" fill="none" stroke={c} strokeWidth="2" strokeDasharray="4 3" />
    <path d="M24 10 L31 20 L24 38 L17 20 Z" fill={c} opacity=".45" stroke={c} strokeWidth="2" strokeLinejoin="round" />
    <path d="M17 20 H31 M24 10 V38" stroke="#fff" strokeOpacity=".6" strokeWidth="1.2" />
    <path d="M40 8 l-3 5 h3 l-3 5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
  </>,
  // World Core: nested rings round a glowing heart
  (c) => <>
    <circle cx="24" cy="24" r="19" fill={c} opacity=".12" stroke={c} strokeWidth="1.6" />
    <circle cx="24" cy="24" r="13" fill={c} opacity=".22" stroke={c} strokeWidth="1.8" />
    <circle cx="24" cy="24" r="7" fill={c} />
    <circle cx="22" cy="22" r="2.2" fill="#fff" opacity=".85" />
  </>,
];

export function MineEmblem({ world, size = 44, dim }: { world: number; size?: number; dim?: boolean }) {
  const w = WORLDS[world];
  return (
    <span className={`mine-emblem ${dim ? "dim" : ""}`} style={{ ["--c" as string]: w.color, width: size, height: size }}>
      <svg viewBox="0 0 48 48" width={size * 0.78} height={size * 0.78} aria-hidden="true">{(EMBLEMS[world] ?? EMBLEMS[0])(dim ? "#5d6474" : w.color)}</svg>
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
