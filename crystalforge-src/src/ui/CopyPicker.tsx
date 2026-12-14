// A modal for picking one copy or mutated specimen from the Inventory. Shared by the Lab and the pet.
import { useMemo, useState } from "react";
import { TIERS, VARIANTS, crystal } from "../gen/catalog";
import { MUTATIONS } from "../game/extras-data";
import { isLocked, isSpecLocked, store, useGame } from "../game/store";
import type { MutSpec } from "../game/types";
import { Empty, Modal, Thumb, TierBadge } from "./common";
import { CardTags } from "./xcommon";
import { SortSelect } from "./Sorting";


export type Pick = { id: number; v: number; spec?: MutSpec };
/** Set before opening the cutting bench (e.g. from a crystal's "Cut into a gem") to start with that crystal on the bench. */
export const cutRequest: { p: Pick | null } = { p: null };
type VF = "all" | "mut" | `${number}`;
const VNAME = (v: number) => (v === 4 ? "Shiny" : VARIANTS[v].name);
export function CopyPicker({ title, onClose, onPick, filter, mutated = true, exclude = [] }: { title: string; onClose: () => void; onPick: (p: Pick) => void; filter?: (id: number, v: number) => boolean; mutated?: boolean; exclude?: number[] }) {
  const s = useGame();
  const [q, setQ] = useState("");
  const [vf, setVf] = useState<VF>("all");
  const [tf, setTf] = useState<number>(-1);
  const [sort, setSort] = useState<"rarity" | "tier" | "variant" | "name" | "count">("rarity");
  const all = useMemo(() => {
    const out: (Pick & { n: number })[] = [];
    if (mutated) for (const sp of [...s.x.mutSpecs].reverse()) if (!exclude.includes(sp[1]) && !isSpecLocked(s, sp)) out.push({ id: sp[1], v: sp[2], spec: sp, n: 1 });
    for (const k in s.inv) {
      const id = +k;
      if (exclude.includes(id)) continue;
      s.inv[k].forEach((n, v) => { if (n > 0 && !isLocked(s, id, v) && (!filter || filter(id, v))) out.push({ id, v, n }); });
    }
    return out;
  }, [store.rev]);
  const vCount = useMemo(() => { const c = new Array(8).fill(0); let m = 0; for (const r of all) { c[r.v] += r.n; if (r.spec) m++; } return { c, m }; }, [all]);
  const tCount = useMemo(() => { const c = new Array(TIERS.length).fill(0); for (const r of all) c[crystal(r.id).tier] += r.n; return c; }, [all]);
  const matched = useMemo(() => {
    const ql = q.trim().toLowerCase();
    const vRank = (v: number) => (v & 3) * 2 + (v >= 4 ? 1 : 0);
    const out = all.filter((r) =>
      (vf === "all" || (vf === "mut" ? !!r.spec : r.v === +vf)) &&
      (tf < 0 || crystal(r.id).tier === tf) &&
      (!ql || crystal(r.id).name.toLowerCase().includes(ql) || (r.spec && MUTATIONS[r.spec[3]].name.toLowerCase().includes(ql))));
    out.sort((a, b) =>
      sort === "name" ? crystal(a.id).name.localeCompare(crystal(b.id).name)
      : sort === "count" ? b.n - a.n
      : sort === "variant" ? vRank(b.v) - vRank(a.v) || crystal(b.id).points - crystal(a.id).points
      : sort === "tier" ? crystal(b.id).tier - crystal(a.id).tier || vRank(b.v) - vRank(a.v)
      : (b.spec ? 1 : 0) - (a.spec ? 1 : 0) || crystal(b.id).points - crystal(a.id).points || vRank(b.v) - vRank(a.v));
    return out;
  }, [all, q, vf, tf, sort]);
  const rows = matched.slice(0, 200);
  return (
    <Modal onClose={onClose} title={title} wide>
      <input className="input" placeholder="Search crystals or mutations" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
      <div className="pick-filters">
        <button className={`chip ${vf === "all" ? "on" : ""}`} onClick={() => setVf("all")}>All</button>
        {VARIANTS.map((v) => vCount.c[v.id] > 0 && <button key={v.id} className={`chip ${vf === String(v.id) ? "on" : ""}`} onClick={() => setVf(String(v.id) as VF)}><i className={`vp m${v.id & 3} ${v.id >= 4 ? "sh" : ""}`} />{VNAME(v.id)} <span className="faint">{vCount.c[v.id]}</span></button>)}
        {mutated && vCount.m > 0 && <button className={`chip ${vf === "mut" ? "on" : ""}`} onClick={() => setVf("mut")}>Mutated <span className="faint">{vCount.m}</span></button>}
      </div>
      <div className="pick-filters">
        <button className={`chip ${tf < 0 ? "on" : ""}`} onClick={() => setTf(-1)}>Any rarity</button>
        {TIERS.map((t) => tCount[t.id] > 0 && <button key={t.id} className={`chip ${tf === t.id ? "on" : ""}`} style={{ ["--c" as string]: t.color }} onClick={() => setTf(t.id)}><i className="tdot" />{t.name} <span className="faint">{tCount[t.id]}</span></button>)}
        <span className="grow" />
        <SortSelect value={sort} onChange={setSort} options={[["rarity", "Rarest first"], ["tier", "Rarity tier"], ["variant", "Best variant"], ["count", "Most copies"], ["name", "Name"]]} />
      </div>
      <div className="small muted" style={{ marginTop: 6 }}>{matched.length > rows.length ? `Showing ${rows.length} of ${matched.length}. Narrow it with the filters or search.` : `${matched.length} to choose from`}</div>
      <div className="pick-grid" style={{ marginTop: 8 }}>
        {rows.map((r, i) => (
          <button key={i} className="pick" onClick={() => onPick(r)}>
            <Thumb id={r.id} variant={r.v} mut={r.spec ? r.spec[3] : -1} salt={r.spec ? r.spec[6] : s.best[r.id]?.[2] ?? 1} size={72} />
            <span className="small pick-name">{crystal(r.id).name}</span>
            <span className="pick-meta"><TierBadge tier={crystal(r.id).tier} />{!r.spec && <span className="small muted">×{r.n}</span>}</span>
            <CardTags id={r.id} v={r.v} mut={r.spec ? r.spec[3] : -1} />
          </button>
        ))}
        {!rows.length && <Empty title="Nothing here" body={all.length ? "Nothing matches these filters." : "Grow some crystals first."} />}
      </div>
    </Modal>
  );
}
