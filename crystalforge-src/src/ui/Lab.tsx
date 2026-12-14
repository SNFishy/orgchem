// The Lab: the growth chamber, the seed catalogue, gem cutting and alchemy.
import { PageHead } from "./PageHead";
import { useEffect, useMemo, useState } from "react";
import { LAYERS, TIERS, TRACES, VARIANTS, crystal } from "../gen/catalog";
import { CHAMBER_MAX, CUTS, GRADES, MUTATIONS, OVERGROW, SEEDS, chamberCost, eventOf } from "../game/extras-data";
import {
  FORMS_PER, seedsHeld, mutSeedCount, varSeedCount, specialSeeds, buyChamber, chamberState, seedMutChance, seedGrowMs, cutCost, cutGem, gemValue, harvest, plantSeed, sellGem, transmute, useQuint, type AlchemyResult, type Harvest,
} from "../game/extras";
import { store, useGame } from "../game/store";
import { Viewer } from "../three/Viewer";
import { pickQuality } from "../three/specimen";
import { useUI, useHist } from "../App";
import { Empty, Modal, Seg, Thumb, TierBadge, VariantTag, carats, countdown, dur, fmt, useNow } from "./common";
import { Bar, CardTags, GemLabel, MutTag, SeedFormTag, SeedIcon } from "./xcommon";
import { sfx } from "./sfx";
import { MutIcon, Shard } from "./icons";
import { FormsMap } from "./Collection";
import { Brewery } from "./Potions";

type Tab = "chamber" | "seeds" | "potions" | "cutting" | "alchemy";

export function Lab({ initial }: { initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useHist<Tab>("lab.tab", (initial as Tab) ?? "chamber");
  const seedN = Object.values(s.x.seeds).reduce((a, b) => a + b, 0) + mutSeedCount(s) + varSeedCount(s);
  return (
    <div className="page">
      <PageHead icon="alchemy" color="#6fe0c8" title="Lab" sub={<>Grow crystals from seeds, brew potions, cut gems, and dissolve spares into rare essences.</>} />
      <div className="tabs-scroll">
        <Seg value={tab} onChange={setTab} options={[
          { id: "chamber", label: "Growth chamber" }, { id: "seeds", label: `Seeds${seedN ? ` (${seedN})` : ""}` },
          { id: "potions", label: "Potions" },
          { id: "cutting", label: `Cutting${s.x.gems.length ? ` (${s.x.gems.length})` : ""}` }, { id: "alchemy", label: "Alchemy" },
        ]} />
      </div>
      {tab === "chamber" && <Chambers />}
      {tab === "seeds" && <SeedBook />}
      {tab === "potions" && <Brewery />}
      {tab === "cutting" && <Cutting />}
      {tab === "alchemy" && <Alchemy />}
    </div>
  );
}

// ---------- growth chamber ----------
function Chambers() {
  const s = useGame();
  const now = useNow(1000);
  const [plant, setPlant] = useState<number | null>(null);
  const [res, setRes] = useState<Harvest | null>(null);
  const seedN = Object.values(s.x.seeds).reduce((a, b) => a + b, 0) + mutSeedCount(s) + varSeedCount(s);
  const ev = eventOf();
  const next = s.x.chambers.length;
  return (
    <>
      <p className="muted" style={{ marginTop: 0 }}>
        Plant a seed and let it grow in real time. It's ready when the bar fills, but it keeps growing bigger and clearer for up to {OVERGROW}× as long.
        Leave it right to the end and the chamber may crack, giving a rare twinned crystal.
        {ev.key === "growth" && <b> Greenhouse Thursday: seeds grow 50% faster today.</b>}
      </p>
      <div className="chambers">
        {s.x.chambers.map((c, i) => {
          const st = chamberState(s, i, now);
          return (
            <div key={i} className="card chamber">
              <div className="label">Chamber {i + 1}</div>
              {!c || !st ? (
                <div className="col gap" style={{ alignItems: "center", padding: "18px 0" }}>
                  <div className="chamber-empty" />
                  <button className="btn primary" disabled={!seedN} onClick={() => setPlant(i)}>Plant a seed</button>
                  {!seedN && <span className="small muted">No seeds yet. They drop from forging, expeditions, boulders, customers and the Market.</span>}
                </div>
              ) : (
                <div className="col gap">
                  <div className="row gap">
                    <div className={`chamber-grow ${st.ready ? "ready" : ""}`} style={{ ["--c" as string]: st.seed.color, ["--k" as string]: String(0.35 + Math.min(1, st.over / OVERGROW) * 0.65) }}><SeedIcon seed={st.seed.id} size={40} /></div>
                    <div className="grow">
                      <b>{st.seed.name}</b>
                      <div className="small muted">{st.ready ? `Size ×${(0.8 + st.over * 1.2).toFixed(1)} · keeps growing for ${dur(Math.max(0, st.msFull * OVERGROW - (now - c.at)))}` : `Ready in ${countdown(st.msLeft)}`}</div>
                      {st.v > 0 && <div className="small row gap-s" style={{ marginTop: 2 }}><VariantTag v={st.v} /><span className="muted">at least this variant, guaranteed</span></div>}
                      {st.mut >= 0 ? <div className="small row gap-s" style={{ marginTop: 2 }}><MutTag mut={st.mut} /><span className="muted">guaranteed</span></div> : <div className="small" style={{ color: "#c9a8ff" }}>Mutation chance {Math.round(seedMutChance(s, st.seed, st.ready ? st.over : 1) * 100)}%{st.over < OVERGROW ? ` · up to ${Math.round(seedMutChance(s, st.seed, OVERGROW) * 100)}% if left to overgrow` : ""}</div>}
                    </div>
                  </div>
                  <Bar value={st.ready ? st.over : st.frac} max={st.ready ? OVERGROW : 1} color={st.ready ? "#7affc8" : st.seed.color} />
                  <button className="btn primary" disabled={!st.ready} onClick={() => { const h = harvest(i); if (h) { sfx.fuse(); setRes(h); } }}>{st.ready ? "Harvest" : "Growing…"}</button>
                </div>
              )}
            </div>
          );
        })}
        {next < CHAMBER_MAX && (
          <div className="card chamber dashed">
            <div className="label">Chamber {next + 1}</div>
            <div className="col gap" style={{ alignItems: "center", padding: "18px 0" }}>
              <span className="small muted">Grow more than one crystal at a time.</span>
              <button className="btn" disabled={s.shards < chamberCost(next)} onClick={() => { const e = buyChamber(); if (e) store.toast({ kind: "warn", title: "Can't build", body: e }); else sfx.coin(); }}>Build <span className="cost"><Shard size={11} /> {fmt(chamberCost(next))}</span></button>
            </div>
          </div>
        )}
      </div>
      {s.x.harvests.length > 0 && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Recent harvests</h3>
          <div className="thumb-row">
            {[...s.x.harvests].reverse().slice(0, 12).map((h, i) => (
              <div key={i} className="mini" title={`${crystal(h[2]).name}${h[4] >= 0 ? ` · ${MUTATIONS[h[4]].name}` : ""}`}>
                <Thumb id={h[2]} variant={h[3]} mut={h[4]} size={72} salt={h[0] % 9999} />
                <span className="small muted">{SEEDS[h[1]].name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {plant !== null && <SeedPicker onClose={() => setPlant(null)} onPick={(id, mut, v) => { if (plantSeed(plant, id, mut, v)) sfx.tap(); setPlant(null); }} />}
      {res && <HarvestModal h={res} onClose={() => setRes(null)} />}
    </>
  );
}

function SeedPicker({ onClose, onPick }: { onClose: () => void; onPick: (id: number, mut: number, v: number) => void }) {
  const s = useGame();
  const owned = SEEDS.filter((x) => (s.x.seeds[x.id] ?? 0) > 0);
  const special = specialSeeds(s);
  return (
    <Modal onClose={onClose} title="Choose a seed">
      {special.length > 0 && (
        <>
          <div className="label" style={{ marginTop: 0 }}>Special seeds · always grow their variant or mutation</div>
          <div className="seed-list" style={{ marginBottom: 12 }}>
            {special.map(({ seed: id, mut: m, v, n }) => (
              <button key={`${id}:${m}:${v}`} className="seed-row mutseed" style={{ ["--c" as string]: m >= 0 ? MUTATIONS[m].color : ["#a7b0bf", "#eef2f8", "#ffd35a", "#ff7aa0"][v & 3] }} onClick={() => onPick(id, m, v)}>
                <SeedIcon seed={id} />
                <div className="grow" style={{ textAlign: "left" }}><b>{SEEDS[id].name}</b> <span className="muted">×{n}</span><div className="small"><SeedFormTag v={v} mut={m} /></div></div>
                <span className="small muted nowrap">{dur(SEEDS[id].grow * 60_000)}</span>
              </button>
            ))}
          </div>
          {owned.length > 0 && <div className="label">Seeds</div>}
        </>
      )}
      <div className="seed-list">
        {owned.map((x) => (
          <button key={x.id} className="seed-row" onClick={() => onPick(x.id, -1, 0)}>
            <SeedIcon seed={x.id} />
            <div className="grow" style={{ textAlign: "left" }}><b>{x.name}</b> <span className="muted">×{s.x.seeds[x.id]}</span><div className="small muted">{x.blurb}</div></div>
            <span className="small muted nowrap">{dur(x.grow * 60_000)}</span>
          </button>
        ))}
      </div>
    </Modal>
  );
}

function HarvestModal({ h, onClose }: { h: Harvest; onClose: () => void }) {
  const s = useGame();
  const c = crystal(h.id);
  return (
    <Modal onClose={onClose} title={h.cracked ? "The chamber cracked!" : "Harvested"}>
      <Viewer id={h.id} variant={h.v} salt={h.salt} mut={h.mut} clarity={h.clarity} quality={pickQuality(s.settings.quality)} className="reveal-viewer" />
      <div className="row gap-s wrap" style={{ marginTop: 10 }}><TierBadge tier={c.tier} /><VariantTag v={h.v} /><MutTag mut={h.mut} />{h.isNew && <span className="pill">New entry</span>}</div>
      <h2 style={{ margin: "8px 0 4px" }}>{c.name}</h2>
      <div className="muted small">{carats(h.carats)} · clarity {h.clarity} · from a {SEEDS[h.seed].name}</div>
      <button className="btn primary block" style={{ marginTop: 14 }} onClick={onClose}>Lovely</button>
    </Modal>
  );
}

// ---------- seed catalogue ----------
function SeedBook() {
  const s = useGame();
  const [kind, setKind] = useState<"all" | "family" | "trace" | "habit" | "fusion" | "special">("all");
  const list = SEEDS.filter((x) => kind === "all" || x.kind === kind);
  const found = SEEDS.filter((x) => s.x.seedFirst[x.id]).length;
  const [open, setOpen] = useHist<number | null>("lab.seed", null);
  const forms = Object.values(s.x.sf).reduce((n, a) => n + a.length, 0);
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <span className="muted">{found} of {SEEDS.length} seed types found · {fmt(forms)} of {fmt(SEEDS.length * FORMS_PER)} seed forms harvested</span>
        <Seg value={kind} onChange={setKind} options={[{ id: "all", label: "All" }, { id: "family", label: "Mineral" }, { id: "trace", label: "Colour" }, { id: "habit", label: "Shape" }, { id: "fusion", label: "Fusion" }, { id: "special", label: "Special" }]} />
      </div>
      <div className="seed-grid">
        {list.map((x) => {
          const have = s.x.seeds[x.id] ?? 0;
          const seen = !!s.x.seedFirst[x.id];
          return (
            <button key={x.id} className={`seed-card ${seen ? "" : "unseen"}`} onClick={() => setOpen(x.id)}>
              <div className="row gap-s"><SeedIcon seed={x.id} /><div className="grow"><b>{x.name}</b><div className="small muted">{dur(x.grow * 60_000)} to grow · <span style={{ color: TIERS[Math.min(5, x.tier)].color }}>{TIERS[Math.min(5, x.tier)].name}</span></div></div>{have > 0 && <span className="pill">×{have}</span>}</div>
              <div className="small muted">{x.blurb}</div>
              <div className="seed-forms"><Bar value={s.x.sf[x.id]?.length ?? 0} max={FORMS_PER} /><span className="small faint">{s.x.sf[x.id]?.length ?? 0} / {FORMS_PER} forms</span></div>
              <div className="small faint">{x.only === "expedition" ? "Only from long expeditions." : x.kind === "fusion" ? `Drops once ${LAYERS[5].name} is open.` : seen ? `First found ${new Date(s.x.seedFirst[x.id]).toLocaleDateString()}` : "Not found yet."}{x.mutBoost > 4 && ` · ${x.mutBoost}× mutation odds`}{` · ${Math.round(seedMutChance(s, x, 1) * 100)}% mutation chance`}{x.variantBoost > 1 && ` · ${x.variantBoost}× variant odds`}{x.sizeBoost > 1 && ` · ${x.sizeBoost}× size`}</div>
            </button>
          );
        })}
      </div>
      {open !== null && <SeedPage id={open} onClose={() => setOpen(null)} />}
    </>
  );
}

/** A seed's full record: what it is, its odds, how it has grown for you, and every form it has given you. */
export function SeedPage({ id, onClose }: { id: number; onClose: () => void }) {
  const s = useGame();
  const ui = useUI();
  const x = SEEDS[id];
  const hs = s.x.harvests.filter((h) => h[1] === id);
  const codes = s.x.sf[id] ?? [];
  const counts = s.x.sfc[id] ?? {};
  const best = hs.reduce<(typeof hs)[number] | null>((b, h) => (!b || h[5] > b[5] ? h : b), null);
  const clearest = hs.reduce<(typeof hs)[number] | null>((b, h) => (!b || h[6] > b[6] ? h : b), null);
  let grown = 0;
  for (const k in counts) grown += counts[+k];
  const vGrown = VARIANTS.map((v) => { let n = 0; for (const k in counts) if (+k % 8 === v.id) n += counts[+k]; return n; });
  const mutGrown = new Map<number, number>();
  for (const k in counts) { const m = Math.floor(+k / 8) - 1; if (m >= 0) mutGrown.set(m, (mutGrown.get(m) ?? 0) + counts[+k]); }
  const mutated = [...mutGrown.values()].reduce((a, b) => a + b, 0);
  const mutSeen = [...new Set(codes.map((c) => Math.floor(c / 8) - 1).filter((m) => m >= 0))].sort((a, b) => (mutGrown.get(b) ?? 0) - (mutGrown.get(a) ?? 0) || a - b);
  const tier = TIERS[Math.min(5, x.tier)];
  const boosts = [x.mutBoost > 4 && `${x.mutBoost}× mutations`, x.variantBoost > 1 && `${x.variantBoost}× variants`, x.sizeBoost > 1 && `${x.sizeBoost}× size`, x.clarityBoost > 0 && `+${x.clarityBoost} clarity`].filter(Boolean) as string[];
  const empty = s.x.chambers.findIndex((c) => !c);
  // special seeds grouped by variant, rarest first
  const sp = specialSeeds(s, id);
  const vRank = (v: number) => (v & 3) * 2 + (v >= 4 ? 1 : 0);
  const bag = [...new Set(sp.map((f) => f.v))].sort((a, b) => vRank(b) - vRank(a)).map((v) => {
    const fs = sp.filter((f) => f.v === v);
    return { v, total: fs.reduce((a, f) => a + f.n, 0), plain: fs.filter((f) => f.mut < 0).reduce((a, f) => a + f.n, 0), muts: fs.filter((f) => f.mut >= 0).sort((a, b) => b.n - a.n).map((f) => [f.mut, f.n] as [number, number]) };
  });
  // seeds held per variant and per mutation (plain seeds count as Normal)
  const vHeld = VARIANTS.map((v) => sp.filter((f) => f.v === v.id).reduce((a, f) => a + f.n, 0) + (v.id === 0 ? s.x.seeds[id] ?? 0 : 0));
  const mHeld = new Map<number, number>();
  for (const f of sp) if (f.mut >= 0) mHeld.set(f.mut, (mHeld.get(f.mut) ?? 0) + f.n);
  const vTot = (v: number) => vHeld[v] + vGrown[v];
  const mTot = (m: number) => (mHeld.get(m) ?? 0) + (mutGrown.get(m) ?? 0);
  const mutList = [...new Set([...mutSeen, ...mHeld.keys()])].sort((a, b) => mTot(b) - mTot(a) || a - b);
  return (
    <Modal onClose={onClose} wide title={<span className="row gap-s"><SeedIcon seed={id} size={22} />{s.x.seedFirst[id] ? x.name : "Undiscovered seed"}</span>}>
      <div className="seedp-hero" style={{ ["--c" as string]: x.color }}>
        <span className="seedp-icon"><SeedIcon seed={id} size={54} /></span>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="row gap-s wrap" style={{ marginBottom: 4 }}>
            <span className="seedp-tag" style={{ ["--t" as string]: tier.color }}><i />{tier.name}</span>
            <span className="seedp-tag">{x.kind === "family" ? "Family seed" : x.kind === "trace" ? "Colour seed" : x.kind === "habit" ? "Shape seed" : x.kind === "fusion" ? "Fusion seed" : "Special seed"}</span>
            {boosts.map((b) => <span key={b} className="seedp-tag hot">{b}</span>)}
            {x.only && <span className="seedp-tag">Expeditions only</span>}
          </div>
          <p className="small muted" style={{ margin: 0 }}>{x.blurb}</p>
        </div>
      </div>
      {bag.length > 0 && (
        <div className="card tight" style={{ marginTop: 12, background: "var(--surface-2)" }}>
          <div className="label" style={{ marginTop: 0 }}>Special seeds in your bag · {fmt(bag.reduce((a, g) => a + g.total, 0))} · each always grows its variant or mutation</div>
          <div className="seedp-bag">
            {bag.map((g) => (
              <div key={g.v} className="seedp-bagrow">
                <span className="seedp-bagv">{g.v ? <VariantTag v={g.v} /> : <span className="small muted">Normal</span>}<b className="num">{fmt(g.total)}</b></span>
                <span className="seedp-bagm">
                  {g.plain > 0 && <span className="seedp-chip" title={`${g.plain} ${VARIANTS[g.v].name} seed${g.plain > 1 ? "s" : ""} with no mutation`}>plain <b>{g.plain}</b></span>}
                  {g.muts.map(([m, n]) => <span key={m} className="seedp-chip" style={{ ["--c" as string]: MUTATIONS[m].color }} title={`${VARIANTS[g.v].name} ${MUTATIONS[m].name} seed ×${n}`}><MutIcon mut={m} size={12} />{n > 1 && <b>{n}</b>}</span>)}
                </span>
              </div>
            ))}
          </div>
          <div className="small faint" style={{ marginTop: 6 }}>Hover an icon for its mutation.</div>
        </div>
      )}
      <div className="stat-strip" style={{ marginTop: 12 }}>
        <div><b>{seedsHeld(s, id)}</b><span>in your bag{seedsHeld(s, id) > (s.x.seeds[id] ?? 0) ? ` (${seedsHeld(s, id) - (s.x.seeds[id] ?? 0)} special)` : ""}</span></div>
        <div><b>{fmt(grown)}</b><span>harvested</span></div>
        <div><b>{fmt(mutated)}</b><span>mutated{grown ? ` (${Math.round((mutated / grown) * 100)}%)` : ""}</span></div>
        <div><b>{codes.length}<small className="faint">/{FORMS_PER}</small></b><span>forms</span></div>
        <div><b>{dur(seedGrowMs(s, x))}</b><span>grow time</span></div>
        <div><b>{Math.round(seedMutChance(s, x, 1) * 100)}%<small className="faint"> → {Math.round(seedMutChance(s, x, OVERGROW) * 100)}%</small></b><span>mutation odds, ready → overgrown</span></div>
        <div><b>{best ? carats(best[5]) : "None"}</b><span>biggest</span></div>
        <div><b>{clearest ? clearest[6] : "None"}</b><span>best clarity</span></div>
      </div>
      <div className="grid2" style={{ marginTop: 12 }}>
        <div className="card tight" style={{ background: "var(--surface-2)" }}>
          <div className="label" style={{ marginTop: 0 }}>Variants · {VARIANTS.filter((v) => vTot(v.id) || codes.some((c) => c % 8 === v.id)).length} / 8 · {fmt(VARIANTS.reduce((a, v) => a + vTot(v.id), 0))} found</div>
          <div className="seedp-vars">
            {VARIANTS.map((v) => (
              <div key={v.id} className={`seedp-var ${vTot(v.id) || codes.includes(v.id) ? "on" : ""}`} title={`${v.name}: ${vHeld[v.id]} held as seeds, ${vGrown[v.id]} grown`}>
                <i className={`vp m${v.id & 3} ${v.id >= 4 ? "sh" : ""}`} />
                <span className="grow">{v.name}</span>
                <span className="small faint">{vHeld[v.id] ? `${fmt(vHeld[v.id])} held` : ""}{vHeld[v.id] && vGrown[v.id] ? " · " : ""}{vGrown[v.id] ? `${fmt(vGrown[v.id])} grown` : ""}</span>
                <b className="num">{vTot(v.id) ? fmt(vTot(v.id)) : <span className="faint">0</span>}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="card tight" style={{ background: "var(--surface-2)" }}>
          <div className="label" style={{ marginTop: 0 }}>Mutations · {mutList.length} / {MUTATIONS.length} · {fmt(mutList.reduce((a, m) => a + mTot(m), 0))} found</div>
          {mutList.length ? (
            <div className="seedp-mlist">
              {mutList.map((m) => (
                <div key={m} className="seedp-mrow" style={{ ["--c" as string]: MUTATIONS[m].color }} title={`${MUTATIONS[m].name}: ${mHeld.get(m) ?? 0} held as seeds, ${mutGrown.get(m) ?? 0} grown. ${MUTATIONS[m].blurb}`}>
                  <MutIcon mut={m} size={12} />
                  <span className="grow ellipsis">{MUTATIONS[m].name}</span>
                  <b className="num">{fmt(mTot(m))}</b>
                </div>
              ))}
            </div>
          ) : <p className="small muted" style={{ margin: 0 }}>None yet. Let it overgrow, or buy a mutated seed at the trading post.</p>}
        </div>
      </div>
      <div className="card tight" style={{ marginTop: 12, background: "var(--surface-2)" }}>
        <FormsMap has={(mut, v) => codes.includes((mut + 1) * 8 + v)} count={(mut, v) => (s.x.sfc[id]?.[(mut + 1) * 8 + v] ?? 0) + (v ? s.x.vseeds?.[id]?.[(mut + 1) * 8 + v] ?? 0 : mut >= 0 ? s.x.mseeds[id]?.[mut] ?? 0 : s.x.seeds[id] ?? 0)} title="Every form from this seed" note="8 variants × 51 (plain + 50 mutations). Counts are seeds held plus crystals harvested. Owning a seed adds its form; harvesting fills in the rest." />
      </div>
      {hs.length > 0 && (
        <>
          <div className="label" style={{ marginTop: 12 }}>Recent harvests</div>
          <div className="thumb-row">
            {hs.slice(-12).reverse().map((h, i) => <button key={i} className="mini plain" onClick={() => ui.inspect(h[2], h[3])} title={`${crystal(h[2]).name}${h[4] >= 0 ? ` · ${MUTATIONS[h[4]].name}` : ""}`}><Thumb id={h[2]} variant={h[3]} mut={h[4]} size={52} /></button>)}
          </div>
        </>
      )}
      <div className="row gap-s wrap" style={{ marginTop: 14 }}>
        <button className="btn primary" disabled={!seedsHeld(s, id)} onClick={() => { onClose(); ui.nav("lab", "chamber"); }}>{seedsHeld(s, id) ? (empty >= 0 ? "Plant it in the Lab" : "Go to the Lab") : "None in your bag"}</button>
        {s.x.seedFirst[id] && <span className="small muted">First found {new Date(s.x.seedFirst[id]).toLocaleDateString()}</span>}
      </div>
    </Modal>
  );
}

// ---------- cutting ----------
import { CopyPicker, cutRequest, type Pick } from "./CopyPicker";
export { CopyPicker };

function Cutting() {
  const s = useGame();
  const ui = useUI();
  const [pick, setPick] = useState<Pick | null>(() => cutRequest.p);
  const [picking, setPicking] = useState(false);
  const [cut, setCut] = useState(0);
  useEffect(() => {
    cutRequest.p = null; // taken by the initial state above
    const on = () => { if (cutRequest.p) { setPick(cutRequest.p); cutRequest.p = null; } };
    window.addEventListener("cf-cut", on);
    return () => window.removeEventListener("cf-cut", on);
  }, []);
  const [sort, setSort] = useState<"new" | "value">("new");
  const gems = useMemo(() => s.x.gems.map((g, i) => ({ g, i, val: gemValue(s, g) })).sort((a, b) => (sort === "value" ? b.val - a.val : b.g[0] - a.g[0])), [s.x.gems.length, sort, store.rev]);
  const cost = pick ? cutCost(s, pick.id, cut, pick.v) : 0;
  return (
    <>
      <div className="grid2">
        <div className="card">
          <h3>Cut a gem</h3>
          <p className="small muted" style={{ marginTop: -6 }}>A cut gem is worth far more than the rough crystal, and mutations carry over. Cutting uses one copy.</p>
          {pick ? (
            <>
              <Viewer id={pick.id} variant={pick.v} salt={pick.spec?.[6] ?? s.best[pick.id]?.[2] ?? 1} mut={pick.spec?.[3] ?? -1} cut={cut} quality={pickQuality(s.settings.quality)} className="cut-viewer" />
              <div className="col gap-s" style={{ margin: "8px 0" }}><div className="row between gap-s wrap"><b>{crystal(pick.id).name}</b><TierBadge tier={crystal(pick.id).tier} /></div><CardTags id={pick.id} v={pick.v} mut={pick.spec ? pick.spec[3] : -1} /></div>
            </>
          ) : <div className="cut-empty" onClick={() => setPicking(true)}>Choose a crystal to cut</div>}
          <div className="cuts">
            {CUTS.map((c) => <button key={c.id} className={`btn sm ${cut === c.id ? "on" : ""}`} onClick={() => setCut(c.id)} title={c.blurb}>{c.name}</button>)}
          </div>
          <div className="small muted" style={{ margin: "8px 0" }}>{CUTS[cut].blurb} Sells for about {CUTS[cut].value * 6}× a melted copy, more with a good polish.</div>
          <div className="row gap-s">
            <button className="btn" onClick={() => setPicking(true)}>{pick ? "Change crystal" : "Choose crystal"}</button>
            <button className="btn primary grow" disabled={!pick || s.shards < cost} onClick={() => {
              if (!pick) return;
              const g = cutGem(pick.id, pick.v, cut, pick.spec);
              if (g === null) return;
              sfx.fuse();
              store.toast({ kind: "good", title: `${GRADES[g]} ${CUTS[cut].name}`, body: crystal(pick.id).name });
              setPick(null);
            }}>Cut <span className="cost"><Shard size={11} /> {fmt(cost)}</span></button>
          </div>
        </div>
        <div className="card">
          <div className="card-head"><h3>Your gems ({s.x.gems.length})</h3><Seg value={sort} onChange={setSort} options={[{ id: "new", label: "Newest" }, { id: "value", label: "Value" }]} /></div>
          {gems.length ? (
            <div className="gem-list">
              {gems.slice(0, 60).map(({ g, i, val }) => (
                <div key={g[0] + ":" + i} className="gem-row">
                  <button className="plain" onClick={() => ui.inspect(g[1], g[2])}><Thumb id={g[1]} variant={g[2]} mut={g[6]} cut={g[3]} salt={g[7]} size={56} /></button>
                  <div className="grow" style={{ minWidth: 0 }}>
                    <div className="ellipsis"><b>{crystal(g[1]).name}</b></div>
                    <div className="row gap-s wrap"><GemLabel cut={g[3]} grade={g[4]} /><span className="small muted">· {carats(g[5])}</span>{g[6] >= 0 && <MutTag mut={g[6]} />}</div>
                  </div>
                  <button className="btn sm" onClick={() => { const v = sellGem(i); if (v) { sfx.coin(); store.toast({ kind: "good", title: "Sold", body: `+${fmt(v)} shards` }); } }}>Sell <Shard size={11} /> {fmt(val)}</button>
                </div>
              ))}
            </div>
          ) : <Empty title="No gems yet" body="Cut your first crystal on the left." />}
        </div>
      </div>
      {picking && <CopyPicker title="Choose a crystal to cut" onClose={() => setPicking(false)} onPick={(p) => { setPick(p); setPicking(false); }} />}
    </>
  );
}

// ---------- alchemy ----------
function Alchemy() {
  const s = useGame();
  const [parts, setParts] = useState<[number, number][]>([]);
  const [picking, setPicking] = useState(false);
  const [res, setRes] = useState<AlchemyResult | null>(null);
  const pts = parts.reduce((a, [id, v]) => a + [1, 2, 4, 8, 16, 32][crystal(id).tier] * [1, 4, 15, 60][v & 3] * (v >= 4 ? 3 : 1), 0);
  return (
    <div className="grid2">
      <div className="card">
        <h3>Transmute</h3>
        <p className="small muted" style={{ marginTop: -6 }}>Dissolve three different crystals into deep trace elements, and maybe Quintessence: a trace no mine can reach. Rarer crystals give more.</p>
        <div className="alch-slots">
          {[0, 1, 2].map((i) => {
            const p = parts[i];
            return (
              <button key={i} className="alch-slot" onClick={() => (p ? setParts(parts.filter((_, j) => j !== i)) : setPicking(true))}>
                {p ? <><Thumb id={p[0]} variant={p[1]} size={72} salt={s.best[p[0]]?.[2] ?? 1} /><span className="small ellipsis">{crystal(p[0]).name}</span></> : <span className="muted">+ Add</span>}
              </button>
            );
          })}
        </div>
        <div className="small muted" style={{ margin: "10px 0" }}>Potency {pts} · Quintessence chance {Math.round(Math.min(0.95, pts / 30) * 100)}% · seed chance {Math.round(Math.min(0.5, pts / 80) * 100)}%</div>
        <button className="btn primary block" disabled={parts.length < 3} onClick={() => { const r = transmute(parts); if (r) { sfx.fuse(); setRes(r); setParts([]); } }}>Transmute</button>
        {res && (
          <div className="card tight" style={{ marginTop: 12, background: "var(--surface-2)" }}>
            <div className="label">Result</div>
            <div className="small">{res.traces.map(([t, n]) => `${n} ${TRACES[t].name}`).join(", ")}{res.quint ? `, ${res.quint} Quintessence` : ""}{res.seed !== null ? `, a ${SEEDS[res.seed].name}` : ""}</div>
          </div>
        )}
      </div>
      <div className="card">
        <h3>Quintessence</h3>
        <div className="stat-v" style={{ marginBottom: 6 }}>{s.x.quint}</div>
        <p className="small muted">Feed one to the forge and your next 10 forges have ten times the mutation odds, with a chance of the Quintessent mutation that can't be found any other way.</p>
        {s.x.quintForges > 0 && <div className="pill" style={{ marginBottom: 10 }}>Active: {s.x.quintForges} forges left</div>}
        <button className="btn block" disabled={s.x.quint < 1} onClick={() => { if (useQuint()) sfx.ignite(); }}>Feed the forge</button>
        <div className="small faint" style={{ marginTop: 12 }}>{s.x.alchemy} transmutations so far.</div>
      </div>
      {picking && <CopyPicker title="Choose a crystal to dissolve" mutated={false} exclude={parts.map((p) => p[0])} onClose={() => setPicking(false)} onPick={(p) => { setParts([...parts, [p.id, p.v]]); setPicking(false); }} />}
    </div>
  );
}

