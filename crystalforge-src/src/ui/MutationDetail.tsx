// One mutation in full: how often it happened (sweeps included), how much of the Codex it fills,
// which minerals have it, and the specimens you hold. Opened from the Mutation Codex and the stats.
import { useMemo } from "react";
import { CODEX_SIZE, FAMILIES, MINERALS, PER_MINERAL, TIERS, crystal } from "../gen/catalog";
import { MUTATIONS } from "../game/extras-data";
import { mutFormsBy, useGame } from "../game/store";
import { BLOCK_SIZE, mutSweptMinerals, mutTimesAll } from "../game/sweep-core";
import { useUI } from "../App";
import { HBars } from "./charts";
import { Modal, Thumb, dateStr, dateTime, fmt, pct } from "./common";
import { Bar } from "./xcommon";
import { MutIcon } from "./icons";

const onlyText = (only?: string) =>
  !only ? "Anywhere" : only.startsWith("season:") ? `The ${only.split(":")[1]} season` :
  ({ expedition: "Expeditions", chamber: "Cracked growth chambers", alchemy: "Quintessence", boulder: "Boulders" } as Record<string, string>)[only] ?? only;

export function MutationDetail({ mut, onClose }: { mut: number; onClose: () => void }) {
  const s = useGame();
  const ui = useUI();
  const m = MUTATIONS[mut];
  const times = mutTimesAll(s);
  const allTimes = times.reduce((a, b) => a + b, 0);
  const forged = s.x.mut[mut] ?? 0;
  const forms = mutFormsBy(s)[mut];
  const sweptMins = mutSweptMinerals(s)[mut];
  const found = forged > 0 || forms > 0;
  // forms of this mutation per mineral: whole swept minerals, plus crystals you found with it elsewhere
  const perMineral = useMemo(() => {
    const c = new Map<number, number>();
    const sw = new Set(sweptMins);
    for (const m of sw) c.set(m, BLOCK_SIZE);
    for (const k in s.x.mf) {
      const mi = Math.floor(+k / PER_MINERAL);
      if (sw.has(mi)) continue;
      if (s.x.mf[+k].some((code) => Math.floor(code / 8) === mut)) c.set(mi, (c.get(mi) ?? 0) + 1);
    }
    return [...c.entries()].sort((a, b) => b[1] - a[1]);
  }, [s.x.mf, mut, forms, sweptMins.length]); // eslint-disable-line react-hooks/exhaustive-deps
  const specs = useMemo(() => s.x.mutSpecs.filter((x) => x[3] === mut).reverse(), [s.x.mutSpecs.length, mut, forged]); // eslint-disable-line react-hooks/exhaustive-deps
  const open = (id: number, v: number) => { onClose(); ui.inspect(id, v); };
  const discovered = Object.keys(s.minerals).length;

  return (
    <Modal onClose={onClose} wide title={<span className="row gap-s"><MutIcon mut={mut} size={20} /> {found ? m.name : "Unknown mutation"}</span>}>
      <p className="muted" style={{ marginTop: 0 }}>{found ? m.blurb : "You haven't found this mutation yet."}</p>
      <div className="kvl">
        <div className="kv-r"><span>Rarity</span><b style={{ color: TIERS[m.tier].color }}>{TIERS[m.tier].name}</b></div>
        <div className="kv-r"><span>Crystals grown with it</span><b>{fmt(times[mut])}</b></div>
        {times[mut] !== forged && <>
          <div className="kv-r"><span>Forged</span><b>{fmt(forged)}</b></div>
          <div className="kv-r"><span>Charted by the Codex sweeper</span><b>{fmt(times[mut] - forged)}</b></div>
        </>}
        <div className="kv-r"><span>Share of all mutated crystals</span><b>{pct(times[mut], allTimes, 1)}</b></div>
        <div className="kv-r"><span>Forms in the Codex</span><b>{fmt(forms)} of {fmt(CODEX_SIZE)}</b></div>
        <div className="kv-r"><span>Minerals swept with it</span><b>{sweptMins.length} of {discovered} discovered</b></div>
        <div className="kv-r"><span>First seen</span><b>{s.x.mutFirst[mut] ? dateTime(s.x.mutFirst[mut]) : "Not yet"}</b></div>
        <div className="kv-r"><span>Specimens you hold</span><b>{fmt(specs.length)}</b></div>
        <div className="kv-r"><span>Found in</span><b>{onlyText(m.only)}</b></div>
      </div>
      <div style={{ marginTop: 10 }}><Bar value={forms} max={CODEX_SIZE} color={m.color} /></div>
      {found && sweptMins.length < discovered && (
        <p className="small muted">The Codex sweeper can chart this mutation for {discovered - sweptMins.length} more discovered mineral{discovered - sweptMins.length === 1 ? "" : "s"}. <button className="link" onClick={() => { onClose(); ui.nav("codex", "sweeper"); }}>Open the sweeper</button></p>
      )}
      <h4 style={{ marginTop: 18 }}>By mineral</h4>
      {perMineral.length
        ? <HBars rows={perMineral.slice(0, 15).map(([mi, n]) => ({ label: MINERALS[mi].name, value: n, color: FAMILIES[MINERALS[mi].family].color, right: `${fmt(n)} of ${fmt(BLOCK_SIZE)}` }))} />
        : <p className="small muted">No crystals with this mutation in the Codex yet.</p>}
      {perMineral.length > 15 && <p className="small faint">And {perMineral.length - 15} more minerals.</p>}
      <h4 style={{ marginTop: 18 }}>Your specimens</h4>
      {specs.length ? (
        <div className="pop-finds">
          {specs.slice(0, 24).map((sp, i) => (
            <button key={i} className="pop-find" onClick={() => open(sp[1], sp[2])} title="Open this crystal">
              <Thumb id={sp[1]} variant={sp[2]} salt={sp[6]} size={64} mut={sp[3]} />
              <span className="ellipsis small">{crystal(sp[1]).name}</span>
              <span className="faint small">{dateStr(sp[0])}</span>
            </button>
          ))}
        </div>
      ) : <p className="small muted">{forged ? "You've melted or used every specimen." : "None yet. Sweeps chart the forms but don't give you specimens."}</p>}
    </Modal>
  );
}
