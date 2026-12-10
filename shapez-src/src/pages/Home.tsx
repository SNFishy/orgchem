import { useStore, lineShape, latest, operatorLevel, operatorDelivered, shapeTotals, streak, badges, rank, scenarioOf, lineRates, lineDelivered } from "../store";
import { requirement } from "../data/game";
import { Card, Stat, Bar, Shape, fmt, ago, duration } from "../ui/common";
import { ShapeIcon } from "../shape/ShapeIcon";
import { useMemo } from "react";
import { collection, collectorTitle, RARITIES } from "../collection";
import { QuestList } from "./Extras";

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

  // Goal line closest to levelling up.
  const next = snap ? scn.lines.map(def => {
    const ls = snap.lines[def.id] ?? { level: 0, progress: 0 };
    const need = requirement(def, ls.level);
    const rate = rates[def.id] ?? 0;
    return { def, ls, need, frac: ls.progress / need, eta: rate > 0 ? (need - ls.progress) / rate : Infinity };
  }).sort((a, b) => b.frac - a.frac)[0] : null;

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-badge">
          <ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={92} />
          <div className="hero-lvl"><span>Operator</span><b>{lvl}</b></div>
        </div>
        <div className="hero-body">
          <div className="eyebrow">{scn.name} scenario{snap?.saveName ? ` · ${snap.saveName}` : ""}</div>
          <h1>{r.name}</h1>
          <Bar value={r.progress} tone="magenta" />
          <div className="muted small">{r.next ? `${fmt(grand)} shapes · next rank: ${r.next}` : `${fmt(grand)} shapes · top rank reached`}</div>
        </div>
      </section>

      {!snap && (
        <Card className="cta">
          <h2>Connect your factory</h2>
          <p>shapez 2 keeps your progress in save files on your PC, not in an online account. Import a save (or type your Operator levels in by hand) and this page fills in.</p>
          <div className="row gap"><a className="btn primary" href="#/import">Import a save</a><a className="btn" href="#/operator">Enter levels by hand</a></div>
        </Card>
      )}

      <div className="stats">
        <Stat label="Operator Level" value={lvl} icon={<ShapeIcon code="RbRbRbRb:CrCrCrCr" size={40} />} />
        <Stat label="Shapes delivered" value={fmt(grand)} sub={delivered ? `${fmt(delivered)} to goal lines` : undefined} icon={<ShapeIcon code="WyWyWyWy" size={40} />} />
        <Stat label="Day streak" value={`${streak(s)}🔥`} icon={<ShapeIcon code="CrCgCbCy" size={40} />} />
        <Stat label="Badges" value={`${bs.filter(b => b.got).length}/${bs.length}`} icon={<ShapeIcon code="RrcrWrcr:CwcwCwcw" size={40} />} />
      </div>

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

      <div className="grid2">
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
        <Card title="This week's quests" action={<a href="#/quests" className="link">All quests →</a>}>
          <QuestList compact />
        </Card>
      </div>

      <div className="grid2">
        <Card title="Top shapes" action={<a href="#/totals" className="link">All totals →</a>}>
          {totals.length ? (
            <ul className="toplist">
              {totals.slice(0, 6).map(t => (
                <li key={t.code}><Shape code={t.code} size={40} /><code>{t.code}</code><b>{fmt(t.total)}</b></li>
              ))}
            </ul>
          ) : <p className="muted">No shapes counted yet. Import a save or log some shapes.</p>}
        </Card>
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
      </div>

      {snap && (
        <Card title="Recent updates">
          <ul className="history">
            {s.snapshots.slice(-5).reverse().map(x => (
              <li key={x.id}><span className="pill">{x.source === "save" ? "Save" : "Manual"}</span> Operator {operatorLevel(x)} · {fmt(Object.entries(x.lines).reduce((a, [id, l]) => a + lineDelivered(x.scenario, id, l), 0))} delivered <span className="muted">· {ago(x.t)}</span></li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
