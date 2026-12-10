import { useMemo, useState } from "react";
import { useStore, setState } from "../store";
import { collection, collectorTitle, RARITIES, masteryTiers, Card as CardT } from "../collection";
import { ShapeCard, CardDetail } from "../ui/ShapeCard";
import { fmt } from "../ui/common";

type Sort = "rarity" | "new" | "mastery" | "count";

export function Collection() {
  const s = useStore(x => x);
  const cards = useMemo(() => collection(s), [s]);
  const [rar, setRar] = useState("all");
  const [sort, setSort] = useState<Sort>("rarity");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const ct = collectorTitle(cards.length);
  const tiers = cards.reduce((a, c) => a + c.mastery.tier, 0);
  const unseen = new Set(Object.entries(s.collected ?? {}).filter(([, v]) => !v.seen).map(([k]) => k));
  const shown = cards
    .filter(c => (rar === "all" || c.rarity.id === rar) && (!q || (c.name + " " + c.code).toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => sort === "new" ? b.firstSeen - a.firstSeen : sort === "mastery" ? b.mastery.tier - a.mastery.tier || b.mastery.frac - a.mastery.frac
      : sort === "count" ? b.count - a.count : RARITIES.indexOf(b.rarity) - RARITIES.indexOf(a.rarity) || b.mastery.tier - a.mastery.tier || b.count - a.count);
  const groups: [string, CardT[]][] = sort === "rarity" && rar === "all"
    ? [...RARITIES].reverse().map(r => [r.id, shown.filter(c => c.rarity.id === r.id)] as [string, CardT[]]).filter(([, l]) => l.length)
    : [["all", shown]];
  const idx = open ? shown.findIndex(c => c.code === open) : -1;
  const openCard = (c: CardT) => {
    setOpen(c.code);
    if (unseen.has(c.code)) setState(st => ({ ...st, collected: { ...st.collected, [c.code]: { ...st.collected[c.code], seen: true } } }));
  };

  if (!cards.length) return (
    <div className="page">
      <div className="coll-empty">
        <div className="ce-stack"><span /><span /><span /></div>
        <h1>Your collection is empty</h1>
        <p className="muted">Every shape you deliver to the Vortex becomes a card here. Load your save and your cards appear straight away.</p>
        <a className="btn primary" href="#/import">Load your save</a>
      </div>
    </div>
  );

  return (
    <div className="page">
      <section className="coll-head">
        <div>
          <div className="eyebrow">Collection · {ct.title}</div>
          <h1>{cards.length} card{cards.length === 1 ? "" : "s"}</h1>
          <p className="muted">{tiers} mastery tiers earned{ct.next ? ` · ${ct.next.at - cards.length} more cards to ${ct.next.title}` : ""}</p>
        </div>
        <div className="rar-meter" aria-label="Cards by rarity">
          {RARITIES.map(r => {
            const n = cards.filter(c => c.rarity.id === r.id).length;
            return (
              <button key={r.id} className={`rm ${rar === r.id ? "on" : ""} ${n ? "" : "zero"}`} style={{ ["--accent" as string]: r.color } as React.CSSProperties} onClick={() => setRar(rar === r.id ? "all" : r.id)}>
                <b>{n}</b><span>{r.name}</span><i style={{ width: `${cards.length ? (100 * n) / cards.length : 0}%` }} />
              </button>
            );
          })}
        </div>
      </section>

      <div className="coll-tools">
        <input className="grow" placeholder="Search your cards" value={q} onChange={e => setQ(e.target.value)} />
        <div className="seg small">
          {([["rarity", "Rarity"], ["new", "Newest"], ["mastery", "Mastery"], ["count", "Most made"]] as const).map(([k, l]) => <button key={k} className={sort === k ? "on" : ""} onClick={() => setSort(k)}>{l}</button>)}
        </div>
        {unseen.size > 0 && <button className="btn" onClick={() => setState(st => ({ ...st, collected: Object.fromEntries(Object.entries(st.collected).map(([k, v]) => [k, { ...v, seen: true }])) }))}>Mark {unseen.size} seen</button>}
      </div>

      {groups.map(([id, list]) => {
        const r = RARITIES.find(x => x.id === id);
        return (
          <section key={id} className="coll-group">
            {r && <div className="cg-h" style={{ ["--accent" as string]: r.color } as React.CSSProperties}><i /><h2>{r.name}</h2><span className="muted">{list.length} · tiers at {masteryTiers(r).slice(1, 4).map(fmt).join(", ")}…</span></div>}
            <div className="scard-grid">{list.map(c => <ShapeCard key={c.code} c={c} isNew={unseen.has(c.code)} onOpen={() => openCard(c)} />)}</div>
          </section>
        );
      })}
      {shown.length === 0 && <p className="empty">No cards match.</p>}
      {idx >= 0 && <CardDetail c={shown[idx]} onClose={() => setOpen(null)} onPrev={idx > 0 ? () => openCard(shown[idx - 1]) : undefined} onNext={idx < shown.length - 1 ? () => openCard(shown[idx + 1]) : undefined} />}
    </div>
  );
}
