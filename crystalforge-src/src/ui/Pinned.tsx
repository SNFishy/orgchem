// Pinned collection goals: shown on the Forge, picked from a short list.
import { useMemo, useState } from "react";
import { COLOURS, HABITS, MINERALS } from "../gen/catalog";
import { MAX_GOALS, goalFound, goalName, goalReward, goalSize, goalState, pinGoal, unpinGoal, type GoalKind } from "../game/goals";
import { MASTERY, thresholds, tierOf } from "../game/museum";
import { store, useGame } from "../game/store";
import { Modal, Seg, Swatch, fmt } from "./common";
import { TierGem } from "./Collection";
import { HabitIcon, Icon, Shard } from "./icons";

const KIND_LABEL: Record<GoalKind, string> = { mineral: "Mineral", shape: "Shape", colour: "Colour" };

/** The pinned goals with progress bars. */
export function PinnedGoals({ onPick }: { onPick: () => void }) {
  const s = useGame();
  return (
    <div className="col gap-s">
      {s.x.goals.map((g, i) => {
        const st = goalState(s, g);
        return (
          <div key={`${g.kind}:${g.id}`} className="goal-row">
            <div className="row gap-s">
              <TierGem tier={g.tier} size={12} />
              <span className="grow ellipsis small"><b>{goalName(g.kind, g.id)}</b> <span className="muted">{KIND_LABEL[g.kind].toLowerCase()} · {MASTERY[g.tier].name}</span></span>
              <button className="plain muted" onClick={() => unpinGoal(i)} aria-label="Unpin" title="Unpin"><Icon name="close" size={11} /></button>
            </div>
            <div className="goal-bar"><i style={{ width: `${st.frac * 100}%`, background: MASTERY[g.tier].color }} /></div>
            <div className="small muted">{fmt(st.found)} / {fmt(st.target)} · reward <Shard size={9} /> {fmt(goalReward(g.tier))} and a potion</div>
          </div>
        );
      })}
      {s.x.goals.length < MAX_GOALS && <button className="btn sm ghost" onClick={onPick}>{s.x.goals.length ? "Pin another goal" : "Pin a goal"}</button>}
    </div>
  );
}

/** Choose a mineral, shape or colour to aim for. */
export function GoalPicker({ onClose }: { onClose: () => void }) {
  const s = useGame();
  const [kind, setKind] = useState<GoalKind>("mineral");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const ids = kind === "mineral" ? MINERALS.filter((m) => s.minerals[m.id]).map((m) => m.id) : kind === "shape" ? HABITS.map((h) => h.id) : COLOURS.map((c) => c.id);
    const size = goalSize(kind), th = thresholds(size);
    return ids
      .filter((id) => !q || goalName(kind, id).toLowerCase().includes(q.toLowerCase()))
      .map((id) => { const f = goalFound(s, kind, id); const t = tierOf(f, size); return { id, f, t, need: t < 9 ? th[t + 1] - f : 0 }; })
      .filter((x) => x.t < 9)
      .sort((a, b) => a.need - b.need);
  }, [kind, q, store.rev]);
  const pinned = (id: number) => s.x.goals.some((g) => g.kind === kind && g.id === id);
  return (
    <Modal onClose={onClose} title="Pin a collection goal">
      <p className="small muted" style={{ marginTop: 0 }}>Aim for the next mastery tier of a mineral, a shape or a colour. Reaching it pays shards and a potion, then the goal moves on to the tier after. Closest goals are listed first.</p>
      <div className="row gap-s wrap" style={{ marginBottom: 10 }}>
        <Seg value={kind} onChange={(k) => { setKind(k); setQ(""); }} options={[{ id: "mineral", label: "Mineral" }, { id: "shape", label: "Shape" }, { id: "colour", label: "Colour" }]} />
        <input className="input sm grow" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} style={{ minWidth: 0 }} />
      </div>
      <div className="goal-pick">
        {list.slice(0, 80).map((x) => (
          <div key={x.id} className="row gap-s goal-opt">
            {kind === "shape" ? <HabitIcon habit={x.id} size={16} /> : kind === "colour" ? <Swatch color={COLOURS[x.id].hex} size={12} /> : <TierGem tier={x.t} size={12} />}
            <span className="grow ellipsis small" style={{ minWidth: 0 }}><b>{goalName(kind, x.id)}</b> <span className="muted">· {fmt(x.need)} to {MASTERY[x.t + 1].name}</span></span>
            <button className="btn sm" disabled={pinned(x.id) || s.x.goals.length >= MAX_GOALS} onClick={() => { if (!pinGoal(kind, x.id)) onClose(); }}>{pinned(x.id) ? "Pinned" : "Pin"}</button>
          </div>
        ))}
        {!list.length && <div className="small muted">Nothing to pin here yet.</div>}
      </div>
    </Modal>
  );
}
