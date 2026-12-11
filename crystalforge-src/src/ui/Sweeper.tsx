// The Codex sweeper: charts a whole mineral in one form (plain or one mutation) at a time.
import { useMemo, useState } from "react";
import { MINERALS, WORLD_META } from "../gen/catalog";
import { MUTATIONS } from "../game/extras-data";
import { ALL_FORMS, derived, mutIndex, store, useGame } from "../game/store";
import { BAY_COST, BLOCKS, BLOCK_SIZE, MAX_SLOTS, SLOT_COSTS, SPEED_COST, SPEED_MIN, sweepMs, sweptCount } from "../game/sweep-core";
import { buildBay, buySlot, buySpeed, cancelSweep, candidates, setAuto, startSweep } from "../game/sweep";
import { countdown, dur, fmt, useNow } from "./common";
import { Bar } from "./xcommon";
import { MutIcon, Shard } from "./icons";
import { sfx } from "./sfx";

const blockName = (b: number) => (b === 0 ? "Plain" : MUTATIONS[b - 1].name);
const BlockTag = ({ b }: { b: number }) => (
  <span className="sw-block" style={{ ["--c" as string]: b === 0 ? "#a7b0bf" : MUTATIONS[b - 1].color }}>
    {b > 0 ? <MutIcon mut={b - 1} size={12} /> : <i className="sw-dot" />}{blockName(b)}
  </span>
);

function act(err: string | null) {
  if (err) store.toast({ kind: "warn", title: "Sweeper", body: err });
  else sfx.click();
}

export function Sweeper() {
  const s = useGame();
  const now = useNow(1000);
  const bay = s.x.bay;
  const d = derived(s);
  const mi = mutIndex(s);
  const [show, setShow] = useState(12);
  const nSw = sweptCount(s);
  const list = useMemo(() => (bay.open ? candidates(s) : []), [bay.open, nSw, d.codex, mi.total, bay.slots.map((j) => j && j.m * BLOCKS + j.b).join(","), Object.keys(s.x.mut).length, Object.keys(s.minerals).length]); // eslint-disable-line react-hooks/exhaustive-deps
  const forms = d.codex + mi.total;

  if (!bay.open) {
    return (
      <div className="card sw-hero">
        <div className="sw-hero-art" aria-hidden="true"><span /><span /><span /></div>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ marginTop: 0 }}>Codex sweeper</div>
          <h3 style={{ margin: "2px 0 6px" }}>Chart 8,000 forms at a time</h3>
          <p className="small muted" style={{ margin: "0 0 10px" }}>
            {WORLD_META.name} has {fmt(ALL_FORMS)} forms. Forging alone would take lifetimes, so the sweeper charts a whole mineral in one form
            (plain, or with one mutation) per run. Each mine has {fmt(MINERALS.length * BLOCKS)} blocks. The more of a block you've found yourself, the cheaper it is to sweep.
          </p>
          <button className="btn primary" disabled={s.shards < BAY_COST} onClick={() => act(buildBay())}>
            Build the sweeper <Shard size={12} /> {fmt(BAY_COST)}
          </button>
        </div>
      </div>
    );
  }

  const busy = bay.slots.filter(Boolean).length;
  const ms = sweepMs(bay);
  const left = MINERALS.length * BLOCKS - nSw - busy;
  const eta = (left * ms) / bay.slots.length;
  const nextSlot = bay.slots.length < MAX_SLOTS ? SLOT_COSTS[bay.slots.length] : 0;
  const nextSpeed = bay.speed + 1 < SPEED_MIN.length ? SPEED_COST[bay.speed + 1] : 0;
  const firstIdle = bay.slots.findIndex((j) => !j);
  return (
    <>
      <div className="stat-strip">
        <div><b>{fmt(forms)}</b><span>forms in this mine ({((forms / ALL_FORMS) * 100).toFixed(3)}%)</span></div>
        <div><b>{fmt(nSw)}<small className="faint">/{fmt(MINERALS.length * BLOCKS)}</small></b><span>blocks swept</span></div>
        <div><b>{fmt(nSw * BLOCK_SIZE)}</b><span>forms charted by sweeps</span></div>
        <div><b>{dur(ms)}</b><span>per sweep</span></div>
        <div><b>{bay.slots.length}</b><span>slots</span></div>
        <div><b>{left ? dur(eta) : "Done"}</b><span>to sweep the rest, every slot busy</span></div>
      </div>

      <div className="card sw-ctl">
        <label className="row gap-s sw-auto">
          <input type="checkbox" checked={bay.auto} onChange={(e) => setAuto(e.target.checked)} />
          <span><b>Auto-sweep</b><br /><span className="small muted">Keeps every slot busy with the cheapest block you can afford, even while you're away.</span></span>
        </label>
        <div className="row gap-s wrap">
          <button className="btn" disabled={!nextSlot || s.shards < nextSlot} onClick={() => act(buySlot())}>
            {nextSlot ? <>Add a slot <Shard size={11} /> {fmt(nextSlot)}</> : `All ${MAX_SLOTS} slots built`}
          </button>
          <button className="btn" disabled={!nextSpeed || s.shards < nextSpeed} onClick={() => act(buySpeed())}>
            {nextSpeed ? <>Faster: {SPEED_MIN[bay.speed]}m → {SPEED_MIN[bay.speed + 1]}m <Shard size={11} /> {fmt(nextSpeed)}</> : "Top speed"}
          </button>
        </div>
      </div>

      <div className="sw-slots">
        {bay.slots.map((j, i) => (
          <div key={i} className={`sw-slot ${j ? "on" : ""}`}>
            <div className="row between"><span className="label" style={{ margin: 0 }}>Slot {i + 1}</span>{j && <button className="link small" onClick={() => cancelSweep(i)} title="Stop and get the shards back">Cancel</button>}</div>
            {j ? (
              <>
                <b className="sw-min">{MINERALS[j.m].name}</b>
                <BlockTag b={j.b} />
                <Bar value={now - j.start} max={j.end - j.start} color={j.b ? MUTATIONS[j.b - 1].color : undefined} />
                <span className="small muted num">{countdown(j.end - now)} left</span>
              </>
            ) : (
              <span className="small muted">Idle{list[0] ? `. Next up: ${MINERALS[list[0].m].name}, ${blockName(list[0].b)}` : ""}</span>
            )}
          </div>
        ))}
      </div>

      <div className="label">Up next, cheapest first</div>
      {list.length ? (
        <div className="sw-list">
          {list.slice(0, show).map((c) => (
            <div key={c.m * BLOCKS + c.b} className="sw-row">
              <span className="grow" style={{ minWidth: 0 }}><b>{MINERALS[c.m].name}</b> <BlockTag b={c.b} /></span>
              <span className="small muted num sw-found">{fmt(c.found)}/{fmt(BLOCK_SIZE)} found</span>
              <button className="btn sm" disabled={firstIdle < 0 || s.shards < c.cost} onClick={() => act(startSweep(firstIdle, c.m, c.b))}>
                Sweep <Shard size={11} /> {fmt(c.cost)}
              </button>
            </div>
          ))}
          {list.length > show && <button className="btn sm ghost" onClick={() => setShow(show + 24)}>Show more ({fmt(list.length - show)} left)</button>}
        </div>
      ) : (
        <p className="small muted">Nothing to sweep right now. Discover more minerals, or find new mutations in this mine, to open more blocks.</p>
      )}
      <p className="small faint" style={{ marginTop: 10 }}>
        A block opens once you've discovered its mineral (and, for a mutated block, found that mutation anywhere in this mine). A sweep charts the Normal form of each crystal: it fills the Codex but doesn't add crystals to your vault.
      </p>
    </>
  );
}
