// A searchable, filterable, paged grid for the big catalogues (1,000 mutations, 1,000 seeds,
// 880 creatures...). Every cell opens its detail sheet.
import { useMemo, useState, type ReactNode } from "react";
import { RARITIES, rarityColor } from "../gen/collect";
import { Tap } from "./Detail";
import { Ico } from "./icons";
import { Progress, fmt } from "./common";

export interface CatItem { ref: string; name: string; rarity: number; have: number; sub?: string; art?: ReactNode; secret?: boolean }

export function CatalogGrid({ items, per = 48, unit = "found", artSize = 52 }: { items: CatItem[]; per?: number; unit?: string; artSize?: number }) {
  const [q, setQ] = useState("");
  const [rar, setRar] = useState(-1);
  const [own, setOwn] = useState<"all" | "have" | "missing">("all");
  const [page, setPage] = useState(0);
  const list = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return items.filter((x) => (rar < 0 || x.rarity === rar) && (own === "all" || (own === "have" ? x.have > 0 : x.have === 0)) && (!qq || (x.have > 0 || !x.secret ? x.name.toLowerCase().includes(qq) : false)));
  }, [items, q, rar, own]);
  const got = items.filter((x) => x.have > 0).length;
  const pages = Math.max(1, Math.ceil(list.length / per));
  const pg = Math.min(page, pages - 1);
  const shown = list.slice(pg * per, pg * per + per);
  const rars = RARITIES.filter((r) => items.some((x) => x.rarity === r.id));
  return (
    <div className="catalog">
      <div className="cat-top">
        <div className="cat-count"><b>{fmt(got)}</b><span> / {fmt(items.length)} {unit}</span></div>
        <Progress value={got} max={items.length} />
      </div>
      <div className="cat-filters">
        <input className="input" placeholder="Search" value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} />
        <div className="chips-scroll">
          <button className={`fchip ${rar < 0 ? "on" : ""}`} onClick={() => { setRar(-1); setPage(0); }}>All</button>
          {rars.map((r) => {
            const n = items.filter((x) => x.rarity === r.id);
            return <button key={r.id} className={`fchip ${rar === r.id ? "on" : ""}`} style={{ ["--c" as string]: r.color }} onClick={() => { setRar(r.id); setPage(0); }}>{r.name} <small>{n.filter((x) => x.have).length}/{n.length}</small></button>;
          })}
        </div>
        <div className="chips-scroll">
          {(["all", "have", "missing"] as const).map((o) => <button key={o} className={`fchip ${own === o ? "on" : ""}`} onClick={() => { setOwn(o); setPage(0); }}>{o === "all" ? "Everything" : o === "have" ? "Found" : "Missing"}</button>)}
        </div>
      </div>
      {!shown.length ? <p className="muted">Nothing matches.</p> : (
        <div className="cat-grid">
          {shown.map((x) => {
            const hidden = x.secret && !x.have;
            return (
              <Tap key={x.ref} r={x.ref} className={`cat-cell ${x.have ? "has" : "missing"}`}>
                <span className="cat-art" style={{ ["--c" as string]: rarityColor(x.rarity) }}>{hidden ? <span className="cat-q">?</span> : x.art ?? <Ico i={x.ref} size={artSize} />}</span>
                <span className="cat-name">{hidden ? "???" : x.name}</span>
                <span className="cat-sub" style={{ color: rarityColor(x.rarity) }}>{x.have ? (x.sub ?? `${x.have}×`) : RARITIES[Math.min(6, x.rarity)].name}</span>
              </Tap>
            );
          })}
        </div>
      )}
      {pages > 1 && (
        <div className="pager">
          <button className="btn sm" disabled={pg === 0} onClick={() => setPage(pg - 1)}>Previous</button>
          <span className="muted small">Page {pg + 1} of {pages}</span>
          <button className="btn sm" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
