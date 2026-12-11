// Small shared pieces for the newer screens.
import { MUTATIONS, CUTS, GRADES } from "../game/extras-data";
import { MutIcon, SeedGlyph } from "./icons";
import { VARIANTS, crystal } from "../gen/catalog";
import { RARITY_BANDS, crystalBaseOdds, mutationBaseOdds, oneIn, rarityBand } from "../game/store";
import { VariantTag } from "./common";
import type { ReactNode } from "react";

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
