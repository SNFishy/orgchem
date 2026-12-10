// After a scan: planets surface one by one (rarest last), then you decide on duplicates and catalogue.
import { useEffect, useMemo, useState } from "react";
import { CODEX_BY_ID, TIERS, TRAIT_BY_ID } from "../gen/catalog";
import { getPlanet, getSystem } from "../gen/universe";
import { dupDust, newDust } from "../game/economy";
import { commitPending, setDecision, store, useGame, useStoreRev } from "../game/store";
import { GradeMeter, Portrait, TierBadge, TraitChip, fmt } from "./common";

export function Reveal({ onReveal, onClose, onInspect }: { onReveal: (pid: string, tier: number, name: string) => void; onClose: (summary: { dust: number; newEntries: number }) => void; onInspect: (pid: string) => void }) {
  const s = useGame();
  const rev = useStoreRev();
  const pend = s.pending;
  const [shown, setShown] = useState(0);
  const [hero, setHero] = useState<number | null>(null);
  const finds = pend?.finds ?? [];
  const reduced = s.settings.reducedMotion;

  useEffect(() => {
    if (!pend) return;
    if (shown >= finds.length) return;
    const f = finds[shown];
    const p0 = getPlanet(s.seed, f.pid)!;
    const big = f.tier >= 2 || p0.prismatic || f.traits.some((t) => TRAIT_BY_ID[t].anomaly) || (f.isNew && finds.filter((x) => x.isNew).indexOf(f) === 0 && Object.keys(s.found).length < 3);
    const delay = reduced ? 120 : shown === 0 ? 500 : big ? 900 : 420;
    const t = setTimeout(() => {
      const p = getPlanet(s.seed, f.pid)!;
      onReveal(f.pid, f.tier, s.worlds[f.pid]?.name || p.name);
      if (big && !reduced) setHero(shown);
      setShown((x) => x + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [shown, pend?.id]);

  useEffect(() => {
    if (hero === null) return;
    const t = setTimeout(() => setHero(null), 1900);
    return () => clearTimeout(t);
  }, [hero]);

  const totals = useMemo(() => {
    let dust = 0;
    let newE = 0;
    for (const f of finds) {
      if (f.rescanOnly) continue;
      if (f.isNew) {
        dust += newDust(f.tier);
        newE++;
      } else if (f.prevGrade === null && f.keep) dust += newDust(f.tier);
      else dust += dupDust(f.keep && f.prevGrade !== null ? s.specimens[getPlanet(s.seed, f.pid)!.codexId]?.tier ?? f.tier : f.tier, s.up.cargo);
    }
    return { dust, newE };
  }, [finds, rev]);

  useEffect(() => {
    if (s.settings.autoKeep && pend && shown >= finds.length && finds.length > 0) {
      const t = setTimeout(() => onClose(commitPending()), 1400);
      return () => clearTimeout(t);
    }
  }, [shown, finds.length, s.settings.autoKeep]);

  if (!pend) return null;
  const allShown = shown >= finds.length;
  const sys = getSystem(s.seed, pend.systems[0].g, pend.systems[0].s)!;
  const accuracy = pend.perfect + pend.good + pend.miss > 0 ? Math.round(((pend.perfect + pend.good * 0.6) / (pend.perfect + pend.good + pend.miss)) * 100) : null;
  const heroF = hero !== null ? finds[hero] : null;

  return (
    <div className="reveal">
      <div className="reveal-head">
        <div>
          <div className="eyebrow">{pend.mode === 2 ? `Probe volley · ${pend.systems.length} systems` : pend.mode === 3 ? "Rescan" : "Scan results"}</div>
          <h2>{sys.name}{pend.systems.length > 1 ? ` + ${pend.systems.length - 1}` : ""}</h2>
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
      <div className="reveal-list">
        {finds.slice(0, shown).map((f, i) => {
          const p = getPlanet(s.seed, f.pid)!;
          const entry = CODEX_BY_ID[p.codexId];
          const spec = s.specimens[p.codexId];
          const dup = !f.isNew && !f.rescanOnly && (spec || f.prevGrade !== null);
          return (
            <div key={f.pid} className={`rcard t${f.tier} ${f.isNew ? "new" : ""}`} style={{ ["--c" as string]: TIERS[f.tier].color, animationDelay: "0ms" }}>
              <button className="rcard-portrait" onClick={() => onInspect(f.pid)} aria-label={`Inspect ${p.name}`}>
                <Portrait planet={p} size={84} />
                {p.prismatic && <span className="prism-tag">Prismatic</span>}
              </button>
              <div className="rcard-body">
                <div className="rcard-top">
                  <span className="rcard-name">{s.worlds[p.id]?.name || p.name}</span>
                  {f.isNew && <span className="new-tag">NEW ENTRY</span>}
                  {f.rescanOnly && <span className="new-tag anom">NEW ANOMALY</span>}
                </div>
                <div className="rcard-sub">
                  <TierBadge tier={f.tier} small /> {entry.name}
                </div>
                <GradeMeter grade={f.grade} prev={dup ? spec?.grade ?? f.prevGrade : null} />
                {(f.rescanOnly ? f.newTraits : f.traits).length > 0 && (
                  <div className="chips">{(f.rescanOnly ? f.newTraits : f.traits).map((t) => <TraitChip key={t} id={t} />)}</div>
                )}
              </div>
              {dup && (
                <div className="rcard-decide">
                  <button className={`dec ${f.keep ? "on" : ""}`} onClick={() => setDecision(i, true)} title="Make this your specimen; the old one is converted">
                    Keep new
                    <small>{f.grade > (spec?.grade ?? 0) ? `+${f.grade - (spec?.grade ?? 0)} grade` : `${f.grade - (spec?.grade ?? 0)} grade`}</small>
                  </button>
                  <button className={`dec ${!f.keep ? "on" : ""}`} onClick={() => setDecision(i, false)}>
                    Convert
                    <small>+{dupDust(f.tier, s.up.cargo)} ✦</small>
                  </button>
                </div>
              )}
              {!dup && !f.rescanOnly && <div className="rcard-reward">+{newDust(f.tier)} ✦</div>}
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
          about +{fmt(totals.dust)} Stardust{s.settings.autoKeep ? " · auto-keeping the higher grade" : ""}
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
        return (
          <div className={`hero-flash t${heroF.tier}`} style={{ ["--c" as string]: TIERS[heroF.tier].glow }} onClick={() => setHero(null)}>
            <div className="hero-inner">
              <div className="hero-eyebrow">{heroF.isNew ? "First discovery" : `${TIERS[heroF.tier].name} find`}</div>
              <Portrait planet={p} size={200} className="hero-portrait" />
              <div className="hero-name">{p.name}</div>
              <div className="hero-entry"><TierBadge tier={heroF.tier} /> {CODEX_BY_ID[p.codexId].name}</div>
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
