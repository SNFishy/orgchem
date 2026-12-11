// A searchable, filterable, paged grid for the big catalogues (1,000 mutations, 1,000 seeds,
// 880 creatures...). Every cell opens its detail sheet.
import { Fragment, useMemo, useState, type ReactNode } from "react";
import { RARITIES, rarityColor } from "../gen/collect";
import { Tap } from "./Detail";
import { Glyph, Ico } from "./icons";
import { useGame } from "../game/store";
import { togglePin } from "../game/collect";
import { Progress, fmt } from "./common";
import { findHint } from "./hints";

export interface CatItem { ref: string; name: string; rarity: number; have: number; sub?: string; art?: ReactNode; secret?: boolean; blurb?: string; color?: string; group?: string; progress?: number }

type Sort = "default" | "rare" | "common" | "az" | "most" | "complete";
type Size = "s" | "m" | "l";
interface Prefs { sort: Sort; grouped: boolean; size: Size; near: boolean; pinned: boolean }
const DEF: Prefs = { sort: "default", grouped: false, size: "m", near: false, pinned: false };
function usePrefs(key: string): [Prefs, (p: Partial<Prefs>) => void] {
  const k = `sc.cat.${key}`;
  const [p, setP] = useState<Prefs>(() => { try { return { ...DEF, ...JSON.parse(localStorage.getItem(k) ?? "{}") }; } catch { return DEF; } });
  return [p, (x) => setP((o) => { const n = { ...o, ...x }; try { localStorage.setItem(k, JSON.stringify(n)); } catch { /* private mode */ } return n; })];
}
const SORTS: { id: Sort; label: string }[] = [
  { id: "default", label: "Catalogue order" }, { id: "rare", label: "Rarest first" }, { id: "common", label: "Commonest first" },
  { id: "az", label: "A to Z (found first)" }, { id: "most", label: "Most found" }, { id: "complete", label: "Closest to complete" },
];

/** Searchable, sortable, groupable, paged grid with pins. Sort, grouping and card size are remembered per list. */
export function CatalogGrid({ items, per = 48, unit = "found", artSize = 52 }: { items: CatItem[]; per?: number; unit?: string; artSize?: number }) {
  const s = useGame();
  const pins = s.col.pins ?? [];
  const [pf, setPf] = usePrefs(unit);
  const [q, setQ] = useState("");
  const [rar, setRar] = useState(-1);
  const [own, setOwn] = useState<"all" | "have" | "missing">("all");
  const [page, setPage] = useState(0);
  const hasGroups = items.some((x) => x.group);
  const hasProg = items.some((x) => x.progress !== undefined);
  const list = useMemo(() => {
    const qq = q.trim().toLowerCase();
    const pin = new Set(pins);
    const out = items.filter((x) => (rar < 0 || x.rarity === rar) && (own === "all" || (own === "have" ? x.have > 0 : x.have === 0))
      && (!qq || (x.have > 0 || !x.secret ? x.name.toLowerCase().includes(qq) : false))
      && (!pf.near || ((x.progress ?? 0) >= 0.5 && (x.progress ?? 0) < 1))
      && (!pf.pinned || pin.has(x.ref)));
    const idx = new Map(items.map((x, i) => [x.ref, i]));
    const cmp: Record<Sort, (a: CatItem, b: CatItem) => number> = {
      default: () => 0,
      rare: (a, b) => b.rarity - a.rarity,
      common: (a, b) => a.rarity - b.rarity,
      az: (a, b) => (b.have > 0 ? 1 : 0) - (a.have > 0 ? 1 : 0) || (a.have ? a.name.localeCompare(b.name) : 0),
      most: (a, b) => b.have - a.have,
      complete: (a, b) => (b.progress ?? (b.have ? 1 : 0)) - (a.progress ?? (a.have ? 1 : 0)),
    };
    return out.sort((a, b) =>
      (pin.has(b.ref) ? 1 : 0) - (pin.has(a.ref) ? 1 : 0)
      || (pf.grouped && hasGroups ? (a.group ?? "").localeCompare(b.group ?? "") : 0)
      || cmp[pf.sort](a, b)
      || idx.get(a.ref)! - idx.get(b.ref)!);
  }, [items, q, rar, own, pf.sort, pf.grouped, pf.near, pf.pinned, pins.length]);
  const got = items.filter((x) => x.have > 0).length;
  const pages = Math.max(1, Math.ceil(list.length / per));
  const pg = Math.min(page, pages - 1);
  const shown = list.slice(pg * per, pg * per + per);
  const rars = RARITIES.filter((r) => items.some((x) => x.rarity === r.id));
  const gCount = useMemo(() => {
    const m = new Map<string, [number, number]>();
    for (const x of items) { const g = x.group ?? ""; const c = m.get(g) ?? [0, 0]; c[1]++; if (x.have) c[0]++; m.set(g, c); }
    return m;
  }, [items]);
  const pinSet = new Set(pins);
  const reset = () => setPage(0);
  return (
    <div className="catalog">
      <div className="row between wrap gap" style={{ marginBottom: 10 }}>
        <div className="grow" style={{ maxWidth: 420 }}>
          <span className="muted">{fmt(got)} of {fmt(items.length)} {unit} found</span>
          <Progress value={got} max={items.length} />
        </div>
        <div className="row gap-s wrap">
          <input className="input cat-search" placeholder="Search found" value={q} onChange={(e) => { setQ(e.target.value); reset(); }} />
          <div className="seg">
            {(["all", "have", "missing"] as const).map((o) => <button key={o} className={own === o ? "on" : ""} onClick={() => { setOwn(o); reset(); }}>{o === "all" ? "All" : o === "have" ? "Found" : "Missing"}</button>)}
          </div>
        </div>
      </div>
      <div className="cat-tools">
        <label className="cat-sort"><Glyph name="layers" size={14} />
          <select className="input" value={pf.sort} onChange={(e) => { setPf({ sort: e.target.value as Sort }); reset(); }}>
            {SORTS.filter((x) => x.id !== "complete" || hasProg).map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </label>
        {hasGroups && <button className={`fchip ${pf.grouped ? "on" : ""}`} onClick={() => { setPf({ grouped: !pf.grouped }); reset(); }}><Glyph name="grid" size={12} /> Group by family</button>}
        {hasProg && <button className={`fchip ${pf.near ? "on" : ""}`} onClick={() => { setPf({ near: !pf.near }); reset(); }}><Glyph name="target" size={12} /> Nearly complete</button>}
        <button className={`fchip ${pf.pinned ? "on" : ""}`} onClick={() => { setPf({ pinned: !pf.pinned }); reset(); }}><Glyph name="pin" size={12} /> Pinned {pins.length ? `· ${items.filter((x) => pinSet.has(x.ref)).length}` : ""}</button>
        <span className="grow" />
        <div className="seg size-seg" title="Card size">
          {(["s", "m", "l"] as const).map((z) => <button key={z} className={pf.size === z ? "on" : ""} onClick={() => setPf({ size: z })}>{z.toUpperCase()}</button>)}
        </div>
      </div>
      <div className="tabs-scroll" style={{ marginBottom: 12 }}>
        <div className="seg">
          <button className={rar < 0 ? "on" : ""} onClick={() => { setRar(-1); reset(); }}>All</button>
          {rars.map((r) => {
            const n = items.filter((x) => x.rarity === r.id);
            return <button key={r.id} className={rar === r.id ? "on" : ""} onClick={() => { setRar(r.id); reset(); }}>{r.name} <small className="muted">{n.filter((x) => x.have).length}/{n.length}</small></button>;
          })}
        </div>
      </div>
      {!shown.length ? <p className="muted">{pf.pinned ? "Nothing pinned here yet. Tap the pin on any card." : pf.near ? "Nothing is past halfway yet." : "Nothing matches."}</p> : (
        <div className={`mut-grid size-${pf.size}`}>
          {shown.map((x, i) => {
            const c = x.color ?? rarityColor(x.rarity);
            const pinned = pinSet.has(x.ref);
            const g = x.group ?? "";
            const head = pf.grouped && hasGroups && !pinned && (i === 0 || pinSet.has(shown[i - 1].ref) || (shown[i - 1].group ?? "") !== g);
            const pinHead = pinned && (i === 0 || !pinSet.has(shown[i - 1].ref));
            const cnt = gCount.get(g) ?? [0, 0];
            const sz = pf.size === "s" ? Math.round(artSize * 0.6) : pf.size === "l" ? Math.round(artSize * 1.45) : artSize;
            return (
              <Fragment key={x.ref}>
                {pinHead && <div className="cat-group"><Glyph name="pin" size={12} /> Pinned</div>}
                {head && <div className="cat-group">{g || "Other"} <small className="muted">{cnt[0]}/{cnt[1]}</small></div>}
                <Tap r={x.ref} className={`mut-card ${x.have ? "" : "unseen"} ${pinned ? "pinned" : ""}`} style={{ ["--c" as string]: c }}>
                  <span role="button" tabIndex={0} className={`cat-pin ${pinned ? "on" : ""}`} title={pinned ? "Unpin" : "Pin to the top"} onClick={(e) => { e.stopPropagation(); togglePin(x.ref); }}><Glyph name="pin" size={12} /></span>
                  <span className="mut-ph" style={{ ["--c" as string]: c }}>{x.secret && !x.have ? <span className="cat-q">?</span> : <span className={x.have ? "" : "mut-dim"}>{x.art ?? <Ico i={x.ref} size={sz} />}</span>}</span>
                  <span className="mut-name">{x.have ? x.name : "???"}</span>
                  <span className="small"><span style={{ color: rarityColor(x.rarity) }}>{RARITIES[Math.min(6, x.rarity)].name}</span>{x.have ? ` · ${x.sub ?? `found ${fmt(x.have)}×`}` : ""}</span>
                  {x.progress !== undefined && x.have > 0 && <span className="cat-prog"><i style={{ width: `${Math.min(1, x.progress) * 100}%` }} /></span>}
                  {pf.size !== "s" && <span className="small muted mut-blurb">{x.have ? x.blurb ?? "" : findHint(x.ref)}</span>}
                </Tap>
              </Fragment>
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
