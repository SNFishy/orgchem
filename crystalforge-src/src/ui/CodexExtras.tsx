// Codex extras: the mutation book, each mineral's notebook, and the crystal radar.
import { useMemo, useState } from "react";
import { FAMILIES, HEATS, MINERALS, ORES, TIERS, TRACES, crystal } from "../gen/catalog";
import { LORE_STEPS, LORE_TITLES, MUTATIONS, lorePage } from "../game/extras-data";
import { useRadar, type RadarHit } from "../game/extras";
import { derived, store, useGame } from "../game/store";
import { BLOCKS, BLOCK_SIZE, sweptArr, sweptCount } from "../game/sweep-core";
import { CODEX_SIZE } from "../gen/catalog";
import { useUI } from "../App";
import { Empty, Seg, Thumb, TierBadge, fmt, odds } from "./common";
import { Bar } from "./xcommon";
import { sfx } from "./sfx";
import { MutIcon } from "./icons";

export function MutationBook() {
  const s = useGame();
  const ui = useUI();
  const [tier, setTier] = useState(-1);
  const found = Object.keys(s.x.mut).length;
  const list = MUTATIONS.filter((m) => tier < 0 || m.tier === tier);
  // forms of each mutation in this mine's Codex: crystals you've found with it, plus whole swept blocks
  const forms = useMemo(() => {
    const out = new Array(MUTATIONS.length).fill(0);
    const sw = sweptArr(s);
    for (const k in s.x.mf) {
      const m = Math.floor(+k / BLOCK_SIZE), seen = new Set<number>();
      for (const c of s.x.mf[+k]) seen.add(Math.floor(c / 8));
      for (const mu of seen) if (mu < out.length && !sw[m * BLOCKS + mu + 1]) out[mu]++;
    }
    for (const k in s.x.swept) for (const b of s.x.swept[+k]) if (b > 0 && b - 1 < out.length) out[b - 1] += BLOCK_SIZE;
    return out;
  }, [s.counters.crystals, Object.keys(s.x.mf).length, sweptCount(s)]);
  const totalForms = forms.reduce((a, b) => a + b, 0);
  const latest = (mid: number) => { for (let i = s.x.mutSpecs.length - 1; i >= 0; i--) if (s.x.mutSpecs[i][3] === mid) return s.x.mutSpecs[i]; return null; };
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <div className="grow" style={{ maxWidth: 420 }}><span className="muted">{found} of {MUTATIONS.length} mutations found · {fmt(totalForms)} mutated forms in the Codex · {fmt(s.x.mutSpecs.length)} specimens kept</span><Bar value={found} max={MUTATIONS.length} /></div>
        <Seg value={tier} onChange={setTier} options={[{ id: -1, label: "All" }, ...TIERS.map((t) => ({ id: t.id, label: t.name }))]} />
      </div>
      <div className="mut-grid">
        {list.map((m) => {
          const n = (s.x.mut[m.id] ?? 0) || (forms[m.id] ? 1 : 0);
          const sp = latest(m.id);
          return (
            <button key={m.id} className={`mut-card ${n ? "" : "unseen"}`} style={{ ["--c" as string]: m.color }} onClick={() => sp && ui.inspect(sp[1], sp[2])}>
              <div className={`mut-ph ${n ? "found" : ""}`}><MutIcon mut={m.id} size={n ? 40 : 30} /></div>
              <div className="mut-name">{n ? m.name : "???"}</div>
              <div className="small"><span style={{ color: TIERS[m.tier].color }}>{TIERS[m.tier].name}</span>{s.x.mut[m.id] ? ` · found ${s.x.mut[m.id]}×` : ""}</div>
              {n > 0 && <div className="small"><b>{fmt(forms[m.id])}</b> <span className="muted">of {fmt(CODEX_SIZE)} forms</span><Bar value={forms[m.id]} max={CODEX_SIZE} /></div>}
              <div className="small muted">{n ? m.blurb : m.only?.startsWith("season") ? `Only in ${m.only.split(":")[1]}.` : m.only === "expedition" ? "Only from expeditions." : m.only === "chamber" ? "Only from a cracked growth chamber." : m.only === "alchemy" ? "Only with Quintessence." : m.only === "boulder" ? "Only from boulders." : "Not found yet."}</div>
            </button>
          );
        })}
      </div>
    </>
  );
}

export function Notebook({ id }: { id: number }) {
  const s = useGame();
  const d = derived(s);
  const n = d.perMineral[id];
  const m = MINERALS[id];
  const [page, setPage] = useState(0);
  const open = LORE_STEPS.filter((x) => n >= x).length;
  return (
    <div className="card notebook">
      <div className="card-head"><h3>Notebook</h3><span className="small muted">{open} of {LORE_STEPS.length} pages</span></div>
      <div className="tabs-scroll"><Seg value={page} onChange={setPage} options={LORE_TITLES.map((t, i) => ({ id: i, label: i < open ? t : `Locked · ${LORE_STEPS[i]}`, disabled: i >= open }))} /></div>
      <p className="nb-page">{page < open ? lorePage(m, page) : `Collect ${LORE_STEPS[page]} crystals of ${m.name} to unlock this page.`}</p>
    </div>
  );
}

export function NotebookIndex({ onOpen }: { onOpen: (m: number) => void }) {
  const s = useGame();
  const d = derived(s);
  const pages = MINERALS.map((m) => LORE_STEPS.filter((x) => d.perMineral[m.id] >= x).length);
  const total = pages.reduce((a, b) => a + b, 0);
  return (
    <>
      <div className="row gap wrap" style={{ marginBottom: 12 }}><span className="muted">{total} of {MINERALS.length * LORE_STEPS.length} notebook pages unlocked. Pages open at {LORE_STEPS.join(", ")} crystals of a mineral.</span></div>
      {FAMILIES.map((f) => (
        <div key={f.id} className="card tight">
          <div className="label">{f.name}</div>
          <div className="nb-index">
            {MINERALS.filter((m) => m.family === f.id).map((m) => (
              <button key={m.id} className="nb-entry" disabled={!s.minerals[m.id]} onClick={() => onOpen(m.id)}>
                <span>{s.minerals[m.id] ? m.name : "Undiscovered"}</span>
                <span className="nb-dots">{LORE_STEPS.map((_, i) => <i key={i} className={i < pages[m.id] ? "on" : ""} />)}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export function Radar({ onSetUp }: { onSetUp?: () => void }) {
  const s = useGame();
  const ui = useUI();
  const [hits, setHits] = useState<RadarHit[] | null>(null);
  const have = s.items.t_radar ?? 0;
  const setForge = (h: RadarHit) => {
    s.last = { ...s.last, a: h.a, b: h.b, trace: crystal(h.id).tint.trace, heat: h.heat, deep: h.deep };
    store.emit();
    if (onSetUp) onSetUp(); else ui.nav("forge");
  };
  return (
    <>
      <div className="card tight radar-head" style={{ marginBottom: 16 }}>
        <div className="grow">
          <b>Crystal Radar</b> <span className="muted small">· you have {have}</span>
          <div className="small muted">Each scan looks through every crystal you're missing from minerals you know and lists the easiest ones to grow, with the recipe, trace and heat that give the best odds.</div>
        </div>
        <button className="btn primary" disabled={!have} onClick={() => { const r = useRadar(); if (r) { sfx.newEntry(); setHits(r); } }}>{have ? "Scan" : "No radars (Market or customers)"}</button>
      </div>
      {hits ? (hits.length ? (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Crystal</th><th>Rarity</th><th>Recipe</th><th>Trace</th><th>Heat</th><th className="r">Odds</th><th /></tr></thead>
            <tbody>{hits.map((h) => (
              <tr key={h.id}>
                <td><button className="link" style={{ textDecoration: "none", color: "var(--text)" }} onClick={() => ui.inspect(h.id)}>{crystal(h.id).name}</button></td>
                <td><TierBadge tier={crystal(h.id).tier} /></td>
                <td className="muted">{ORES[h.a].name} + {ORES[h.b].name}</td>
                <td className="muted">{TRACES[crystal(h.id).tint.trace].name}</td>
                <td>{HEATS[h.heat].name}</td>
                <td className="r">{odds(h.p)}</td>
                <td className="r"><button className="btn sm" onClick={() => setForge(h)}>Set up forge</button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : <Empty title="Nothing to find" body="Every crystal from minerals you know is already yours." />) : (
        <Empty title="No scan yet" body={s.x.radarUses ? `You've scanned ${s.x.radarUses} times. Last results clear when you leave this tab.` : "Use a radar to see your best leads."} />
      )}
    </>
  );
}
