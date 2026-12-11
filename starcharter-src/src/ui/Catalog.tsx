// A searchable, filterable, paged grid for the big catalogues (1,000 mutations, 1,000 seeds,
// 880 creatures...). Every cell opens its detail sheet.
import { useMemo, useState, type ReactNode } from "react";
import { RARITIES, rarityColor } from "../gen/collect";
import { Tap } from "./Detail";
import { Ico } from "./icons";
import { Progress, fmt } from "./common";
import { findHint } from "./hints";

export interface CatItem { ref: string; name: string; rarity: number; have: number; sub?: string; art?: ReactNode; secret?: boolean; blurb?: string; color?: string }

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
      <div className="row between wrap gap" style={{ marginBottom: 10 }}>
        <div className="grow" style={{ maxWidth: 420 }}>
          <span className="muted">{fmt(got)} of {fmt(items.length)} {unit} found</span>
          <Progress value={got} max={items.length} />
        </div>
        <div className="row gap-s wrap">
          <input className="input cat-search" placeholder="Search found" value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} />
          <div className="seg">
            {(["all", "have", "missing"] as const).map((o) => <button key={o} className={own === o ? "on" : ""} onClick={() => { setOwn(o); setPage(0); }}>{o === "all" ? "All" : o === "have" ? "Found" : "Missing"}</button>)}
          </div>
        </div>
      </div>
      <div className="tabs-scroll" style={{ marginBottom: 12 }}>
        <div className="seg">
          <button className={rar < 0 ? "on" : ""} onClick={() => { setRar(-1); setPage(0); }}>All</button>
          {rars.map((r) => {
            const n = items.filter((x) => x.rarity === r.id);
            return <button key={r.id} className={rar === r.id ? "on" : ""} onClick={() => { setRar(r.id); setPage(0); }}>{r.name} <small className="muted">{n.filter((x) => x.have).length}/{n.length}</small></button>;
          })}
        </div>
      </div>
      {!shown.length ? <p className="muted">Nothing matches.</p> : (
        <div className="mut-grid">
          {shown.map((x) => {
            const c = x.color ?? rarityColor(x.rarity);
            return (
              <Tap key={x.ref} r={x.ref} className={`mut-card ${x.have ? "" : "unseen"}`} style={{ ["--c" as string]: c }}>
                <span className="mut-ph" style={{ ["--c" as string]: c }}>{x.secret && !x.have ? <span className="cat-q">?</span> : <span className={x.have ? "" : "mut-dim"}>{x.art ?? <Ico i={x.ref} size={artSize} />}</span>}</span>
                <span className="mut-name">{x.have ? x.name : "???"}</span>
                <span className="small"><span style={{ color: rarityColor(x.rarity) }}>{RARITIES[Math.min(6, x.rarity)].name}</span>{x.have ? ` · ${x.sub ?? `found ${fmt(x.have)}×`}` : ""}</span>
                <span className="small muted mut-blurb">{x.have ? x.blurb ?? "" : findHint(x.ref)}</span>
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
