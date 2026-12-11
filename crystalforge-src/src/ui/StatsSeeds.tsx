// Stats → Seeds: every seed, how many you hold and have grown, and which variants and mutations each has given you.
import { useMemo, useState } from "react";
import { VARIANTS } from "../gen/catalog";
import { MUTATIONS, SEEDS } from "../game/extras-data";
import { FORMS_PER, seedMutChance } from "../game/extras";
import { useGame } from "../game/store";
import { useUI } from "../App";
import { Stat, dateStr, fmt, pct } from "./common";
import { SeedIcon } from "./xcommon";
import { SortSelect } from "./Sorting";

type Sort = "id" | "variants" | "forms" | "grown" | "held";

export function SeedStats() {
  const s = useGame();
  const ui = useUI();
  const [sort, setSort] = useState<Sort>("id");
  const [show, setShow] = useState<"all" | "found" | "missing">("all");
  const rows = useMemo(() => SEEDS.map((sd) => {
    const forms = s.x.sf[sd.id] ?? [];
    let vmask = 0;
    const muts = new Set<number>();
    for (const c of forms) { vmask |= 1 << (c % 8); const m = Math.floor(c / 8) - 1; if (m >= 0) muts.add(m); }
    const counts = s.x.sfc[sd.id] ?? {};
    let grown = 0;
    for (const k in counts) grown += counts[+k];
    const vcount = VARIANTS.map((v) => { let n = 0; for (const k in counts) if (+k % 8 === v.id) n += counts[+k]; return n; });
    return { sd, held: s.x.seeds[sd.id] ?? 0, found: !!s.x.seedFirst[sd.id], first: s.x.seedFirst[sd.id], vmask, vn: VARIANTS.filter((v) => vmask & (1 << v.id)).length, vcount, muts: muts.size, forms: forms.length, grown };
  }), [s.x.harvests.length, s.x.planted, Object.keys(s.x.seeds).length, Object.keys(s.x.seedFirst).length]);
  const list = rows
    .filter((r) => show === "all" || (show === "found" ? r.found : !r.found))
    .sort((a, b) => sort === "variants" ? b.vn - a.vn || b.forms - a.forms : sort === "forms" ? b.forms - a.forms : sort === "grown" ? b.grown - a.grown : sort === "held" ? b.held - a.held : a.sd.id - b.sd.id);
  const found = rows.filter((r) => r.found).length;
  const forms = rows.reduce((a, r) => a + r.forms, 0);
  const allV = rows.filter((r) => r.vn === 8).length;
  return (
    <>
      <div className="stats-row">
        <Stat label="Seed types found" value={`${found} / ${SEEDS.length}`} sub={pct(found, SEEDS.length, 0)} />
        <Stat label="Seeds held" value={fmt(rows.reduce((a, r) => a + r.held, 0))} sub={`${rows.filter((r) => r.held).length} kinds`} />
        <Stat label="Harvested" value={fmt(rows.reduce((a, r) => a + r.grown, 0))} sub={`${fmt(s.x.cracked)} chambers cracked`} />
        <Stat label="Seed forms" value={fmt(forms)} sub={`of ${fmt(SEEDS.length * FORMS_PER)} (variant × mutation)`} />
        <Stat label="All 8 variants" value={`${allV} / ${SEEDS.length}`} sub="seeds with every variant" />
      </div>
      <div className="card">
        <div className="card-head">
          <h3>Every seed</h3>
          <div className="row gap-s wrap">
            <SortSelect value={show} onChange={setShow} options={[["all", "All"], ["found", "Found"], ["missing", "Not found"]]} />
            <SortSelect value={sort} onChange={setSort} options={[["id", "Catalogue order"], ["variants", "Most variants"], ["forms", "Most forms"], ["grown", "Most grown"], ["held", "Most held"]]} />
          </div>
        </div>
        <div className="table-wrap">
          <table className="table seed-table">
            <thead><tr><th>Seed</th><th className="r">Held</th><th className="r">Grown</th><th>Variants</th><th className="r">Mutations</th><th className="r desk-only">Forms</th><th className="r desk-only">Mutation chance</th><th className="r desk-only">First found</th></tr></thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.sd.id} className={`click ${r.found ? "" : "faint"}`} onClick={() => ui.nav("lab", "seeds")}>
                  <td><span className="row gap-s"><SeedIcon seed={r.sd.id} size={18} /><span>{r.sd.name}</span></span></td>
                  <td className="r">{r.held || <span className="faint">0</span>}</td>
                  <td className="r">{fmt(r.grown)}</td>
                  <td>
                    <span className="seed-vars" title={VARIANTS.map((v) => `${v.name}: ${r.vcount[v.id]}`).join("\n")}>
                      {VARIANTS.map((v) => <i key={v.id} className={`vp m${v.id & 3} ${v.id >= 4 ? "sh" : ""} ${r.vmask & (1 << v.id) ? "on" : ""}`} title={`${v.name}: ${r.vcount[v.id]} grown`} />)}
                      <b>{r.vn}/8</b>
                    </span>
                  </td>
                  <td className="r">{r.muts}<span className="faint">/{MUTATIONS.length}</span></td>
                  <td className="r desk-only">{r.forms}<span className="faint">/{FORMS_PER}</span></td>
                  <td className="r desk-only">{Math.round(seedMutChance(s, r.sd, 1) * 100)}%</td>
                  <td className="r desk-only muted">{r.first ? dateStr(r.first) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
