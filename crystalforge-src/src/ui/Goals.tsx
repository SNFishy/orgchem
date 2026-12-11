import { useHist } from "../App";
import { useMemo, useState } from "react";
import { SETS, SET_GROUPS, setProgress } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import { achContext, claimCommission, claimSet, dailyState, derived, itemsLabel, useGame } from "../game/store";
import type { Commission } from "../game/types";
import { Progress, Seg, countdown, fmt, useNow } from "./common";
import { sfx } from "./sfx";
import { ChallengeView } from "./Challenge";
import { BossPanel, QuestsPanel } from "./Quests";
import { ensureBoss, ensureQuests, setBonusPct, theme } from "../game/quests";
import { Meter } from "./MineArt";
import { Shard, Icon } from "./icons";

type Tab = "quests" | "boss" | "commissions" | "sets" | "achievements" | "challenge";
const TABS: Tab[] = ["quests", "boss", "commissions", "sets", "achievements", "challenge"];

export function Goals({ initial, onDaily }: { initial?: string; onDaily: () => void }) {
  const s = useGame();
  const d = derived(s);
  const [tab, setTab] = useHist<Tab>("goals.tab", TABS.includes(initial as Tab) ? (initial as Tab) : "quests");
  const daily = dailyState(s);
  const achGot = Object.keys(s.ach).length;
  const q = ensureQuests(s);
  const b = ensureBoss(s);
  const th = theme();
  const comDone = s.commissions.items.filter((c) => c.done).length;
  const bonus = setBonusPct(d.setsDone);
  const tiles: [Tab, string, string, string, string][] = [
    ["quests", "Quests", `${q.list.filter((c) => c.done).length}/${q.list.length}`, "mail", th.color],
    ["boss", "Boss", b.won ? "Beaten" : `${Math.ceil((b.hp / Math.max(1, b.max)) * 100)}%`, "boulder", "#ff7a6a"],
    ["commissions", "Commissions", `${comDone}/${s.commissions.items.length}`, "customer", "#ffc070"],
    ["sets", d.setsClaimable ? "Sets ready" : "Sets", d.setsClaimable ? fmt(d.setsClaimable) : fmt(d.setsDone), "set", "#6fe0c8"],
    ["achievements", "Achievements", `${achGot}/${ACHIEVEMENTS.length}`, "trophy", "#c9a8ff"],
    ["challenge", "Challenge", s.x.chal?.done ? "Done" : "Weekly", "calendar", "#8fb8ff"],
  ];
  return (
    <div className="page">
      <div className="mine-hero" style={{ ["--mc" as string]: "#c9a8ff" }}>
        <span className="inv-emblem" style={{ color: "#c9a8ff" }}><Icon name="trophy" size={30} /></span>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ marginBottom: 2 }}>Goals</div>
          <h1 style={{ margin: 0 }}>{achGot} of {ACHIEVEMENTS.length} achievements</h1>
          <p className="muted small" style={{ margin: "2px 0 0" }}>Quests and commissions refresh daily, the boss and challenge weekly. Sets give a lasting bonus.</p>
        </div>
        <div className="mine-hero-act"><button className="btn sm" onClick={onDaily}>{daily.claimable ? "Claim daily reward" : `Daily streak: ${daily.streak}`}</button></div>
      </div>
      <div className="hero-tiles">
        <div className="htile"><span>Achievements</span><b>{((achGot / ACHIEVEMENTS.length) * 100).toFixed(0)}<small>%</small></b></div>
        <div className="htile"><span>Set bonus</span><b>+{bonus}<small>%</small></b></div>
        <div className="htile"><span>Quests done</span><b>{fmt(q.done)}</b></div>
        <div className="htile"><span>Bosses beaten</span><b>{fmt(Object.values(s.x.bossWins ?? {}).reduce((a, n) => a + n, 0))}</b></div>
        <div className="htile"><span>Commissions</span><b>{fmt(s.counters.commissions)}</b></div>
      </div>
      <div className="inv-tiles">
        {tiles.map(([id, name, n, icon, c]) => (
          <button key={id} className={`inv-tile ${tab === id ? "on" : ""}`} style={{ ["--tc" as string]: c }} onClick={() => setTab(id)} aria-pressed={tab === id}>
            <span className="inv-tile-i"><Icon name={icon} size={18} /></span>
            <span className="inv-tile-t"><b>{n}</b><small>{name}</small></span>
          </button>
        ))}
      </div>
      {tab === "quests" && <QuestsPanel />}
      {tab === "boss" && <BossPanel />}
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
  const done = derived(s).setsDone;
  const pct = setBonusPct(done);
  return (
    <>
      <div className="set-bonus">
        <span className="inv-tile-i" style={{ ["--tc" as string]: "#6fe0c8" }}><Icon name="set" size={18} /></span>
        <div className="grow" style={{ minWidth: 0 }}>
          <b>Set bonus: +{pct}% to Silver, Gold, Rainbow and Shiny odds, and +{pct}% shards</b>
          {pct < 30
            ? <Meter label={<span className="small muted">Every 5 sets claimed adds 1%, up to 30%</span>} value={done % 5} max={5} right={`${done % 5}/5 to +${pct + 1}%`} color="#6fe0c8" />
            : <span className="small muted">Maxed out. Every set still pays its own reward.</span>}
        </div>
      </div>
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
  const [view, setView] = useState<"next" | "groups" | "all" | "got">("next");
  const groups = [...new Set(ACHIEVEMENTS.map((a) => a.group))];
  const got = (id: string) => !!s.ach[id];
  const frac = (a: (typeof ACHIEVEMENTS)[number]) => { const [p, n] = a.progress(ctx); return n ? p / n : 0; };
  const card = (a: (typeof ACHIEVEMENTS)[number]) => {
    const g = got(a.id);
    const [p, n] = a.progress(ctx);
    return (
      <div key={a.id} className={`ach ${g ? "got" : ""}`}>
        <span className="ai"><Icon name={a.icon} size={18} /></span>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="an">{a.name}</div>
          <div className="small muted">{a.desc}</div>
          {!g && <Progress value={p} max={n} />}
          {!g && <div className="small faint">{fmt(p)} / {fmt(n)}</div>}
          {g && s.ach[a.id] > 1 && <div className="small faint">Earned {new Date(s.ach[a.id]).toLocaleDateString()}</div>}
        </div>
        <span className="small faint" style={{ whiteSpace: "nowrap" }}><Shard size={11} /> {fmt(a.shards)}</span>
      </div>
    );
  };
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <Seg value={view} onChange={setView} options={[{ id: "next", label: "Next up" }, { id: "groups", label: "Groups" }, { id: "all", label: "All" }, { id: "got", label: `Earned ${Object.keys(s.ach).length}` }]} />
      </div>
      {view === "groups" && <div className="ach-groups">
        {groups.map((g) => {
          const all = ACHIEVEMENTS.filter((a) => a.group === g);
          const n = all.filter((a) => got(a.id)).length;
          return (
            <div key={g} className={`ach-g ${n === all.length ? "full" : ""}`}>
              <span className="ach-gi"><Icon name={all[0].icon} size={15} /></span>
              <div className="grow" style={{ minWidth: 0 }}>
                <Meter label={g} value={n} max={all.length} right={`${n}/${all.length}`} color={n === all.length ? "#ffc451" : "#c9a8ff"} />
              </div>
            </div>
          );
        })}
      </div>}
      {view === "groups" ? null : view === "next" ? (
        <div className="achs">{ACHIEVEMENTS.filter((a) => !got(a.id)).sort((a, b) => frac(b) - frac(a)).slice(0, 24).map(card)}</div>
      ) : (
        groups.map((g) => {
          const list = ACHIEVEMENTS.filter((a) => a.group === g && (view === "all" || got(a.id)));
          if (!list.length) return null;
          return (
            <div key={g} style={{ marginBottom: 18 }}>
              <div className="label">{g}</div>
              <div className="achs">{list.map(card)}</div>
            </div>
          );
        })
      )}
    </>
  );
}
