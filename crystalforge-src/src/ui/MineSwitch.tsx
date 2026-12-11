// The mine picker in the top bar: shows the mine you're in and lets you open or move to the others.
import { useEffect, useRef, useState } from "react";
import { WORLD } from "../gen/catalog";
import { WORLDS } from "../gen/worlds";
import { useGame } from "../game/store";
import { rankOf } from "../game/defs";
import { isOpen, mineSummaries, openBlock, openWorld, switchWorld } from "../game/mines";
import { fmt } from "./common";
import { Icon, Shard } from "./icons";
import { sfx } from "./sfx";

export function MineSwitch() {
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
  return (
    <div className="mine-sw" ref={ref}>
      <button className={`mine-sw-b ${open ? "on" : ""}`} onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} title="Switch mine">
        <span className="mine-dot" style={{ background: cur.color }} />
        <span className="mine-sw-name">{cur.short}</span>
        <Icon name="chev-down" size={14} />
      </button>
      {open && (
        <div className="mine-menu" role="menu">
          <div className="mine-menu-h">Mines</div>
          {WORLDS.map((m) => {
            const here = m.id === WORLD;
            const ok = isOpen(s, m.id);
            const block = openBlock(s, m.id);
            const sum = sums[m.id];
            return (
              <div key={m.id} className={`mine-row ${here ? "here" : ""}`} style={{ ["--c" as string]: m.color }}>
                <span className="mine-bar" />
                <div className="grow" style={{ minWidth: 0 }}>
                  <div className="mine-row-t">{m.name}{here && <span className="faint small"> · you are here</span>}</div>
                  <div className="small muted mine-row-b">{m.blurb}</div>
                  {ok ? (
                    <div className="small faint">{fmt(sum.codex)} crystals · {sum.minerals} / 250 minerals · {sum.layers} / 6 layers</div>
                  ) : (
                    <div className="small faint">Needs rank {m.rank} (you are {rank}) and <Shard size={11} /> {fmt(m.cost)}</div>
                  )}
                </div>
                <div className="mine-act">
                  {here ? null : ok ? (
                    <button className="btn sm primary" disabled={busy >= 0} onClick={() => go(m.id)}>{busy === m.id ? "Moving" : "Go"}</button>
                  ) : (
                    <button className="btn sm" disabled={!!block} title={block ?? undefined} onClick={() => { if (openWorld(m.id)) { sfx.tap(); go(m.id); } }}>
                      {block ? <><Icon name="lock" size={13} /> Locked</> : "Open"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          <div className="small faint mine-menu-f">Shards, rank, items, potions and workshop upgrades come with you. Ores, drills, the Codex, seeds and mutations belong to each mine.</div>
        </div>
      )}
    </div>
  );
}
