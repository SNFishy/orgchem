import { useMemo, useState } from "react";
import { useStore, setState } from "../store";
import { collection, collectorTitle, RARITIES, ROMAN } from "../collection";
import { ShapeCard } from "../ui/ShapeCard";
import { Card, fmt } from "../ui/common";

type Sort = "new" | "rarity" | "mastery" | "count" | "no";

export function Collection() {
  const s = useStore(x => x);
  const cards = useMemo(() => collection(s), [s]);
  const [rar, setRar] = useState("all");
  const [sort, setSort] = useState<Sort>("rarity");
  const [q, setQ] = useState("");
  const ct = collectorTitle(cards.length);
  const tiers = cards.reduce((a, c) => a + c.mastery.tier, 0);
  const maxed = cards.filter(c => c.mastery.tier === 10).length;
  const ring = cards.length ? Math.min(1, tiers / (cards.length * 10)) : 0;
  const shown = cards
    .filter(c => (rar === "all" || c.rarity.id === rar) && (!q || (c.name + c.code).toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => sort === "new" ? b.firstSeen - a.firstSeen : sort === "rarity" ? RARITIES.indexOf(b.rarity) - RARITIES.indexOf(a.rarity) || b.count - a.count
      : sort === "mastery" ? b.mastery.tier - a.mastery.tier || b.mastery.frac - a.mastery.frac : sort === "count" ? b.count - a.count : a.no - b.no);
  const unseen = new Set(Object.entries(s.collected ?? {}).filter(([, v]) => !v.seen).map(([k]) => k));

  return (
    <div className="page">
      <section className="coll-hero card glow">
        <div className="ring" style={{ ["--p" as string]: ring } as React.CSSProperties}>
          <div><b>{cards.length}</b><span>shapes</span></div>
        </div>
        <div className="grow">
          <div className="eyebrow">Your shape collection</div>
          <h1 className="grad">{ct.title}</h1>
          <p className="muted">Every shape you deliver to the Vortex becomes a card. Keep making it to climb 10 mastery tiers. Rarer shapes need fewer to master.{ct.next ? <> <b className="ink">{ct.next.at - cards.length}</b> more to reach <i>{ct.next.title}</i>.</> : null}</p>
          <div className="stats">
            <div className="stat"><div><div className="stat-v">{tiers}</div><div className="stat-l">Mastery tiers</div></div></div>
            <div className="stat"><div><div className="stat-v">{maxed}</div><div className="stat-l">Fully mastered</div></div></div>
            <div className="stat"><div><div className="stat-v">{fmt(cards.reduce((a, c) => a + c.count, 0))}</div><div className="stat-l">Shapes behind them</div></div></div>
            <div className="stat"><div><div className="stat-v">{unseen.size}</div><div className="stat-l">New cards</div></div></div>
          </div>
        </div>
      </section>

      <div className="rarity-row">
        {RARITIES.map(r => {
          const n = cards.filter(c => c.rarity.id === r.id).length;
          return <button key={r.id} className={`rar-pill ${rar === r.id ? "on" : ""}`} style={{ ["--accent" as string]: r.color } as React.CSSProperties} onClick={() => setRar(rar === r.id ? "all" : r.id)}><i />{r.name}<b>{n}</b></button>;
        })}
      </div>

      {cards.length === 0 ? (
        <Card className="empty-coll">
          <div className="empty-art"><div className="tcard ghost"><div className="tc-inner"><div className="tc-face tc-front"><div className="tc-art"><div className="tc-stars" /><span className="q">?</span></div></div></div></div></div>
          <h2>Your collection is empty</h2>
          <p>Cards appear when shapes go into the Vortex. <a href="#/import">Import a save</a>, set your goal lines on the <a href="#/operator">Operator</a> page, or <a href="#/totals">log shapes</a> you've delivered.</p>
        </Card>
      ) : (
        <>
          <div className="row wrap gap-s center">
            <input className="filter" placeholder="Search cards" value={q} onChange={e => setQ(e.target.value)} />
            <select value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Sort">
              <option value="rarity">Rarest first</option><option value="mastery">Highest mastery</option><option value="count">Most made</option><option value="new">Newest</option><option value="no">Card number</option>
            </select>
            {unseen.size > 0 && <button className="btn" onClick={() => setState(st => ({ ...st, collected: Object.fromEntries(Object.entries(st.collected).map(([k, v]) => [k, { ...v, seen: true }])) }))}>Mark all seen</button>}
            <span className="muted small">Tap a card to flip it.</span>
          </div>
          <div className="card-grid">
            {shown.map(c => <ShapeCard key={c.code} c={c} isNew={unseen.has(c.code)} onSeen={() => unseen.has(c.code) && setState(st => ({ ...st, collected: { ...st.collected, [c.code]: { ...st.collected[c.code], seen: true } } }))} />)}
          </div>
          <Card title="Mastery tiers">
            <div className="table-wrap"><table className="mini"><tbody>
              <tr><td>Tier</td>{ROMAN.map(r => <td key={r}>{r}</td>)}</tr>
              {RARITIES.map(r => <tr key={r.id}><td style={{ color: r.color }}>{r.name}</td>{[1, 100, 1e3, 5e3, 25e3, 1e5, 5e5, 1e6, 1e7, 1e8].map((n, i) => <td key={i}>{fmt(i === 0 ? 1 : Math.max(2, Math.round(n / r.div)))}</td>)}</tr>)}
            </tbody></table></div>
          </Card>
        </>
      )}
    </div>
  );
}
