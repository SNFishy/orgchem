// Mine extras: the season, today's boulder and expedition crews.
import { useState } from "react";
import { LAYERS, ORES, TRACES, crystal } from "../gen/catalog";
import { BOULDERS, CREW_MAX, EXPEDITIONS, SEEDS, crewCost, seasonOf } from "../game/extras-data";
import { buyCrew, claimExpedition, ensureBoulder, expEnds, hitBoulder, startExpedition, type BoulderLoot, type ExpLoot } from "../game/extras";
import { ITEM_BY_ID, tapPower } from "../game/defs";
import { store, useGame } from "../game/store";
import { Viewer } from "../three/Viewer";
import { pickQuality } from "../three/specimen";
import { Modal, Seg, TierBadge, VariantTag, countdown, fmt, useNow } from "./common";
import { Bar, MutTag } from "./xcommon";
import { sfx } from "./sfx";
import { Shard, Icon, SeedGlyph } from "./icons";

export function MineExtras() {
  const s = useGame();
  const now = useNow(1000);
  const season = seasonOf();
  const b = ensureBoulder(s);
  const [bl, setBl] = useState<BoulderLoot | null>(null);
  const [el, setEl] = useState<ExpLoot | null>(null);
  const [send, setSend] = useState<number | null>(null);
  const [shake, setShake] = useState(0);
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  return (
    <>
      <div className="season" style={{ ["--c" as string]: season.color }}>
        <b>{season.name}</b><span className="small muted">{season.blurb}</span>
      </div>
      <div className="grid2 mine-x">
        <div className="card">
          <div className="card-head"><h3>{BOULDERS[b.layer].name}</h3><span className="small muted">{b.hp > 0 ? `${fmt(b.hp)} / ${fmt(b.max)}` : `Next one in ${countdown(midnight.getTime() - now)}`}</span></div>
          {b.hp > 0 ? (
            <>
              <button className={`boulder ${shake ? "hit" : ""}`} key={shake} style={{ ["--c" as string]: BOULDERS[b.layer].color }} onClick={() => { sfx.tap(); setShake((x) => x + 1); const l = hitBoulder(); if (l) { sfx.crack(4); setBl(l); } }} aria-label="Strike the boulder" />
              <Bar value={b.hp} max={b.max} color={BOULDERS[b.layer].color} />
              <p className="small muted" style={{ marginBottom: 0 }}>Each strike does {fmt(tapPower(s.up.hammer) * 2)} damage, and your drills chip at it too. Break it for a guaranteed Rare or better crystal, a seed and a geode. A new boulder rolls in each day.</p>
            </>
          ) : <p className="muted">You broke today's boulder. {b.beaten} broken so far.</p>}
        </div>
        <div className="card">
          <div className="card-head"><h3>Expeditions</h3>{s.x.crews < CREW_MAX && <button className="btn sm" disabled={s.shards < crewCost(s.x.crews)} onClick={() => { const e = buyCrew(); if (e) store.toast({ kind: "warn", title: "Can't hire", body: e }); else sfx.coin(); }}>Hire a crew <Shard size={11} /> {fmt(crewCost(s.x.crews))}</button>}</div>
          <div className="col gap">
            {s.x.exps.map((e, i) => {
              if (!e) return (
                <div key={i} className="exp-row">
                  <span className="muted small grow">Crew {i + 1} is resting.</span>
                  <button className="btn sm primary" onClick={() => setSend(i)}>Send out</button>
                </div>
              );
              const end = expEnds(e), left = end - now, total = EXPEDITIONS[e.kind].minutes * 60_000;
              return (
                <div key={i} className="exp-row col">
                  <div className="row between gap-s"><span className="small"><b>{EXPEDITIONS[e.kind].name}</b> · {LAYERS[e.layer].name}</span>
                    {left <= 0 ? <button className="btn sm primary" onClick={() => { const l = claimExpedition(i); if (l) { sfx.fuse(); setEl(l); } }}>Collect</button> : <span className="small muted">{countdown(left)}</span>}</div>
                  <Bar value={total - Math.max(0, left)} max={total} color={LAYERS[e.layer].color} />
                </div>
              );
            })}
          </div>
          <p className="small muted" style={{ marginBottom: 0 }}>Crews bring back ore, traces, geodes and seeds. Long hauls can find seeds and mutations found nowhere else.</p>
        </div>
      </div>
      {send !== null && <SendModal slot={send} onClose={() => setSend(null)} />}
      {bl && (
        <Modal onClose={() => setBl(null)} title="The boulder split open">
          <Viewer id={bl.id} variant={bl.v} mut={bl.mut} salt={7} quality={pickQuality(s.settings.quality)} className="reveal-viewer" />
          <div className="row gap-s wrap" style={{ marginTop: 10 }}><TierBadge tier={crystal(bl.id).tier} /><VariantTag v={bl.v} /><MutTag mut={bl.mut} />{bl.isNew && <span className="pill">New entry</span>}</div>
          <h2 style={{ margin: "8px 0 4px" }}>{crystal(bl.id).name}</h2>
          <div className="small muted">Also: a {SEEDS[bl.seed].name}, a {ITEM_BY_ID[bl.item].name}, a {ITEM_BY_ID[bl.potion].name} and <Shard size={11} /> {fmt(bl.shards)}.</div>
          <button className="btn primary block" style={{ marginTop: 14 }} onClick={() => setBl(null)}>Great</button>
        </Modal>
      )}
      {el && (
        <Modal onClose={() => setEl(null)} title="The crew is back">
          <div className="col gap-s">
            {el.ores.map(([o, n]) => <div key={o} className="row gap-s"><i className="ore-dot" style={{ background: ORES[o].color, width: 10, height: 10 }} />{fmt(n)} {ORES[o].name}</div>)}
            {el.traces.map(([t, n]) => <div key={t} className="row gap-s"><i className="ore-dot" style={{ background: TRACES[t].color, width: 10, height: 10 }} />{fmt(n)} {TRACES[t].name}</div>)}
            {el.items.map((it, i) => <div key={i} className="row gap-s"><Icon name={ITEM_BY_ID[it].icon} size={13} color={ITEM_BY_ID[it].color} /> {ITEM_BY_ID[it].name}</div>)}
            {el.seeds.map((sd, i) => <div key={i} className="row gap-s"><SeedGlyph seed={sd} size={14} /> {SEEDS[sd].name}{SEEDS[sd].only ? " (expedition only!)" : ""}</div>)}
            <div><Shard size={11} /> {fmt(el.shards)} shards</div>
            {el.crystal && <div className="row gap-s wrap"><b>{crystal(el.crystal.id).name}</b><VariantTag v={el.crystal.v} /><MutTag mut={el.crystal.mut} /></div>}
          </div>
          <button className="btn primary block" style={{ marginTop: 14 }} onClick={() => setEl(null)}>Unpack</button>
        </Modal>
      )}
    </>
  );
}

function SendModal({ slot, onClose }: { slot: number; onClose: () => void }) {
  const s = useGame();
  const [layer, setLayer] = useState(s.layers - 1);
  const [kind, setKind] = useState(1);
  return (
    <Modal onClose={onClose} title={`Send crew ${slot + 1}`}>
      <div className="label">Where</div>
      <div className="tabs-scroll"><Seg value={layer} onChange={setLayer} options={LAYERS.slice(0, s.layers).map((L) => ({ id: L.id, label: L.name }))} /></div>
      <div className="label" style={{ marginTop: 12 }}>How long</div>
      <div className="col gap-s">
        {EXPEDITIONS.map((e) => (
          <button key={e.id} className={`seed-row ${kind === e.id ? "on" : ""}`} onClick={() => setKind(e.id)}>
            <div className="grow" style={{ textAlign: "left" }}><b>{e.name}</b> <span className="muted small">{e.minutes >= 60 ? `${e.minutes / 60} hours` : `${e.minutes} minutes`}</span><div className="small muted">{e.blurb}</div></div>
          </button>
        ))}
      </div>
      <button className="btn primary block" style={{ marginTop: 14 }} onClick={() => { if (startExpedition(slot, layer, kind)) sfx.tap(); onClose(); }}>Send them off</button>
    </Modal>
  );
}
