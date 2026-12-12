// Small shared pieces for the newer screens.
import { MUTATIONS, CUTS, GRADES } from "../game/extras-data";
import { HabitIcon, MutIcon, SeedGlyph } from "./icons";
import { HABITS, MINERALS, TINTS, VARIANTS, crystal, crystalId } from "../gen/catalog";
import { MASTERY, SHAPE_SIZE, tierOf, toNext } from "../game/museum";
import { TierGem } from "./Collection";
import { RARITY_BANDS, crystalBaseOdds, mutationBaseOdds, oneIn, rarityBand, useGame } from "../game/store";
import { TierBadge, VariantTag } from "./common";
import { useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** A special seed's form: its variant and/or mutation, and how many you hold. */
export function SeedFormTag({ v, mut, n }: { v: number; mut: number; n?: number }) {
  return <span className="row gap-s small nowrap seed-form">{v ? <VariantTag v={v} /> : null}{mut >= 0 ? <MutTag mut={mut} /> : null}{n && n > 1 ? <span className="muted">×{n}</span> : null}</span>;
}
export function MutTag({ mut }: { mut: number }) {
  if (mut < 0) return null;
  const m = MUTATIONS[mut];
  return <span className="mut-tag" style={{ ["--c" as string]: m.color }} title={m.blurb}><MutIcon mut={m.id} size={11} /> {m.name}</span>;
}
export function SeedIcon({ seed, size = 28 }: { seed: number; size?: number }) {
  return <SeedGlyph seed={seed} size={size} />;
}
export function GemLabel({ cut, grade }: { cut: number; grade: number }) {
  return <span className="small muted">{CUTS[cut].name} cut · {GRADES[grade]}</span>;
}
export function Bar({ value, max, color }: { value: number; max: number; color?: string }) {
  return (
    <div className="progress" style={color ? { ["--c" as string]: color } : undefined}>
      <span style={{ width: `${Math.max(0, Math.min(100, (value / Math.max(1e-9, max)) * 100))}%` }} />
    </div>
  );
}

/** The tags under a crystal card's name: its colour, its variant (Silver, Gold, Rainbow, Shiny) and its mutation. */
export function CardTags({ id, v = 0, mut = -1, children }: { id: number; v?: number; mut?: number; children?: ReactNode }) {
  const t = crystal(id).tint;
  return (
    <span className="cc-tags">
      <span className="ctag" style={{ ["--c" as string]: t.hex }} title="Colour"><i />{t.name}</span>
      <VariantTag v={v} />
      <MutTag mut={mut} />
      {children}
    </span>
  );
}

/** "1 in 13.7k" with a short name for how rare that is. */
export const fmtOneIn = (n: number) =>
  !isFinite(n) ? "∞" : n >= 1e12 ? `${(n / 1e12).toFixed(1)}T` : n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${(n / 1e3).toFixed(1)}k` : n.toLocaleString();
export function RarityPill({ id, v = 0, mut = -1, n }: { id: number; v?: number; mut?: number; n?: number }) {
  const x = n ?? oneIn(id, v, mut);
  const b = RARITY_BANDS[rarityBand(x)];
  return (
    <span className="rpill" style={{ ["--c" as string]: b.color }} title={`About 1 in ${isFinite(x) ? x.toLocaleString() : "∞"} crystals grown from its recipe, at standard odds`}>
      <b>{b.name}</b><span>1 in {fmtOneIn(x)}</span>
    </span>
  );
}
/** The sum behind a "1 in N": crystal × variant × mutation. */
export function rarityBreakdown(id: number, v = 0, mut = -1): string {
  const parts = [`crystal 1 in ${fmtOneIn(Math.round(1 / crystalBaseOdds(id)))}`];
  if (v) parts.push(`${VARIANTS[v].name} 1 in ${fmtOneIn(VARIANTS[v].odds)}`);
  if (mut >= 0) parts.push(`${MUTATIONS[mut].name} 1 in ${fmtOneIn(Math.round(1 / mutationBaseOdds(mut)))}`);
  return parts.length > 1 ? `${parts.join(" × ")} = 1 in ${fmtOneIn(oneIn(id, v, mut))}` : parts[0];
}

/** Hovering a colour-grid cell (any element with data-cid) shows a card of every variant and mutation you own of it. */
export function CellHover({ children }: { mid?: number; view?: number; children: ReactNode }) {
  const [hit, setHit] = useState<{ cid: number; shape?: string; x: number; y: number; below: boolean } | null>(null);
  const pick = (el: EventTarget | null) => {
    const c = (el as HTMLElement | null)?.closest?.("[data-cid],[data-shape]") as HTMLElement | null;
    if (!c) return setHit(null);
    const r = c.getBoundingClientRect();
    const below = r.top < 300;
    const shape = c.dataset.shape;
    setHit({ cid: shape ? -1 : Number(c.dataset.cid), shape, x: Math.min(Math.max(150, r.left + r.width / 2), innerWidth - 150), y: below ? r.bottom + 8 : r.top - 8, below });
  };
  return (
    <div onMouseOver={(e) => pick(e.target)} onMouseLeave={() => setHit(null)} onFocus={(e) => pick(e.target)} onBlur={() => setHit(null)}>
      {children}
      {hit && createPortal(hit.shape
        ? <ShapeCard mid={Number(hit.shape.split(":")[0])} h={Number(hit.shape.split(":")[1])} style={{ left: hit.x, top: hit.y, transform: `translate(-50%, ${hit.below ? "0" : "-100%"})` }} />
        : <CellCard cid={hit.cid} style={{ left: hit.x, top: hit.y, transform: `translate(-50%, ${hit.below ? "0" : "-100%"})` }} />, document.querySelector(".app") ?? document.body)}
    </div>
  );
}
function CellCard({ cid, style }: { cid: number; style: CSSProperties }) {
  const s = useGame();
  const c = crystal(cid);
  const mask = s.own[cid] ?? 0;
  const inv = s.inv[cid] ?? [];
  const muts = new Map<number, number[]>();
  for (const code of s.x.mf[cid] ?? []) { const m = Math.floor(code / 8); muts.set(m, [...(muts.get(m) ?? []), code % 8]); }
  const found = (s.x.fc[cid] ?? []).reduce((a: number, b: number) => a + b, 0);
  return (
    <div className="cellcard" style={style} role="tooltip">
      <div className="row gap-s"><i className="swatch" style={{ background: c.tint.hex }} /><b className="grow">{c.name}</b></div>
      <div className="row gap-s wrap" style={{ margin: "5px 0 8px" }}>
        <TierBadge tier={c.tier} />
        <RarityPill id={cid} />
        <span className="small muted">{mask ? `found ${fmtN(found)}×` : "not found yet"}</span>
      </div>
      <div className="cc-vars">
        {VARIANTS.map((v) => {
          const on = !!(mask & (1 << v.id));
          return (
            <span key={v.id} className={`cc-var ${on ? "on" : ""}`} style={{ ["--c" as string]: v.color }}>
              <i className={`vp m${v.id & 3} ${v.id >= 4 ? "sh" : ""}`} />
              <span className="grow">{v.name}</span>
              <span className="num">{on ? (inv[v.id] ? `×${inv[v.id]}` : "✓") : <span className="faint">1 in {fmtOneIn(oneIn(cid, v.id))}</span>}</span>
            </span>
          );
        })}
      </div>
      {muts.size > 0 && (
        <div className="cc-muts">
          <div className="label" style={{ margin: "8px 0 4px" }}>Mutations owned</div>
          {[...muts.entries()].slice(0, 8).map(([m, vs]) => (
            <span key={m} className="cc-mut" style={{ ["--c" as string]: MUTATIONS[m].color }}>
              <MutIcon mut={m} size={12} /><b>{MUTATIONS[m].name}</b>
              <span className="faint small">{[...new Set(vs)].map((v) => VARIANTS[v].name).join(", ")}</span>
            </span>
          ))}
          {muts.size > 8 && <span className="faint small">and {muts.size - 8} more</span>}
        </div>
      )}
    </div>
  );
}
const fmtN = (n: number) => n.toLocaleString();

/** Hover card for one shape of one mineral (data-shape="mineral:shape"): colours found, mastery, and every variant and mutation held. */
function ShapeCard({ mid, h, style }: { mid: number; h: number; style: CSSProperties }) {
  const s = useGame();
  const hab = HABITS[h];
  let found = 0, grown = 0;
  const vHave = new Array(8).fill(0);
  const muts = new Map<number, number>();
  let best: number | null = null, bestN = 0;
  for (let t = 0; t < TINTS.length; t++) {
    const cid = crystalId(mid, h, t);
    const mk = s.own[cid] ?? 0;
    if (mk) {
      found++;
      for (let v = 0; v < 8; v++) if (mk & (1 << v)) {
        vHave[v]++;
        const n = oneIn(cid, v);
        if (n > bestN) { bestN = n; best = cid * 8 + v; }
      }
    }
    grown += (s.x.fc[cid] ?? []).reduce((a: number, b: number) => a + b, 0);
    // a mutation track counts each colour once, whatever variant it came in
    const seen = new Set<number>();
    for (const code of s.x.mf[cid] ?? []) seen.add(Math.floor(code / 8));
    for (const m of seen) muts.set(m, (muts.get(m) ?? 0) + 1);
  }
  const nx = toNext(found, SHAPE_SIZE);
  const tier = nx.tier >= 0 ? MASTERY[nx.tier] : null;
  return (
    <div className="cellcard" style={style} role="tooltip">
      <div className="row gap-s"><HabitIcon habit={h} size={16} /><b className="grow">{hab.name}</b><span className="small" style={{ color: tier?.color ?? "var(--faint)" }}>{tier ? tier.name : "No tier yet"}</span></div>
      <div className="small muted" style={{ margin: "4px 0 6px" }}>{MINERALS[mid].name} · {found} / {TINTS.length} colours · grown {fmtN(grown)}×</div>
      <div className="meter-b" style={{ marginBottom: 6 }}><span style={{ width: `${(found / TINTS.length) * 100}%`, background: tier?.color ?? "var(--accent)" }} /></div>
      <div className="small" style={{ marginBottom: 6 }}>
        {tier ? <><b style={{ color: tier.color }}>{tier.name}</b> because {found} of {TINTS.length} colours are found in <i>any</i> variant.</> : "No colours found yet."}
        {nx.next !== null && <> Next: <b style={{ color: MASTERY[nx.next].color }}>{MASTERY[nx.next].name}</b> at {nx.to} ({nx.need} to go).</>}
      </div>
      <div className="label" style={{ margin: "6px 0 4px" }}>Variant tracks · each needs all {TINTS.length} for Prismatic</div>
      <div className="cc-vars">
        {VARIANTS.map((v) => (
          <span key={v.id} className={`cc-var ${vHave[v.id] ? "on" : ""}`}>
            <TierGem tier={tierOf(vHave[v.id], SHAPE_SIZE)} size={11} />
            <i className={`vp m${v.id & 3} ${v.id >= 4 ? "sh" : ""}`} />
            <span className="grow">{v.name}</span>
            <span className="num">{vHave[v.id] ? `${vHave[v.id]} / ${TINTS.length}` : <span className="faint">none</span>}</span>
          </span>
        ))}
      </div>
      {muts.size > 0 && (
        <div className="cc-muts">
          <div className="label" style={{ margin: "8px 0 4px" }}>Mutation tracks · colours with each, out of {TINTS.length}</div>
          {[...muts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([m, n]) => (
            <span key={m} className="cc-mut" style={{ ["--c" as string]: MUTATIONS[m].color }}><TierGem tier={tierOf(n, SHAPE_SIZE)} size={11} /><MutIcon mut={m} size={12} /><b>{MUTATIONS[m].name}</b><span className="faint small">{n} / {TINTS.length}</span></span>
          ))}
          {muts.size > 8 && <span className="faint small">and {muts.size - 8} more</span>}
        </div>
      )}
      {best !== null && <div className="small muted" style={{ marginTop: 8 }}>Rarest: {VARIANTS[best % 8].id ? `${VARIANTS[best % 8].name} ` : ""}{crystal(Math.floor(best / 8)).name} <RarityPill id={Math.floor(best / 8)} n={bestN} /></div>}
    </div>
  );
}
