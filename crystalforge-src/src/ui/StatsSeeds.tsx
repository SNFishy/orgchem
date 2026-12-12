// Stats → Seeds: every seed, how many you hold and have grown, and which variants and mutations each has given you.
import { useMemo, useState } from "react";
import { TIERS, VARIANTS } from "../gen/catalog";
import { MUTATIONS, SEEDS } from "../game/extras-data";
import { FORMS_PER, mutSeedCount, seedMutChance, seedsHeld, seedsOwned, specialSeeds, varSeedCount } from "../game/extras";
import { useGame } from "../game/store";
import { dateStr, fmt } from "./common";
import { SeedIcon } from "./xcommon";
import { MutIcon } from "./icons";
import { SortSelect } from "./Sorting";
import { SeedPage } from "./Lab";

type Sort = "id" | "variants" | "forms" | "grown" | "held";

export function SeedStats() {
  const s = useGame();
  const [sort, setSort] = useState<Sort>("id");
  const [show, setShow] = useState<"all" | "found" | "missing">("all");
  const [openSeed, setOpenSeed] = useState<number | null>(null);
  const rows = useMemo(() => SEEDS.map((sd) => {
    const forms = s.x.sf[sd.id] ?? [];
    let vmask = 0;
    const muts = new Set<number>();
    for (const c of forms) { vmask |= 1 << (c % 8); const m = Math.floor(c / 8) - 1; if (m >= 0) muts.add(m); }
    const counts = s.x.sfc[sd.id] ?? {};
    let grown = 0;
    for (const k in counts) grown += counts[+k];
    const vcount = VARIANTS.map((v) => { let n = 0; for (const k in counts) if (+k % 8 === v.id) n += counts[+k]; return n; });
    return { sd, held: seedsHeld(s, sd.id), special: specialSeeds(s, sd.id), found: !!s.x.seedFirst[sd.id], first: s.x.seedFirst[sd.id], vmask, vn: VARIANTS.filter((v) => vmask & (1 << v.id)).length, vcount, muts: muts.size, forms: forms.length, grown };
  }), [s.x.harvests.length, s.x.harvests[s.x.harvests.length - 1]?.[0], s.x.planted, seedsOwned(s), mutSeedCount(s), varSeedCount(s), Object.keys(s.x.seeds).length, Object.keys(s.x.seedFirst).length]);
  const list = rows
    .filter((r) => show === "all" || (show === "found" ? r.found : !r.found))
    .sort((a, b) => sort === "variants" ? b.vn - a.vn || b.forms - a.forms : sort === "forms" ? b.forms - a.forms : sort === "grown" ? b.grown - a.grown : sort === "held" ? b.held - a.held : a.sd.id - b.sd.id);
  const found = rows.filter((r) => r.found).length;
  const forms = rows.reduce((a, r) => a + r.forms, 0);
  const allV = rows.filter((r) => r.vn === 8).length;
  const harvested = rows.reduce((a, r) => a + r.grown, 0);
  const held = rows.reduce((a, r) => a + r.held, 0);
  return (
    <>
      <div className="sd-hero">
        <div className="sd-ring" style={{ ["--p" as string]: `${(found / SEEDS.length) * 360}deg` }}>
          <div><b>{found}</b><span>of {SEEDS.length}</span></div>
        </div>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ margin: 0 }}>Seed collection</div>
          <h2 style={{ margin: "2px 0 10px" }}>{found} seed types found</h2>
          <div className="sd-hero-stats">
            <span><b>{fmt(held)}</b> held</span>
            {mutSeedCount(s) > 0 && <span><b>{fmt(mutSeedCount(s))}</b> mutated seeds held</span>}
            {varSeedCount(s) > 0 && <span><b>{fmt(varSeedCount(s))}</b> variant seeds held</span>}
            <span><b>{fmt(harvested)}</b> harvested</span>
            <span><b>{fmt(forms)}</b> / {fmt(SEEDS.length * FORMS_PER)} forms</span>
            <span><b>{allV}</b> with all 8 variants</span>
            <span><b>{fmt(s.x.cracked)}</b> chambers cracked</span>
          </div>
        </div>
      </div>
      <div className="row between wrap gap-s" style={{ margin: "18px 0 10px" }}>
        <h3 style={{ margin: 0 }}>Every seed</h3>
        <div className="row gap-s wrap">
          <SortSelect value={show} onChange={setShow} options={[["all", "All"], ["found", "Found"], ["missing", "Not found"]]} />
          <SortSelect value={sort} onChange={setSort} options={[["id", "Catalogue order"], ["variants", "Most variants"], ["forms", "Most forms"], ["grown", "Most grown"], ["held", "Most held"]]} />
        </div>
      </div>
      <div className="sd-grid">
        {list.map((r) => (
          <button key={r.sd.id} className={`sd-card ${r.found ? "" : "locked"} ${r.vn === 8 ? "full" : ""}`} style={{ ["--c" as string]: r.sd.color }} onClick={() => setOpenSeed(r.sd.id)}>
            <div className="sd-top">
              <span className="sd-icon"><SeedIcon seed={r.sd.id} size={30} /></span>
              <span className="grow" style={{ minWidth: 0 }}>
                <b className="sd-name">{r.found ? r.sd.name : "Undiscovered seed"}</b>
                <span className="sd-sub"><i style={{ background: TIERS[Math.min(5, r.sd.tier)].color }} />{TIERS[Math.min(5, r.sd.tier)].name} · {Math.round(seedMutChance(s, r.sd, 1) * 100)}% mutation</span>
              </span>
              {r.held > 0 && (() => { const sp = r.special.reduce((a, x) => a + x.n, 0); return <span className="sd-held" title={sp ? `${r.held} held, ${sp} of them special (variant or mutated)` : "Seeds you hold"}>×{fmt(r.held)}{sp ? <small> ({fmt(sp)} special)</small> : null}</span>; })()}
            </div>
            <div className="sd-vars">
              {VARIANTS.map((v) => (
                <span key={v.id} className={`sd-var ${r.vmask & (1 << v.id) ? "on" : ""}`} title={`${v.name}: ${r.vcount[v.id]} grown`}>
                  <i className={`vp m${v.id & 3} ${v.id >= 4 ? "sh" : ""}`} />
                </span>
              ))}
              <b className="sd-vn">{r.vn}/8</b>
            </div>
            {r.special.length > 0 && (
              <div className="sd-mseeds" title="Special seeds in your bag: each always grows its variant or mutation. Open the card for the full list.">
                <span className="sd-ms-label small muted">In bag</span>
                {r.special.slice(0, 12).map((f) => (
                  <span key={`${f.mut}:${f.v}`} className="sd-mseed" style={{ ["--m" as string]: f.mut >= 0 ? MUTATIONS[f.mut].color : "#ffd35a" }} title={`${f.v ? VARIANTS[f.v].name + " " : ""}${f.mut >= 0 ? MUTATIONS[f.mut].name : ""} seed ×${f.n}`.trim()}>
                    {f.v ? <i className={`vp m${f.v & 3} ${f.v >= 4 ? "sh" : ""}`} /> : null}
                    {f.mut >= 0 ? <MutIcon mut={f.mut} size={11} /> : null}
                    {f.n > 1 ? <b>{f.n}</b> : null}
                  </span>
                ))}
                {r.special.length > 12 && <span className="small faint">+{r.special.length - 12}</span>}
              </div>
            )}
            <div className="sd-meter"><span style={{ width: `${Math.max(r.forms ? 1.5 : 0, (r.forms / FORMS_PER) * 100)}%` }} /></div>
            <div className="sd-foot">
              <span><b>{r.grown}</b> grown</span>
              <span><b>{r.muts}</b>/{MUTATIONS.length} mutations</span>
              <span><b>{r.forms}</b>/{FORMS_PER} forms</span>
            </div>
            {r.first && <span className="sd-date">since {dateStr(r.first)}</span>}
          </button>
        ))}
      </div>
      {openSeed !== null && <SeedPage id={openSeed} onClose={() => setOpenSeed(null)} />}
    </>
  );
}
