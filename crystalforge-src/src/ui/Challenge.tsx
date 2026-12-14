// The weekly challenge: everyone gets the same four ores, the same twelve targets and the same dice.
// Fill the mini-Codex in as few forges as you can.
import { useState } from "react";
import { HABITS, MINERALS, ORES, crystal, recipeOf } from "../gen/catalog";
import { MEDALS, challengeMedal } from "../game/extras-data";
import { CHAL_BATCH, CHAL_MAX_FORGES, chalForge, chalState, challenge } from "../game/extras";
import { useGame, weekKey } from "../game/store";
import { Seg, Thumb, countdown, useNow } from "./common";
import { Bar } from "./xcommon";
import { sfx } from "./sfx";
import { Icon } from "./icons";

export function ChallengeView() {
  const s = useGame();
  const now = useNow(1000);
  const st = chalState(s);
  const c = challenge(st.week);
  const [pair, setPair] = useState(0);
  const [focus, setFocus] = useState(-1);
  const [last, setLast] = useState<number[]>([]);
  const nextWeek = new Date(st.week + "T00:00:00").getTime() + 7 * 86400_000;
  const mid = recipeOf(c.pairs[pair][0], c.pairs[pair][1]);
  const goalMinerals = [...new Set(c.targets.map((id) => crystal(id).mineral.id))];
  const best = s.x.chalBest[st.week];
  const history = Object.entries(s.x.chalBest).sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 8);
  return (
    <>
      <p className="muted" style={{ marginTop: 0 }}>
        Everyone plays the same challenge this week: the same 4 ores, the same 12 target crystals and the same dice. Each forge grows {CHAL_BATCH} crystals.
        Collect all 12 in as few forges as you can. Gold is 35 or fewer. You also get {2} shape moulds to aim a forge at one shape. Ends in {countdown(nextWeek - now)}.
      </p>
      <div className="grid2">
        <div className="card">
          <div className="card-head"><h3>Forge</h3><span className="small muted">{st.forges} forges · {st.got.length}/{c.targets.length} found</span></div>
          <div className="label">Ore pair</div>
          <div className="chal-pairs">
            {c.pairs.map(([a, b], i) => {
              const m = recipeOf(a, b);
              const goal = goalMinerals.includes(m);
              return (
                <button key={i} className={`btn sm ${pair === i ? "on" : ""}`} onClick={() => setPair(i)} title={MINERALS[m].name}>
                  <i className="ore-dot" style={{ background: ORES[a].color, width: 8, height: 8 }} /><i className="ore-dot" style={{ background: ORES[b].color, width: 8, height: 8 }} />
                  {ORES[a].name.split(" ")[0]} + {ORES[b].name.split(" ")[0]}{goal ? <Icon name="star" size={11} style={{ marginLeft: 4 }} /> : null}
                </button>
              );
            })}
          </div>
          <div className="small muted" style={{ margin: "8px 0" }}>Makes {MINERALS[mid].name}{goalMinerals.includes(mid) ? ", which has targets." : ", which has no targets."} A star marks pairs with targets.</div>
          <div className="label">Shape mould ({st.focus} left)</div>
          <div className="tabs-scroll"><Seg value={focus} onChange={setFocus} options={[{ id: -1, label: "None" }, ...HABITS.slice(0, 8).map((h) => ({ id: h.id, label: h.name, disabled: st.focus <= 0 }))]} /></div>
          <button className="btn primary block" style={{ marginTop: 12 }} disabled={st.done || st.forges >= CHAL_MAX_FORGES} onClick={() => { const r = chalForge(pair, focus); if (r) { sfx.ignite(); setLast(r); setFocus(-1); } }}>{st.done ? `Done in ${st.forges} forges` : "Forge"}</button>
          {last.length > 0 && (
            <div className="thumb-row" style={{ marginTop: 12 }}>
              {last.map((id, i) => <div key={i} className={`mini ${c.targets.includes(id) ? "hit" : ""}`}><Thumb id={id} size={56} /></div>)}
            </div>
          )}
        </div>
        <div className="card">
          <div className="card-head"><h3>Targets</h3>{st.done && <span className="pill">{MEDALS[challengeMedal(st.forges)]}</span>}</div>
          <Bar value={st.got.length} max={c.targets.length} />
          <div className="chal-targets">
            {c.targets.map((id) => (
              <div key={id} className={`mini ${st.got.includes(id) ? "" : "missing"}`} title={crystal(id).name}>
                <Thumb id={id} size={64} dim={!st.got.includes(id)} />
                <span className="small muted ellipsis">{crystal(id).habit.name}</span>
              </div>
            ))}
          </div>
          <div className="small muted" style={{ marginTop: 10 }}>Medals: {s.x.medals[2]} gold · {s.x.medals[1]} silver · {s.x.medals[0]} bronze{best ? ` · best this week ${best}` : ""}</div>
          {history.length > 0 && <div className="small faint" style={{ marginTop: 6 }}>History: {history.map(([w, n]) => `${w} ${n}`).join(" · ")}</div>}
          {st.week !== weekKey() && <div className="small">A new week has started.</div>}
        </div>
      </div>
    </>
  );
}
