// The mine picker in the top bar: shows the mine you're in and lets you open or move to the others.
import { useEffect, useRef, useState } from "react";
import { CODEX_SIZE, WORLD } from "../gen/catalog";
import { MineEmblem, Meter } from "./MineArt";
import { REALMS, WORLDS } from "../gen/worlds";
import { ALL_FORMS, derived, mutatedCount, useGame } from "../game/store";
import { fmtK, rankOf } from "../game/defs";
import { isOpen, mineSummaries, openBlock, openWorld, switchWorld } from "../game/mines";
import { fmt } from "./common";
import { Icon, Shard } from "./icons";
import { sfx } from "./sfx";

export function MineSwitch({ onWorlds }: { onWorlds?: () => void }) {
  const s = useGame();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("pointerdown", down);
    addEventListener("keydown", key);
    return () => { removeEventListener("pointerdown", down); removeEventListener("keydown", key); };
  }, [open]);
  const cur = WORLDS[WORLD];
  const sums = open ? mineSummaries(s) : [];
  const rank = rankOf(s.xp).rank;
  const go = (w: number) => { setBusy(w); sfx.tap(); void switchWorld(w); };
  const codexHere = derived(s).codex + mutatedCount(s);
  return (
    <div className="mine-sw" ref={ref}>
      <button className={`mine-sw-b ${open ? "on" : ""}`} onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} title="Switch mine" style={{ ["--c" as string]: cur.color }}>
        <MineEmblem world={WORLD} size={24} />
        <span className="mine-sw-name">{cur.short}</span>
        <span className="mine-sw-pct">{((codexHere / ALL_FORMS) * 100).toFixed(3)}%</span>
        <Icon name="chev-down" size={14} />
      </button>
      {open && (
        <div className="mine-menu" role="menu">
          <div className="mine-menu-h"><span>Mines</span><span className="faint">{sums.filter((m) => m.open).length} of {WORLDS.length} open</span></div>
          {REALMS.map((rm) => (
          <div key={rm.id}>
          <div className="mine-realm-h" style={{ ["--c" as string]: rm.color }}><b>World {rm.id + 1}: {rm.name}</b><span className="small faint">{rm.how}</span></div>
          <div className="mine-cards">
            {rm.mines.map((w) => WORLDS[w]).map((m) => {
              const here = m.id === WORLD;
              const ok = isOpen(s, m.id);
              const block = openBlock(s, m.id);
              const sum = sums[m.id];
              const prevShut = m.id > 1 && !isOpen(s, m.id - 1);
              const special = m.realm > 0;
              return (
                <div key={m.id} className={`mine-card ${here ? "here" : ""} ${ok ? "" : "shut"}`} style={{ ["--c" as string]: m.color }}>
                  <div className="row gap" style={{ alignItems: "flex-start" }}>
                    <MineEmblem world={m.id} size={48} dim={!ok && !!block} />
                    <div className="grow" style={{ minWidth: 0 }}>
                      <div className="row between gap-s">
                        <b className="mine-card-t">{m.name}</b>
                        {here ? <span className="here-tag">Here</span> : !ok && <span className="small faint row gap-s"><Icon name="lock" size={12} /> Locked</span>}
                      </div>
                      <div className="small muted clamp2">{m.blurb}</div>
                    </div>
                  </div>
                  {ok ? (
                    <div className="mine-card-meters">
                      <Meter label="Codex" value={sum.forms} max={ALL_FORMS} right={`${((sum.forms / ALL_FORMS) * 100).toFixed(3)}%`} color={m.color} />
                      <Meter label="Minerals" value={sum.minerals} max={250} right={`${sum.minerals}/250`} color={m.color} />
                      <Meter label="Layers" value={sum.layers} max={6} right={`${sum.layers}/6`} color={m.color} />
                    </div>
                  ) : special ? (
                    <div className="small faint" style={{ marginTop: 10 }}>{block}</div>
                  ) : prevShut ? (
                    <div className="small faint" style={{ marginTop: 10 }}>Open {WORLDS[m.id - 1].name} first. Then it needs rank {m.rank} and {fmt(m.cost)} shards.</div>
                  ) : (
                    <div className="mine-card-meters two">
                      <Meter label="Rank" value={rank} max={m.rank} right={`${Math.min(rank, m.rank)} / ${m.rank}`} color={m.color} />
                      <Meter label="Shards" value={s.shards} max={m.cost} right={`${fmtK(Math.min(s.shards, m.cost))} / ${fmtK(m.cost)}`} color={m.color} />
                    </div>
                  )}
                  {!here && !ok && special && !prevShut && onWorlds && (
                    <div className="mine-card-act"><button className="btn sm" onClick={() => { setOpen(false); onWorlds(); }}>{m.realm === 1 ? "Go to bridges" : "Go to research"}</button></div>
                  )}
                  {!here && (ok || (!prevShut && !special)) && (
                    <div className="mine-card-act">
                      {ok ? (
                        <button className="btn sm primary" disabled={busy >= 0} onClick={() => go(m.id)}>{busy === m.id ? "Travelling" : `Travel to ${m.short}`}</button>
                      ) : (
                        <button className="btn sm primary" disabled={!!block} title={block ?? undefined} onClick={() => { if (openWorld(m.id)) { sfx.rankUp(); go(m.id); } }}>
                          {block ? block : <>Open for <Shard size={11} /> {fmt(m.cost)}</>}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          </div>
          ))}
          <div className="small faint mine-menu-f">Shards, rank, items, potions and Workshop upgrades come with you. Ores, drills, the Codex, seeds and mutations belong to each mine.</div>
        </div>
      )}
    </div>
  );
}
