// Small shared pieces for the newer screens.
import { MUTATIONS, CUTS, GRADES } from "../game/extras-data";
import { MutIcon, SeedGlyph } from "./icons";
import { crystal } from "../gen/catalog";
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
