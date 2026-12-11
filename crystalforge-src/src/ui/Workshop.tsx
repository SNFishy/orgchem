import { UPGRADES, fmtK, rankOf, upgradeCost } from "../game/defs";
import { useState } from "react";
import { buyUpgrade, useGame } from "../game/store";
import { reforge, reforgePreview } from "../game/extras";
import { PRESTIGE_BADGES, REFORGE_RANK, emberBonus } from "../game/extras-data";
import { Modal } from "./common";
import { sfx } from "./sfx";
import { Shard, Icon } from "./icons";

export function Workshop() {
  const s = useGame();
  const rank = rankOf(s.xp).rank;
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Workshop</h1>
          <p>Spend shards on better tools. Drills are upgraded in the Mine.</p>
        </div>
      </div>
      <div className="ups">
        {UPGRADES.map((u) => {
          const lvl = s.up[u.id];
          const c = upgradeCost(u.id, lvl);
          const locked = rank < u.rank;
          return (
            <div key={u.id} className="up">
              <div className="up-head">
                <span className="up-icon"><Icon name={u.icon} size={22} /></span>
                <b>{u.name}</b>
                <span className="up-lvl">{lvl}/{u.max}</span>
              </div>
              <div className="small muted">{u.blurb}</div>
              <div className="levels">{Array.from({ length: u.max }, (_, i) => <i key={i} className={i < lvl ? "on" : ""} />)}</div>
              <div className="up-eff">{u.effect(lvl)}{c !== null && <span className="next"> → {u.effect(lvl + 1)}</span>}</div>
              <button className="btn" disabled={c === null || locked || s.shards < c} onClick={() => { if (buyUpgrade(u.id)) sfx.coin(); }}>
                {c === null ? "Maxed" : locked ? `Needs rank ${u.rank}` : <>Upgrade <span className="cost"><Shard size={11} /> {fmtK(c)}</span></>}
              </button>
            </div>
          );
        })}
      </div>
      <Reforge />
    </div>
  );
}

function Reforge() {
  const s = useGame();
  const [sure, setSure] = useState(false);
  const p = reforgePreview(s);
  const b = emberBonus(s.x.embers), nb = emberBonus(s.x.embers + p.embers);
  return (
    <div className="card" style={{ marginTop: 16 }}>
      <div className="card-head"><h3>Reforge</h3>{s.x.reforges > 0 && <span className="pill"><span className="badge-dot" style={{ background: PRESTIGE_BADGES[Math.min(PRESTIGE_BADGES.length - 1, s.x.reforges - 1)] }} /> {s.x.reforges}× reforged</span>}</div>
      <p className="small muted" style={{ marginTop: -6 }}>
        Melt down your forge and rebuild it stronger. Your upgrades, drills, mine layers, ore, shards and rank reset. Your Codex, museum, seeds, gems, items, pet and
        achievements stay. In return you get Embers, which permanently boost shards and ore (+2% each), and variant and mutation odds (+1% each). Each Reforge also earns a new badge colour.
      </p>
      <div className="kv" style={{ maxWidth: 420 }}>
        <span>Embers now</span><span>{s.x.embers}</span>
        <span>Embers from a Reforge</span><span>+{p.embers}</span>
        <span>Shards and ore</span><span>×{b.shards.toFixed(2)} → ×{nb.shards.toFixed(2)}</span>
        <span>Variant and mutation odds</span><span>×{b.variant.toFixed(2)} → ×{nb.variant.toFixed(2)}</span>
      </div>
      <button className="btn" style={{ marginTop: 12 }} disabled={!p.ok || p.embers <= 0} onClick={() => setSure(true)}>{p.ok ? `Reforge for ${p.embers} Embers` : `Reach rank ${REFORGE_RANK} to Reforge`}</button>
      {sure && (
        <Modal onClose={() => setSure(false)} title="Reforge your forge?">
          <p>Your upgrades, drills, mine layers, ore, shards and rank go back to the start. You keep your Codex, museum, seeds, gems, items and pet, and gain {p.embers} Embers for good.</p>
          <div className="row gap-s"><button className="btn grow" onClick={() => setSure(false)}>Not yet</button><button className="btn primary grow" onClick={() => { if (reforge()) sfx.rankUp(); setSure(false); }}>Reforge</button></div>
        </Modal>
      )}
    </div>
  );
}
