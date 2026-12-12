import { useMemo, useState, type ReactNode } from "react";
import { PageHead } from "./PageHead";
import {
  VARIANTS, BASE_COUNT, CODEX_SIZE, COLOURS, TIER_TOTALS, WORLD_META, FAMILIES, HABITS, MINERALS, ORES, PAIRS, PER_MINERAL, TIERS, TINTS, TONES, TRACES, crystal, crystalId, homeSlot, pairKey, pairsFor, recipeOf, sisterOf, tintOf,
} from "../gen/catalog";
import { FamilyIcon, HabitIcon, Icon, MutIcon } from "./icons";
import { TierGem, TierLabel } from "./Collection";
import { Glossary } from "./Glossary";
import { MASTERY, hallFound, hallSize, tierOf, toNext } from "../game/museum";
import { ALL_FORMS, FORM_MULT, derived, mutIndex, store, toggleWish, useGame, codexRev, useSlowKey } from "../game/store";
import { BLOCKS, mineralBlocks, ownMask, sweptArr } from "../game/sweep-core";
import { CardTags, CellHover } from "./xcommon";
import { useUI, useHist } from "../App";
import { MAX_GOALS, pinGoal } from "../game/goals";
import { GroupSelect, Grouped, SavedViews, SortSelect, ViewChips, sectionOf, type GroupBy } from "./Sorting";
import { MutationBook, Notebook } from "./CodexExtras";
import { RarityTab } from "./Rarity";
import { Sweeper } from "./Sweeper";
import { MUTATIONS } from "../game/extras-data";
import { Empty, Progress, Seg, Thumb, TierBadge, VariantPips, VirtualGrid, fmt, pct } from "./common";

type Tab = "minerals" | "all" | "wish" | "mutations" | "rarity" | "sweeper";

export function Codex({ initial }: { initial?: string }) {
  const s = useGame();
  const d = derived(s);
  const deep = initial?.startsWith("m:") ? +initial.slice(2) : null;
  const [tab, setTab] = useHist<Tab>("codex.tab", deep !== null || !["minerals", "all", "wish", "mutations", "rarity", "sweeper"].includes(initial ?? "") ? "minerals" : (initial as Tab));
  const ui = useUI();
  const [help, setHelp] = useState(false);
  const mineral = deep;
  const setMineral = (m: number | null) => (m === null ? ui.back() : ui.nav("codex", `m:${m}`));
  return (
    <div className="page">
      <PageHead icon="codex" color="#8fb8ff" title="Codex" sub={<>Every crystal {WORLD_META.name} can grow: {fmt(CODEX_SIZE)} of them, and {fmt(ALL_FORMS)} forms counting mutations.</>}>
        <button className="btn sm" onClick={() => setHelp(true)}><Icon name="info" size={13} /> Glossary</button>
      </PageHead>
      {mineral === null && <CodexHero />}
      <div className="tabs-scroll">
        <Seg value={tab} onChange={(t) => { if (mineral !== null) ui.nav("codex", t); else setTab(t); }} options={[
          { id: "minerals", label: "Minerals" }, { id: "all", label: "All crystals" }, { id: "mutations", label: `Mutations ${Object.keys(s.x.mut).length}/${MUTATIONS.length}` }, { id: "rarity", label: "Rarity" }, { id: "sweeper", label: s.x.bay.open ? `Sweeper ${s.x.bay.slots.filter(Boolean).length}/${s.x.bay.slots.length}` : "Sweeper" },
          { id: "wish", label: `Wishlist${s.wish.length ? ` (${s.wish.length})` : ""}` },
        ]} />
      </div>
      {tab === "minerals" && (mineral === null ? <Minerals onOpen={setMineral} /> : <MineralPage id={mineral} onBack={() => setMineral(null)} onOpen={setMineral} />)}
      {tab === "all" && <AllCrystals />}
      {tab === "wish" && <Wishlist />}
      {tab === "mutations" && <MutationBook />}
      {tab === "rarity" && <RarityTab />}
      {tab === "sweeper" && <Sweeper />}
      {help && <Glossary onClose={() => setHelp(false)} />}
    </div>
  );
}

function Ring({ value, max, color, size = 92, children }: { value: number; max: number; color: string; size?: number; children: React.ReactNode }) {
  const r = 40, c = 2 * Math.PI * r, f = max ? Math.min(1, value / max) : 0;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--surface-3)" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${c * f} ${c}`} transform="rotate(-90 50 50)" />
      </svg>
      <div className="ring-in">{children}</div>
    </div>
  );
}

/** The dashboard at the top of the Codex: how much of this mine you've found, by tier, family, shape and colour. */
function CodexHero() {
  const s = useGame();
  const d = derived(s);
  const seen = useMemo(() => {
    const h = new Set<number>(), t = new Set<number>();
    for (const k in s.own) { if (!s.own[+k]) continue; const r = +k % PER_MINERAL; h.add(Math.floor(r / TINTS.length)); t.add(r % TINTS.length); }
    return { h: h.size, t: t.size };
  }, [d.codex]);
  const muts = Object.keys(s.x.mut).length;
  const mi = mutIndex(s);
  const mutN = mi.total;
  return (
    <div className="codex-hero" style={{ ["--mc" as string]: WORLD_META.color }}>
      <div className="ch-main">
        <Ring value={d.minerals} max={MINERALS.length} color={WORLD_META.color}><b>{d.minerals}</b><span>of {MINERALS.length}</span></Ring>
        <div style={{ minWidth: 0 }}>
          <div className="label" style={{ marginBottom: 2 }}>Crystals found</div>
          <div className="ch-big">{fmt(d.codex + mutN)}</div>
          <div className="small muted">{pct(d.codex + mutN, ALL_FORMS, 4)} of all {fmt(ALL_FORMS)} forms · the ring is minerals discovered</div>
          <div className="small ch-split"><span><b>{fmt(d.codex)}</b> normal of {fmt(CODEX_SIZE)}</span><span className="mut"><b>{fmt(mutN)}</b> mutated of {fmt(ALL_FORMS - CODEX_SIZE)}</span></div>
          <div className="ch-mini">
            <span><b>{seen.h}</b>/{HABITS.length} shapes</span>
            <span><b>{seen.t}</b>/{TINTS.length} colours</span>
            <span><b>{muts}</b>/{MUTATIONS.length} mutations</span>
            <span><b>{fmt(d.shiny)}</b> shiny</span>
          </div>
        </div>
      </div>
      <div className="ch-tiers">
        {TIERS.map((t) => (
          <div key={t.id} className="ch-tier" style={{ ["--c" as string]: t.color }}>
            <div className="row gap-s"><i className="tdot" /><span className="small">{t.name}</span></div>
            <b className="num">{fmt(d.tiers[t.id] + mi.tier[t.id])}</b>
            <span className="small faint num">of {fmt(TIER_TOTALS[t.id] * FORM_MULT)}</span>
            <div className="meter-b"><span style={{ width: `${Math.max(d.tiers[t.id] ? 2 : 0, ((d.tiers[t.id] + mi.tier[t.id]) / (TIER_TOTALS[t.id] * FORM_MULT)) * 100)}%`, background: t.color }} /></div>
          </div>
        ))}
      </div>
      <div className="ch-fams">
        {FAMILIES.map((f) => {
          const ms = MINERALS.filter((m) => m.family === f.id);
          const n = ms.filter((m) => s.minerals[m.id]).length;
          return (
            <div key={f.id} className="ch-fam" title={`${f.name}: ${n} of ${ms.length} minerals`}>
              <FamilyIcon family={f.id} size={16} color={f.color} />
              <span className="ch-fam-n">{f.short}</span>
              <span className="small faint num">{n}/{ms.length}</span>
              <div className="meter-b"><span style={{ width: `${(n / ms.length) * 100}%`, background: f.color }} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Show per-variant pips when one dot can't tell the whole story: two or more special variants, or any shiny. */
const showPips = (mk: number) => { let n = 0; for (let b = 1; b < 8; b++) if (mk & (1 << b)) n++; return n >= 2 || (mk & 0xf0) !== 0; };

/** Every form a mineral can take: its 8,000 normal crystals plus each of them with each mutation (8,000 × 51 = 408,000). */
const FORMS_PER_MINERAL = PER_MINERAL * FORM_MULT;
/** Mutated forms found, per mineral. */
const mutatedPerMineral = (s: ReturnType<typeof useGame>): number[] => mutIndex(s).mineral;

/** Every mineral's cover crystal in one pass over the Codex (was one pass per mineral). */
function allCovers(s: ReturnType<typeof useGame>): ({ id: number; v: number; salt: number } | null)[] {
  const best: ({ id: number; v: number; salt: number; sc: number } | null)[] = MINERALS.map(() => null);
  for (const k in s.own) {
    const id = +k;
    if (!s.own[id]) continue;
    const mid = Math.floor(id / PER_MINERAL);
    if (!s.minerals[mid]) continue;
    const b = s.best[id];
    const v = b ? b[3] : 0;
    const cur = best[mid];
    const sc = v * 100 + crystal(id).points;
    if (!cur || sc > cur.sc) best[mid] = { id, v, salt: b ? b[2] : 1, sc };
  }
  return best;
}

type MSort = "family" | "most" | "fewest" | "next" | "name" | "newest";
function Minerals({ onOpen }: { onOpen: (m: number) => void }) {
  const s = useGame();
  const d = derived(s);
  const [sort, setSort] = useState<MSort>("family");
  const [press, setPress] = useState<"all" | "normal" | "deep">("all");
  const [status, setStatus] = useState<"all" | "found" | "unfound" | "going">("all");
  const [shut, setShut] = useState<Set<number>>(new Set());
  const ui = useUI();
  const hf = hallFound(d.perMineral);
  const covers = useMemo(() => allCovers(s), [d.codex]);
  const mutPer = useMemo(() => mutatedPerMineral(s), [codexRev(s)]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = MINERALS.filter((m) => {
    if (press !== "all" && (press === "deep") !== m.deep) return false;
    const found = !!s.minerals[m.id];
    if (status === "found" && !found) return false;
    if (status === "unfound" && found) return false;
    if (status === "going" && (!found || d.perMineral[m.id] >= PER_MINERAL)) return false;
    return true;
  });
  const sorted = useMemo(() => {
    const l = [...shown];
    const pm = d.perMineral;
    if (sort === "most") l.sort((a, b) => pm[b.id] - pm[a.id] || a.id - b.id);
    else if (sort === "fewest") l.sort((a, b) => (s.minerals[b.id] ? 1 : 0) - (s.minerals[a.id] ? 1 : 0) || pm[a.id] - pm[b.id] || a.id - b.id);
    else if (sort === "next") l.sort((a, b) => { const na = toNext(pm[a.id], PER_MINERAL), nb = toNext(pm[b.id], PER_MINERAL); return (s.minerals[b.id] ? 1 : 0) - (s.minerals[a.id] ? 1 : 0) || (na.next === null ? 1 : 0) - (nb.next === null ? 1 : 0) || na.need - nb.need; });
    else if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "newest") l.sort((a, b) => (s.minerals[b.id] ?? 0) - (s.minerals[a.id] ?? 0));
    return l;
  }, [shown.length, sort, press, status, d.codex]);
  const card = (m: (typeof MINERALS)[number]) => {
    const found = !!s.minerals[m.id];
    const c = covers[m.id];
    const n = d.perMineral[m.id];
    const nx = toNext(n, PER_MINERAL);
    return (
      <button key={m.id} className={`mcard ${found ? "" : "locked"} ${n >= PER_MINERAL ? "done" : ""}`} style={{ ["--c" as string]: FAMILIES[m.family].color }} onClick={() => onOpen(m.id)}>
        <Thumb id={c?.id ?? crystalId(m.id, 0, 0)} variant={c?.v ?? 0} salt={c?.salt ?? 1} size={58} dim={!found} />
        <div className="grow">
          <div className="mc-name"><TierGem tier={nx.tier} size={11} /> {found ? m.name : "Undiscovered"}{m.deep && <Icon name="press" size={11} className="mc-deep" title="Deep Press" />}</div>
          <div className="mc-sub">{found ? (sort === "next" && nx.next !== null ? `${fmt(nx.need)} to ${MASTERY[nx.next].name}` : `${fmt(n + mutPer[m.id])} / ${fmt(FORMS_PER_MINERAL)}`) : FAMILIES[m.family].short}</div>
          {found && <div className="mc-split">{fmt(n)} normal · {fmt(mutPer[m.id])} mutated</div>}
          <Progress value={n + mutPer[m.id]} max={FORMS_PER_MINERAL} />
        </div>
      </button>
    );
  };
  const preset = (st: typeof status, so: MSort) => { setStatus(st); setSort(so); };
  // the grid only changes when the Codex or the filters do, not on every game tick
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const grid = useMemo(() => shown.length === 0 ? <Empty title="Nothing matches" body="Try another filter." /> : sort === "family" ? FAMILIES.map((f) => {
        const ms = shown.filter((m) => m.family === f.id);
        if (!ms.length) return null;
        const found = ms.filter((m) => s.minerals[m.id]).length;
        const open = !shut.has(f.id);
        const flip = () => { const n = new Set(shut); if (open) n.add(f.id); else n.delete(f.id); setShut(n); };
        return (
          <div key={f.id}>
            <div className="fam-head">
              <button className="plain row gap-s" onClick={flip} aria-expanded={open} style={{ minWidth: 0 }}><Icon name={open ? "chev-down" : "chev-right"} size={13} /><FamilyIcon family={f.id} size={18} color={f.color} /><h2>{f.name}</h2></button>
              <span className="small muted">{found} / {ms.length} minerals</span><span className="grow" />
              <button className="plain" onClick={() => ui.nav("museum", "map")} title="Open this hall in the Collection"><TierLabel tier={tierOf(hf[f.id], hallSize(f.id))} /></button>
            </div>
            {open && <div className="mgrid">{ms.map(card)}</div>}
          </div>
        );
      }) : <div className="mgrid">{sorted.map(card)}</div>, [d.codex, sort, press, status, shut, covers, mutPer, shown.length]);
  return (
    <>
      <p className="small muted desk-only" style={{ marginTop: 0 }}>Each mineral grows in {HABITS.length} shapes and {TINTS.length} colours ({fmt(PER_MINERAL)} crystals), and each crystal can carry any of {MUTATIONS.length} mutations ({fmt(FORMS_PER_MINERAL)} forms). Deep Press minerals are the pressed sisters of the first {BASE_COUNT}.</p>
      <div className="smart-lists">
        <span className="small muted">Quick lists</span>
        <button className={`chip ${status === "going" && sort === "next" ? "on" : ""}`} onClick={() => preset("going", "next")}>Closest to the next tier</button>
        <button className={`chip ${status === "found" && sort === "fewest" ? "on" : ""}`} onClick={() => preset("found", "fewest")}>Needs the most work</button>
        <button className={`chip ${status === "unfound" ? "on" : ""}`} onClick={() => preset("unfound", "family")}>Never found</button>
        <button className={`chip ${status === "found" && sort === "newest" ? "on" : ""}`} onClick={() => preset("found", "newest")}>Newest discoveries</button>
        {(status !== "all" || sort !== "family") && <button className="chip" onClick={() => preset("all", "family")}>Reset</button>}
      </div>
      <div className="inv-bar">
        <Seg value={press} onChange={setPress} options={[{ id: "all", label: "All" }, { id: "normal", label: "Normal" }, { id: "deep", label: "Deep" }]} />
        <SortSelect value={status} onChange={setStatus} options={[["all", "Found and not found"], ["found", "Found only"], ["going", "Not finished"], ["unfound", "Not found yet"]]} />
        <SortSelect value={sort} onChange={setSort} options={[["family", "Group by family"], ["next", "Closest to next tier"], ["most", "Most found"], ["fewest", "Fewest found"], ["newest", "Newest discovered"], ["name", "Name"]]} />
        <span className="small muted">{shown.length} mineral{shown.length === 1 ? "" : "s"}</span>
      </div>
      {grid}
    </>
  );
}

/** Owned-mask lookups for one mineral, gathered once. */
function mineralOwn(s: ReturnType<typeof useGame>, mid: number) {
  const lo = mid * PER_MINERAL, hi = lo + PER_MINERAL;
  const perHabit = new Array(HABITS.length).fill(0);
  const vcount = [0, 0, 0, 0, 0, 0, 0, 0];
  const perColour = new Array(COLOURS.length).fill(0);
  const perTone = new Array(TONES.length).fill(0);
  const habitFound = new Array(HABITS.length).fill(0);
  let found = 0;
  // mutations seen on this mineral: mutation id -> distinct crystals carrying it, and cells with any mutated form
  const mutN = new Array(MUTATIONS.length).fill(0);
  const mutCells = new Set<number>();
  const mutOwn: Map<number, number>[] = MUTATIONS.map(() => new Map());
  let mutTotal = 0;
  for (const k in s.x.mf) {
    const id = +k;
    if (id < lo || id >= hi) continue;
    const seen = new Set<number>();
    for (const code of s.x.mf[id]) {
      const mu = Math.floor(code / 8);
      seen.add(mu);
      const mo = mutOwn[mu];
      if (mo) mo.set(id, (mo.get(id) ?? 0) | (1 << (code % 8)));
    }
    mutTotal += seen.size;
    seen.forEach((m) => { if (m < mutN.length) mutN[m]++; });
    if (seen.size) mutCells.add(id);
  }
  for (const k in s.x.fc) {
    const id = +k;
    if (id < lo || id >= hi) continue;
    const n = s.x.fc[id].reduce((a, b) => a + b, 0);
    found += n;
    habitFound[Math.floor((id - lo) / TINTS.length)] += n;
  }
  for (const k in s.own) {
    const id = +k;
    const mk = s.own[id];
    if (id < lo || id >= hi || !mk) continue;
    const r = id - lo, h = Math.floor(r / TINTS.length), t = r % TINTS.length;
    perHabit[h]++;
    perColour[Math.floor(t / TONES.length)]++;
    perTone[t % TONES.length]++;
    for (let v = 0; v < 8; v++) if (mk & (1 << v)) vcount[v]++;
  }
  // blocks charted by the sweeper count as fully found, and as one grown crystal each
  const sw = sweptArr(s), mi = Math.floor(lo / PER_MINERAL);
  const nb = mineralBlocks(s, mi);
  if (nb) { found += nb * PER_MINERAL; for (let h = 0; h < habitFound.length; h++) habitFound[h] += nb * TINTS.length; }
  if (sw[mi * BLOCKS]) {
    perHabit.fill(TINTS.length);
    perColour.fill(PER_MINERAL / perColour.length);
    perTone.fill(PER_MINERAL / perTone.length);
  }
  for (let mu = 0; mu < mutN.length; mu++) if (sw[mi * BLOCKS + mu + 1]) mutN[mu] = PER_MINERAL;
  mutTotal = mutN.reduce((a, b) => a + b, 0);
  return { perHabit, vcount, perColour, perTone, habitFound, found, mutN, mutCells, mutOwn, mutTotal };
}

function MineralPage({ id, onBack, onOpen }: { id: number; onBack: () => void; onOpen: (m: number) => void }) {
  const s = useGame();
  const ui = useUI();
  const m = MINERALS[id];
  const d = derived(s);
  const found = !!s.minerals[id];
  const [shape, setShape] = useState(0);
  const [view, setView] = useState(-1); // -1 normal crystals, otherwise a mutation id
  const pairs = pairsFor(id).filter(([a, b]) => s.recipes[pairKey(a, b)]);
  const slow = useSlowKey(s.counters.crystals);
  const o = useMemo(() => mineralOwn(s, id), [id, codexRev(s), slow]); // eslint-disable-line react-hooks/exhaustive-deps
  const sis = sisterOf(id);
  const vmap = view >= 0 ? o.mutOwn[view] : null;
  const swV = view >= 0 && sweptArr(s)[id * BLOCKS + view + 1] === 1;
  const maskOf = (cid: number) => (vmap ? vmap.get(cid) ?? (swV ? 1 : 0) : ownMask(s, cid));
  const perHabitV = useMemo(() => {
    if (!vmap) return o.perHabit;
    if (swV) return new Array(HABITS.length).fill(TINTS.length);
    const a = new Array(HABITS.length).fill(0);
    vmap.forEach((_, cid) => { a[Math.floor((cid - id * PER_MINERAL) / TINTS.length)]++; });
    return a;
  }, [o, view, id]); // eslint-disable-line react-hooks/exhaustive-deps
  const shapeN = perHabitV[shape];
  const vm = view >= 0 ? MUTATIONS[view] : null;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const toneGrid = useMemo(() => (
        <div className="tone-grid">
          {TRACES.map((tr) => (
            <div key={tr.id} className="tg-row">
              <span className="tg-label">{tr.name}</span>
              <div className="tg-cells">
                {COLOURS.filter((c) => c.trace === tr.id).map((c) => (
                  <div key={c.id} className="tg-colour" title={c.name}>
                    {TONES.map((tn) => {
                      const t = tintOf(c.id, tn.id);
                      const cid = crystalId(id, shape, t);
                      const mk = maskOf(cid);
                      const top = mk & 8 || mk & 128 ? 3 : mk & 4 || mk & 64 ? 2 : mk & 2 || mk & 32 ? 1 : 0;
                      return (
                        <button
                          key={tn.id}
                          className={`cell ${mk ? "own" : ""} ${top ? `v${top}` : ""} ${mk & 0xf0 ? "shiny" : ""} ${s.wish.includes(cid) ? "wish" : ""} ${!vmap && o.mutCells.has(cid) ? "mutd" : ""}`}
                          style={{ ["--c" as string]: TINTS[t].hex }}
                          data-cid={cid}
                          onClick={() => ui.inspect(cid)}
                        >{mk & 0xf0 ? <i className="shn" /> : null}{showPips(mk) ? <span className="vpips">{[1, 2, 3, 4, 5, 6, 7].filter((b) => mk & (1 << b)).map((b) => <i key={b} className={`vp m${b & 3} ${b >= 4 ? "sh" : ""}`} />)}</span> : null}</button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
  ), [id, shape, d.codex, s.wish.length, o, view]);
  const h = HABITS[shape];
  return (
    <div>
      <div className="row gap wrap" style={{ marginBottom: 14 }}>
        <button className="btn sm" onClick={onBack}><Icon name="arrow-left" size={12} /> Back</button>
        <span className="grow" />
        {s.minerals[id] && (s.x.goals.some((g) => g.kind === "mineral" && g.id === id)
          ? <span className="small muted">Pinned as a goal</span>
          : <button className="btn sm" disabled={s.x.goals.length >= MAX_GOALS} title={s.x.goals.length >= MAX_GOALS ? `You can pin up to ${MAX_GOALS} goals` : "Show progress to the next tier on the Forge"} onClick={() => { const e = pinGoal("mineral", id); if (e) store.toast({ kind: "warn", title: e }); else store.toast({ kind: "good", title: `${MINERALS[id].name} pinned`, body: "Its progress shows on the Forge" }); }}>Pin as goal</button>)}
        <button className="btn sm ghost" disabled={id === 0} onClick={() => onOpen(id - 1)}>Prev</button>
        <button className="btn sm ghost" disabled={id === MINERALS.length - 1} onClick={() => onOpen(id + 1)}>Next</button>
      </div>
      <div className="card">
        <div className="row gap-l wrap">
          <Thumb id={crystalId(id, 0, 0)} size={96} dim={!found} />
          <div className="grow" style={{ minWidth: 200 }}>
            <div style={{ marginBottom: 4 }}><TierLabel tier={tierOf(d.perMineral[id], PER_MINERAL)} /></div>
            <h2>{found ? m.name : `Undiscovered ${FAMILIES[m.family].short.toLowerCase()} mineral`}</h2>
            <div className="muted small" style={{ margin: "4px 0 8px" }}>{FAMILIES[m.family].name}{m.deep ? " · Deep Press" : ""} · {found ? `${m.formula} · ` : ""}{m.system} · {m.lustre} · hardness {m.hardness}</div>
            {found && <p className="blurb" style={{ margin: 0 }}>{m.blurb}</p>}
            <button className="link small" style={{ marginTop: 6 }} onClick={() => onOpen(sis)}>{m.deep ? "Normal" : "Deep Press"} sister: {s.minerals[sis] ? MINERALS[sis].name : "undiscovered"}</button>
          </div>
        </div>
        <div className="stat-strip" style={{ marginTop: 12 }}>
          <div><b>{fmt(d.perMineral[id] + o.mutTotal)}</b><span>of {fmt(FORMS_PER_MINERAL)} forms</span></div>
          <div><b>{fmt(d.perMineral[id])}</b><span>of {fmt(PER_MINERAL)} normal</span></div>
          <div><b>{fmt(o.mutTotal)}</b><span>of {fmt(PER_MINERAL * MUTATIONS.length)} mutated</span></div>
          <div><b>{fmt(o.found)}</b><span>found in total</span></div>
          <div><b>{o.perHabit.filter(Boolean).length}</b><span>of {HABITS.length} shapes</span></div>
          <div><b>{o.perColour.filter(Boolean).length}</b><span>of {COLOURS.length} colours</span></div>
          <div><b>{o.vcount[1]} · {o.vcount[2]} · {o.vcount[3]}</b><span>Silver · Gold · Rainbow</span></div>
          <div><b>{o.vcount[4] + o.vcount[5] + o.vcount[6] + o.vcount[7]}</b><span>Shiny</span></div>
        </div>
        <div className="small muted" style={{ marginTop: 8 }}>Recipe: {pairs.length ? pairs.map(([a, b]) => `${ORES[a].name} + ${ORES[b].name}${m.deep ? " (Deep Press)" : ""}`).join(", ") : "not found yet"}</div>
      </div>
      {found && <Notebook id={id} />}
      {found && <MineralMutations o={o} name={m.name} normal={d.perMineral[id]} view={view} setView={setView} />}
      <div className="card">
        <div className="card-head">
          <h3>Shapes{vm ? <> · <span style={{ color: vm.color }}>{vm.name}</span></> : null} <span className="muted small" style={{ fontWeight: 500 }}>· {perHabitV.filter((n) => n >= TINTS.length).length} of {HABITS.length} complete</span></h3>
          <span className="small muted">Pick a shape to see its {TINTS.length} colours.</span>
        </div>
        <CellHover><div className="shape-chips">
          {HABITS.map((hb) => {
            const n = perHabitV[hb.id];
            return (
              <button key={hb.id} className={`shape-chip ${shape === hb.id ? "on" : ""} ${n ? "" : "none"} ${n >= TINTS.length ? "done" : ""}`} onClick={() => setShape(hb.id)} data-shape={`${id}:${hb.id}`}>
                <HabitIcon habit={hb.id} size={20} />
                <span className="sc-gem"><TierGem tier={tierOf(n, TINTS.length)} size={10} /></span>
                <span className="sc-name">{hb.name}</span>
                <span className="sc-n">{n >= TINTS.length ? "Complete" : `${n}/${TINTS.length}`}{!vm && o.habitFound[hb.id] ? ` · ×${fmt(o.habitFound[hb.id])}` : ""}</span>
                {n >= TINTS.length && <span className="sc-done"><Icon name="check" size={11} /></span>}
                <i className="sc-bar" style={{ width: `${(n / TINTS.length) * 100}%` }} />
              </button>
            );
          })}
        </div></CellHover>
      </div>
      <div className="card">
        <div className="card-head">
          <h3><HabitIcon habit={shape} size={16} /> {vm ? <span style={{ color: vm.color }}>{vm.name} </span> : null}{h.name} · {shapeN >= TINTS.length ? "Complete" : `${shapeN} / ${TINTS.length}`}{!vm && <span className="muted small" style={{ fontWeight: 500 }}> · found {fmt(o.habitFound[shape])}×</span>}</h3>
          <span className="small muted">One row per trace element: five colours, each in five tones (Pure, Pale, Dusky, Misty, Vivid). Tap any cell.</span>
        </div>
        <CellHover mid={id} view={view}>{toneGrid}</CellHover>
        <div className="tg-legend small muted">
          <span><i className="cell own" style={{ ["--c" as string]: "#8aa" }} /> owned</span>
          <span><i className="cell" style={{ ["--c" as string]: "#8aa" }} /> missing</span>
          <span><i className="cell own v1" style={{ ["--c" as string]: "#8aa" }} /> Silver</span>
          <span><i className="cell own v2" style={{ ["--c" as string]: "#8aa" }} /> Gold</span>
          <span><i className="cell own v3" style={{ ["--c" as string]: "#8aa" }} /> Rainbow</span>
          <span><i className="cell own shiny" style={{ ["--c" as string]: "#8aa" }}><i className="shn" /></i> Shiny</span>
          {!vm && <span><i className="cell own mutd" style={{ ["--c" as string]: "#8aa" }} /> has a mutation</span>}
        </div>
      </div>
    </div>
  );
}

/** What you're collecting on this mineral: the normal crystals or one mutation's forms. */
function MineralMutations({ o, name, normal, view, setView }: { o: ReturnType<typeof mineralOwn>; name: string; normal: number; view: number; setView: (v: number) => void }) {
  const s = useGame();
  const all = PER_MINERAL * MUTATIONS.length;
  // mutN counts crystals with each mutation, and a whole swept block as all 8,000
  const done = o.mutN.filter((n) => n >= PER_MINERAL).length;
  const chip = (v: number, label: ReactNode, icon: ReactNode, n: number, color: string, known = true) => (
    <button key={v} className={`mm ${n ? "on" : ""} ${view === v ? "sel" : ""} ${n >= PER_MINERAL ? "done" : ""}`} style={{ ["--c" as string]: color }} onClick={() => setView(v)} aria-pressed={view === v} title={known ? undefined : "Not found anywhere yet"}>
      <span className="mm-i">{icon}</span>
      <span className="mm-t"><b>{label}</b><small>{n >= PER_MINERAL ? "Complete" : `${fmt(n)} / ${fmt(PER_MINERAL)}`}</small><i className="mm-bar"><span style={{ width: `${Math.max(n ? 2 : 0, (n / PER_MINERAL) * 100)}%` }} /></i></span>
      {n >= PER_MINERAL && <span className="mm-done"><Icon name="check" size={11} /></span>}
    </button>
  );
  return (
    <div className="card mm-card">
      <div className="card-head">
        <h3><Icon name="mutation" size={14} /> Mutation Codex</h3>
        <span className="small muted">Pick what to browse below. Every one of the {fmt(PER_MINERAL)} {name} crystals can carry each of the {MUTATIONS.length} mutations.</span>
      </div>
      <div className="mm-sum">
        <div><b>{fmt(o.mutTotal)}</b><span>of {fmt(all)} mutated forms</span></div>
        <div><b>{o.mutN.filter(Boolean).length}</b><span>of {MUTATIONS.length} mutations found here</span></div>
        <div><b>{done}</b><span>mutations complete</span></div>
        <div className="mm-sum-bar"><Progress value={o.mutTotal} max={all} color="#c9a8ff" /></div>
      </div>
      <div className="mm-grid">
        {chip(-1, "Normal crystals", <Icon name="cluster" size={18} />, normal, "#8fb8ff")}
        {MUTATIONS.map((mt) => {
          const n = o.mutN[mt.id];
          const known = !!s.x.mutFirst[mt.id] || n > 0;
          return chip(mt.id, known ? mt.name : "???", <MutIcon mut={mt.id} size={18} />, n, mt.color, known);
        })}
      </div>
    </div>
  );
}

const SEARCH_CAP = 3000;

function AllCrystals() {
  const s = useGame();
  const ui = useUI();
  const [q, setQ] = useState("");
  const [own, setOwn] = useState<"owned" | "missing" | "all">("owned");
  const [tier, setTier] = useState(-1);
  const [fam, setFam] = useState(-1);
  const [trace, setTrace] = useState(-1);
  const [habit, setHabit] = useState(-1);
  const [vf, setVf] = useState(-1);
  const [mineral, setMineral] = useState(-1);
  const [sort, setSort] = useState<"id" | "rarity" | "recent" | "most" | "fewest" | "name">("rarity");
  const [group, setGroup] = useState<GroupBy>("none");
  const total = (id: number) => (s.x.fc[id] ?? [0]).reduce((a, b) => a + b, 0) + mineralBlocks(s, Math.floor(id / PER_MINERAL));
  const slowAll = useSlowKey(sort === "most" || sort === "fewest" || sort === "recent" ? s.counters.crystals : 0);
  const ids = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const out: number[] = [];
    const test = (id: number) => {
      const c = crystal(id);
      if (tier >= 0 && c.tier !== tier) return false;
      if (fam >= 0 && c.mineral.family !== fam) return false;
      if (mineral >= 0 && c.mineral.id !== mineral) return false;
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
      // two million crystals: only search the minerals you've discovered, and stop at a few thousand hits
      const mids = Object.keys(s.minerals).map(Number).filter((m) => (fam < 0 || MINERALS[m].family === fam) && (mineral < 0 || m === mineral)).sort((a, b) => a - b);
      outer: for (const mid of mids) {
        for (let h = 0; h < HABITS.length; h++) {
          if (habit >= 0 && h !== habit) continue;
          for (let t = 0; t < TINTS.length; t++) {
            if (trace >= 0 && TINTS[t].trace !== trace) continue;
            const id = mid * PER_MINERAL + h * TINTS.length + t;
            if (own === "missing" && s.own[id]) continue;
            if (test(id)) out.push(id);
            if (out.length >= SEARCH_CAP) break outer;
          }
        }
      }
    }
    if (sort === "rarity") out.sort((a, b) => crystal(b).points - crystal(a).points || a - b);
    else if (sort === "recent") out.sort((a, b) => (s.x.first[b] ?? s.best[b]?.[4] ?? 0) - (s.x.first[a] ?? s.best[a]?.[4] ?? 0));
    else if (sort === "most") out.sort((a, b) => total(b) - total(a) || a - b);
    else if (sort === "fewest") out.sort((a, b) => total(a) - total(b) || a - b);
    else if (sort === "name") out.sort((a, b) => crystal(a).name.localeCompare(crystal(b).name));
    else out.sort((a, b) => a - b);
    return out;
  }, [q, own, tier, fam, trace, habit, vf, mineral, sort, codexRev(s), slowAll]); // eslint-disable-line react-hooks/exhaustive-deps
  const preset = (o: typeof own, so: typeof sort) => { setOwn(o); setSort(so); };
  const applyView = (v: Record<string, unknown>) => {
    const n = (k: string) => (typeof v[k] === "number" ? (v[k] as number) : -1);
    setQ((v.q as string) ?? ""); setOwn((v.own as typeof own) ?? "owned"); setTier(n("tier")); setFam(n("fam")); setTrace(n("trace"));
    setHabit(n("habit")); setVf(n("vf")); setMineral(n("mineral")); setSort((v.sort as typeof sort) ?? "rarity"); setGroup((v.group as GroupBy) ?? "none");
  };
  const cardOf = (id: number) => {
    const c = crystal(id);
    const mk = s.own[id] ?? 0;
    const b = s.best[id];
    const n = total(id);
    return (
      <button className={`ccard ${mk ? "" : "unowned"}`} onClick={() => ui.inspect(id)}>
        {n > 1 && <span className="cc-count" title="Total found">×{fmt(n)}</span>}
        <Thumb id={id} variant={b?.[3] ?? 0} salt={b?.[2] ?? 1} size={130} dim={!mk} />
        <span className="cc-name">{c.name}</span>
        <span className="cc-meta"><TierBadge tier={c.tier} />{mk ? <VariantPips mask={mk} /> : null}</span>
        <CardTags id={id} v={b?.[3] ?? 0} />
      </button>
    );
  };
  return (
    <>
      <div className="smart-lists">
        <span className="small muted">Quick lists</span>
        <button className={`chip ${own === "owned" && sort === "rarity" ? "on" : ""}`} onClick={() => preset("owned", "rarity")}>Rarest found</button>
        <button className={`chip ${own === "owned" && sort === "recent" ? "on" : ""}`} onClick={() => preset("owned", "recent")}>Newest finds</button>
        <button className={`chip ${own === "owned" && sort === "most" ? "on" : ""}`} onClick={() => preset("owned", "most")}>Grown the most</button>
        <button className={`chip ${own === "owned" && sort === "fewest" ? "on" : ""}`} onClick={() => preset("owned", "fewest")}>Found only once</button>
        <button className={`chip ${own === "missing" ? "on" : ""}`} onClick={() => preset("missing", "rarity")}>Never found, in minerals you know</button>
        <ViewChips where="codex" apply={applyView} />
      </div>
      <div className="filters">
        <input className="input sm" placeholder={`Search: ${COLOURS[12].name.toLowerCase()} ${HABITS[13].name.toLowerCase()}, ${MINERALS[homeSlot.mineral("Diamond")].name.toLowerCase()}…`} value={q} onChange={(e) => setQ(e.target.value)} />
        <Seg value={own} onChange={setOwn} options={[{ id: "owned", label: "Owned" }, { id: "missing", label: "Missing" }, { id: "all", label: "All" }]} />
      </div>
      <div className="filters">
        <select className="input sm auto" value={tier} onChange={(e) => setTier(+e.target.value)}><option value={-1}>Any rarity</option>{TIERS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
        <select className="input sm auto" value={mineral} onChange={(e) => setMineral(+e.target.value)}><option value={-1}>Any mineral</option>{MINERALS.filter((m) => s.minerals[m.id]).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
        <select className="input sm auto" value={fam} onChange={(e) => setFam(+e.target.value)}><option value={-1}>Any family</option>{FAMILIES.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</select>
        <select className="input sm auto" value={trace} onChange={(e) => setTrace(+e.target.value)}><option value={-1}>Any trace</option>{TRACES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
        <select className="input sm auto" value={habit} onChange={(e) => setHabit(+e.target.value)}><option value={-1}>Any shape</option>{HABITS.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}</select>
        <select className="input sm auto" value={vf} onChange={(e) => setVf(+e.target.value)}><option value={-1}>Any variant</option>{["Normal", "Silver", "Gold", "Rainbow", "Shiny", "Shiny Silver", "Shiny Gold", "Shiny Rainbow"].map((n, i) => <option key={i} value={i}>{n}</option>)}</select>
        <select className="input sm auto" value={sort} onChange={(e) => setSort(e.target.value as "id")}><option value="rarity">Rarest first</option><option value="recent">Newest first</option><option value="most">Most found</option><option value="fewest">Fewest found</option><option value="name">Name</option><option value="id">Catalogue order</option></select>
        <GroupSelect value={group} onChange={setGroup} options={["none", "rarity", "family", "mineral", "colour", "tone", "shape"]} />
        <SavedViews where="codex" state={{ q, own, tier, fam, trace, habit, vf, mineral, sort, group }} apply={applyView} />
        <span className="small muted">{ids.length >= SEARCH_CAP && own !== "owned" ? `First ${fmt(SEARCH_CAP)} matches` : `${fmt(ids.length)} crystal${ids.length === 1 ? "" : "s"}`}</span>
      </div>
      {ids.length === 0 ? <div className="empty"><div className="empty-t">Nothing here yet</div><div className="empty-b">Grow some crystals in the Forge, or change the filters.</div></div> : (
        group === "none" ? <VirtualGrid items={ids} minCol={150} rowH={238} render={cardOf} /> : <Grouped items={ids} sectionFor={(id) => sectionOf(group, id)} render={cardOf} />
      )}
    </>
  );
}

export function Recipes({ onOpen }: { onOpen: (m: number) => void }) {
  const s = useGame();
  const tried = Object.keys(s.recipes).length;
  const open = ORES.filter((o) => o.layer < s.layers);
  const [deep, setDeep] = useState(false);
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 10 }}>
        <p className="lead" style={{ margin: 0 }}>Every pair of ores makes exactly one mineral, and the Deep Press turns the same pair into its pressed sister. You've tried {tried} of {PAIRS.length} pairs.</p>
        <Seg value={deep ? "d" : "n"} onChange={(v) => setDeep(v === "d")} options={[{ id: "n", label: "Normal" }, { id: "d", label: "Deep Press" }]} />
      </div>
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
              const m = MINERALS[recipeOf(a.id, b.id, deep)];
              const known = (deep ? !!s.minerals[m.id] : !!s.recipes[k]) || s.up.assay >= 2;
              const fam = s.up.assay >= 1;
              return (
                <span key={b.id} className={`rt-cell ${known ? "" : "unknown"}`} title={known ? `${m.name} · forged ${s.recipes[k] ?? 0}×` : ""} onClick={() => known && onOpen(m.id)} style={known ? { cursor: "var(--cur-ptr, pointer)" } : undefined}>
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
  if (!s.wish.length) return <div className="empty"><div className="empty-t">Your wishlist is empty</div><div className="empty-b">Open any crystal and tap Wishlist. It shows up beside the Forge with a button to load its recipe.</div></div>;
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
