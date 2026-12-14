// After a scan: planets surface one by one (rarest last), then everything is catalogued.
import { useEffect, useMemo, useState } from "react";
import { CODEX_BY_ID, TIERS, TRAIT_BY_ID, VARIANTS, VARIANT_VALUE } from "../gen/catalog";
import { getGalaxies, getPlanet, getSystem } from "../gen/universe";
import { newDust } from "../game/economy";
import { commitPending, store, useGame, useStoreRev } from "../game/store";
import { GradeMeter, Portrait, TierBadge, TraitChip, VariantTag, fmt } from "./common";
import { sfx } from "./sfx";

const MODE_LABEL = ["Scan results", "Quick scan", "Probe volley", "Rescan", "Expedition returns", "Autopilot"];

export function Reveal({ onReveal, onClose, onInspect }: { onReveal: (pid: string, tier: number, name: string, variant: number) => void; onClose: (summary: { dust: number; newEntries: number }) => void; onInspect: (pid: string, v?: number) => void }) {
  const s = useGame();
  const rev = useStoreRev();
  const pend = s.pending;
  const [shown, setShown] = useState(0);
  const [hero, setHero] = useState<number | null>(null);
  const finds = pend?.finds ?? [];
  const reduced = s.settings.reducedMotion;
  const many = finds.length > 12;

  useEffect(() => {
    if (!pend) return;
    if (shown >= finds.length) return;
    const f = finds[shown];
    const big = f.tier >= 3 || f.variant > 0 || f.colossal || f.traits.some((t) => TRAIT_BY_ID[t].anomaly) || (f.isNew && f.tier >= 2) || (f.isNew && finds.filter((x) => x.isNew).indexOf(f) === 0 && Object.keys(s.found).length < 3);
    const delay = reduced ? 100 : shown === 0 ? 450 : big ? 850 : many ? 160 : 380;
    const t = setTimeout(() => {
      const p = getPlanet(s.seed, f.pid)!;
      onReveal(f.pid, f.tier, s.worlds[f.pid]?.name || p.name, f.variant);
      if (f.variant > 0 && f.newVariant) sfx.variant(f.variant);
      else if (f.isNew) sfx.newEntry();
      else sfx.reveal(f.tier);
      if (big && !reduced) setHero(shown);
      setShown((x) => x + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [shown, pend?.id]);

  useEffect(() => {
    if (hero === null) return;
    const f = finds[hero];
    const t = setTimeout(() => setHero(null), f && f.variant >= 3 ? 2600 : 1900);
    return () => clearTimeout(t);
  }, [hero]);

  const totals = useMemo(() => {
    let dust = 0;
    let newE = 0;
    let newV = 0;
    for (const f of finds) {
      if (f.rescanOnly) continue;
      if (f.isNew) {
        dust += newDust(f.tier);
        newE++;
      }
      if (f.newVariant && f.variant > 0) {
        dust += 10 * VARIANT_VALUE[f.variant] * (f.tier + 1);
        newV++;
      }
    }
    return { dust, newE, newV };
  }, [finds, rev]);

  useEffect(() => {
    if (s.settings.autoKeep && pend && shown >= finds.length && finds.length > 0) {
      const t = setTimeout(() => onClose(commitPending()), 1400);
      return () => clearTimeout(t);
    }
  }, [shown, finds.length, s.settings.autoKeep]);

  if (!pend) return null;
  const allShown = shown >= finds.length;
  const sys = pend.systems[0] ? getSystem(s.seed, pend.systems[0].g, pend.systems[0].s)! : null;
  const accuracy = pend.perfect + pend.good + pend.miss > 0 ? Math.round(((pend.perfect + pend.good * 0.6) / (pend.perfect + pend.good + pend.miss)) * 100) : null;
  const heroF = hero !== null ? finds[hero] : null;
  const title = sys ? `${sys.name}${pend.systems.length > 1 ? ` + ${pend.systems.length - 1}` : ""}` : finds[0] ? getGalaxies(s.seed)[getPlanet(s.seed, finds[0].pid)!.g].name : "Expedition";

  return (
    <div className="reveal">
      <div className="reveal-head">
        <div>
          <div className="eyebrow">{MODE_LABEL[pend.mode] ?? "Scan results"}{pend.mode === 2 ? ` · ${pend.systems.length} systems` : ""}</div>
          <h2>{title}</h2>
        </div>
        <div className="reveal-meta">
          {accuracy !== null && <span className="pill">Lock accuracy {accuracy}%</span>}
          <span className="pill">{finds.length} signal{finds.length === 1 ? "" : "s"}</span>
        </div>
      </div>
      {finds.length === 0 && (
        <div className="reveal-empty">
          No new planetary signals{pend.mode === 3 ? " this time" : ""}. The star itself was catalogued.
          <div className="muted small">A stronger scanner array may pick up fainter worlds here later.</div>
        </div>
      )}
      <div className={`reveal-list ${many ? "compact" : ""}`}>
        {finds.slice(0, shown).map((f) => {
          const p = getPlanet(s.seed, f.pid)!;
          const entry = CODEX_BY_ID[p.codexId];
          const spec = s.specimens[p.codexId];
          const dup = !f.isNew && !f.rescanOnly;
          const v = f.variant;
          return (
            <div key={f.pid} className={`rcard t${f.tier} ${f.isNew ? "new" : ""} ${v ? `var vm${v & 3}` : ""} ${v >= 4 ? "shiny" : ""}`} style={{ ["--c" as string]: v ? VARIANTS[v].color : TIERS[f.tier].color }}>
              <button className="rcard-portrait" onClick={() => onInspect(f.pid, v)} aria-label={`Inspect ${p.name}`}>
                <Portrait planet={p} size={many ? 64 : 84} variant={v} />
              </button>
              <div className="rcard-body">
                <div className="rcard-top">
                  <span className="rcard-name">{s.worlds[p.id]?.name || p.name}</span>
                  {f.isNew && <span className="new-tag">NEW ENTRY</span>}
                  {f.newVariant && v > 0 && <span className="new-tag var">NEW {VARIANTS[v].name.toUpperCase()}</span>}
                  {f.colossal && <span className="new-tag colossal">COLOSSAL</span>}
                  {f.rescanOnly && <span className="new-tag anom">NEW ANOMALY</span>}
                </div>
                <div className="rcard-sub">
                  <TierBadge tier={f.tier} small /> <VariantTag v={v} small /> {entry.name}
                </div>
                <GradeMeter grade={f.grade} prev={dup ? spec?.grade ?? f.prevGrade : null} />
                {(f.rescanOnly ? f.newTraits : f.traits).length > 0 && (
                  <div className="chips">{(f.rescanOnly ? f.newTraits : f.traits).map((t) => <TraitChip key={t} id={t} />)}</div>
                )}
              </div>
              {!f.rescanOnly && (
                <div className="rcard-reward">
                  {f.isNew ? <>+{newDust(f.tier)} ✦</> : f.keep ? <span className="muted small">New best specimen ↑</span> : <span className="muted small">→ Vault</span>}
                </div>
              )}
            </div>
          );
        })}
        {!allShown && (
          <div className="rcard pending-card">
            <span className="spinner" /> Resolving signal {shown + 1} of {finds.length}…
          </div>
        )}
      </div>
      <div className="reveal-foot">
        <div className="muted small">
          {totals.newE > 0 && <b className="accent">{totals.newE} new Codex entr{totals.newE === 1 ? "y" : "ies"} · </b>}
          {totals.newV > 0 && <b className="vtext">{totals.newV} new variant{totals.newV === 1 ? "" : "s"} · </b>}
          about +{fmt(totals.dust)} Stardust · every copy goes to your Vault{s.settings.autoKeep ? " · auto-cataloguing" : ""}
        </div>
        <div className="row gap">
          {!allShown && <button className="btn ghost" onClick={() => setShown(finds.length)}>Skip</button>}
          <button className="btn primary" disabled={!allShown} onClick={() => onClose(commitPending())}>
            Catalogue{finds.length ? ` ${finds.length}` : ""}
          </button>
        </div>
      </div>
      {heroF && (() => {
        const p = getPlanet(s.seed, heroF.pid)!;
        const v = heroF.variant;
        return (
          <div className={`hero-flash t${heroF.tier} ${v ? `var vm${v & 3}` : ""} ${v >= 4 ? "shiny" : ""}`} style={{ ["--c" as string]: v ? VARIANTS[v].color : TIERS[heroF.tier].glow }} onClick={() => setHero(null)}>
            <div className="hero-rays" />
            <div className="hero-inner">
              <div className="hero-eyebrow">{v ? `${heroF.newVariant ? "New " : ""}${VARIANTS[v].name} planet!` : heroF.colossal ? "Colossal world!" : heroF.isNew ? "First discovery" : `${TIERS[heroF.tier].name} find`}</div>
              <Portrait planet={p} size={220} className="hero-portrait" variant={v} />
              <div className="hero-name">{p.name}</div>
              <div className="hero-entry"><TierBadge tier={heroF.tier} /> <VariantTag v={v} /> {CODEX_BY_ID[p.codexId].name}</div>
              {v > 0 && <div className="hero-odds">About 1 in {fmt(VARIANTS[v].odds)} planets</div>}
              {heroF.traits.filter((t) => TRAIT_BY_ID[t].anomaly).length > 0 && <div className="chips center">{heroF.traits.filter((t) => TRAIT_BY_ID[t].anomaly).map((t) => <TraitChip key={t} id={t} />)}</div>}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

export function useStoreSave() {
  return store.save;
}
