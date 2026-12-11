import { UPGRADES, fmtK, rankOf, upgradeCost } from "../game/defs";
import { buyUpgrade, useGame } from "../game/store";
import { sfx } from "./sfx";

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
                <span className="up-icon">{u.icon}</span>
                <b>{u.name}</b>
                <span className="up-lvl">{lvl}/{u.max}</span>
              </div>
              <div className="small muted">{u.blurb}</div>
              <div className="levels">{Array.from({ length: u.max }, (_, i) => <i key={i} className={i < lvl ? "on" : ""} />)}</div>
              <div className="up-eff">{u.effect(lvl)}{c !== null && <span className="next"> → {u.effect(lvl + 1)}</span>}</div>
              <button className="btn" disabled={c === null || locked || s.shards < c} onClick={() => { if (buyUpgrade(u.id)) sfx.coin(); }}>
                {c === null ? "Maxed" : locked ? `Needs rank ${u.rank}` : <>Upgrade <span className="cost">◆ {fmtK(c)}</span></>}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
