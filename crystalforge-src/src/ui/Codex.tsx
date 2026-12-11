import { useMemo, useState } from "react";
import {
  CODEX_SIZE, FAMILIES, HABITS, MINERALS, ORES, PAIRS, TIERS, TINTS, TRACES, crystal, crystalId, pairKey, pairsFor, recipeOf,
} from "../gen/catalog";
import { derived, toggleWish, useGame } from "../game/store";
import { useUI } from "../App";
import { MutationBook, Notebook, NotebookIndex, Radar } from "./CodexExtras";
import { MUTATIONS } from "../game/extras-data";
import { Progress, Seg, Thumb, TierBadge, VariantPips, VirtualGrid, fmt, pct } from "./common";

type Tab = "minerals" | "all" | "recipes" | "wish" | "mutations" | "notebook" | "radar";

export function Codex({ initial }: { initial?: string }) {
  const s = useGame();
  const d = derived(s);
  const deep = initial?.startsWith("m:") ? +initial.slice(2) : null;
  const [tab, setTab] = useState<Tab>(deep !== null ? "minerals" : ((initial as Tab) ?? "minerals"));
  const [mineral, setMineral] = useState<number | null>(deep);
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Codex</h1>
          <p>{fmt(d.codex)} of {fmt(CODEX_SIZE)} crystals ({pct(d.codex, CODEX_SIZE, 2)}) · {d.minerals} of {MINERALS.length} minerals discovered</p>
        </div>
      </div>
      <div className="tabs-scroll">
        <Seg value={tab} onChange={(t) => { setTab(t); setMineral(null); }} options={[
          { id: "minerals", label: "Minerals" }, { id: "all", label: "All crystals" }, { id: "mutations", label: `Mutations ${Object.keys(s.x.mut).length}/${MUTATIONS.length}` },
          { id: "notebook", label: "Notebook" }, { id: "radar", label: "Radar" }, { id: "recipes", label: "Recipe book" }, { id: "wish", label: `Wishlist${s.wish.length ? ` (${s.wish.length})` : ""}` },
        ]} />
      </div>
      {tab === "minerals" && (mineral === null ? <Minerals onOpen={setMineral} /> : <MineralPage id={mineral} onBack={() => setMineral(null)} onOpen={setMineral} />)}
      {tab === "all" && <AllCrystals />}
      {tab === "recipes" && <Recipes onOpen={(m) => { setTab("minerals"); setMineral(m); }} />}
      {tab === "wish" && <Wishlist />}
      {tab === "mutations" && <MutationBook />}
      {tab === "notebook" && <NotebookIndex onOpen={(m) => { setTab("minerals"); setMineral(m); }} />}
      {tab === "radar" && <Radar />}
    </div>
  );
}

/** The best crystal you own of a mineral, for its card. */
function coverOf(s: ReturnType<typeof useGame>, mid: number): { id: number; v: number; salt: number } | null {
  let best: { id: number; v: number; salt: number; sc: number } | null = null;
  const base = mid * 800;
  for (let i = 0; i < 800; i++) {
    const m = s.own[base + i];
    if (!m) continue;
    const b = s.best[base + i];
    const v = b ? b[3] : 0;
    const sc = v * 100 + crystal(base + i).points;
    if (!best || sc > best.sc) best = { id: base + i, v, salt: b ? b[2] : 1, sc };
  }
  return best;
}

function Minerals({ onOpen }: { onOpen: (m: number) => void }) {
  const s = useGame();
  const d = derived(s);
  const [sort, setSort] = useState<"family" | "progress">("family");
  const covers = useMemo(() => MINERALS.map((m) => (s.minerals[m.id] ? coverOf(s, m.id) : null)), [d.codex]);
  const card = (m: (typeof MINERALS)[number]) => {
    const found = !!s.minerals[m.id];
    const c = covers[m.id];
    const n = d.perMineral[m.id];
    return (
      <button key={m.id} className={`mcard ${found ? "" : "locked"}`} onClick={() => onOpen(m.id)}>
        <Thumb id={c?.id ?? crystalId(m.id, 0, 0)} variant={c?.v ?? 0} salt={c?.salt ?? 1} size={58} dim={!found} />
        <div className="grow">
          <div className="mc-name">{found ? m.name : "Undiscovered"}</div>
          <div className="mc-sub">{found ? `${n} / 800` : FAMILIES[m.family].short}</div>
          <Progress value={n} max={800} />
        </div>
      </button>
    );
  };
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 14 }}>
        <span className="small muted">Every mineral grows in 20 shapes and 40 colours. Tap one to see all 800.</span>
        <Seg value={sort} onChange={setSort} options={[{ id: "family", label: "By family" }, { id: "progress", label: "By progress" }]} />
      </div>
      {sort === "family" ? FAMILIES.map((f) => {
        const ms = MINERALS.filter((m) => m.family === f.id);
        const found = ms.filter((m) => s.minerals[m.id]).length;
        return (
          <div key={f.id}>
            <div className="fam-head"><h2>{f.name}</h2><span className="small muted">{found} / {ms.length}</span></div>
            <div className="mgrid">{ms.map(card)}</div>
          </div>
        );
      }) : <div className="mgrid">{[...MINERALS].sort((a, b) => d.perMineral[b.id] - d.perMineral[a.id] || a.id - b.id).map(card)}</div>}
    </>
  );
}

function MineralPage({ id, onBack, onOpen }: { id: number; onBack: () => void; onOpen: (m: number) => void }) {
  const s = useGame();
  const ui = useUI();
  const m = MINERALS[id];
  const d = derived(s);
  const found = !!s.minerals[id];
  const [tip, setTip] = useState<{ x: number; y: number; t: string } | null>(null);
  const pairs = pairsFor(id).filter(([a, b]) => s.recipes[pairKey(a, b)]);
  const vcount = [0, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 800; i++) {
    const mk = s.own[id * 800 + i] ?? 0;
    for (let v = 0; v < 8; v++) if (mk & (1 << v)) vcount[v]++;
  }
  return (
    <div>
      <div className="row gap wrap" style={{ marginBottom: 14 }}>
        <button className="btn sm" onClick={onBack}>← All minerals</button>
        <span className="grow" />
        <button className="btn sm ghost" disabled={id === 0} onClick={() => onOpen(id - 1)}>‹ Prev</button>
        <button className="btn sm ghost" disabled={id === MINERALS.length - 1} onClick={() => onOpen(id + 1)}>Next ›</button>
      </div>
      <div className="card">
        <div className="row gap-l wrap">
          <Thumb id={crystalId(id, 0, 0)} size={96} dim={!found} />
          <div className="grow">
            <h2>{found ? m.name : `Undiscovered ${FAMILIES[m.family].short.toLowerCase()} mineral`}</h2>
            <div className="muted small" style={{ margin: "4px 0 8px" }}>{FAMILIES[m.family].name} · {found ? `${m.formula} · ` : ""}{m.system} · {m.lustre} · hardness {m.hardness}</div>
            {found && <p className="blurb" style={{ margin: 0 }}>{m.blurb}</p>}
          </div>
          <div style={{ minWidth: 200 }}>
            <div className="kv">
              <span>Collected</span><span>{d.perMineral[id]} / 800</span>
              <span>Silver · Gold · Rainbow</span><span>{vcount[1]} · {vcount[2]} · {vcount[3]}</span>
              <span>Shiny</span><span>{vcount[4] + vcount[5] + vcount[6] + vcount[7]}</span>
              <span>Recipe</span><span>{pairs.length ? pairs.map(([a, b]) => `${ORES[a].name} + ${ORES[b].name}`).join(", ") : "Not found yet"}</span>
            </div>
          </div>
        </div>
      </div>
      {found && <Notebook id={id} />}
      <div className="card">
        <div className="card-head">
          <h3>All 800 crystals</h3>
          <span className="small muted">Rows are shapes, columns are colours grouped by trace element. A dot marks Silver, Gold or Rainbow.</span>
        </div>
        <div className="matrix-wrap">
          <div className="matrix" onMouseLeave={() => setTip(null)}>
            <span />
            {TINTS.map((t) => <span key={t.id} className="mh" title={TRACES[t.trace].name}>{t.name}</span>)}
            {HABITS.map((h) => (
              <MatrixRow key={h.id} label={h.name}>
                {TINTS.map((t) => {
                  const cid = crystalId(id, h.id, t.id);
                  const mk = s.own[cid] ?? 0;
                  const top = mk & 8 || mk & 128 ? 3 : mk & 4 || mk & 64 ? 2 : mk & 2 || mk & 32 ? 1 : 0;
                  return (
                    <button
                      key={t.id}
                      className={`cell ${mk ? "own" : ""} ${top ? `v${top}` : ""} ${s.wish.includes(cid) ? "wish" : ""}`}
                      style={{ ["--c" as string]: t.hex }}
                      onClick={() => ui.inspect(cid)}
                      onMouseMove={(e) => setTip({ x: e.clientX, y: e.clientY, t: `${crystal(cid).name} · ${TIERS[crystal(cid).tier].name}${mk ? "" : " · missing"}` })}
                    />
                  );
                })}
              </MatrixRow>
            ))}
          </div>
        </div>
      </div>
      {tip && <div className="tooltip" style={{ left: tip.x + 12, top: tip.y + 12 }}>{tip.t}</div>}
    </div>
  );
}
function MatrixRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <>
      <span className="mr">{label}</span>
      {children}
    </>
  );
}

function AllCrystals() {
  const s = useGame();
  const ui = useUI();
  const d = derived(s);
  const [q, setQ] = useState("");
  const [own, setOwn] = useState<"owned" | "missing" | "all">("owned");
  const [tier, setTier] = useState(-1);
  const [fam, setFam] = useState(-1);
  const [trace, setTrace] = useState(-1);
  const [habit, setHabit] = useState(-1);
  const [vf, setVf] = useState(-1);
  const [sort, setSort] = useState<"id" | "rarity" | "recent">("rarity");
  const ids = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const out: number[] = [];
    const test = (id: number) => {
      const c = crystal(id);
      if (tier >= 0 && c.tier !== tier) return false;
      if (fam >= 0 && c.mineral.family !== fam) return false;
      if (trace >= 0 && c.tint.trace !== trace) return false;
      if (habit >= 0 && c.habit.id !== habit) return false;
      if (vf >= 0 && !((s.own[id] ?? 0) & (1 << vf))) return false;
      if (words.length) {
        const n = c.name.toLowerCase();
        if (!words.every((w) => n.includes(w))) return false;
      }
      return true;
    };
    if (own === "owned") {
      for (const k in s.own) if (s.own[+k] && test(+k)) out.push(+k);
    } else {
      for (let id = 0; id < CODEX_SIZE; id++) {
        if (own === "missing" && s.own[id]) continue;
        if (test(id)) out.push(id);
      }
    }
    if (sort === "rarity") out.sort((a, b) => crystal(b).points - crystal(a).points || a - b);
    else if (sort === "recent") out.sort((a, b) => (s.best[b]?.[4] ?? 0) - (s.best[a]?.[4] ?? 0));
    else out.sort((a, b) => a - b);
    return out;
  }, [q, own, tier, fam, trace, habit, vf, sort, d.codex]);
  return (
    <>
      <div className="filters">
        <input className="input sm" placeholder="Search: ruby sceptre, diamond…" value={q} onChange={(e) => setQ(e.target.value)} />
        <Seg value={own} onChange={setOwn} options={[{ id: "owned", label: "Owned" }, { id: "missing", label: "Missing" }, { id: "all", label: "All" }]} />
      </div>
      <div className="filters">
        <select className="input sm auto" value={tier} onChange={(e) => setTier(+e.target.value)}><option value={-1}>Any rarity</option>{TIERS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
        <select className="input sm auto" value={fam} onChange={(e) => setFam(+e.target.value)}><option value={-1}>Any family</option>{FAMILIES.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</select>
        <select className="input sm auto" value={trace} onChange={(e) => setTrace(+e.target.value)}><option value={-1}>Any trace</option>{TRACES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
        <select className="input sm auto" value={habit} onChange={(e) => setHabit(+e.target.value)}><option value={-1}>Any shape</option>{HABITS.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}</select>
        <select className="input sm auto" value={vf} onChange={(e) => setVf(+e.target.value)}><option value={-1}>Any variant</option>{["Normal", "Silver", "Gold", "Rainbow", "Shiny", "Shiny Silver", "Shiny Gold", "Shiny Rainbow"].map((n, i) => <option key={i} value={i}>{n}</option>)}</select>
        <select className="input sm auto" value={sort} onChange={(e) => setSort(e.target.value as "id")}><option value="rarity">Rarest first</option><option value="recent">Newest first</option><option value="id">Catalogue order</option></select>
        <span className="small muted">{fmt(ids.length)} crystal{ids.length === 1 ? "" : "s"}</span>
      </div>
      {ids.length === 0 ? <div className="empty"><div className="empty-t">Nothing here yet</div><div className="empty-b">Grow some crystals in the Forge, or change the filters.</div></div> : (
        <VirtualGrid items={ids} minCol={150} rowH={212} render={(id) => {
          const c = crystal(id);
          const mk = s.own[id] ?? 0;
          const b = s.best[id];
          return (
            <button className={`ccard ${mk ? "" : "unowned"}`} onClick={() => ui.inspect(id)}>
              {(s.cnt[id] ?? 0) > 1 && <span className="cc-count">×{s.cnt[id]}</span>}
              <Thumb id={id} variant={b?.[3] ?? 0} salt={b?.[2] ?? 1} size={130} dim={!mk} />
              <span className="cc-name">{c.name}</span>
              <span className="cc-meta"><TierBadge tier={c.tier} />{mk ? <VariantPips mask={mk} /> : null}</span>
            </button>
          );
        }} />
      )}
    </>
  );
}

function Recipes({ onOpen }: { onOpen: (m: number) => void }) {
  const s = useGame();
  const tried = Object.keys(s.recipes).length;
  const open = ORES.filter((o) => o.layer < s.layers);
  return (
    <>
      <p className="lead">Every pair of ores makes exactly one mineral, and fusing anything with Starstone makes something that shouldn't exist. You've tried {tried} of {PAIRS.length} pairs.</p>
      <div className="recipe-table">
        <div className="rt-row">
          <span className="rt-h" />
          {ORES.map((o) => <span key={o.id} className="rt-h" title={o.blurb}>{o.layer < s.layers ? o.name : "Locked"}</span>)}
        </div>
        {ORES.map((a) => (
          <div key={a.id} className="rt-row">
            <span className="rt-h">{a.layer < s.layers ? a.name : "Locked"}</span>
            {ORES.map((b) => {
              if (b.id < a.id) return <span key={b.id} className="rt-cell lower" />;
              const k = pairKey(a.id, b.id);
              const m = MINERALS[recipeOf(a.id, b.id)];
              const known = !!s.recipes[k] || s.up.assay >= 2;
              const fam = s.up.assay >= 1;
              return (
                <span key={b.id} className={`rt-cell ${known ? "" : "unknown"}`} title={known ? `${m.name} · forged ${s.recipes[k] ?? 0}×` : ""} onClick={() => known && onOpen(m.id)} style={known ? { cursor: "pointer" } : undefined}>
                  {known ? <b>{m.name}</b> : <span>{fam ? FAMILIES[m.family].short : "?"}</span>}
                  {known && s.recipes[k] ? <span className="faint">×{fmt(s.recipes[k])}</span> : null}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="small muted" style={{ marginTop: 12 }}>{open.length < ORES.length ? "Open deeper mine layers to unlock more ores." : "Every ore is open."} The Assay Lab reveals families and names of untried pairs.</p>
    </>
  );
}

function Wishlist() {
  const s = useGame();
  const ui = useUI();
  if (!s.wish.length) return <div className="empty"><div className="empty-t">Your wishlist is empty</div><div className="empty-b">Open any crystal and tap ☆ Wishlist. It shows up beside the Forge with a button to load its recipe.</div></div>;
  return (
    <div className="cgrid">
      {s.wish.map((id) => {
        const c = crystal(id);
        const mk = s.own[id] ?? 0;
        return (
          <div key={id} className="col gap-s">
            <button className={`ccard ${mk ? "" : "unowned"}`} onClick={() => ui.inspect(id)}>
              <Thumb id={id} size={130} dim={!mk} />
              <span className="cc-name">{c.name}</span>
              <span className="cc-meta"><TierBadge tier={c.tier} />{mk ? <span className="new-tag">Got it</span> : null}</span>
            </button>
            <button className="btn sm ghost" onClick={() => toggleWish(id)}>Remove</button>
          </div>
        );
      })}
    </div>
  );
}
