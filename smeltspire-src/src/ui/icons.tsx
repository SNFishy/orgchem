// Smeltspire's icon set: flat, single-colour glyphs on a 24-unit grid, in the same family as Crystal Forge's. No emoji.
import type { CSSProperties, ReactNode } from "react";

const P = (d: string) => <path d={d} />;
const S = (d: string, w = 1.8) => <path d={d} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const HOLE = "var(--bg, #0b0d12)";

const GLYPHS: Record<string, ReactNode> = {
  // factory
  factory: <>{P("M2 21V10l6 3.5V10l6 3.5V4h4v17Z")}<rect x="5" y="16" width="2.5" height="2.5" fill={HOLE} /><rect x="10" y="16" width="2.5" height="2.5" fill={HOLE} /></>,
  dropper: <>{P("M5 3h14v6l-4 4H9L5 9Z")}<circle cx="12" cy="18.5" r="2.8" /></>,
  belt: <><rect x="2" y="8" width="20" height="8" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />{S("M8 10.5 10 12l-2 1.5M13 10.5 15 12l-2 1.5", 1.6)}</>,
  upgrader: <>{P("M3 4h4v16H3ZM17 4h4v16h-4Z")}{S("M9 12h6M12 9l3 3-3 3", 2)}</>,
  furnace: <>{P("M4 21V8l8-5 8 5v13Z")}<path d="M12 10c.6 2.2 3 3 3 6a3 3 0 0 1-6 0c0-1.6.8-2.6 1.6-3.2 0 1 .5 1.6 1 1.6 0-2-.4-3 .4-4.4Z" fill={HOLE} /></>,
  ore: P("M5 9 9 5h6l4 4v6l-4 4H9l-4-4Z"),
  rebirth: <>{S("M20 12a8 8 0 1 1-2.6-5.9", 2.2)}{P("M21 3v6h-6Z")}</>,
  prestige: P("M3 18 5 7l4.5 4L12 4l2.5 7L19 7l2 11Z"),
  ascend: <>{P("M12 2 19 10h-4v5H9v-5H5Z")}{P("M7 17h10v2H7ZM8.5 20.5h7V22h-7Z")}</>,
  reinc: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />{P("M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9 9 9 0 0 1 0-18Z")}</>,
  star: P("M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"),
  anvil: <>{P("M3 6h14c0 3 2 4 4 4v2h-6l-1 3h3v3H7v-3h3l-1-3c-3 0-6-2-6-6Z")}</>,
  crate: <>{P("M3 7 12 3l9 4v10l-9 4-9-4Z")}{S("M3 7l9 4 9-4M12 11v10", 1.4)}</>,
  gem: <>{P("M6 3h12l4 6-10 12L2 9Z")}{S("M2 9h20M8 3l4 18M16 3l-4 18", 0.9)}</>,
  shard: P("M12 2 20 9 12 22 4 9Z"),
  karma: <><circle cx="12" cy="12" r="3" />{S("M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3", 1.6)}</>,
  coin: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />{S("M14.8 8.6c-.5-1-1.6-1.6-2.8-1.6-1.6 0-2.8.9-2.8 2.2 0 3 5.8 1.6 5.8 4.8 0 1.3-1.3 2.4-3 2.4-1.3 0-2.5-.7-3-1.7M12 5.5v1.5M12 17v1.5", 1.6)}</>,
  bolt: P("M13 2 4 14h6l-1 8 9-12h-6Z"),
  // app
  modes: <>{P("M12 2 22 7 12 12 2 7Z")}{S("M2 12l10 5 10-5M2 17l10 5 10-5", 1.8)}</>,
  trophy: <>{P("M7 3h10v5a5 5 0 0 1-10 0Z")}{S("M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4", 1.6)}{P("M10.5 13h3v4h-3ZM8 18h8v3H8Z")}</>,
  cloud: P("M7 19a5 5 0 0 1-.6-10A6.5 6.5 0 0 1 19 9.5 4.8 4.8 0 0 1 18 19Z"),
  chart: <>{P("M4 20V10h3v10ZM10.5 20V4h3v16ZM17 20v-7h3v7Z")}</>,
  gear: <><path d="M10.3 2h3.4l.5 2.6 1.9.8 2.2-1.5 2.4 2.4-1.5 2.2.8 1.9 2.6.5v3.4l-2.6.5-.8 1.9 1.5 2.2-2.4 2.4-2.2-1.5-1.9.8-.5 2.6h-3.4l-.5-2.6-1.9-.8-2.2 1.5-2.4-2.4 1.5-2.2-.8-1.9L2 13.7v-3.4l2.6-.5.8-1.9-1.5-2.2 2.4-2.4 2.2 1.5 1.9-.8Z" /><circle cx="12" cy="12" r="3.2" fill={HOLE} /></>,
  book: <>{P("M5 3h11l3 3v15H5Z")}<rect x="8" y="8" width="8" height="1.6" fill={HOLE} /><rect x="8" y="12" width="6" height="1.6" fill={HOLE} /></>,
  grid: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" /></>,
  cube: <>{P("M12 2 21 7v10l-9 5-9-5V7Z")}{S("M3 7l9 5 9-5M12 12v10", 1.2)}</>,
  hand: P("M7 11V5.5a1.5 1.5 0 0 1 3 0V10V4a1.5 1.5 0 0 1 3 0v6V5a1.5 1.5 0 0 1 3 0v7l1.5-2a1.5 1.5 0 0 1 2.4 1.8L16 18a5 5 0 0 1-4 3H11a5 5 0 0 1-5-5v-3a1.5 1.5 0 0 1 1-2Z"),
  trash: <>{P("M5 7h14l-1.2 13.5H6.2Z")}{S("M3 6h18M9 6V3.5h6V6", 1.8)}</>,
  rotate: <>{S("M4 12a8 8 0 0 1 13.7-5.6L20 9", 2)}{P("M20 3v7h-7Z")}{S("M20 12a8 8 0 0 1-13.7 5.6", 2)}</>,
  move: S("M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3", 1.8),
  target: <><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3" />{S("M12 1v4M12 19v4M1 12h4M19 12h4", 1.8)}</>,
  close: S("M6 6l12 12M18 6 6 18", 2.2),
  check: S("M5 12.5 10 17 19 7", 2.2),
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" />{S("M8 10.5V8a4 4 0 0 1 8 0v2.5", 2)}</>,
  expand: S("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", 2),
  shrink: S("M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5", 2),
  info: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />{S("M12 11v6", 2.2)}<circle cx="12" cy="7.5" r="1.3" /></>,
  clock: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />{S("M12 7v5l3 2", 2)}</>,
  "chev-right": S("M9 5l7 7-7 7", 2),
  "chev-down": S("M5 9l7 7 7-7", 2),
  sidebar: <><rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />{P("M14 4h7v16h-7Z")}</>,
  bag: <>{P("M4 8h16l-1.5 13h-13Z")}{S("M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8", 1.8)}</>,
  shop: <>{P("M3 4h18l-1.5 6h-15Z")}{P("M5 11h14v10H5Z")}<rect x="9.5" y="14" width="5" height="7" fill={HOLE} /></>,
  sparkle: P("M12 2c.8 5 2.2 6.6 7 7.4v1.2c-4.8.8-6.2 2.4-7 7.4h-1.2c-.8-5-2.2-6.6-7-7.4V9.4c4.8-.8 6.2-2.4 7-7.4Z"),
  flame: P("M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9Z"),
  user: <><circle cx="12" cy="8" r="4" />{P("M4 21a8 8 0 0 1 16 0Z")}</>,
  download: S("M12 4v11M7 10l5 5 5-5M5 20h14", 2),
  sound: <>{P("M3 9h4l5-4v14l-5-4H3Z")}{S("M16 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12", 1.8)}</>,
  hash: S("M5 9h15M4 15h15M10 3 8 21M16 3l-2 18", 1.8),
};

export function Icon({ name, size = 16, color, className, style, title }: { name: string; size?: number; color?: string; className?: string; style?: CSSProperties; title?: string }) {
  return (
    <svg className={`ico ${className ?? ""}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ color, ...style }} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      {GLYPHS[name] ?? GLYPHS.ore}
    </svg>
  );
}
export const KIND_ICON: Record<string, string> = { dropper: "dropper", conveyor: "belt", upgrader: "upgrader", furnace: "furnace" };
