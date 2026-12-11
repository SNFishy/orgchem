// Today's strip on the Forge: the weekly event, the season and the Crystal of the Day.
import { ORES, TRACES, crystal, pairKey, pairsFor } from "../gen/catalog";
import { eventOf, seasonOf } from "../game/extras-data";
import { ensureCotd, mutChance } from "../game/extras";
import { useGame } from "../game/store";
import type { Recipe } from "../game/types";
import { useUI } from "../App";
import { Thumb, TierBadge } from "./common";

export function DayStrip({ onSet }: { onSet: (r: Partial<Recipe>) => void }) {
  const s = useGame();
  const ui = useUI();
  const ev = eventOf();
  const season = seasonOf();
  const c = ensureCotd(s);
  const d = c.id >= 0 ? crystal(c.id) : null;
  const pair = d ? pairsFor(d.mineral.id).find(([a, b]) => s.recipes[pairKey(a, b)] && ORES[a].layer < s.layers && ORES[b].layer < s.layers) : undefined;
  return (
    <div className="daystrip">
      <div className="ds-item">
        <span className="ds-l">Today</span>
        <b>{ev.name}</b>
        <span className="small muted">{ev.blurb}</span>
      </div>
      <div className="ds-item" style={{ ["--c" as string]: season.color }}>
        <span className="ds-l">Season</span>
        <b>{season.name}</b>
        <span className="small muted">Mutation odds 1 in {Math.round(1 / mutChance(s))}{s.x.quintForges > 0 ? " (Quintessence)" : ""}</span>
      </div>
      {d && (
        <div className="ds-item ds-cotd">
          <button className="plain" onClick={() => ui.inspect(c.id)}><Thumb id={c.id} size={52} salt={3} dim={!s.own[c.id]} /></button>
          <div className="grow" style={{ minWidth: 0 }}>
            <span className="ds-l">Crystal of the Day {c.found ? "· found ✓" : ""}</span>
            <div className="ellipsis"><b>{d.name}</b></div>
            <span className="small muted row gap-s"><TierBadge tier={d.tier} />with {TRACES[d.tint.trace].name}: 1 in 10 come out as this one</span>
          </div>
          {pair && !c.found && <button className="btn sm" onClick={() => onSet({ a: pair[0], b: pair[1], trace: d.tint.trace, deep: d.mineral.deep })}>Set up</button>}
        </div>
      )}
    </div>
  );
}
