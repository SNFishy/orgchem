import { setState, useStore, lineShape, latest, operatorLevel, operatorDelivered, shapeTotals, streak, badges, rank, scenarioOf, lineRates, lineDelivered } from "../store";
import { requirement, MILESTONES_BY } from "../data/game";
import { MS_STAT } from "./Difficulty";
import { Card, Stat, Bar, Shape, fmt, ago, duration, CountUp } from "../ui/common";
import { ShapeIcon } from "../shape/ShapeIcon";
import { useEffect, useMemo, useState } from "react";
import { EventBanner } from "./Album";
import { RateAlerts } from "./Operator";
import { Countdown, shapesPerHour } from "./Session";
import { Heatmap } from "./History";
import { collection, collectorTitle, RARITIES } from "../collection";
import { QuestList } from "./Extras";

// The hero already shows the key numbers, so the dashboard starts small. Everything else can be added back with Customise.
const DEFAULT_HIDDEN = ["stats", "badges", "heatmap", "recent", "event", "countdown", "top"];

export function Home() {
  const s = useStore(x => x);
  const snap = latest(s);
  const lvl = operatorLevel(snap);
  const totals = shapeTotals(s);
  const counted = totals.reduce((a, t) => a + t.fromSave + t.fromLog, 0);
  const delivered = operatorDelivered(snap);
  const grand = Math.max(counted + delivered, 0);
  const r = rank(grand);
  const bs = badges(s);
  const scn = scenarioOf(s);
  const rates = lineRates(s);
  const cards = useMemo(() => collection(s), [s]);
  const ct = collectorTitle(cards.length);
  const newest = [...cards].sort((a, b) => b.firstSeen - a.firstSeen).slice(0, 6);
  const [edit, setEdit] = useState(false);
  const msList = MILESTONES_BY[s.scenario].list;
  const msDone = snap?.milestone ?? s.stats?.[MS_STAT[s.scenario]]?.v ?? -1;
  const nextMs = msList.find(m => m.n > msDone);
  const tmap = new Map(totals.map(t => [t.code, t.total]));
  const msFrac = nextMs && nextMs.shapes.length ? nextMs.shapes.reduce((a, x) => a + Math.min(1, (tmap.get(x.code) ?? 0) / x.amount), 0) / nextMs.shapes.length : 0;
  const perHour = useMemo(() => shapesPerHour(s), [s]);
  const [dragOver, setDragOver] = useState<string | null>(null);

  // Goal line closest to levelling up.
  const next = snap ? scn.lines.map(def => {
    const ls = snap.lines[def.id] ?? { level: 0, progress: 0 };
    const need = requirement(def, ls.level);
    const rate = rates[def.id] ?? 0;
    return { def, ls, need, frac: ls.progress / need, eta: rate > 0 ? (need - ls.progress) / rate : Infinity };
  }).sort((a, b) => b.frac - a.frac)[0] : null;

  const W: Record<string, { name: string; wide?: boolean; el: React.ReactNode }> = {
    stats: { name: "Key numbers", wide: true, el: <>
      <div className="stats">
        <Stat label="Operator Level" value={<CountUp value={lvl} format={String} />} icon={<ShapeIcon code="RbRbRbRb:CrCrCrCr" size={40} />} />
        <Stat label="Shapes delivered" value={<CountUp value={grand} />} sub={delivered ? `${fmt(delivered)} to goal lines` : undefined} icon={<ShapeIcon code="WyWyWyWy" size={40} />} />
        <Stat label="Day streak" value={`${streak(s)}🔥`} icon={<ShapeIcon code="CrCgCbCy" size={40} />} />
        <Stat label="Badges" value={`${bs.filter(b => b.got).length}/${bs.length}`} icon={<ShapeIcon code="RrcrWrcr:CwcwCwcw" size={40} />} />
      </div>
    </> },
    next: { name: "Closest to levelling up", wide: true, el: <>
      {next && (
        <Card title="Closest to levelling up" action={<a href="#/operator" className="link">All goal lines →</a>}>
          <div className="row gap center">
            {lineShape(s, next.def.id) ? <Shape code={lineShape(s, next.def.id)!} size={64} /> : <ShapeIcon size={64} />}
            <div className="grow">
              <div className="row between"><b>{next.def.name}</b><span className="pill">Lv {next.ls.level} → {next.ls.level + 1}</span></div>
              <Bar value={next.frac} />
              <div className="muted small">{fmt(next.ls.progress)} / {fmt(next.need)} · {next.ls.progress >= next.need ? "ready to level up" : isFinite(next.eta) ? `about ${duration(next.eta)} at your current rate` : "update again later to see an ETA"}</div>
            </div>
          </div>
        </Card>
      )}
    </> },
    alerts: { name: "Slow goal lines", wide: true, el: <RateAlerts /> },
    event: { name: "Monthly event", el: <EventBanner compact /> },
    session: { name: "Play session", el: <SessionMini /> },
    countdown: { name: "Milestone countdown", wide: true, el: <Countdown /> },
    collection: { name: "Collection", el: <>
        <Card title="Collection" action={<a href="#/collection" className="link">Open collection →</a>}>
          <div className="row gap center">
            <div className="ring sm" style={{ ["--p" as string]: cards.length ? cards.reduce((a, c) => a + c.mastery.tier, 0) / (cards.length * 10) : 0 } as React.CSSProperties}><div><b>{cards.length}</b><span>cards</span></div></div>
            <div className="grow">
              <b>{ct.title}</b>
              <div className="rar-mini">{RARITIES.map(r => <span key={r.id} style={{ color: r.color }} title={r.name}>● {cards.filter(c => c.rarity.id === r.id).length}</span>)}</div>
              <div className="row wrap gap-s top-s">{newest.length ? newest.map(c => <span key={c.code} className="mini-card" style={{ ["--accent" as string]: c.rarity.color } as React.CSSProperties}><Shape code={c.code} size={38} /></span>) : <span className="muted small">Empty for now. Shapes you deliver to the Vortex become cards.</span>}</div>
            </div>
          </div>
        </Card>
    </> },
    quests: { name: "Weekly quests", el: <>
        <Card title="This week's quests" action={<a href="#/quests" className="link">All quests →</a>}>
          <QuestList compact />
        </Card>
    </> },
    heatmap: { name: "Days you played", wide: true, el: <Heatmap s={s} weeks={20} /> },
    top: { name: "Top shapes", el: <>
        <Card title="Top shapes" action={<a href="#/totals" className="link">All totals →</a>}>
          {totals.length ? (
            <ul className="toplist">
              {totals.slice(0, 6).map(t => (
                <li key={t.code}><Shape code={t.code} size={40} /><code>{t.code}</code><b>{fmt(t.total)}</b></li>
              ))}
            </ul>
          ) : <p className="muted">No shapes counted yet. Import a save or log some shapes.</p>}
        </Card>
    </> },
    badges: { name: "Badges", el: <>
        <Card title="Badges">
          <div className="badges">
            {bs.map(b => (
              <div key={b.id} className={`badge ${b.got ? "got" : ""}`} title={b.desc}>
                <ShapeIcon code={b.icon} size={44} />
                <div><b>{b.name}</b><span>{b.desc}</span></div>
              </div>
            ))}
          </div>
        </Card>
    </> },
    recent: { name: "Recent updates", wide: true, el: <>
      {snap && (
        <Card title="Recent updates">
          <ul className="history">
            {s.snapshots.slice(-5).reverse().map(x => (
              <li key={x.id}><span className="pill">{x.source === "save" ? "Save" : "Manual"}</span> Operator {operatorLevel(x)} · {fmt(Object.entries(x.lines).reduce((a, [id, l]) => a + lineDelivered(x.scenario, id, l), 0))} delivered <span className="muted">· {ago(x.t)}</span></li>
            ))}
          </ul>
        </Card>
      )}
    </> },
  };
  const all = Object.keys(W);
  const hidden = s.homeLayout?.hidden ?? DEFAULT_HIDDEN;
  const order = [...(s.homeLayout?.order ?? []).filter(k => all.includes(k)), ...all.filter(k => !(s.homeLayout?.order ?? []).includes(k))];
  const shown = order.filter(k => !hidden.includes(k));
  const save = (o: string[], h: string[]) => setState(x => ({ ...x, homeLayout: { order: o, hidden: h } }));
  const move = (k: string, d: number) => { const o = [...order]; const i = o.indexOf(k); const j = order.indexOf(shown[shown.indexOf(k) + d]); if (j < 0) return; [o[i], o[j]] = [o[j], o[i]]; save(o, hidden); };
  const drop = (from: string, to: string) => { if (from === to) return; const o = order.filter(x => x !== from); o.splice(o.indexOf(to), 0, from); save(o, hidden); };

  return (
    <div className="page">
      <section className="home-hero">
        <div className="hh-top">
          <div>
            <div className="eyebrow">{scn.name}{snap?.saveName ? ` · ${snap.saveName.replace(/\.spz2$/i, "")}` : ""}{snap ? ` · updated ${ago(snap.t)}` : ""}</div>
            <h1>{snap ? r.name : "Welcome, operator"}</h1>
          </div>
          <a className="btn primary" href="#/import">{snap ? "Update from save" : "Load your save"}</a>
        </div>
        <div className="hh-grid">
          <a className="hh-kpi big" href="#/progress">
            <span>Operator level</span>
            <b><CountUp value={lvl} format={String} /></b>
            <small>{next ? `${next.def.name} ${Math.round(Math.min(1, next.frac) * 100)}% to level ${next.ls.level + 1}` : "load a save to fill this in"}</small>
          </a>
          <a className="hh-kpi" href="#/progress">
            <span>Next milestone</span>
            <b>{nextMs ? `#${nextMs.n} ${nextMs.name}` : msDone >= 0 ? "All done" : "Not set"}</b>
            {nextMs && nextMs.shapes.length > 0 && <div className="bar"><div style={{ width: `${msFrac * 100}%` }} /></div>}
            <small>{nextMs && nextMs.shapes.length ? `${Math.round(msFrac * 100)}% of the shapes delivered` : msDone < 0 ? "tap to set where you are" : " "}</small>
          </a>
          <a className="hh-kpi" href="#/session">
            <span>Shapes per hour</span>
            <b>{perHour ? fmt(perHour) : "—"}</b>
            <small>{perHour ? "from your recent saves" : "load two saves to see a rate"}</small>
          </a>
          <a className="hh-kpi" href="#/collection">
            <span>Collection</span>
            <b>{cards.length} cards</b>
            <small>{ct.title}</small>
          </a>
        </div>
      </section>
      {!snap && (
        <section className="card cta">
          <h2>Start by loading a save</h2>
          <p className="muted">shapez 2 keeps your progress in save files on your PC. Drop one in and everything here fills in. You can also type your goal line levels by hand.</p>
          <div className="row gap"><a className="btn primary" href="#/import">Load a save</a><a className="btn" href="#/operator">Enter levels by hand</a></div>
        </section>
      )}
      <div className="row between center">
        <span className="eyebrow">{edit ? "Drag cards or use the arrows. Hide what you don't need." : "At a glance"}</span>
        <div className="row gap-s">{edit && <button className="btn" onClick={() => setState(x => ({ ...x, homeLayout: undefined }))}>Reset</button>}<button className={`btn ${edit ? "primary" : ""}`} onClick={() => setEdit(!edit)}>{edit ? "Done" : "✎ Customise"}</button></div>
      </div>
      <div className={`dash ${edit ? "editing" : ""}`}>
        {shown.map((k, i) => (
          <div key={k} className={`dash-w ${W[k].wide ? "wide" : ""} ${dragOver === k ? "over" : ""}`} draggable={edit}
            onDragStart={e => { e.dataTransfer.setData("text/plain", k); }} onDragOver={e => { if (edit) { e.preventDefault(); setDragOver(k); } }} onDragLeave={() => setDragOver(null)}
            onDrop={e => { e.preventDefault(); setDragOver(null); drop(e.dataTransfer.getData("text/plain"), k); }}>
            {edit && (
              <div className="dash-bar">
                <span className="grip">⠿</span><b>{W[k].name}</b>
                <button aria-label="Move up" disabled={i === 0} onClick={() => move(k, -1)}>↑</button>
                <button aria-label="Move down" disabled={i === shown.length - 1} onClick={() => move(k, 1)}>↓</button>
                <button aria-label="Hide" onClick={() => save(order, [...hidden, k])}>✕</button>
              </div>
            )}
            {W[k].el}
          </div>
        ))}
      </div>
      {edit && hidden.length > 0 && (
        <Card title="Hidden cards">
          <div className="row wrap gap-s">{hidden.map(k => <button key={k} className="chip" onClick={() => save(order, hidden.filter(x => x !== k))}>+ {W[k]?.name ?? k}</button>)}</div>
        </Card>
      )}
    </div>
  );
}

function SessionMini() {
  const s = useStore(x => x);
  const [, tick] = useState(0);
  useEffect(() => { if (!s.session) return; const t = setInterval(() => tick(x => x + 1), 1000); return () => clearInterval(t); }, [s.session]);
  const total = shapeTotals(s).reduce((a, t) => a + t.total, 0);
  const el = s.session ? Date.now() - s.session.start : 0;
  return (
    <Card title="Play session" action={<a className="link" href="#/session">Open →</a>}>
      {s.session ? (
        <div className="row gap center"><div className="sess-clock sm">{new Date(el).toISOString().slice(11, 19)}</div><div className="small">{fmt(Math.max(0, total - s.session.base))} shapes so far</div></div>
      ) : (
        <div className="row gap center"><button className="btn primary" onClick={() => setState(x => ({ ...x, session: { start: Date.now(), base: total } }))}>▶ Start session</button><span className="small muted">Times your play and counts shapes per hour.</span></div>
      )}
    </Card>
  );
}
