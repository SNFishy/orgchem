// Small shared pieces for the newer screens.
import { MUTATIONS, CUTS, GRADES } from "../game/extras-data";
import { MutIcon, SeedGlyph } from "./icons";
import { VARIANTS, crystal } from "../gen/catalog";
import { RARITY_BANDS, crystalBaseOdds, mutationBaseOdds, oneIn, rarityBand, useGame } from "../game/store";
import { TierBadge, VariantTag } from "./common";
import { useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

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
  const [hit, setHit] = useState<{ cid: number; x: number; y: number; below: boolean } | null>(null);
  const pick = (el: EventTarget | null) => {
    const c = (el as HTMLElement | null)?.closest?.("[data-cid]") as HTMLElement | null;
    if (!c) return setHit(null);
    const r = c.getBoundingClientRect();
    const below = r.top < 260;
    setHit({ cid: Number(c.dataset.cid), x: Math.min(Math.max(150, r.left + r.width / 2), innerWidth - 150), y: below ? r.bottom + 8 : r.top - 8, below });
  };
  return (
    <div onMouseOver={(e) => pick(e.target)} onMouseLeave={() => setHit(null)} onFocus={(e) => pick(e.target)} onBlur={() => setHit(null)}>
      {children}
      {hit && createPortal(<CellCard cid={hit.cid} style={{ left: hit.x, top: hit.y, transform: `translate(-50%, ${hit.below ? "0" : "-100%"})` }} />, document.querySelector(".app") ?? document.body)}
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
          {[...muts.entries()].map(([m, vs]) => (
            <span key={m} className="cc-mut" style={{ ["--c" as string]: MUTATIONS[m].color }}>
              <MutIcon mut={m} size={12} /><b>{MUTATIONS[m].name}</b>
              <span className="faint small">{[...new Set(vs)].map((v) => VARIANTS[v].name).join(", ")}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
const fmtN = (n: number) => n.toLocaleString();
