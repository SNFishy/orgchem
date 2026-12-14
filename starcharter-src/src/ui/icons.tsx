// Star Charter's own icon set. Everything here is drawn in SVG: a line-glyph set for the interface
// and procedural art for every collectible (planet types, mutations, seeds, moons, creatures,
// minerals, rings, collectors, strains). No emoji anywhere.
import { useId, type CSSProperties, type ReactNode } from "react";
import { ARCH_BY_ID, STRAINS, type ArchetypeId } from "../gen/catalog";
import { COLLECTORS, CREATURES, MINERALS, MOON_TYPES, RING_STYLES, SEEDS, mutationOf } from "../gen/collect";
import { hash32 } from "../gen/rng";
import { ING_BY_ID, POTION_BY_ID, type IngId, type PotionType } from "../game/potions";

// ---------------------------------------------------------------- glyphs
const F = { fill: "currentColor", fillOpacity: 0.22, stroke: "none" } as const;
const D = { fill: "currentColor", stroke: "none" } as const;
const GLYPHS: Record<string, ReactNode> = {
  planet: <><circle cx="12" cy="12" r="8" /><path d="M4.5 10c3 1.5 12 1.5 15 0M5 15c3 1.2 11 1.2 14 0" opacity=".7" /><circle cx="12" cy="12" r="8" {...F} /></>,
  ringed: <><circle cx="12" cy="12" r="5.5" /><circle cx="12" cy="12" r="5.5" {...F} /><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-20 12 12)" /></>,
  ring: <><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-20 12 12)" /><ellipse cx="12" cy="12" rx="6.5" ry="2.4" transform="rotate(-20 12 12)" opacity=".6" /></>,
  moon: <><path d="M15 3.5a8.5 8.5 0 1 0 5.5 14A7 7 0 0 1 15 3.5z" /><path d="M15 3.5a8.5 8.5 0 1 0 5.5 14A7 7 0 0 1 15 3.5z" {...F} /></>,
  star: <><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" /><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" {...F} /></>,
  sparkle: <><path d="M10 3l1.8 5.7L17.5 10.5l-5.7 1.8L10 18l-1.8-5.7L2.5 10.5l5.7-1.8z" /><path d="M18 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" {...D} /></>,
  dust: <><path d="M12 2.5l2.2 7.3 7.3 2.2-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2z" {...D} fillOpacity=".9" /></>,
  seed: <><path d="M12 3c4.5 4 5.5 10 0 18-5.5-8-4.5-14 0-18z" /><path d="M12 3c4.5 4 5.5 10 0 18-5.5-8-4.5-14 0-18z" {...F} /><path d="M12 7v10" opacity=".6" /></>,
  sprout: <><path d="M12 21v-9" /><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-3.5 2.5-6 7-6 0 4-3 6-7 6z" /><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z" {...F} /><path d="M7 21h10" /></>,
  leaf: <><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z" /><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z" {...F} /><path d="M5 19L14 10" /></>,
  flame: <><path d="M12 3c1 4 5.5 6 5.5 11a5.5 5.5 0 0 1-11 0c0-3 2-4.5 2.5-7 1.5 1 2.5 2.6 2.5 4.6 1.2-2.6.5-5.6.5-8.6z" /><path d="M12 3c1 4 5.5 6 5.5 11a5.5 5.5 0 0 1-11 0c0-3 2-4.5 2.5-7 1.5 1 2.5 2.6 2.5 4.6 1.2-2.6.5-5.6.5-8.6z" {...F} /></>,
  snow: <><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /><path d="M9.5 4.5L12 6.5l2.5-2M9.5 19.5L12 17.5l2.5 2" /></>,
  drop: <><path d="M12 3c3 5 6.5 8 6.5 12a6.5 6.5 0 0 1-13 0c0-4 3.5-7 6.5-12z" /><path d="M12 3c3 5 6.5 8 6.5 12a6.5 6.5 0 0 1-13 0c0-4 3.5-7 6.5-12z" {...F} /></>,
  bolt: <><path d="M13.5 2L5 13.5h6.2L10 22l8.5-12h-6.2z" /><path d="M13.5 2L5 13.5h6.2L10 22l8.5-12h-6.2z" {...F} /></>,
  gem: <><path d="M7 4h10l4.5 5L12 20.5 2.5 9z" /><path d="M2.5 9h19M9.5 4L8 9l4 11.5M14.5 4L16 9l-4 11.5" opacity=".7" /><path d="M7 4h10l4.5 5L12 20.5 2.5 9z" {...F} /></>,
  crystal: <><path d="M9 21V9l3-6 3 6v12z" /><path d="M5 21v-7l2-3 2 3M15 14l2-3 2 3v7" /><path d="M9 21V9l3-6 3 6v12z" {...F} /><path d="M3 21h18" /></>,
  rock: <><path d="M4 17l2.5-7 5-4 6 2 3 6-2 5H6z" /><path d="M4 17l2.5-7 5-4 6 2 3 6-2 5H6z" {...F} /><path d="M11.5 6L10 12l5 2" opacity=".6" /></>,
  museum: <><path d="M3 9l9-5 9 5z" /><path d="M3 9l9-5 9 5z" {...F} /><path d="M5 10v8M9.6 10v8M14.4 10v8M19 10v8M3 20h18" /></>,
  vault: <><rect x="3.5" y="4" width="17" height="15" rx="2" /><circle cx="12" cy="11.5" r="4" /><path d="M12 7.5v1.6M12 13.9v1.6M8 11.5h1.6M14.4 11.5H16" /><path d="M6 19v1.5M18 19v1.5" /></>,
  bag: <><path d="M8 7l-1-3h10l-1 3" /><path d="M8 7h8c3 3 4.5 6 4.5 9 0 3-2 4.5-4.5 4.5H8C5.5 20.5 3.5 19 3.5 16c0-3 1.5-6 4.5-9z" /><path d="M8 7h8c3 3 4.5 6 4.5 9 0 3-2 4.5-4.5 4.5H8C5.5 20.5 3.5 19 3.5 16c0-3 1.5-6 4.5-9z" {...F} /><path d="M12 11v6M10 13c0-1 4-1 4 .5S10 15 10 16s4 1 4 0" opacity=".7" /></>,
  ship: <><path d="M12 2.5c3 3 4 7 3.5 11.5h-7C8 9.5 9 5.5 12 2.5z" /><path d="M12 2.5c3 3 4 7 3.5 11.5h-7C8 9.5 9 5.5 12 2.5z" {...F} /><path d="M8.5 11L5 15.5V18l3.5-2M15.5 11L19 15.5V18l-3.5-2M10 17.5l2 4 2-4" /><circle cx="12" cy="8.5" r="1.4" /></>,
  rocket: <><path d="M14 4c3-1.5 5.5-1 6-.5.5.5 1 3-.5 6L13 16l-5-5z" /><path d="M14 4c3-1.5 5.5-1 6-.5.5.5 1 3-.5 6L13 16l-5-5z" {...F} /><path d="M8 11L4.5 10l3-3.5L11 7M13 16l1 3.5 3.5-3-.5-3.5M8.5 15.5L5 19" /><circle cx="15.5" cy="8.5" r="1.4" /></>,
  telescope: <><path d="M3 12.5l13-6 2 4.2-13 6z" /><path d="M3 12.5l13-6 2 4.2-13 6z" {...F} /><path d="M16 6.5l3-1.4 2 4.2-3 1.4M10 15l-3 6M11 15l3 6" /></>,
  dish: <><path d="M5 5a10 10 0 0 0 14 14z" /><path d="M5 5a10 10 0 0 0 14 14z" {...F} /><path d="M12 12l5-5M17 7l2-2M8 21h8M12 17v4" /></>,
  satellite: <><rect x="9" y="9" width="6" height="6" rx="1" transform="rotate(45 12 12)" /><path d="M8 8L3 3M16 16l5 5" /><path d="M3 9l3-3 3 3-3 3zM15 21l3-3 3 3" transform="translate(0 -3)" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /><path d="M15.5 8.5l-2 5-5 2 2-5z" {...D} fillOpacity=".5" /></>,
  map: <><path d="M3 6l6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5z" /><path d="M9 3.5v14.5M15 6v14.5" opacity=".7" /></>,
  book: <><path d="M4 4.5h6a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4zM20 4.5h-6a2 2 0 0 0-2 2V20a2 2 0 0 1 2-2h6z" /><path d="M4 4.5h6a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4z" {...F} /></>,
  scroll: <><path d="M6 4h11a2 2 0 0 1 2 2v12M6 4a2 2 0 0 0-2 2v1.5h4M6 4a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-1.5H10" /><path d="M11 8.5h5M11 12h5" opacity=".7" /></>,
  badge: <><circle cx="12" cy="9.5" r="6" /><circle cx="12" cy="9.5" r="6" {...F} /><path d="M8.5 14.5L7 21l5-2.5 5 2.5-1.5-6.5" /><path d="M12 7l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2L9.1 9.1l2-.3z" {...D} /></>,
  medal: <><path d="M8 3l4 7 4-7" /><circle cx="12" cy="15" r="6" /><circle cx="12" cy="15" r="6" {...F} /><circle cx="12" cy="15" r="3" opacity=".7" /></>,
  trophy: <><path d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 4h10v5a5 5 0 0 1-10 0z" {...F} /><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v3M8 20.5h8M9.5 17h5v3.5h-5z" /></>,
  crown: <><path d="M3.5 8l4 4 4.5-7 4.5 7 4-4-1.5 10h-14z" /><path d="M3.5 8l4 4 4.5-7 4.5 7 4-4-1.5 10h-14z" {...F} /><path d="M5 20.5h14" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><rect x="5" y="10.5" width="14" height="10" rx="2" {...F} /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5" /></>,
  unlock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 7.5-2M12 14.5v2.5" /></>,
  check: <><path d="M4.5 12.5l5 5 10-11" /></>,
  cross: <><path d="M6 6l12 12M18 6L6 18" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  crate: <><path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4z" /><path d="M3.5 7.5L12 11.5l8.5-4M12 11.5v9" /><path d="M3.5 7.5L12 11.5v9l-8.5-4z" {...F} /><path d="M7.7 5.5l8.5 4" opacity=".6" /></>,
  gift: <><rect x="4" y="9" width="16" height="11.5" rx="1.5" /><rect x="4" y="9" width="16" height="11.5" rx="1.5" {...F} /><path d="M3 9h18M12 9v11.5M12 9C10 4 6 5 7.5 7.5 8.5 9 12 9 12 9zM12 9c2-5 6-4 4.5-1.5C15.5 9 12 9 12 9z" /></>,
  orb: <><circle cx="12" cy="11" r="7" /><circle cx="12" cy="11" r="7" {...F} /><path d="M8.5 8.5a4 4 0 0 1 4-2" opacity=".8" /><path d="M7 19.5h10l-1.5-2.5h-7z" /></>,
  flask: <><path d="M9.5 3h5M10 3v6l-5.5 9.5A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.5-2.5L14 9V3" /><path d="M7 15h10l2.5 3.5A1.6 1.6 0 0 1 18 21H6a1.6 1.6 0 0 1-1.5-2.5z" {...F} fillOpacity=".4" /><circle cx="11" cy="17.5" r=".9" {...D} /><circle cx="14" cy="16.5" r=".7" {...D} /></>,
  dna: <><path d="M7 3c0 6 10 6 10 12S7 15 7 21M17 3c0 6-10 6-10 12s10 0 10 6" /><path d="M8.5 6.5h7M9.5 9.5h5M9.5 14.5h5M8.5 17.5h7" opacity=".7" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3.2" /><circle cx="12" cy="12" r="1.4" {...D} /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><circle cx="10.5" cy="10.5" r="6.5" {...F} /><path d="M15.5 15.5l5 5" /></>,
  pin: <><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>,
  heart: <><path d="M12 20s-8-4.8-8-11a4.4 4.4 0 0 1 8-2.4A4.4 4.4 0 0 1 20 9c0 6.2-8 11-8 11z" /><path d="M12 20s-8-4.8-8-11a4.4 4.4 0 0 1 8-2.4A4.4 4.4 0 0 1 20 9c0 6.2-8 11-8 11z" {...F} /></>,
  bell: <><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" /><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" {...F} /><path d="M10 20.5a2 2 0 0 0 4 0M12 3v2" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5.5l3.5 2" /></>,
  coin: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="8.5" {...F} /><path d="M12 7.5l1.3 3.2 3.2 1.3-3.2 1.3L12 16.5l-1.3-3.2L7.5 12l3.2-1.3z" {...D} /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6M20 16V6" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /><circle cx="12" cy="12" r="6.5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7" /><circle cx="12" cy="8" r="4" {...F} /></>,
  card: <><rect x="5" y="3" width="14" height="18" rx="2" /><rect x="5" y="3" width="14" height="18" rx="2" {...F} /><circle cx="12" cy="10.5" r="3.5" /><path d="M8.5 17h7" /></>,
  cards: <><rect x="7" y="3" width="13" height="17" rx="2" /><path d="M4 6.5V19a2 2 0 0 0 2 2h10" /><circle cx="13.5" cy="10" r="3" /></>,
  fuse: <><circle cx="8.5" cy="12" r="5.5" /><circle cx="15.5" cy="12" r="5.5" /><path d="M12 7.7a5.5 5.5 0 0 1 0 8.6 5.5 5.5 0 0 1 0-8.6z" {...D} fillOpacity=".55" /></>,
  gavel: <><path d="M13 3.5l5.5 5.5M10 6.5l5.5 5.5M11.5 5l5.5 5.5M8 14.5l4.5-4.5M3.5 19l5-5" /><path d="M4 21h9" /></>,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17" /></>,
  galaxy: <><path d="M12 12c0-2.5 3-3.5 4.5-2 2.5 2.5-1 7-5 6.5-5-.5-6.5-6-3.5-9.5 4-4.5 12-2.5 13 3.5" /><path d="M12 12c0 2.5-3 3.5-4.5 2-2.5-2.5 1-7 5-6.5 5 .5 6.5 6 3.5 9.5-4 4.5-12 2.5-13-3.5" /><circle cx="12" cy="12" r="1.3" {...D} /></>,
  comet: <><circle cx="16.5" cy="7.5" r="3.5" /><circle cx="16.5" cy="7.5" r="3.5" {...F} /><path d="M13.8 9.8L3.5 20.5M14.5 11.2l-6 6.3M12 8.5L6 14.5" /></>,
  hole: <><circle cx="12" cy="12" r="4" {...D} /><ellipse cx="12" cy="12" rx="10" ry="3.6" transform="rotate(-15 12 12)" /><circle cx="12" cy="12" r="6.5" opacity=".5" /></>,
  warp: <><path d="M12 12m-2 0a2 2 0 1 0 4 0 4 4 0 1 0-8 0 6 6 0 1 0 12 0 8 8 0 1 0-16 0" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></>,
  alert: <><path d="M12 3.5l9.5 16.5h-19z" /><path d="M12 10v4.5M12 17.2v.3" /></>,
  right: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  left: <><path d="M19 12H5M11 6l-6 6 6 6" /></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14.5-4.5M4 13a8 8 0 0 0 14.5 4.5" /><path d="M5 3v4h4M19 21v-4h-4" /></>,
  dice: <><rect x="4" y="4" width="16" height="16" rx="3" /><rect x="4" y="4" width="16" height="16" rx="3" {...F} /><circle cx="8.5" cy="8.5" r="1.2" {...D} /><circle cx="15.5" cy="15.5" r="1.2" {...D} /><circle cx="12" cy="12" r="1.2" {...D} /><circle cx="15.5" cy="8.5" r="1.2" {...D} /><circle cx="8.5" cy="15.5" r="1.2" {...D} /></>,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.6" {...D} /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6z" /><path d="M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6z" {...F} /></>,
  ghost: <><path d="M5 20.5V10a7 7 0 0 1 14 0v10.5l-2.3-1.8-2.4 1.8-2.3-1.8-2.3 1.8-2.4-1.8z" /><circle cx="9.5" cy="10.5" r="1.2" {...D} /><circle cx="14.5" cy="10.5" r="1.2" {...D} /></>,
  flower: <><circle cx="12" cy="9" r="2.2" {...D} /><path d="M12 6.8c-1-3 2-4 2.2-1.6M14.2 9c3-1 4 2 1.6 2.2M12 11.2c1 3-2 4-2.2 1.6M9.8 9c-3 1-4-2-1.6-2.2" /><circle cx="12" cy="9" r="5" opacity=".35" /><path d="M12 14v7M12 18c-2-2-4-2-5-1.5M12 17c2-2 4-2 5-1.5" /></>,
  paw: <><ellipse cx="12" cy="15.5" rx="4.5" ry="3.8" /><ellipse cx="12" cy="15.5" rx="4.5" ry="3.8" {...F} /><circle cx="6" cy="10.5" r="1.8" /><circle cx="9.5" cy="6.5" r="1.8" /><circle cx="14.5" cy="6.5" r="1.8" /><circle cx="18" cy="10.5" r="1.8" /></>,
  constellation: <><path d="M4 17l5-6 4 3 3-8 4 3" opacity=".7" /><circle cx="4" cy="17" r="1.5" {...D} /><circle cx="9" cy="11" r="1.5" {...D} /><circle cx="13" cy="14" r="1.5" {...D} /><circle cx="16" cy="6" r="1.8" {...D} /><circle cx="20" cy="9" r="1.3" {...D} /></>,
  passport: <><rect x="5" y="3" width="14" height="18" rx="2" /><circle cx="12" cy="10.5" r="3.5" /><path d="M8.5 10.5h7M12 7c-1.5 2-1.5 5 0 7M12 7c1.5 2 1.5 5 0 7M9 17h6" /></>,
  orrery: <><circle cx="12" cy="12" r="2.4" {...D} /><circle cx="12" cy="12" r="5.5" opacity=".7" /><circle cx="12" cy="12" r="9" opacity=".5" /><circle cx="17.5" cy="12" r="1.3" {...D} /><circle cx="5.6" cy="7.2" r="1.6" {...D} /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /><path d="M7.5 13h2M11 13h2M14.5 13h2M7.5 16.5h2M11 16.5h2" /></>,
  radiation: <><circle cx="12" cy="12" r="1.8" {...D} /><path d="M12 3.5a8.5 8.5 0 0 1 7.4 4.3L14.2 10.8a3 3 0 0 0-2.2-.8zM4.6 7.8A8.5 8.5 0 0 1 12 3.5v6.5a3 3 0 0 0-2.2.8zM7.6 19.4l3.3-5.6a3 3 0 0 0 2.2 0l3.3 5.6a8.5 8.5 0 0 1-8.8 0z" {...D} fillOpacity=".65" /><circle cx="12" cy="12" r="9" /></>,
  clover: <><circle cx="9" cy="9" r="3.3" /><circle cx="15" cy="9" r="3.3" /><circle cx="9" cy="15" r="3.3" /><circle cx="15" cy="15" r="3.3" /><circle cx="12" cy="12" r="5" {...F} /><path d="M15 15l5 6" /></>,
  magnet: <><path d="M5 4v8a7 7 0 0 0 14 0V4h-4.5v8a2.5 2.5 0 0 1-5 0V4z" /><path d="M5 4h4.5v3.5H5zM14.5 4H19v3.5h-4.5z" {...D} fillOpacity=".6" /></>,
  notebook: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 3v18M12 8h4M12 11.5h4" /><path d="M3.5 7h3M3.5 12h3M3.5 17h3" /></>,
  bulb: <><path d="M9 17.5h6M10 20.5h4M8.5 14.5C6.5 13 6 11 6 9.5a6 6 0 0 1 12 0c0 1.5-.5 3.5-2.5 5-.5.5-.5 1.5-.5 3H9c0-1.5 0-2.5-.5-3z" /><path d="M8.5 14.5C6.5 13 6 11 6 9.5a6 6 0 0 1 12 0c0 1.5-.5 3.5-2.5 5-.5.5-.5 1.5-.5 3H9c0-1.5 0-2.5-.5-3z" {...F} /></>,
  tornado: <><path d="M3 5h18M5 9h14M7.5 13h9M10 17h5M12 21h1.5" /></>,
  urn: <><path d="M9 3h6M10 3v3c-4 1.5-5 5-4 8.5 1 3.5 3 5.5 6 5.5s5-2 6-5.5c1-3.5 0-7-4-8.5V3" /><path d="M7 11h10" opacity=".6" /></>,
  grave: <><path d="M6 21V10a6 6 0 0 1 12 0v11z" /><path d="M6 21V10a6 6 0 0 1 12 0v11z" {...F} /><path d="M12 8v6M9.5 10.5h5M3.5 21h17" /></>,
  alien: <><path d="M12 3c5 0 8 3.5 8 7.5 0 5-5 10.5-8 10.5S4 15.5 4 10.5C4 6.5 7 3 12 3z" /><path d="M7 11c1-.5 3 0 3.5 2.5-1.5.5-3.5 0-3.5-2.5zM17 11c-1-.5-3 0-3.5 2.5 1.5.5 3.5 0 3.5-2.5z" {...D} /></>,
  monolith: <><path d="M8.5 3h7v18h-7z" /><path d="M8.5 3h7v18h-7z" {...D} fillOpacity=".55" /><path d="M4 21h16" /></>,
  puzzle: <><path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z" /><path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z" {...F} /></>,
  robot: <><rect x="5" y="8" width="14" height="11" rx="3" /><path d="M12 4v4M9 21v-2M15 21v-2M2.5 12.5v3M21.5 12.5v3" /><circle cx="9.5" cy="13" r="1.4" {...D} /><circle cx="14.5" cy="13" r="1.4" {...D} /><circle cx="12" cy="3.5" r="1" {...D} /></>,
  wrench: <><path d="M14.5 3.5a5 5 0 0 0-5 6.5L3.5 16a2.1 2.1 0 0 0 3 3l6-6a5 5 0 0 0 6.5-5l-3 3-3-.5-.5-3z" /></>,
  bubble: <><circle cx="10" cy="13" r="6.5" /><circle cx="17.5" cy="6.5" r="3" /><path d="M7 10.5a3.5 3.5 0 0 1 3-2" opacity=".8" /></>,
  wave: <><path d="M2.5 9c2.5-2.5 4.5-2.5 6.5 0s4.5 2.5 6.5 0 4.5-2.5 6.5 0M2.5 15c2.5-2.5 4.5-2.5 6.5 0s4.5 2.5 6.5 0 4.5-2.5 6.5 0" /></>,
  mountain: <><path d="M2.5 20l7-12 4 6 2.5-3.5L21.5 20z" /><path d="M2.5 20l7-12 4 6 2.5-3.5L21.5 20z" {...F} /><path d="M7.5 11.5l2 1.5 2-1.5" /></>,
  tree: <><path d="M12 2.5L5 12h3.5L5 17h14l-3.5-5H19z" /><path d="M12 2.5L5 12h3.5L5 17h14l-3.5-5H19z" {...F} /><path d="M12 17v4.5" /></>,
  cloud: <><path d="M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.8 3.8 0 0 1-.5 7.5z" /><path d="M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.8 3.8 0 0 1-.5 7.5z" {...F} /></>,
  sun: <><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="4.5" {...F} /><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" /></>,
  note: <><path d="M9 18V5l11-2v13" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" /></>,
  anchor: <><circle cx="12" cy="5" r="2" /><path d="M12 7v14M8 10.5h8M4.5 13a7.5 7.5 0 0 0 15 0" /></>,
  hex: <><path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z" /><path d="M12 7.5l4 2.3v4.4l-4 2.3-4-2.3V9.8z" opacity=".6" /></>,
  nebula: <><path d="M5 15c-2-3 0-7 4-7 1-3 6-4 8-1 3 0 5 3 3 6 1 3-2 6-5 5-2 2-6 2-7 0-2 0-3-1-3-3z" /><path d="M5 15c-2-3 0-7 4-7 1-3 6-4 8-1 3 0 5 3 3 6 1 3-2 6-5 5-2 2-6 2-7 0-2 0-3-1-3-3z" {...F} /><circle cx="11" cy="12" r="1" {...D} /><circle cx="15" cy="10" r=".8" {...D} /></>,
  jets: <><circle cx="12" cy="12" r="2.5" {...D} /><path d="M12 2.5v6M12 15.5v6M9.5 5L12 2.5 14.5 5M9.5 19l2.5 2.5 2.5-2.5" /><ellipse cx="12" cy="12" rx="7" ry="2" /></>,
  belt: <><circle cx="12" cy="12" r="2.4" {...D} /><circle cx="5" cy="9" r="1" {...D} /><circle cx="7.5" cy="16" r="1.3" {...D} /><circle cx="16.5" cy="6.5" r="1.2" {...D} /><circle cx="19.5" cy="13" r=".9" {...D} /><circle cx="14" cy="19" r="1.1" {...D} /><circle cx="3.5" cy="13.5" r=".8" {...D} /><circle cx="10" cy="4.5" r=".8" {...D} /></>,
  wreck: <><path d="M3 15h13l3-4h2.5L19 17H5z" /><path d="M9 15V7l5 2.5-5 1.5" /><path d="M2.5 20.5c3-1.5 5-1.5 7 0s4.5 1.5 7 0 4-1.5 5 0" opacity=".7" /></>,
  arch: <><circle cx="12" cy="12" r="8.5" /><path d="M5 9c4 2 10-2 14 1M4.5 14c4 1.5 11 1.5 15-1" /></>,
  fragment: <><path d="M12 3l7 7-7 11-7-11z" /><path d="M12 3l7 7-7 11-7-11z" {...F} /><path d="M5 10h14" opacity=".6" /></>,
  rainbow: <><path d="M2.5 17a9.5 9.5 0 0 1 19 0" /><path d="M5.5 17a6.5 6.5 0 0 1 13 0" opacity=".75" /><path d="M8.5 17a3.5 3.5 0 0 1 7 0" opacity=".5" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M12 3l9 5-9 5-9-5z" {...F} /><path d="M3 12l9 5 9-5M3 16l9 5 9-5" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.2" /><rect x="13" y="4" width="7" height="7" rx="1.2" /><rect x="4" y="13" width="7" height="7" rx="1.2" /><rect x="13" y="13" width="7" height="7" rx="1.2" /></>,
  ruler: <><path d="M3 16L16 3l5 5L8 21z" /><path d="M7 12l2 2M10 9l2 2M13 6l2 2" /></>,
  thermo: <><path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z" /><circle cx="12" cy="17" r="1.8" {...D} /><path d="M12 8v8" /></>,
  plant: <><path d="M7 20h10l-1.5-5h-7z" /><path d="M7 20h10l-1.5-5h-7z" {...F} /><path d="M12 15V8M12 11c-3 0-5-2-5-5 3 0 5 2 5 5zM12 9c0-3 2-5 5-5 0 3-2 5-5 5z" /></>,
  harvest: <><path d="M4 14h16l-2 6.5H6z" /><path d="M4 14h16l-2 6.5H6z" {...F} /><circle cx="9" cy="10.5" r="3" /><circle cx="15" cy="10" r="2.6" /><circle cx="12" cy="6.5" r="2.2" /></>,
  water: <><path d="M5 11h9l3 3v2" /><path d="M5 11V7.5a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3V11" /><path d="M17 18.5c0 1 .7 2 1.5 2s1.5-1 1.5-2-1.5-3-1.5-3-1.5 2-1.5 3z" {...D} /></>,
  hand: <><path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 9.5a1.5 1.5 0 0 1 3 0V14c0 4-3 7-7 7-3 0-4.5-1.5-6-4l-2.5-4a1.5 1.5 0 0 1 2.5-1.5L7 13" /></>,
  bookmark: <><path d="M6 3h12v18l-6-4.5L6 21z" /><path d="M6 3h12v18l-6-4.5L6 21z" {...F} /></>,
  eyeoff: <><path d="M4 4l16 16M9.5 6c.8-.3 1.6-.5 2.5-.5 6 0 9.5 6.5 9.5 6.5s-1 1.8-2.8 3.6M6.5 7.6C4 9.4 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1.1" /></>,
  sound: <><path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  dot: <><circle cx="12" cy="12" r="4" {...D} /></>,
  question: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7v.5M12 17v.3" /></>,
  hammer: <><path d="M14 6l4 4M4.5 19.5l9-9M12 4l2-2 8 8-2 2-3-1-3-3z" /></>,
  infinity: <><path d="M8 8.5c-2-1.5-5-1-5 3.5s3 5 5 3.5c2-1.5 6-5.5 8-7 2-1.5 5-1 5 3.5s-3 5-5 3.5c-2-1.5-6-5.5-8-7z" /></>,
  twin: <><circle cx="9" cy="12" r="5" /><circle cx="17.5" cy="9" r="3" /><circle cx="9" cy="12" r="5" {...F} /></>,
  storm: <><path d="M7 14.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.8 3.8 0 0 1-.5 7.5" /><path d="M12.5 12L10 16.5h3.5L11 21" /></>,
  aurora: <><path d="M3 18c2-8 4-11 6-6s3 3 4-2 4-6 8 6" /><path d="M3 18c2-6 4-8 6-4" opacity=".5" /><path d="M2.5 21h19" /></>,
  diamondrain: <><path d="M7 4l2 3-2 3-2-3zM16 3l2 3-2 3-2-3zM12 11l2 3-2 3-2-3zM6 15l1.5 2.2L6 19.5 4.5 17.2zM18 14l1.5 2.2-1.5 2.3-1.5-2.3z" /></>,
  ruins: <><path d="M4 20V9h3v11M10 20V6h3v14M16 20v-7h3v7M3 20.5h18M3.5 9h4M9.5 6h4" /></>,
  city: <><path d="M3 21V11h5v10M8 21V5h6v16M14 21v-8h7v8" /><path d="M10 8h2M10 11h2M10 14h2M5 14h1M17 16h1" opacity=".8" /></>,
  signal: <><circle cx="12" cy="12" r="1.8" {...D} /><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13" /></>,
  door: <><path d="M6 21V4h12v17M3 21h18" /><circle cx="15" cy="12.5" r="1" {...D} /></>,
  shell: <><path d="M12 20c-5 0-8-4-8-8a8 8 0 0 1 16 0c0 4-3 8-8 8z" /><path d="M12 20V4.5M12 20L6 7M12 20l6-13M12 20L4.5 11M12 20l7.5-9" opacity=".6" /></>,
  mirror: <><ellipse cx="12" cy="10" rx="6" ry="7.5" /><path d="M12 17.5V21M9 21h6M9.5 6.5l3-1.5M9 10l5-3" opacity=".7" /></>,
  echo: <><circle cx="12" cy="12" r="2" {...D} /><circle cx="12" cy="12" r="5" opacity=".75" /><circle cx="12" cy="12" r="8" opacity=".45" /></>,
  clock2: <><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9" /></>,
};
export const GLYPH_NAMES = Object.keys(GLYPHS);
export function Glyph({ name, size = 18, color, className, style, strokeWidth = 1.7 }: { name: string; size?: number | string; color?: string; className?: string; style?: CSSProperties; strokeWidth?: number }) {
  const g = GLYPHS[name] ?? GLYPHS.dot;
  return (
    <svg className={`gly ${className ?? ""}`} viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ color, ...style }} aria-hidden="true">
      {g}
    </svg>
  );
}

// ---------------------------------------------------------------- helpers
const h2r = (h: string) => { const x = h.replace("#", ""); const n = parseInt(x.length === 3 ? x.split("").map((c) => c + c).join("") : x.slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const r2h = (r: number[]) => "#" + r.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export const darker = (c: string, k = 0.55) => r2h(h2r(c).map((v) => v * k));
export const lighter = (c: string, k = 0.45) => r2h(h2r(c).map((v) => v + (255 - v) * k));
const rnd = (seed: number) => { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; };

function Svg({ size, children, className, title }: { size: number; children: ReactNode; className?: string; title?: string }) {
  return <svg className={`art ${className ?? ""}`} viewBox="0 0 48 48" width={size} height={size} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>{title && <title>{title}</title>}{children}</svg>;
}
function Sphere({ id, c, r = 18, cx = 24, cy = 24, light = 0.5 }: { id: string; c: string; r?: number; cx?: number; cy?: number; light?: number }) {
  return (
    <>
      <defs>
        <radialGradient id={id} cx="35%" cy="32%" r="75%">
          <stop offset="0" stopColor={lighter(c, light)} />
          <stop offset=".55" stopColor={c} />
          <stop offset="1" stopColor={darker(c, 0.35)} />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
    </>
  );
}

// ---------------------------------------------------------------- planet types
const ARCH_COL = (a: ArchetypeId): [string, string, string] => {
  const l = ARCH_BY_ID[a].subtypes[0].look;
  if (l.bands) return [l.bands[0], l.bands[Math.min(2, l.bands.length - 1)], l.bands[l.bands.length - 1]];
  const land = l.land ?? ["#888"];
  return [l.deep ?? land[0], land[Math.min(1, land.length - 1)], land[land.length - 1]];
};
export function ArchArt({ a, size = 36 }: { a: ArchetypeId; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const [c0, c1, c2] = ARCH_COL(a);
  const clip = `ac${uid}`;
  const R = rnd(hash32("arch", a));
  let body: ReactNode = null;
  switch (a) {
    case "barren": body = <>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={14 + R() * 20} cy={14 + R() * 20} r={2 + R() * 3.5} fill={darker(c1, 0.6)} stroke={lighter(c1, 0.3)} strokeWidth=".6" />)}</>; break;
    case "desert": body = <>{[0, 1, 2, 3].map((i) => <path key={i} d={`M4 ${16 + i * 7} q10 -4 20 0 t20 0`} stroke={lighter(c2, 0.2)} strokeWidth="2.2" fill="none" opacity=".7" />)}</>; break;
    case "ocean": body = <><circle cx="24" cy="24" r="18" fill="#1555a8" opacity=".75" /><path d="M14 18c3-3 7-1 6 2s-5 3-6-2zM28 28c3-2 6 0 5 3s-5 2-5-3zM30 14c2-1 3 1 2 2z" fill="#e8d9a0" /></>; break;
    case "terran": body = <><circle cx="24" cy="24" r="18" fill="#1d5fa8" /><path d="M10 20c4-6 10-6 12-2s-2 8-6 8-8-2-6-6zM26 12c4-1 8 2 7 6s-6 2-7-1zM24 30c4-2 10-1 10 3s-6 5-9 3-3-4-1-6z" fill="#4f9a3c" /><path d="M8 14c6-2 12-2 16 0" stroke="#fff" strokeWidth="2" opacity=".55" fill="none" /></>; break;
    case "jungle": body = <>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={10 + R() * 28} cy={10 + R() * 28} r={3 + R() * 5} fill={i % 2 ? "#2d6b2a" : "#5cbf4a"} opacity=".8" />)}</>; break;
    case "tundra": body = <><path d="M6 14h36v-8H6zM6 42h36v-8H6z" fill="#f4f8ff" opacity=".9" /><path d="M8 26c8-3 16 3 32 0" stroke={lighter(c1, 0.4)} strokeWidth="2" fill="none" /></>; break;
    case "ice": body = <><path d="M12 14l8 8 -3 10M20 22l12-4 4 10M30 18l2-8" stroke="#8fd0ff" strokeWidth="1.4" fill="none" /></>; break;
    case "lava": body = <><circle cx="24" cy="24" r="18" fill="#2a1410" opacity=".55" /><path d="M8 20l8 2 4 8 8-2 6 6M16 22l4-10 10 2M28 28l10-6" stroke="#ff7a2f" strokeWidth="1.8" fill="none" /></>; break;
    case "toxic": body = <>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={12 + R() * 24} cy={12 + R() * 24} r={1.5 + R() * 3} fill="none" stroke="#d8ff5a" strokeWidth="1.2" />)}</>; break;
    case "gas": body = <>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="4" y={8 + i * 6} width="40" height={2 + (i % 3)} fill={i % 2 ? c2 : darker(c1, 0.75)} opacity=".75" />)}<ellipse cx="30" cy="28" rx="4" ry="2.4" fill={lighter(c2, 0.3)} /></>; break;
    case "icegiant": body = <>{[0, 1, 2].map((i) => <rect key={i} x="4" y={12 + i * 9} width="40" height="3" fill={lighter(c1, 0.35)} opacity=".45" />)}</>; break;
    case "eyeball": body = <><path d="M24 6a18 18 0 0 0 0 36z" fill="#101820" opacity=".7" /><circle cx="30" cy="24" r="7" fill="none" stroke="#ffe8a0" strokeWidth="2" /><circle cx="30" cy="24" r="3.5" fill="#4ea8ff" /></>; break;
    case "crystal": body = <><path d="M24 6l10 12-10 24-10-24zM14 18h20M24 6v36" stroke="#e8fbff" strokeWidth="1.1" fill="none" opacity=".8" /><path d="M8 24l6-6 0 12z M40 24l-6-6v12z" fill="#e8fbff" opacity=".3" /></>; break;
    case "carbon": body = <><circle cx="24" cy="24" r="18" fill="#141418" opacity=".6" /><path d="M24 15l5 6-5 9-5-9z" fill="#e8fbff" opacity=".9" /><path d="M19 21h10" stroke="#9ac" strokeWidth=".8" /></>; break;
    case "iron": body = <><path d="M6 20h36M6 30h36M18 6v36M32 6v36" stroke={lighter(c2, 0.4)} strokeWidth="1" opacity=".55" /><circle cx="18" cy="20" r="1.3" fill="#fff" opacity=".6" /><circle cx="32" cy="30" r="1.3" fill="#fff" opacity=".6" /></>; break;
    case "living": body = <><path d="M24 24c0-6 8-8 10-2s-6 12-12 10-10-12-2-18 18-2 18 8" stroke="#ff9fe0" strokeWidth="2.4" fill="none" opacity=".85" /><circle cx="16" cy="30" r="3" fill="#7dffb5" opacity=".8" /></>; break;
    case "city": body = <><circle cx="24" cy="24" r="18" fill="#0a1020" opacity=".55" />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={8 + R() * 32} cy={8 + R() * 32} r={0.7 + R() * 0.9} fill="#ffd36b" />)}</>; break;
    case "shattered": break;
  }
  if (a === "shattered") {
    return (
      <Svg size={size}>
        <defs><radialGradient id={`g${uid}`} cx="35%" cy="32%" r="75%"><stop offset="0" stopColor={lighter(c2, 0.4)} /><stop offset="1" stopColor={darker(c1, 0.5)} /></radialGradient></defs>
        <path d="M24 6a18 18 0 0 0-17 12l15 4z" fill={`url(#g${uid})`} transform="translate(-2 -2)" />
        <path d="M42 22a18 18 0 0 0-17-16l-1 16z" fill={`url(#g${uid})`} transform="translate(3 -3)" />
        <path d="M7 22a18 18 0 0 0 33 8l-16-6z" fill={`url(#g${uid})`} transform="translate(0 3)" />
        <path d="M24 26l18-2a18 18 0 0 1-2 6z" fill="#ff9fe0" opacity=".7" />
      </Svg>
    );
  }
  return (
    <Svg size={size} title={ARCH_BY_ID[a].name}>
      <Sphere id={`s${uid}`} c={c1} />
      <defs><clipPath id={clip}><circle cx="24" cy="24" r="18" /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>{body}</g>
      <circle cx="24" cy="24" r="18" fill="none" stroke={lighter(c2, 0.5)} strokeOpacity=".35" />
      <circle cx="24" cy="24" r="18" fill={`url(#sh${uid})`} />
      <defs><radialGradient id={`sh${uid}`} cx="70%" cy="70%" r="70%"><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".45" /></radialGradient></defs>
      <path d="M14 13a14 14 0 0 1 8-5" stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </Svg>
  );
}

// ---------------------------------------------------------------- mutations
export function MutArt({ id, size = 36 }: { id: number; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const m = mutationOf(id);
  if (!m) return <Svg size={size}><circle cx="24" cy="24" r="17" fill="none" stroke="#5a6478" strokeDasharray="3 3" /></Svg>;
  const c = m.color;
  const R = rnd(hash32("mutart", id));
  const clip = `mc${uid}`;
  let pat: ReactNode = null;
  switch (m.pattern) {
    case 0: pat = <path d={`M6 ${18 + R() * 6} l8 4 6 -6 6 8 8 -4 8 6 M8 34 l8 -4 6 4 8 -6 6 4`} stroke={c} strokeWidth="2.2" fill="none" strokeLinejoin="round" />; break;
    case 1: pat = <>{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={8 + R() * 32} cy={8 + R() * 32} r={2 + R() * 3.5} fill={c} opacity=".9" />)}</>; break;
    case 2: pat = <>{[0, 60, 120].map((r) => <path key={r} d="M24 8v32M24 12l-3-3M24 12l3-3M24 36l-3 3M24 36l3 3" stroke={c} strokeWidth="1.6" fill="none" transform={`rotate(${r} 24 24)`} />)}</>; break;
    case 3: pat = <>{[0, 1, 2, 3].map((i) => <rect key={i} x="4" y={9 + i * 8} width="40" height="3.6" fill={c} opacity=".85" />)}</>; break;
    case 4: pat = null; break;
    case 5: pat = <path d="M24 6l12 10-4 16-8 10-8-10-4-16zM12 16h24M24 6v36M16 32h16" stroke={c} strokeWidth="1.4" fill={c} fillOpacity=".18" />; break;
    case 6: pat = <path d="M24 24c0-3 4-4 5-1s-2 7-6 6-6-6-2-10 12-2 12 6-8 14-16 10" stroke={c} strokeWidth="2.4" fill="none" strokeLinecap="round" />; break;
    case 7: pat = <>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={6 + R() * 36} cy={6 + R() * 36} r={0.6 + R() * 1.1} fill={c} />)}</>; break;
    case 8: pat = <path d="M24 4a20 20 0 0 1 0 40z" fill={c} opacity=".85" />; break;
    case 9: pat = <>{["#ff7aa0", "#ffc46b", "#8be0a8", "#7cc6ff", "#b99bff"].map((k, i) => <path key={k} d={`M24 24L${24 + 26 * Math.cos((i * 72 * Math.PI) / 180)} ${24 + 26 * Math.sin((i * 72 * Math.PI) / 180)}A26 26 0 0 1 ${24 + 26 * Math.cos(((i + 1) * 72 * Math.PI) / 180)} ${24 + 26 * Math.sin(((i + 1) * 72 * Math.PI) / 180)}z`} fill={k} opacity=".6" />)}</>; break;
  }
  return (
    <Svg size={size} title={m.name}>
      {m.pattern === 4 && <circle cx="24" cy="24" r="22" fill="none" stroke={c} strokeWidth="3" opacity=".7" />}
      <Sphere id={`s${uid}`} c="#3c4a60" light={0.3} />
      <defs><clipPath id={clip}><circle cx="24" cy="24" r="18" /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>{pat}</g>
      <circle cx="24" cy="24" r="18" fill="none" stroke={c} strokeOpacity=".7" strokeWidth="1.2" />
      {m.mod > 0 && <g transform="translate(36 36)"><circle r="7" fill="#0b0f18" stroke={c} strokeWidth="1.2" /><text y="2.6" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={c} fontFamily="system-ui">{m.mod + 1}</text></g>}
    </Svg>
  );
}

// ---------------------------------------------------------------- seeds
export function SeedArt({ id, size = 36, mut }: { id: number; size?: number; mut?: number }) {
  const uid = useId().replace(/:/g, "");
  const sd = SEEDS[id];
  if (!sd) return null;
  const c = sd.color;
  const secret = sd.rarity === 6;
  const shape = sd.base % 6;
  const R = rnd(hash32("seedart", id));
  const paths = [
    "M24 6c10 8 12 22 0 36-12-14-10-28 0-36z", // almond
    "M24 9a14 14 0 1 1 0 30 14 14 0 1 1 0-30z", // round
    "M24 5c8 12 14 18 14 25a14 14 0 0 1-28 0c0-7 6-13 14-25z", // teardrop
    "M14 14c6-8 22-6 22 6 0 6-6 8-6 14s-10 10-16 4-6-18 0-24z", // bean
    "M24 5l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z", // star seed
    "M24 4l13 9v18l-13 13-13-13V13z", // crystal seed
  ];
  const d = paths[shape];
  const clip = `sc${uid}`;
  const deco = sd.mod % 4;
  const mc = mut ? mutationOf(mut)?.color : undefined;
  return (
    <Svg size={size} title={sd.name}>
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={secret ? "#2a1a4a" : lighter(c, 0.45)} />
          <stop offset=".6" stopColor={secret ? "#0a0612" : c} />
          <stop offset="1" stopColor={secret ? "#000" : darker(c, 0.45)} />
        </linearGradient>
        <clipPath id={clip}><path d={d} /></clipPath>
      </defs>
      {(secret || sd.rarity >= 4 || mc) && <path d={d} fill="none" stroke={mc ?? (secret ? "#e8e8ff" : c)} strokeWidth="5" opacity=".35" />}
      <path d={d} fill={`url(#g${uid})`} stroke={secret ? "#e8e8ff" : darker(c, 0.5)} strokeWidth={secret ? 1.4 : 1} />
      <g clipPath={`url(#${clip})`} opacity=".55">
        {deco === 1 && [0, 1, 2, 3].map((i) => <path key={i} d={`M4 ${12 + i * 9} q20 -6 40 0`} stroke={lighter(c, 0.6)} strokeWidth="1.6" fill="none" />)}
        {deco === 2 && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={12 + R() * 24} cy={10 + R() * 28} r={1 + R() * 1.6} fill={lighter(c, 0.7)} />)}
        {deco === 3 && <path d="M24 6v36" stroke={lighter(c, 0.6)} strokeWidth="1.4" />}
        {secret && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={10 + R() * 28} cy={8 + R() * 32} r={0.5 + R() * 0.8} fill="#fff" />)}
      </g>
      <path d="M17 15c2-3 4-4 6-4.5" stroke="#fff" strokeOpacity=".55" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {mc && <circle cx="38" cy="10" r="4.5" fill={mc} stroke="#0b0f18" strokeWidth="1.2" />}
    </Svg>
  );
}

// ---------------------------------------------------------------- moons
export function MoonArt({ id, size = 36 }: { id: number; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const m = MOON_TYPES[id];
  if (!m) return null;
  const R = rnd(hash32("moonart", id));
  const f = m.base % 9;
  const clip = `mo${uid}`;
  return (
    <Svg size={size} title={m.name}>
      {f === 5 && <ellipse cx="24" cy="24" rx="22" ry="6" fill="none" stroke={lighter(m.color, 0.3)} strokeWidth="1.6" transform="rotate(-18 24 24)" opacity=".8" />}
      {f === 6 && <circle cx="40" cy="11" r="5" fill={lighter(m.color, 0.2)} stroke={darker(m.color, 0.5)} strokeWidth=".8" />}
      <Sphere id={`s${uid}`} c={m.color} r={f === 6 ? 16 : 17} cx={f === 6 ? 22 : 24} cy={f === 6 ? 26 : 24} />
      <defs><clipPath id={clip}><circle cx={f === 6 ? 22 : 24} cy={f === 6 ? 26 : 24} r={f === 6 ? 16 : 17} /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        {Array.from({ length: 3 + Math.floor(R() * 5) }, (_, i) => { const x = 10 + R() * 28, y = 10 + R() * 28, r = 1.4 + R() * 3.4; return <g key={i}><circle cx={x} cy={y} r={r} fill={darker(m.color, 0.7)} /><path d={`M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0`} stroke={lighter(m.color, 0.5)} strokeWidth=".7" fill="none" /></g>; })}
        {f === 1 && <path d="M10 20l10 4 6-8 10 6M14 32l8-4 10 6" stroke={lighter(m.color, 0.7)} strokeWidth="1.2" fill="none" />}
        {f === 2 && <><circle cx="28" cy="20" r="4" fill="#ff7a2f" /><circle cx="28" cy="20" r="7" fill="#ff7a2f" opacity=".3" /></>}
        {f === 3 && [0, 1, 2].map((i) => <rect key={i} x="4" y={14 + i * 8} width="40" height="2.2" fill={lighter(m.color, 0.6)} opacity=".6" />)}
        {f === 4 && <>{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={10 + R() * 28} cy={12 + R() * 24} r={2 + R() * 3} fill="#5fd39a" opacity=".7" />)}</>}
        {f === 7 && <path d="M24 7l6 10-6 24-6-24z" fill="#fff" opacity=".35" />}
        <circle cx="34" cy="34" r="20" fill="#000" opacity=".28" />
      </g>
      {f === 5 && <path d="M3 30.8A22 6 -18 0 0 45 17" fill="none" stroke={lighter(m.color, 0.3)} strokeWidth="1.6" transform="rotate(0)" opacity=".8" />}
      {f === 8 && <circle cx="24" cy="24" r="20.5" fill="none" stroke={lighter(m.color, 0.5)} strokeWidth="1.2" strokeDasharray="2 3" opacity=".8" />}
    </Svg>
  );
}

// ---------------------------------------------------------------- creatures
type Plan = "quad" | "hopper" | "fish" | "flyer" | "crab" | "squid" | "serpent" | "blob" | "whale" | "worm" | "insect" | "dragon" | "tree" | "fairy" | "bird";
const PLAN_RULES: [RegExp, Plan][] = [
  [/Skipper|Hopper|Bounder|Puff/, "hopper"], [/Worm|Wyrm/, "worm"], [/Grazer|Beetle|Moth|Mantis/, "insect"], [/Drifter|Angler|Bloater/, "fish"],
  [/Glider|Ray|Lantern Moth/, "flyer"], [/Crawler|Crab/, "crab"], [/Squid|Jelly/, "squid"], [/Serpent/, "serpent"], [/Slug|Snail|Floater/, "blob"],
  [/Whale|Leviathan/, "whale"], [/Dragon/, "dragon"], [/Golem|Treant/, "tree"], [/Gardener/, "fairy"], [/Phoenix|Peacock/, "bird"],
];
const planOf = (name: string): Plan => PLAN_RULES.find(([re]) => re.test(name))?.[1] ?? "quad";
export function CreatureArt({ id, size = 36 }: { id: number; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const cr = CREATURES[id];
  if (!cr) return null;
  const base = CREATURES[cr.base];
  const plan = planOf(base.name);
  const c = cr.color, d = darker(c, 0.55), l = lighter(c, 0.45);
  const deco = cr.mod % 5;
  const R = rnd(hash32("creart", id));
  const Eye = ({ x, y, r = 2.4 }: { x: number; y: number; r?: number }) => <g><circle cx={x} cy={y} r={r} fill="#fff" /><circle cx={x + r * 0.25} cy={y + r * 0.1} r={r * 0.55} fill="#0b0f18" /></g>;
  const S = { stroke: d, strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  let body: ReactNode;
  switch (plan) {
    case "hopper": body = <><path d="M12 34c-4 4 0 6 6 4M36 34c4 4 0 6-6 4" fill="none" {...S} /><ellipse cx="24" cy="29" rx="13" ry="10" fill={c} {...S} /><ellipse cx="24" cy="33" rx="8" ry="5" fill={l} opacity=".6" /><Eye x={18} y={19} r={3.6} /><Eye x={30} y={19} r={3.6} /><path d="M19 30q5 3 10 0" fill="none" {...S} /></>; break;
    case "worm": body = <>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={10 + i * 7} cy={30 - Math.sin(i * 1.1) * 5} r={6 - i * 0.4} fill={i % 2 ? c : l} {...S} />).reverse()}<Eye x={12} y={27} r={2} /></>; break;
    case "insect": body = <><path d="M14 28l-6 6M18 30l-4 8M30 30l4 8M34 28l6 6M20 16l-4-8M28 16l4-8" fill="none" {...S} /><ellipse cx="24" cy="30" rx="9" ry="7" fill={c} {...S} /><circle cx="24" cy="20" r="6" fill={l} {...S} /><Eye x={21.5} y={19} r={1.8} /><Eye x={26.5} y={19} r={1.8} /></>; break;
    case "fish": body = <><path d="M34 24l10-8v16z" fill={d} /><ellipse cx="22" cy="24" rx="15" ry="10" fill={c} {...S} /><path d="M20 14q4-6 8 0M20 34q4 5 8 0" fill={l} {...S} /><Eye x={13} y={21} r={2.8} /><path d="M10 28q3 2 6 0" fill="none" {...S} /></>; break;
    case "flyer": body = <><path d="M24 24C16 10 4 12 4 20c4-2 8 0 8 4 2-3 6-3 12 0zM24 24c8-14 20-12 20-4-4-2-8 0-8 4-2-3-6-3-12 0z" fill={c} {...S} /><ellipse cx="24" cy="27" rx="4" ry="8" fill={d} /><Eye x={22.5} y={22} r={1.6} /><Eye x={25.5} y={22} r={1.6} /></>; break;
    case "bird": body = <><path d="M22 26C12 18 6 8 8 6c6 2 12 8 16 16zM26 26c6-10 14-16 16-14-2 6-8 12-14 18z" fill={l} {...S} /><path d="M18 34l-6 8M22 36l0 8M26 34l6 8" stroke={c} strokeWidth="2.4" strokeLinecap="round" /><ellipse cx="24" cy="28" rx="7" ry="9" fill={c} {...S} /><path d="M24 20l6 2-6 2z" fill="#ffcf4a" /><Eye x={21.5} y={21} r={2} /></>; break;
    case "crab": body = <><path d="M12 30l-6 4M13 33l-5 6M36 30l6 4M35 33l5 6" fill="none" {...S} /><path d="M10 20c-6-2-6-10 0-10l2 4-4 1zM38 20c6-2 6-10 0-10l-2 4 4 1z" fill={c} {...S} /><path d="M12 20l4 6M36 20l-4 6" {...S} /><ellipse cx="24" cy="30" rx="13" ry="8" fill={c} {...S} /><path d="M20 22v-4M28 22v-4" {...S} /><Eye x={20} y={17} r={2.2} /><Eye x={28} y={17} r={2.2} /></>; break;
    case "squid": body = <>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${16 + i * 4} 30q${(i - 2) * 2} 8 ${(i - 2) * 3} 14`} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" />)}<path d="M12 30c0-14 6-24 12-24s12 10 12 24z" fill={c} {...S} /><path d="M16 20q8 -4 16 0" stroke={l} strokeWidth="1.4" fill="none" opacity=".7" /><Eye x={19} y={25} r={2.6} /><Eye x={29} y={25} r={2.6} /></>; break;
    case "serpent": body = <><path d="M6 36c6-8 12 4 18-4s12 4 16-6" fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" /><path d="M6 36c6-8 12 4 18-4s12 4 16-6" fill="none" stroke={l} strokeWidth="2" strokeDasharray="2 4" strokeLinecap="round" /><circle cx="40" cy="25" r="6" fill={c} {...S} /><Eye x={41} y={23} r={1.8} /><path d="M46 27l2 1-2 1" {...S} fill="none" stroke="#ff5c8a" /></>; break;
    case "blob": body = <><path d="M8 38c0-14 6-24 16-24s16 10 16 24z" fill={c} {...S} /><path d="M12 38h24" {...S} /><ellipse cx="18" cy="22" rx="3" ry="2" fill="#fff" opacity=".45" /><Eye x={19} y={28} r={2.6} /><Eye x={29} y={28} r={2.6} /><path d="M21 34q3 2 6 0" fill="none" {...S} /></>; break;
    case "whale": body = <><path d="M40 22l6-8v4l-4 4 4 4v4l-6-6z" fill={d} /><path d="M4 28c0-10 12-14 22-12s16 6 14 10c-2 8-12 10-22 10S4 34 4 28z" fill={c} {...S} /><path d="M6 30c8 4 22 4 32-2" fill="none" stroke={l} strokeWidth="2" /><Eye x={12} y={26} r={1.8} /><path d="M16 14q-2-6 0-8M16 14q2-6 4-6" fill="none" stroke="#9fd8ff" strokeWidth="1.4" strokeLinecap="round" /></>; break;
    case "dragon": body = <><path d="M24 20C16 6 4 8 6 16c4-2 6 2 8 4zM26 20c8-14 20-12 18-4-4-2-6 2-8 4z" fill={l} {...S} /><path d="M14 38c-4 2-8 0-10-4" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" /><ellipse cx="24" cy="30" rx="10" ry="8" fill={c} {...S} /><circle cx="24" cy="18" r="6" fill={c} {...S} /><path d="M20 13l-2-5M28 13l2-5" {...S} fill="none" stroke="#ffcf4a" /><Eye x={22} y={17.5} r={1.7} /><Eye x={26} y={17.5} r={1.7} /></>; break;
    case "tree": body = <><rect x="19" y="24" width="10" height="18" rx="3" fill={darker(c, 0.6)} {...S} /><path d="M19 42l-4 3M29 42l4 3" {...S} /><circle cx="24" cy="18" r="12" fill={c} {...S} /><circle cx="17" cy="14" r="5" fill={l} opacity=".5" /><Eye x={21} y={30} r={1.8} /><Eye x={27} y={30} r={1.8} /></>; break;
    case "fairy": body = <><circle cx="24" cy="24" r="16" fill={c} opacity=".18" /><path d="M22 24c-8-8-16-4-14 2 4 0 8 0 14-2zM26 24c8-8 16-4 14 2-4 0-8 0-14-2zM22 26c-6 6-10 10-6 12 2-2 4-6 6-12zM26 26c6 6 10 10 6 12-2-2-4-6-6-12z" fill={l} opacity=".85" /><ellipse cx="24" cy="28" rx="3" ry="7" fill={c} {...S} /><circle cx="24" cy="18" r="4" fill={l} {...S} /></>; break;
    default: body = <><path d="M14 32v8M20 34v7M29 34v7M35 32v8" stroke={d} strokeWidth="3" strokeLinecap="round" /><path d="M8 28c-4-2-4-6-2-8" fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" /><ellipse cx="24" cy="28" rx="15" ry="9" fill={c} {...S} /><circle cx="37" cy="20" r="7" fill={c} {...S} /><path d="M33 14l-1-5 4 3M40 14l2-5 1 5" fill={c} {...S} /><Eye x={39} y={19} r={2} /><ellipse cx="24" cy="31" rx="10" ry="4" fill={l} opacity=".45" /></>;
  }
  return (
    <Svg size={size} title={cr.name}>
      {deco === 4 && <circle cx="24" cy="26" r="20" fill={c} opacity=".18" />}
      <g>{body}</g>
      {deco === 1 && Array.from({ length: 5 }, (_, i) => <circle key={i} cx={14 + R() * 20} cy={24 + R() * 10} r={1 + R() * 1.3} fill={d} opacity=".6" />)}
      {deco === 2 && [0, 1, 2].map((i) => <path key={i} d={`M${17 + i * 6} 22v12`} stroke={d} strokeWidth="1.6" opacity=".55" strokeLinecap="round" />)}
      {deco === 3 && <path d="M20 10l2-6 2 6M26 10l2-6 2 6" fill="#ffcf4a" stroke={d} strokeWidth=".8" />}
      {cr.rarity >= 4 && <path d="M40 6l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fff6c0" />}
    </Svg>
  );
}

// ---------------------------------------------------------------- minerals
export function MineralArt({ id, size = 36 }: { id: number; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const m = MINERALS[id];
  if (!m) return null;
  const c = m.color, l = lighter(c, 0.55), d = darker(c, 0.5);
  const kind = m.base % 6;
  const g = `url(#g${uid})`;
  let body: ReactNode;
  const Prism = ({ x, h, w = 8, tilt = 0 }: { x: number; h: number; w?: number; tilt?: number }) => (
    <g transform={`rotate(${tilt} ${x} 40)`}>
      <path d={`M${x - w / 2} 40v${-h}l${w / 2} ${-w * 0.7}l${w / 2} ${w * 0.7}v${h}z`} fill={g} stroke={d} strokeWidth=".9" />
      <path d={`M${x} ${40 - h - w * 0.7}v${h + w * 0.7}`} stroke={l} strokeWidth=".8" opacity=".7" />
    </g>
  );
  switch (kind) {
    case 0: body = <><Prism x={16} h={14} tilt={-18} /><Prism x={32} h={12} tilt={18} /><Prism x={24} h={22} w={10} /></>; break;
    case 1: body = <><path d="M14 22l10-6 10 6v12l-10 6-10-6z" fill={g} stroke={d} strokeWidth="1" /><path d="M14 22l10 6 10-6M24 28v12" stroke={l} strokeWidth=".9" fill="none" /></>; break;
    case 2: body = <><path d="M6 34a18 14 0 0 1 36 0z" fill="#4a4048" stroke="#2a2428" /><path d="M10 34a14 10 0 0 1 28 0z" fill={d} />{[14, 19, 24, 29, 34].map((x, i) => <path key={x} d={`M${x - 2} 34l2 ${-6 - (i % 3) * 3}l2 ${6 + (i % 3) * 3}z`} fill={l} />)}</>; break;
    case 3: body = <><path d="M12 30c-2-8 6-14 14-12s12 8 8 14-6 6-12 6-9-3-10-8z" fill={g} stroke={d} strokeWidth="1" /><path d="M18 24c2-2 5-3 8-2" stroke={l} strokeWidth="1.6" fill="none" strokeLinecap="round" /></>; break;
    case 4: body = <><path d="M24 4l8 12-8 28-8-28z" fill={g} stroke={d} strokeWidth="1" /><path d="M16 16h16M24 4v40" stroke={l} strokeWidth=".8" opacity=".8" /></>; break;
    default: body = <><circle cx="24" cy="26" r="13" fill={g} stroke={d} strokeWidth="1" /><ellipse cx="20" cy="21" rx="4" ry="2.6" fill="#fff" opacity=".55" /></>;
  }
  return (
    <Svg size={size} title={m.name}>
      <defs><linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={l} /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={d} /></linearGradient></defs>
      {body}
      {m.rarity >= 3 && <path d="M38 8l1.2 3 3 1.2-3 1.2L38 16l-1.2-2.6-3-1.2 3-1.2z" fill="#fff" />}
    </Svg>
  );
}

// ---------------------------------------------------------------- rings
export function RingArt({ id, size = 36 }: { id: number; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const r = RING_STYLES[id];
  if (!r) return null;
  const c = r.color;
  const k = r.base % 12;
  const tilt = k === 6 ? -38 : -16;
  const ring = (rx: number, ry: number, w: number, o = 1, dash?: string) => <ellipse cx="24" cy="24" rx={rx} ry={ry} fill="none" stroke={k === 11 ? `url(#rb${uid})` : c} strokeWidth={w} opacity={o} strokeDasharray={dash} transform={`rotate(${tilt} 24 24)`} />;
  const rings = (
    <>
      {[0, 3, 5].includes(k) && ring(21, 7, 3)}
      {k === 1 && ring(21, 7, 4, 0.9)}
      {k === 2 && ring(21, 7, 3.4, 1, "2 2.5")}
      {k === 4 && <>{ring(22, 7.5, 1.2)}{ring(19, 6.4, 1.2)}{ring(16, 5.3, 1.2)}</>}
      {k === 6 && ring(21, 7, 2.6)}
      {k === 7 && <>{ring(22, 7.5, 1.8)}{ring(16.5, 5.4, 1.8)}</>}
      {k === 8 && <>{ring(21, 7, 1.4, 1, "4 2")}{ring(20, 6.5, 1.4, 0.8, "2 4")}</>}
      {k === 9 && <>{ring(21, 7, 6, 0.25)}{ring(21, 7, 2)}</>}
      {k === 10 && ring(21, 7, 3, 1, "6 3 1 3")}
      {k === 11 && ring(21, 7, 3.6)}
    </>
  );
  return (
    <Svg size={size} title={r.name}>
      <defs><linearGradient id={`rb${uid}`}><stop offset="0" stopColor="#ff7aa0" /><stop offset=".25" stopColor="#ffc46b" /><stop offset=".5" stopColor="#8be0a8" /><stop offset=".75" stopColor="#7cc6ff" /><stop offset="1" stopColor="#b99bff" /></linearGradient></defs>
      <Sphere id={`s${uid}`} c="#5a6a82" r={10} light={0.4} />
      {rings}
      <path d={`M14 24a10 10 0 0 0 20 0`} fill={`url(#s${uid})`} transform={`rotate(${tilt} 24 24)`} opacity="0" />
    </Svg>
  );
}

// ---------------------------------------------------------------- collectors
export function CollectorArt({ id, size = 36 }: { id: number; size?: number }) {
  const col = COLLECTORS[id];
  if (!col) return null;
  const R = rnd(hash32("colart", id));
  const skins = ["#f2d0b0", "#d8a880", "#a87850", "#7a5030", "#9fd0c0", "#c0b0f0", "#b0e0a0"];
  const skin = skins[Math.floor(R() * skins.length)];
  const hat = id % 6;
  const specs = id % 3 === 1;
  return (
    <Svg size={size} title={col.name}>
      <circle cx="24" cy="24" r="22" fill={darker(col.color, 0.35)} />
      <path d="M8 46c2-10 8-14 16-14s14 4 16 14z" fill={col.color} />
      <ellipse cx="24" cy="22" rx="9" ry="10.5" fill={skin} />
      <circle cx="20.5" cy="22" r="1.4" fill="#1a1a24" />
      <circle cx="27.5" cy="22" r="1.4" fill="#1a1a24" />
      <path d="M21 27.5q3 2 6 0" stroke="#5a2a2a" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      {specs && <><circle cx="20.5" cy="22" r="3" fill="none" stroke="#e8e8f0" strokeWidth="1" /><circle cx="27.5" cy="22" r="3" fill="none" stroke="#e8e8f0" strokeWidth="1" /><path d="M23.5 22h1" stroke="#e8e8f0" /></>}
      {hat === 0 && <path d="M14 15c0-8 20-8 20 0-6-3-14-3-20 0z" fill={darker(skin, 0.4)} />}
      {hat === 1 && <><rect x="16" y="4" width="16" height="10" rx="1" fill="#1a1a24" /><rect x="12" y="13" width="24" height="2.5" rx="1" fill="#1a1a24" /><rect x="16" y="11" width="16" height="2" fill={col.color} /></>}
      {hat === 2 && <path d="M13 17a11 11 0 0 1 22 0z" fill="#c8d0dc" stroke="#7a8494" />}
      {hat === 3 && <path d="M15 13l3-7 3 5 3-6 3 6 3-5 3 7z" fill="#ffcf4a" stroke="#a87810" strokeWidth=".8" />}
      {hat === 4 && <path d="M12 24c0-12 6-16 12-16s12 4 12 16l-3-1c0-6-4-10-9-10s-9 4-9 10z" fill={darker(col.color, 0.6)} />}
      {hat === 5 && <path d="M15 14c3-6 15-6 18 0l-3 2c-3-3-9-3-12 0z" fill={lighter(col.color, 0.3)} />}
    </Svg>
  );
}

// ---------------------------------------------------------------- strains
export function StrainSwatch({ id, size = 16 }: { id: number; size?: number }) {
  const s = STRAINS[id];
  return <span className="strain-sw" style={{ width: size, height: size, background: id === 0 ? "conic-gradient(#9fb3c8,#5a6478,#9fb3c8)" : `radial-gradient(circle at 35% 30%, ${lighter(s.color, 0.5)}, ${s.color} 60%, ${darker(s.color, 0.4)})` }} title={`${s.name} form`} />;
}

// ---------------------------------------------------------------- potions and ingredients
/** A flask in the potion's colour. Minor is a round flask, Greater a tall one, Supreme a crowned decanter. */
export function PotionArt({ type, str = 0, size = 36 }: { type: PotionType; str?: number; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const p = POTION_BY_ID[type];
  if (!p) return null;
  const c = p.color, d = darker(c, 0.5), l = lighter(c, 0.5);
  const body = str === 0
    ? "M15 8h6v7c4.5 1.6 7 5.4 7 9.5C28 30 23.5 34 18 34S8 30 8 24.5c0-4.1 2.5-7.9 7-9.5V8Z"
    : str === 1
      ? "M15 6h6v8l4.5 5.5c.9 1.1 1.5 2.6 1.5 4V30a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4v-6.5c0-1.4.6-2.9 1.5-4L15 14V6Z"
      : "M14.5 9h7v4c3.6 1.7 6.5 5.6 6.5 10.5 0 6-4.5 10.5-10 10.5S8 29.5 8 23.5C8 18.6 10.9 14.7 14.5 13V9Z";
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <defs>
        <linearGradient id={`pl${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={l} /><stop offset="1" stopColor={d} /></linearGradient>
        <clipPath id={`pc${uid}`}><path d={body} /></clipPath>
      </defs>
      <path d={body} fill="rgba(200,220,255,0.10)" stroke="rgba(220,235,255,0.65)" strokeWidth="1.2" />
      <g clipPath={`url(#pc${uid})`}>
        <rect x="0" y={str === 1 ? 17 : 18} width="36" height="20" fill={`url(#pl${uid})`} />
        <path d={`M0 ${str === 1 ? 17 : 18} q4.5 -2 9 0 t9 0 t9 0 t9 0`} fill={l} opacity=".6" />
        <circle cx="14" cy="26" r="1.6" fill="#fff" opacity=".55" /><circle cx="20" cy="23" r="1" fill="#fff" opacity=".5" /><circle cx="17" cy="29.5" r="1.2" fill="#fff" opacity=".4" />
      </g>
      <rect x={str === 2 ? 13.5 : 14} y={str === 1 ? 3.5 : str === 2 ? 6 : 5.5} width={str === 2 ? 9 : 8} height="3" rx="1.2" fill={d} />
      {str === 2 && <path d="M12.5 5.5 14 2l2 2.4L18 1l2 3.4L22 2l1.5 3.5Z" fill="#ffd36b" />}
      <path d={str === 1 ? "M12.5 21v7" : "M12 21.5c-.8 1.4-1 3-.6 4.6"} stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity=".45" fill="none" />
    </svg>
  );
}
export function IngArt({ id, size = 36 }: { id: IngId; size?: number }) {
  const g = ING_BY_ID[id];
  if (!g) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="15" fill={g.color} opacity=".12" />
      <circle cx="18" cy="18" r="15" fill="none" stroke={g.color} strokeOpacity=".45" />
      <g transform="translate(7.5 7.5) scale(0.875)" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ color: g.color }}>{GLYPHS[g.glyph]}</g>
    </svg>
  );
}

// ---------------------------------------------------------------- refs: one string names any icon
// "g:planet" glyph, "g:planet:#hex" tinted glyph, "arch:terran", "mut:12", "seed:3", "moon:4", "cr:9", "min:2", "ring:1", "col:3", "phen:belt", "trait:rings"
const PHEN_GLYPH: Record<string, string> = { belt: "belt", debris: "ring", kuiper: "echo", flare: "sun", comet: "comet", nebula: "nebula", trojans: "belt", proto: "orrery", pneb: "flower", cluster: "sparkle", icefall: "snow", rmoon: "moon", lens: "target", jets: "jets", remnant: "radiation", maser: "signal", wreck: "wreck", runaway: "comet", dswarm: "hex", halo: "ring" };
const TRAIT_GLYPH: Record<string, string> = { rings: "ring", moons: "moon", aurora: "aurora", supercell: "storm", diamondrain: "diamondrain", twin: "twin", ruins: "ruins", lights: "city", livingocean: "wave", rogue: "refresh", hollow: "echo", beacon: "signal", frozen_time: "clock2", singing: "note", dyson: "hex", wormhole: "warp", derelict: "wreck", fossil: "shell", monolith: "monolith", garden: "flower", mirror: "mirror", echo: "echo" };
export function Ico({ i, size = 18, className, title }: { i: string | undefined; size?: number; className?: string; title?: string }) {
  if (!i) return null;
  const [k, a, b] = i.split(":");
  switch (k) {
    case "g": return <Glyph name={a} size={size} color={b} className={className} />;
    case "arch": return <ArchArt a={a as ArchetypeId} size={size} />;
    case "mut": return <MutArt id={+a} size={size} />;
    case "seed": return <SeedArt id={+a} size={size} mut={b ? +b : undefined} />;
    case "moon": return <MoonArt id={+a} size={size} />;
    case "cr": return <CreatureArt id={+a} size={size} />;
    case "min": return <MineralArt id={+a} size={size} />;
    case "ring": return <RingArt id={+a} size={size} />;
    case "col": return <CollectorArt id={+a} size={size} />;
    case "strain": return <StrainSwatch id={+a} size={size} />;
    case "pot": return <PotionArt type={a as PotionType} str={b ? +b : 0} size={size} />;
    case "ing": return <IngArt id={a as IngId} size={size} />;
    case "phen": return <Glyph name={PHEN_GLYPH[a] ?? "sparkle"} size={size} className={className} />;
    case "trait": return <Glyph name={TRAIT_GLYPH[a] ?? "sparkle"} size={size} className={className} />;
    default: return <span className={className} title={title}>{i}</span>;
  }
}
