// Crystal Forge's own icon set: flat, single-colour vector glyphs on a 24-unit grid. No emoji anywhere.
import type { CSSProperties, ReactNode } from "react";
import { FAMILIES, HABITS, type HabitKind } from "../gen/catalog";
import { MUTATIONS, SEEDS, type MutFx } from "../game/extras-data";

const P = (d: string) => <path d={d} />;
const S = (d: string, w = 1.8) => <path d={d} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;

/** General-purpose icons. */
const GLYPHS: Record<string, ReactNode> = {
  shard: P("M12 2 20 9 12 22 4 9Z"),
  ore: P("M5 9 9 5h6l4 4v6l-4 4H9l-4-4Z"),
  trace: <><circle cx="12" cy="12" r="4" />{S("M12 3v3M12 18v3M3 12h3M18 12h3")}</>,
  mutation: P("M12 2l2.2 6.3L21 9l-5.2 4.2L17.6 21 12 17.2 6.4 21l1.8-7.8L3 9l6.8-.7Z"),
  star: P("M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"),
  "star-o": S("M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z", 1.6),
  heart: P("M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"),
  "heart-o": S("M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z", 1.6),
  check: S("M5 12.5 10 17 19 7", 2.2),
  close: S("M6 6l12 12M18 6 6 18", 2.2),
  download: S("M12 4v11M7 10l5 5 5-5M5 20h14", 2),
  expand: S("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", 2),
  shrink: S("M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5", 2),
  "arrow-left": S("M19 12H5M11 6l-6 6 6 6", 2),
  "arrow-right": S("M5 12h14M13 6l6 6-6 6", 2),
  "chev-left": S("M15 5l-7 7 7 7", 2),
  "chev-right": S("M9 5l7 7-7 7", 2),
  "chev-down": S("M5 9l7 7 7-7", 2),
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" />{S("M8 10.5V8a4 4 0 0 1 8 0v2.5", 2)}</>,
  camera: <>{P("M4 8h3l1.6-2.4h6.8L17 8h3v11H4Z")}<circle cx="12" cy="13.2" r="3.3" fill="var(--bg, #0b0d12)" /></>,
  seed: P("M12 3c4 3 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 2-7 6-10Z"),
  geode: <>{P("M3 13a9 9 0 0 1 18 0Z")}{P("M5 15h14l-2 4H7Z")}</>,
  clover: <>{[0, 90, 180, 270].map((a) => <circle key={a} cx={12 + 4 * Math.cos((a * Math.PI) / 180)} cy={11 + 4 * Math.sin((a * Math.PI) / 180)} r="3.6" />)}{S("M12 14v7", 1.8)}</>,
  flame: P("M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9Z"),
  hourglass: <>{P("M6 3h12v2l-5 7 5 7v2H6v-2l5-7-5-7Z")}</>,
  fuel: <>{P("M5 4h9v16H5Z")}{S("M14 8h2l2 2v7a1.5 1.5 0 0 1-3 0v-3h-1", 1.6)}</>,
  mould: P("M12 2l8.7 5v10L12 22l-8.7-5V7Z"),
  lens: <><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="2.2" />{S("M14.5 14.5 20 20", 2.6)}</>,
  radar: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />{P("M12 12 12 3a9 9 0 0 1 7.8 4.5Z")}</>,
  sparkle: P("M12 2c.8 5 2.2 6.6 7 7.4v1.2c-4.8.8-6.2 2.4-7 7.4h-1.2c-.8-5-2.2-6.6-7-7.4V9.4c4.8-.8 6.2-2.4 7-7.4Z"),
  crucible: <>{P("M4 7h16l-2 12H6Z")}{S("M2 7h20", 2)}</>,
  bellows: <>{P("M4 8 15 4v16L4 16Z")}{P("M15 10h6v4h-6Z")}</>,
  attune: <><circle cx="12" cy="12" r="3" />{S("M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3", 1.6)}</>,
  resonator: <>{S("M8 8a5.5 5.5 0 0 0 0 8M16 8a5.5 5.5 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14", 1.6)}<circle cx="12" cy="12" r="2.6" /></>,
  hammer: <>{P("M4 5h10v5H4Z")}{P("M10.5 10h3v11h-3Z")}</>,
  pickaxe: <>{S("M4 9c4-5 12-5 16 0", 2.4)}{S("M12 6v15", 2.4)}</>,
  cart: <>{P("M3 7h18l-2 9H5Z")}<circle cx="8" cy="19" r="2" /><circle cx="16" cy="19" r="2" /></>,
  polish: <><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3" />{S("M12 4v2M20 12h-2", 1.6)}</>,
  kiln: <>{P("M4 21V9l8-6 8 6v12Z")}<rect x="9" y="13" width="6" height="8" fill="var(--bg, #0b0d12)" /></>,
  assay: <>{S("M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3", 1.8)}{P("M7.5 15h9l2 4.5H5.5Z")}</>,
  codex: <>{P("M5 3h11l3 3v15H5Z")}<rect x="8" y="8" width="8" height="1.6" fill="var(--bg, #0b0d12)" /><rect x="8" y="12" width="6" height="1.6" fill="var(--bg, #0b0d12)" /></>,
  minerals: <>{P("M12 3 19 8 16 20H8L5 8Z")}</>,
  forge: <>{P("M3 9h14c0 3-2 5-5 5H8c-3 0-5-2-5-5Z")}{P("M8 14h6l1 6H7Z")}{P("M17 9h4l-2 3h-2Z")}</>,
  rare: P("M12 3 21 12 12 21 3 12Z"),
  legendary: P("M12 2 15 9l7 1-5 5 1.5 7L12 18.5 5.5 22 7 15 2 10l7-1Z"),
  mythic: <>{P("M12 1.5 14 10 22.5 12 14 14 12 22.5 10 14 1.5 12 10 10Z")}</>,
  silver: <><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2.4" /></>,
  gold: <><circle cx="12" cy="12" r="8" /></>,
  rainbow: <>{S("M3 17a9 9 0 0 1 18 0", 2)}{S("M6.5 17a5.5 5.5 0 0 1 11 0", 2)}</>,
  shiny: P("M12 2c.8 5 2.2 6.6 7 7.4v1.2c-4.8.8-6.2 2.4-7 7.4h-1.2c-.8-5-2.2-6.6-7-7.4V9.4c4.8-.8 6.2-2.4 7-7.4Z"),
  fuse: <><rect x="3" y="3" width="11" height="11" rx="2" /><rect x="10" y="10" width="11" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  comet: <><circle cx="16" cy="8" r="4" />{S("M13 11 3 21M11 7 4 14M17 13l-7 7", 1.6)}</>,
  hand: P("M7 11V5.5a1.5 1.5 0 0 1 3 0V10V4a1.5 1.5 0 0 1 3 0v6V5a1.5 1.5 0 0 1 3 0v7l1.5-2a1.5 1.5 0 0 1 2.4 1.8L16 18a5 5 0 0 1-4 3H11a5 5 0 0 1-5-5v-3a1.5 1.5 0 0 1 1-2Z"),
  down: <>{S("M12 4v14M6 12l6 6 6-6", 2.2)}</>,
  up: <>{S("M12 20V6M6 12l6-6 6 6", 2.2)}</>,
  sun: <><circle cx="12" cy="12" r="4.5" />{S("M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8", 1.6)}</>,
  home: P("M3 11 12 3l9 8v10h-6v-6H9v6H3Z"),
  recycle: <>{S("M7 19H4l3-5M17 19h3l-3-5M9 6l3-3 3 3M6 15l-2-3 4-7h8l4 7-2 3", 1.6)}</>,
  wave: S("M2 12c3-6 5-6 7 0s4 6 7 0 4-6 6 0", 2),
  set: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></>,
  mail: <>{P("M3 6h18v12H3Z")}{S("M3 6l9 7 9-7", 1.6)}</>,
  wealth: <>{P("M12 2 20 9 12 22 4 9Z")}{S("M4 9h16M9 9l3 13 3-13", 1)}</>,
  museum: <>{P("M12 2 22 7H2Z")}{P("M4 9h2.5v9H4ZM9 9h2.5v9H9ZM12.5 9H15v9h-2.5ZM17.5 9H20v9h-2.5Z")}{P("M2 19h20v2.5H2Z")}</>,
  trophy: <>{P("M7 3h10v5a5 5 0 0 1-10 0Z")}{S("M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4", 1.6)}{P("M10.5 13h3v4h-3ZM8 18h8v3H8Z")}</>,
  map: <>{P("M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2Z")}{S("M9 3v16M15 5v16", 1.2)}</>,
  chart: <>{P("M4 20V10h3v10ZM10.5 20V4h3v16ZM17 20v-7h3v7Z")}</>,
  pet: <>{P("M12 3 17 9 15 18H9L7 9Z")}<circle cx="10.2" cy="10.5" r="1" fill="var(--bg, #0b0d12)" /><circle cx="13.8" cy="10.5" r="1" fill="var(--bg, #0b0d12)" /></>,
  boulder: P("M4 15 6 8l6-4 6 3 3 7-3 6H7Z"),
  expedition: <>{P("M3 20 10 7l3 5 2-3 6 11Z")}<circle cx="17" cy="5" r="2" /></>,
  customer: <><circle cx="12" cy="8" r="4" />{P("M4 21a8 8 0 0 1 16 0Z")}</>,
  token: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />{P("M12 6 17 12 12 18 7 12Z")}</>,
  // potion bottles: the fill level shows the strength (Minor, Strong, Grand)
  potion: <>{S("M9.5 3h5M10.5 3v5.4a6.6 6.6 0 1 0 3 0V3", 1.7)}{P("M6.4 17.2a6 6 0 0 0 11.2 0Z")}</>,
  "potion-2": <>{S("M9.5 3h5M10.5 3v5.4a6.6 6.6 0 1 0 3 0V3", 1.7)}{P("M5.5 14.4a6.2 6.2 0 0 0 13 0Z")}</>,
  "potion-3": <>{S("M9.5 3h5M10.5 3v5.4a6.6 6.6 0 1 0 3 0V3", 1.7)}{P("M6.2 11.6a6.3 6.3 0 1 0 11.6 0Z")}</>,
  alchemy: <>{S("M8 3h8M9.5 3v5L4 19a1.5 1.5 0 0 0 1.4 2h13.2a1.5 1.5 0 0 0 1.4-2L14.5 8V3", 1.8)}<circle cx="10" cy="16" r="1.6" /><circle cx="14" cy="14" r="1.2" /></>,
  gem: <>{P("M6 3h12l4 6-10 12L2 9Z")}{S("M2 9h20M8 3l4 18M16 3l-4 18", 0.9)}</>,
  calendar: <>{P("M3 6h18v15H3Z")}<rect x="3" y="6" width="18" height="4" fill="currentColor" />{S("M8 3v5M16 3v5", 2)}</>,
  season: P("M12 2c2 4 6 5 6 10a6 6 0 0 1-12 0c0-5 4-6 6-10Zm0 7c-1 2-3 3-3 5a3 3 0 0 0 6 0c0-2-2-3-3-5Z"),
  music: <>{P("M9 17V5l11-2v12")}<circle cx="6.5" cy="17.5" r="3" /><circle cx="17.5" cy="15" r="3" /></>,
  notebook: <>{P("M6 3h13v18H6Z")}{S("M4 7h3M4 12h3M4 17h3", 2)}</>,
  timelapse: <><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" strokeWidth="2" />{S("M12 9v4l3 2M9 2h6", 2)}</>,
  info: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />{S("M12 11v6", 2.2)}<circle cx="12" cy="7.5" r="1.3" /></>,
  press: <>{P("M4 3h16v4H4Z")}{P("M10.5 7h3v5h-3Z")}{P("M6 12h12v3H6Z")}{P("M7 18h10v3H7Z")}</>,
  discovery: <><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />{P("M11 6l1.5 3.5L16 11l-3.5 1.5L11 16l-1.5-3.5L6 11l3.5-1.5Z")}{S("M16.5 16.5 21 21", 2.4)}</>,
  bell: <>{P("M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z")}<circle cx="12" cy="20.5" r="1.8" /></>,
};
export type IconName = keyof typeof GLYPHS;

export function Icon({ name, size = 16, color, className, style, title }: { name: string; size?: number; color?: string; className?: string; style?: CSSProperties; title?: string }) {
  return (
    <svg className={`ico ${className ?? ""}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ color, ...style }} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      {GLYPHS[name] ?? GLYPHS.shard}
    </svg>
  );
}
/** The shard currency mark, sized to sit in a line of text. */
export const Shard = ({ size = 12 }: { size?: number }) => <Icon name="shard" size={size} className="shard-ic" />;

// ---------- habit (crystal shape) icons ----------
const poly = (pts: [number, number][]) => "M" + pts.map((p) => p.join(" ")).join("L") + "Z";
const ngon = (cx: number, cy: number, r: number, n: number, rot = -90, sx = 1) =>
  Array.from({ length: n }, (_, i) => [cx + Math.cos(((rot + (i * 360) / n) * Math.PI) / 180) * r * sx, cy + Math.sin(((rot + (i * 360) / n) * Math.PI) / 180) * r] as [number, number]);
const HABIT_SHAPES: Record<HabitKind, ReactNode> = {
  prism: P(poly([[9, 20], [9, 8], [12, 3], [15, 8], [15, 20]])),
  point: P(poly([[7, 21], [10, 5], [12, 2], [14, 5], [17, 21]])),
  cluster: <>{P(poly([[3, 21], [5, 11], [7, 8], [8, 21]]))}{P(poly([[8.5, 21], [10, 6], [12, 2], [14, 6], [15.5, 21]]))}{P(poly([[16, 21], [17, 10], [19, 8], [21, 21]]))}</>,
  druze: <>{P("M2 21h20v-3H2Z")}{[3, 6, 9, 12, 15, 18].map((x) => <path key={x} d={poly([[x, 18], [x + 1.5, 13 - (x % 4)], [x + 3, 18]])} />)}</>,
  geode: <>{P("M3 14a9 9 0 0 0 18 0Z")}<path d={poly([[6, 14], [8, 10], [10, 14]])} /><path d={poly([[10, 14], [12, 9], [14, 14]])} /><path d={poly([[14, 14], [16, 10], [18, 14]])} /></>,
  cube: <>{P(poly([[4, 8], [12, 4], [20, 8], [20, 17], [12, 21], [4, 17]]))}{S("M4 8l8 4 8-4M12 12v9", 1)}</>,
  octa: <>{P(poly([[12, 2], [20, 12], [12, 22], [4, 12]]))}{S("M4 12h16M12 2l2 10-2 10", 1)}</>,
  dodeca: <>{P(poly(ngon(12, 12, 9.5, 6, -90)))}{S("M12 2.5v6M12 21.5v-6M4 7.5l5 3M20 7.5l-5 3", 1)}</>,
  tablet: <>{P(poly([[3, 13], [7, 9], [21, 9], [17, 13]]))}{P("M3 13h14v3H3Z")}{P(poly([[17, 13], [21, 9], [21, 12], [17, 16]]))}</>,
  needles: <>{S("M12 21 5 4M12 21 9 3M12 21l3-18M12 21l7-16M12 21 2 9M12 21l10-11", 1.4)}</>,
  blades: <>{P(poly([[6, 21], [3, 6], [6, 4], [8, 21]]))}{P(poly([[10, 21], [10, 4], [13, 2], [13, 21]]))}{P(poly([[15, 21], [18, 5], [21, 6], [17, 21]]))}</>,
  sceptre: <>{P(poly([[11, 22], [11, 12], [13, 12], [13, 22]]))}{P(poly([[8, 13], [8, 6], [12, 2], [16, 6], [16, 13]]))}</>,
  double: P(poly([[12, 2], [16, 7], [16, 17], [12, 22], [8, 17], [8, 7]])),
  hopper: <>{S(poly([[3, 12], [12, 4], [21, 12], [12, 20]]), 1.8)}{S(poly([[7, 12], [12, 8], [17, 12], [12, 16]]), 1.8)}<path d={poly([[10.5, 12], [12, 10.5], [13.5, 12], [12, 13.5]])} /></>,
  twin: <>{P(poly([[11, 21], [4, 7], [6, 4], [13, 19]]))}{P(poly([[13, 21], [20, 7], [18, 4], [11, 19]]))}</>,
  star: <>{[0, 60, 120].map((a) => <rect key={a} x="10.8" y="2" width="2.4" height="20" rx="0.6" transform={`rotate(${a} 12 12)`} />)}</>,
  botryoid: <><circle cx="8" cy="14" r="4.5" /><circle cx="15" cy="13" r="5" /><circle cx="11.5" cy="8" r="3.8" /><circle cx="18" cy="18" r="3" /></>,
  phantom: <>{S(poly([[8, 21], [8, 8], [12, 2], [16, 8], [16, 21]]), 1.6)}{P(poly([[10, 21], [10, 11], [12, 7], [14, 11], [14, 21]]))}</>,
  cathedral: <>{P(poly([[9, 22], [9, 7], [12, 2], [15, 7], [15, 22]]))}{P(poly([[4, 22], [4, 13], [6, 10], [8, 13], [8, 22]]))}{P(poly([[16, 22], [16, 12], [18, 9], [20, 12], [20, 22]]))}</>,
  crown: <>{P("M3 21h18v-3H3Z")}{P(poly([[9, 18], [9, 7], [12, 2], [15, 7], [15, 18]]))}{P(poly([[3, 18], [4, 11], [6, 10], [7, 18]]))}{P(poly([[17, 18], [18, 10], [20, 11], [21, 18]]))}</>,
  column: <>{P("M7 4h10v17H7Z")}{S("M7 7h10", 1)}</>,
  pyramid: <>{P(poly([[12, 3], [21, 20], [3, 20]]))}{S("M12 3l2 17", 1)}</>,
  spindle: P(poly([[12, 2], [16, 9], [16, 15], [12, 22], [8, 15], [8, 9]])),
  plates: <>{P("M4 17h15v2.5H4Z")}{P("M6 13h14v2.5H6Z")}{P("M3 9h14v2.5H3Z")}{P("M7 5h12v2.5H7Z")}</>,
  rhombo: <>{P(poly([[7, 5], [20, 5], [17, 19], [4, 19]]))}{S("M7 5l-3 14", 1)}</>,
  bipyramid: P(poly([[12, 2], [20, 12], [12, 22], [4, 12]])),
  barrel: <>{P("M7 4h10c2 4 2 12 0 16H7c-2-4-2-12 0-16Z")}{S("M6 9h12M6 15h12", 1)}</>,
  fan: <>{[-60, -36, -12, 12, 36, 60].map((a) => <rect key={a} x="11" y="3" width="2" height="16" rx="0.6" transform={`rotate(${a} 12 19)`} />)}</>,
  radiating: <>{[0, 30, 60, 90, 120, 150].map((a) => <rect key={a} x="11.2" y="1.5" width="1.6" height="21" rx="0.6" transform={`rotate(${a} 12 12)`} />)}<circle cx="12" cy="12" r="2.6" /></>,
  scaleno: P(poly([[12, 1.5], [16.5, 12], [12, 22.5], [7.5, 12]])),
  rosette: <>{[0, 45, 90, 135].map((a) => <ellipse key={a} cx="12" cy="12" rx="9" ry="2.6" transform={`rotate(${a} 12 12)`} />)}</>,
  stalactite: <>{P("M2 3h20v3H2Z")}{P(poly([[4, 6], [6, 6], [5, 16]]))}{P(poly([[9, 6], [12, 6], [10.5, 21]]))}{P(poly([[14, 6], [16, 6], [15, 13]]))}{P(poly([[18, 6], [21, 6], [19.5, 18]]))}</>,
  trapezo: <><circle cx="12" cy="12" r="9" />{S("M12 3l3 9-3 9-3-9ZM3 12h18", 1)}</>,
  fishtail: <>{P(poly([[11, 21], [4, 4], [8, 3], [12, 16]]))}{P(poly([[13, 21], [20, 4], [16, 3], [12, 16]]))}</>,
  tower: <>{P("M5 18h14v3H5Z")}{P("M7 13h10v4H7Z")}{P("M9 8h6v4H9Z")}{P(poly([[10, 7], [12, 2], [14, 7]]))}</>,
  obelisk: P(poly([[9, 22], [10, 6], [12, 2], [14, 6], [15, 22]])),
  skeletal: <>{S(poly([[12, 2], [21, 12], [12, 22], [3, 12]]), 1.6)}{S("M3 12h18M12 2v20", 1.2)}</>,
  japan: <>{P(poly([[12, 21], [3, 9], [5, 6], [13, 18]]))}{P(poly([[12, 21], [21, 9], [19, 6], [11, 18]]))}</>,
  dendrite: <>{S("M12 22V3M12 8l-5-4M12 8l5-4M12 13l-6-4M12 13l6-4M12 18l-7-4M12 18l7-4", 1.6)}</>,
  halo: <>{ngon(12, 12, 8, 10).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.9" />)}</>,
};
/** A habit's outline, with the newer mines' bends and repeats drawn as SVG transforms. */
export function habitShape(habit: number): ReactNode {
  const h = HABITS[habit];
  const base = HABIT_SHAPES[h.kind];
  const w = h.warp;
  if (!w) return base;
  const [sx, sy] = w.sc ?? [1, 1, 1];
  const lean = (w.sh ?? 0) * 40 + (w.bd ?? 0) * 30;
  const turn = (w.tw ?? 0) * 8;
  const body = (
    <g transform={`translate(12 12) rotate(${turn}) skewX(${-lean}) scale(${Math.min(1.25, sx)} ${Math.min(1.25, sy)}) translate(-12 -12)`}>{base}</g>
  );
  if (!w.arr) return body;
  const n = w.n ?? ({ ring: 6, spiral: 5, stack: 3, mirror: 2, pair: 2, cross: 2 } as const)[w.arr];
  const copies: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 360;
    if (w.arr === "ring") copies.push(`rotate(${a} 12 12) translate(12 5.5) scale(.38) translate(-12 -12)`);
    else if (w.arr === "spiral") copies.push(`rotate(${a * 1.3} 12 12) translate(12 ${5.5 + k * 0.8}) scale(${0.4 - k * 0.03}) translate(-12 -12)`);
    else if (w.arr === "stack") copies.push(`translate(12 ${18 - k * 6.5}) scale(${0.5 * Math.pow(0.8, k)}) translate(-12 -12)`);
    else if (w.arr === "mirror") copies.push(k ? "translate(12 18) scale(.5 -.5) translate(-12 -12)" : "translate(12 6) scale(.5) translate(-12 -12)");
    else if (w.arr === "pair") copies.push(`translate(${k ? 15 : 9} 12) rotate(${k ? 20 : -20}) scale(.72) translate(-12 -12)`);
    else copies.push(`translate(12 12) rotate(${k ? 35 : -35}) scale(.85) translate(-12 -12)`);
  }
  return <>{copies.map((t, i) => <g key={i} transform={t}>{body}</g>)}</>;
}
export function HabitIcon({ habit, size = 18, color }: { habit: number; size?: number; color?: string }) {
  return (
    <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ color }} aria-hidden="true">
      {habitShape(habit)}
    </svg>
  );
}

// ---------- family icons ----------
const FAMILY_SHAPES: ReactNode[] = [
  P(poly([[9, 21], [9, 8], [12, 3], [15, 8], [15, 21]])), // silica: a quartz point
  <>{P(poly([[3, 10], [9, 4], [21, 4], [15, 10]]))}{P("M3 10h12v10H3Z")}{P(poly([[15, 10], [21, 4], [21, 14], [15, 20]]))}</>, // feldspar: a blocky crystal
  P(poly([[7, 5], [20, 5], [17, 19], [4, 19]])), // carbonate: a rhomb
  P(poly([[12, 2], [20, 12], [12, 22], [4, 12]])), // oxide: an octahedron
  <>{P(poly([[4, 8], [12, 4], [20, 8], [20, 17], [12, 21], [4, 17]]))}{S("M4 8l8 4 8-4M12 12v9", 1)}</>, // halide: a salt cube
  <>{P(poly([[3, 20], [8, 6], [12, 13], [16, 4], [21, 20]]))}</>, // sulfur: jagged crystals
  <><circle cx="12" cy="12" r="9" />{P(poly(ngon(12, 12, 4.5, 6)).replace(/^/, ""))}</>, // ring
  <>{P(poly(ngon(12, 12, 9, 12)))}</>, // island: a garnet
  <>{P(poly([[5, 20], [5, 10], [12, 4], [19, 10], [19, 20]]))}{S("M8 14h8M8 17h8", 1.2)}</>, // borate
  <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.5" /></>, // native element
  P("M12 1.5 14 10 22.5 12 14 14 12 22.5 10 14 1.5 12 10 10Z"), // fusion: a star
];
export function FamilyIcon({ family, size = 18, color }: { family: number; size?: number; color?: string }) {
  return (
    <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ color: color ?? FAMILIES[family].color }} aria-hidden="true">
      {FAMILY_SHAPES[family]}
    </svg>
  );
}

// ---------- mutation icons (by visual effect) ----------
const FX: Record<MutFx, string> = {
  glow: "sun", phantom: "pet", twin: "fuse", inclusion: "geode", frost: "sparkle", smoke: "wave", hue: "rainbow", opal: "rainbow", star: "star",
  rutile: "needles", bubble: "bubble", zoned: "zoned", edges: "edges", aura: "aura", flecks: "flecks", ghost: "ghost", void: "void", chrome: "gold", giant: "up", tiny: "down",
};
const FX_EXTRA: Record<string, ReactNode> = {
  needles: S("M4 20 20 4M7 21 21 7M3 17 17 3", 1.6),
  bubble: <><circle cx="8" cy="15" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="16" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17" cy="17" r="2" /></>,
  zoned: <>{P("M8 3h8v6H8Z")}<path d="M8 10h8v5H8Z" opacity=".6" /><path d="M8 16h8v5H8Z" opacity=".3" /></>,
  edges: S(poly([[12, 2], [20, 8], [17, 21], [7, 21], [4, 8]]), 1.8),
  aura: <><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" /></>,
  flecks: <>{[[6, 7], [15, 5], [10, 12], [18, 13], [7, 18], [14, 19]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" />)}</>,
  ghost: P("M5 21V11a7 7 0 0 1 14 0v10l-2.3-2-2.3 2-2.4-2-2.3 2-2.4-2Z"),
  void: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" fill="var(--bg, #0b0d12)" /></>,
};
export function MutIcon({ mut, size = 14 }: { mut: number; size?: number }) {
  const m = MUTATIONS[mut];
  const key = FX[m.fx];
  return (
    <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ color: m.color }} aria-hidden="true">
      {FX_EXTRA[key] ?? GLYPHS[key] ?? GLYPHS.mutation}
    </svg>
  );
}

// ---------- seed icons: the seed's shape depends on its kind ----------
export function SeedGlyph({ seed, size = 28 }: { seed: number; size?: number }) {
  const sd = SEEDS[seed];
  const c = sd.color;
  const body = sd.kind === "fusion"
    ? <path d="M12 2.5 14.2 9.8 21.5 12 14.2 14.2 12 21.5 9.8 14.2 2.5 12 9.8 9.8Z" fill={c} />
    : sd.kind === "trace"
      ? <><circle cx="12" cy="13" r="7.5" fill={c} /><circle cx="12" cy="13" r="3" fill="rgba(255,255,255,.55)" /></>
      : sd.kind === "habit"
        ? <><rect x="4" y="4" width="16" height="16" rx="5" fill={c} opacity=".9" /><g transform="translate(6.5 6.5) scale(.46)" fill="#0b0d12">{habitShape(sd.habit ?? 0)}</g></>
        : sd.kind === "special"
          ? <><path d="M12 2c5 4 7 8 7 12a7 7 0 0 1-14 0c0-4 2-8 7-12Z" fill={c} /><path d="M12 8.5l1.3 3 3.2.4-2.4 2.1.7 3.1L12 15.5l-2.8 1.6.7-3.1-2.4-2.1 3.2-.4Z" fill="rgba(11,13,18,.65)" /></>
          : <><path d="M12 3c4 3 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 2-7 6-10Z" fill={c} /><g transform="translate(8 9) scale(.34)" fill="rgba(11,13,18,.6)">{FAMILY_SHAPES[sd.family ?? 0]}</g></>;
  return (
    <svg className="seed-ic" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {body}
    </svg>
  );
}
