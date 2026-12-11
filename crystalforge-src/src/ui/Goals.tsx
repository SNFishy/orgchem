import { useHist } from "../App";
import { useMemo, useState } from "react";
import { SETS, SET_GROUPS, setProgress } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import { achContext, claimCommission, claimSet, dailyState, derived, itemsLabel, useGame } from "../game/store";
import type { Commission } from "../game/types";
import { Progress, Seg, countdown, fmt, useNow } from "./common";
import { sfx } from "./sfx";
import { ChallengeView } from "./Challenge";
import { Shard, Icon } from "./icons";

type Tab = "commissions" | "sets" | "achievements" | "challenge";

export function Goals({ initial, onDaily }: { initial?: string; onDaily: () => void }) {
  const s = useGame();
  const d = derived(s);
  const [tab, setTab] = useHist<Tab>("goals.tab", (initial as Tab) ?? "commissions");
  const daily = dailyState(s);
  const achGot = Object.keys(s.ach).length;
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Goals</h1>
          <p>Commissions refresh every day, sets reward finishing a collection, and achievements mark milestones.</p>
        </div>
        <button className="btn sm" onClick={onDaily}>{daily.claimable ? "Claim daily reward" : `Daily streak: ${daily.streak}`}</button>
      </div>
      <div className="tabs-scroll">
        <Seg value={tab} onChange={setTab} options={[
          { id: "commissions", label: "Commissions" },
          { id: "sets", label: `Sets ${d.setsDone}/${SETS.length}${d.setsClaimable ? ` · ${d.setsClaimable} ready` : ""}` },
          { id: "achievements", label: `Achievements ${achGot}/${ACHIEVEMENTS.length}` },
          { id: "challenge", label: "Weekly challenge" },
        ]} />
      </div>
      {tab === "commissions" && <Commissions />}
      {tab === "sets" && <Sets />}
      {tab === "achievements" && <Achievements />}
      {tab === "challenge" && <ChallengeView />}
    </div>
  );
}

function ComRow({ c, weekly }: { c: Commission; weekly?: boolean }) {
  return (
    <div className={`com ${c.done ? "done" : ""}`}>
      <div className="grow">
        <div className="row gap-s"><b>{c.label}</b>{weekly && <span className="pill">Weekly</span>}</div>
        <Progress value={c.progress} max={c.target} />
        <div className="small muted">{fmt(c.progress)} / {fmt(c.target)} · Reward: <Shard size={11} /> {fmt(c.reward.shards ?? 0)}{c.reward.items ? `, ${itemsLabel(c.reward.items)}` : ""}</div>
      </div>
      {c.claimed ? <span className="small muted">Claimed</span> : <button className="btn sm primary" disabled={!c.done} onClick={() => { claimCommission(c.id); sfx.coin(); }}>Claim</button>}
    </div>
  );
}

function Commissions() {
  const s = useGame();
  const now = useNow(1000);
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  return (
    <>
      <div className="row between wrap" style={{ marginBottom: 10 }}>
        <h3 style={{ margin: 0 }}>Today</h3>
        <span className="small muted">New commissions in {countdown(midnight.getTime() - now)}</span>
      </div>
      {s.commissions.items.map((c) => <ComRow key={c.id} c={c} />)}
      {s.commissions.weekly && (
        <>
          <h3 style={{ marginTop: 22 }}>This week</h3>
          <ComRow c={s.commissions.weekly} weekly />
        </>
      )}
    </>
  );
}

function Sets() {
  const s = useGame();
  const [group, setGroup] = useState<string>("ready");
  const [hideDone, setHideDone] = useState(false);
  const codex = derived(s).codex;
  const prog = useMemo(() => Object.fromEntries(SETS.map((x) => [x.id, setProgress(x, s.own)])), [codex, s]);
  const list = SETS.filter((x) => (group === "ready" ? !s.sets[x.id] : x.group === group) && (!hideDone || !s.sets[x.id]))
    .sort((a, b) => (group === "ready" ? prog[b.id] / b.need - prog[a.id] / a.need : 0));
  const shown = group === "ready" ? list.slice(0, 24) : list;
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 14 }}>
        <select className="input sm auto" value={group} onChange={(e) => setGroup(e.target.value)}>
          <option value="ready">Closest to done</option>
          {SET_GROUPS.map((g) => <option key={g} value={g}>{g} ({SETS.filter((x) => x.group === g && s.sets[x.id]).length}/{SETS.filter((x) => x.group === g).length})</option>)}
        </select>
        <label className="row gap-s small muted"><input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} /> Hide claimed</label>
      </div>
      <div className="sets">
        {shown.map((x) => {
          const p = prog[x.id];
          const claimed = !!s.sets[x.id];
          const ready = !claimed && p >= x.need;
          return (
            <div key={x.id} className={`set ${claimed ? "claimed" : ""} ${ready ? "ready" : ""}`}>
              <div className="row between gap-s"><span className="set-n">{x.name}</span><span className="small muted">{p}/{x.need}</span></div>
              <div className="small muted">{x.blurb}</div>
              <Progress value={p} max={x.need} />
              <div className="row between gap-s">
                <span className="small faint"><Shard size={11} /> {fmt(x.reward.shards)}{x.reward.items ? ` · ${itemsLabel(x.reward.items)}` : ""}</span>
                {claimed ? <span className="small muted">Claimed</span> : <button className="btn sm" disabled={!ready} onClick={() => { if (claimSet(x.id)) sfx.achievement(); }}>Claim</button>}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Achievements() {
  const s = useGame();
  const ctx = achContext(s);
  const groups = [...new Set(ACHIEVEMENTS.map((a) => a.group))];
  return (
    <>
      {groups.map((g) => (
        <div key={g} style={{ marginBottom: 18 }}>
          <div className="label">{g}</div>
          <div className="achs">
            {ACHIEVEMENTS.filter((a) => a.group === g).map((a) => {
              const got = !!s.ach[a.id];
              const [p, n] = a.progress(ctx);
              return (
                <div key={a.id} className={`ach ${got ? "got" : ""}`}>
                  <span className="ai"><Icon name={a.icon} size={18} /></span>
                  <div className="grow">
                    <div className="an">{a.name}</div>
                    <div className="small muted">{a.desc}</div>
                    {!got && <Progress value={p} max={n} />}
                  </div>
                  <span className="small faint"><Shard size={11} /> {fmt(a.shards)}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );
}
