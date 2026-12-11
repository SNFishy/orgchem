// Small shared pieces for the newer screens.
import { MUTATIONS, SEEDS, CUTS, GRADES } from "../game/extras-data";
import { TIERS } from "../gen/catalog";

export function MutTag({ mut }: { mut: number }) {
  if (mut < 0) return null;
  const m = MUTATIONS[mut];
  return <span className="mut-tag" style={{ ["--c" as string]: m.color }} title={m.blurb}>✷ {m.name}</span>;
}
export function SeedIcon({ seed, size = 28 }: { seed: number; size?: number }) {
  const s = SEEDS[seed];
  return (
    <svg className="seed-ic" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3c4 3 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 2-7 6-10Z" fill={s.color} opacity=".9" />
      <path d="M12 6c2 2.2 3 4.6 3 7" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {s.tier >= 3 && <circle cx="17.5" cy="6.5" r="2" fill={TIERS[Math.min(5, s.tier)].color} />}
    </svg>
  );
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
