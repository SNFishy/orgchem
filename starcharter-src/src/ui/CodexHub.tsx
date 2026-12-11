// The Codex, laid out like Crystal Forge's: a dashboard on top, then every kind of world grouped by family,
// a page per kind, the mutation book, how rare each form is, and the wishlist.
import { useMemo, useState, type ReactNode } from "react";
import { ARCHETYPES, CODEX, CODEX_BY_ID, STRAINS, TIERS, VARIANTS, VARIANT_ENTRIES, type CodexEntry } from "../gen/catalog";
import { MUTATIONS, MUTATION_ODDS } from "../gen/collect";
import { decodePlanet } from "../game/collect";
import { codexCount, useGame } from "../game/store";
import { toggleWish } from "../game/features";
import { tierColor, tierName, toNext } from "../game/museum";
import type { SaveData } from "../game/types";
import { Ico, Glyph } from "./icons";
import { Empty, PagedGrid, Portrait, Progress, Seg, fmt, pct } from "./common";
import { CodexCard, EntryArt, bestVariant, samplePlanet } from "./Atlas";
import { getPlanet } from "../gen/universe";

// ---------------------------------------------------------------- families and kinds

export interface Kind { id: string; name: string; fam: string; entries: CodexEntry[]; blurb: string }
export interface Family { id: string; name: string; short: string; color: string; icon: string; kinds: Kind[] }

const FAM_COLORS = ["#9a979e", "#e0b26b", "#4ea8ff", "#5fd39a", "#3fbf6a", "#a8d8e8", "#cfefff", "#ff7a2f", "#b8e04a", "#e0a86b", "#6fb8ff", "#ff8ad8", "#c9a8ff", "#8a8f99", "#c0582c", "#7dffb5", "#ffd36b", "#b27cff"];
const CHAPTER_FAMS: { ch: CodexEntry["chapter"]; name: string; short: string; color: string; icon: string }[] = [
  { ch: "colossal", name: "Colossal worlds", short: "Colossal", color: "#c8b48a", icon: "g:monolith:#c8b48a" },
  { ch: "anomalies", name: "Anomalies", short: "Anomaly", color: "#ff8ad8", icon: "g:eye:#ff8ad8" },
  { ch: "stars", name: "Stars", short: "Stars", color: "#ffd36b", icon: "g:star:#ffd36b" },
  { ch: "phenomena", name: "Phenomena", short: "Phenomena", color: "#b27cff", icon: "g:comet:#b27cff" },
];

export const FAMILIES: Family[] = [
  ...ARCHETYPES.map((a, i) => ({
    id: a.id,
    name: a.name.endsWith("s") ? a.name : `${a.name}s`,
    short: a.name.replace(" World", "").replace("Gas Giant", "Gas giant"),
    color: FAM_COLORS[i % FAM_COLORS.length],
    icon: a.icon,
    kinds: a.subtypes.map((st) => {
      const entries = CODEX.filter((e) => e.chapter === "planets" && e.archetype === a.id && e.subtype === st.key);
      return { id: `${a.id}.${st.key}`, name: entries[0]?.baseName ?? st.name, fam: a.id, entries, blurb: st.blurb };
    }).filter((k) => k.entries.length),
  })),
  ...CHAPTER_FAMS.map((c) => ({
    id: c.ch, name: c.name, short: c.short, color: c.color, icon: c.icon,
    kinds: CODEX.filter((e) => e.chapter === c.ch).map((e) => ({ id: e.id, name: e.name, fam: c.ch, entries: [e], blurb: e.blurb })),
  })),
];
export const FAM_BY_ID = Object.fromEntries(FAMILIES.map((f) => [f.id, f])) as Record<string, Family>;
export const KINDS: Kind[] = FAMILIES.flatMap((f) => f.kinds);
export const KIND_BY_ID = Object.fromEntries(KINDS.map((k) => [k.id, k])) as Record<string, Kind>;
export const kindOfEntry = (e: CodexEntry) => (e.chapter === "planets" ? `${e.archetype}.${e.subtype}` : e.id);

/** Every form: each entry once, plus each variant-capable entry with each mutation. */
const MUT_N = MUTATIONS.length;
export const ALL_FORMS = CODEX.length + VARIANT_ENTRIES.length * MUT_N;
const formsOf = (e: CodexEntry) => 1 + (e.variants ? MUT_N : 0);
const kindForms = (k: Kind) => k.entries.reduce((a, e) => a + formsOf(e), 0);
const TIER_TOTALS = TIERS.map((t) => CODEX.filter((e) => e.tier === t.id).reduce((a, e) => a + formsOf(e), 0));
const MORPH_KEYS = [...new Set(CODEX.filter((e) => e.morph).map((e) => e.morph!))];

// ---------------------------------------------------------------- one pass over the save

export interface CodexIndex {
  found: number; mutated: number; mutPer: Record<string, number>; strains: number; morphs: number; shiny: number;
  tiers: number[]; kindsFound: number; famFound: Record<string, number>;
}
let ixMemo: { s: SaveData; key: string; v: CodexIndex } | null = null;
export function codexIndex(s: SaveData): CodexIndex {
  const key = `${codexCount(s)}|${Object.keys(s.col.combos).length}|${Object.values(s.col.mutsSeen).reduce((a, b) => a + b, 0)}|${Object.keys(s.vars).length}`;
  if (ixMemo && ixMemo.s === s && ixMemo.key === key) return ixMemo.v;
  const mutPer: Record<string, number> = {};
  const strains = new Set<number>();
  let mutated = 0;
  const tiers = TIERS.map(() => 0);
  for (const e of CODEX) {
    if (!s.found[e.id]) continue;
    tiers[e.tier]++;
    const codes = s.col.combos[`p:${e.id}`];
    if (!codes) continue;
    const ms = new Set<number>();
    for (const c of codes) { const d = decodePlanet(c); if (d.mut) ms.add(d.mut); strains.add(d.strain); }
    if (ms.size) { mutPer[e.id] = ms.size; mutated += ms.size; tiers[e.tier] += ms.size; }
  }
  const morphs = new Set(CODEX.filter((e) => e.morph && s.found[e.id]).map((e) => e.morph)).size;
  let shiny = 0;
  for (const k in s.vars) if (s.vars[k] & 0xf0) shiny++;
  const famFound: Record<string, number> = {};
  let kindsFound = 0;
  for (const f of FAMILIES) {
    let n = 0;
    for (const k of f.kinds) if (k.entries.some((e) => s.found[e.id])) n++;
    famFound[f.id] = n;
    kindsFound += n;
  }
  const v = { found: codexCount(s), mutated, mutPer, strains: strains.size, morphs, shiny, tiers, kindsFound, famFound };
  ixMemo = { s, key, v };
  return v;
}
const kindFound = (s: SaveData, k: Kind, ix: CodexIndex) => k.entries.reduce((a, e) => a + (s.found[e.id] ? 1 : 0) + (ix.mutPer[e.id] ?? 0), 0);

// ---------------------------------------------------------------- shared bits

export function PageHead({ icon, color, title, sub, children }: { icon: string; color: string; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <div className="cf-hero" style={{ ["--mc" as string]: color }}>
      <span className="cf-emblem"><Glyph name={icon} size={28} /></span>
      <div className="grow" style={{ minWidth: 0 }}>
        <h1 style={{ margin: 0 }}>{title}</h1>
        {sub && <p className="muted small" style={{ margin: "2px 0 0" }}>{sub}</p>}
      </div>
      {children && <div className="cf-hero-act row gap-s wrap">{children}</div>}
    </div>
  );
}

function Ring({ value, max, color, size = 92, children }: { value: number; max: number; color: string; size?: number; children: ReactNode }) {
  const r = 40, c = 2 * Math.PI * r, f = max ? Math.min(1, value / max) : 0;
  return (
    <div className="cf-ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--surface-3)" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${c * f} ${c}`} transform="rotate(-90 50 50)" />
      </svg>
      <div className="cf-ring-in">{children}</div>
    </div>
  );
}
const Meter = ({ value, max, color }: { value: number; max: number; color?: string }) => (
  <div className="meter-b"><span style={{ width: `${Math.max(value ? 2 : 0, max ? (value / max) * 100 : 0)}%`, background: color }} /></div>
);
export function TierGem({ tier, size = 11 }: { tier: number; size?: number }) {
  return <i className="tier-gem" style={{ width: size, height: size, background: tierColor(tier) }} title={tierName(tier)} />;
}
function TierLabel({ tier }: { tier: number }) {
  return <span className="tier-label" style={{ color: tierColor(tier) }}><TierGem tier={tier} size={9} /> {tierName(tier)}</span>;
}

/** The dashboard at the top of the Codex. */
export function CodexHero() {
  const s = useGame();
  const ix = codexIndex(s);
  const mutKinds = Object.keys(s.col.mutsSeen).length;
  const all = ix.found + ix.mutated;
  return (
    <div className="codex-hero" style={{ ["--mc" as string]: "#8fb8ff" }}>
      <div className="ch-main">
        <Ring value={ix.kindsFound} max={KINDS.length} color="#8fb8ff"><b>{ix.kindsFound}</b><span>of {KINDS.length}</span></Ring>
        <div style={{ minWidth: 0 }}>
          <div className="label" style={{ marginBottom: 2 }}>Entries found</div>
          <div className="ch-big">{fmt(all)}</div>
          <div className="small muted">{pct(all, ALL_FORMS, 2)} of all {fmt(ALL_FORMS)} forms · the ring is kinds of world discovered</div>
          <div className="small ch-split"><span><b>{fmt(ix.found)}</b> normal of {fmt(CODEX.length)}</span><span className="mut"><b>{fmt(ix.mutated)}</b> mutated of {fmt(ALL_FORMS - CODEX.length)}</span></div>
          <div className="ch-mini">
            <span><b>{ix.morphs}</b>/{MORPH_KEYS.length} surfaces</span>
            <span><b>{ix.strains}</b>/{STRAINS.length} colours</span>
            <span><b>{fmt(mutKinds)}</b>/{fmt(MUT_N)} mutations</span>
            <span><b>{fmt(ix.shiny)}</b> shiny</span>
          </div>
        </div>
      </div>
      <div className="ch-tiers">
        {TIERS.map((t) => (
          <div key={t.id} className="ch-tier" style={{ ["--c" as string]: t.color }}>
            <div className="row gap-s"><i className="tdot" /><span className="small">{t.name}</span></div>
            <b className="num">{fmt(ix.tiers[t.id])}</b>
            <span className="small faint num">of {fmt(TIER_TOTALS[t.id])}</span>
            <Meter value={ix.tiers[t.id]} max={TIER_TOTALS[t.id]} color={t.color} />
          </div>
        ))}
      </div>
      <div className="ch-fams">
        {FAMILIES.map((f) => (
          <div key={f.id} className="ch-fam" title={`${f.name}: ${ix.famFound[f.id]} of ${f.kinds.length} kinds`}>
            <Ico i={f.icon} size={16} />
            <span className="ch-fam-n">{f.short}</span>
            <span className="small faint num">{ix.famFound[f.id]}/{f.kinds.length}</span>
            <Meter value={ix.famFound[f.id]} max={f.kinds.length} color={f.color} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Worlds: every kind, grouped by family

/** The best entry to show on a kind's card: rarest variant owned, then the most found. */
function coverOf(s: SaveData, k: Kind): { e: CodexEntry; v: number } | null {
  let best: { e: CodexEntry; v: number; sc: number } | null = null;
  for (const e of k.entries) {
    const n = s.found[e.id] ?? 0;
    if (!n) continue;
    const v = bestVariant(s.vars[e.id] ?? 0);
    const sc = (v & 3) * 1000 + (v >= 4 ? 500 : 0) + Math.min(n, 499);
    if (!best || sc > best.sc) best = { e, v, sc };
  }
  return best;
}

type WSort = "family" | "next" | "most" | "fewest" | "newest" | "name";
export function Worlds({ onOpen }: { onOpen: (kind: string) => void }) {
  const s = useGame();
  const ix = codexIndex(s);
  const [sort, setSort] = useState<WSort>("family");
  const [scope, setScope] = useState<"all" | "planets" | "other">("all");
  const [status, setStatus] = useState<"all" | "found" | "unfound" | "going">("all");
  const [shut, setShut] = useState<Set<string>>(new Set());
  const nOf = (k: Kind) => kindFound(s, k, ix);
  const isFound = (k: Kind) => k.entries.some((e) => s.found[e.id]);
  const newest = (k: Kind) => Math.max(0, ...k.entries.map((e) => s.specimens[e.id]?.at ?? 0));
  const shown = KINDS.filter((k) => {
    const planet = k.entries[0].chapter === "planets";
    if (scope === "planets" && !planet) return false;
    if (scope === "other" && planet) return false;
    const f = isFound(k);
    if (status === "found" && !f) return false;
    if (status === "unfound" && f) return false;
    if (status === "going" && (!f || nOf(k) >= kindForms(k))) return false;
    return true;
  });
  const sorted = useMemo(() => {
    const l = [...shown];
    if (sort === "most") l.sort((a, b) => nOf(b) - nOf(a));
    else if (sort === "fewest") l.sort((a, b) => (isFound(b) ? 1 : 0) - (isFound(a) ? 1 : 0) || nOf(a) - nOf(b));
    else if (sort === "next") l.sort((a, b) => { const na = toNext(nOf(a), kindForms(a)), nb = toNext(nOf(b), kindForms(b)); return (isFound(b) ? 1 : 0) - (isFound(a) ? 1 : 0) || (na.next === null ? 1 : 0) - (nb.next === null ? 1 : 0) || na.need - nb.need; });
    else if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "newest") l.sort((a, b) => newest(b) - newest(a));
    return l;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown.length, sort, scope, status, ix]);
  const card = (k: Kind) => {
    const found = isFound(k);
    const c = coverOf(s, k);
    const n = nOf(k), total = kindForms(k);
    const normal = k.entries.filter((e) => s.found[e.id]).length;
    const mut = n - normal;
    const nx = toNext(n, total);
    const f = FAM_BY_ID[k.fam];
    const single = k.entries.length === 1;
    const e0 = c?.e ?? k.entries[0];
    const planet = e0.archetype ? (c && s.specimens[c.e.id] ? getPlanet(s.seed, s.specimens[c.e.id].pid) : samplePlanet(e0)) : null;
    return (
      <button key={k.id} className={`mcard ${found ? "" : "locked"} ${n >= total ? "done" : ""}`} style={{ ["--c" as string]: f.color }} onClick={() => onOpen(k.id)}>
        <span className="mc-art">{planet && e0.chapter !== "anomalies" ? <Portrait planet={planet} size={58} silhouette={!found} variant={c?.v ?? 0} /> : <EntryArt e={e0} size={58} n={found ? 1 : 0} v={c?.v ?? 0} />}</span>
        <div className="grow">
          <div className="mc-name"><TierGem tier={nx.tier} /> {found || k.entries[0].chapter === "planets" || k.entries[0].chapter === "colossal" ? k.name : "Undiscovered"}</div>
          <div className="mc-sub">{found ? (sort === "next" && nx.next !== null ? `${fmt(nx.need)} to ${tierName(nx.next)}` : `${fmt(n)} / ${fmt(total)}`) : f.short}</div>
          {found && !single && <div className="mc-split">{fmt(normal)}/{k.entries.length} surfaces · {fmt(mut)} mutated</div>}
          {found && single && <div className="mc-split">found {fmt(s.found[k.entries[0].id] ?? 0)}×{mut ? ` · ${fmt(mut)} mutated` : ""}</div>}
          <Progress value={n} max={total} />
        </div>
      </button>
    );
  };
  const preset = (st: typeof status, so: WSort) => { setStatus(st); setSort(so); };
  return (
    <>
      <p className="small muted desk-only" style={{ marginTop: 0 }}>Every kind of world comes in up to {MORPH_KEYS.length} surfaces, and each can carry any of {fmt(MUT_N)} mutations. Stars, phenomena, anomalies and colossal worlds are one entry each.</p>
      <div className="smart-lists">
        <span className="small muted">Quick lists</span>
        <button className={`chip ${status === "going" && sort === "next" ? "on" : ""}`} onClick={() => preset("going", "next")}>Closest to the next tier</button>
        <button className={`chip ${status === "found" && sort === "fewest" ? "on" : ""}`} onClick={() => preset("found", "fewest")}>Needs the most work</button>
        <button className={`chip ${status === "unfound" ? "on" : ""}`} onClick={() => preset("unfound", "family")}>Never found</button>
        <button className={`chip ${status === "found" && sort === "newest" ? "on" : ""}`} onClick={() => preset("found", "newest")}>Newest discoveries</button>
        {(status !== "all" || sort !== "family") && <button className="chip" onClick={() => preset("all", "family")}>Reset</button>}
      </div>
      <div className="inv-bar">
        <Seg value={scope} onChange={setScope} options={[{ id: "all", label: "All" }, { id: "planets", label: "Planets" }, { id: "other", label: "Other" }]} />
        <select className="input sel" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
          <option value="all">Found and not found</option><option value="found">Found only</option><option value="going">Not finished</option><option value="unfound">Not found yet</option>
        </select>
        <select className="input sel" value={sort} onChange={(e) => setSort(e.target.value as WSort)}>
          <option value="family">Group by family</option><option value="next">Closest to next tier</option><option value="most">Most found</option><option value="fewest">Fewest found</option><option value="newest">Newest discovered</option><option value="name">Name</option>
        </select>
        <span className="small muted">{shown.length} kind{shown.length === 1 ? "" : "s"}</span>
      </div>
      {shown.length === 0 ? <Empty icon="g:telescope:#b9a6ff" title="Nothing matches" body="Try another filter." /> : sort === "family" ? FAMILIES.map((f) => {
        const ks = shown.filter((k) => k.fam === f.id);
        if (!ks.length) return null;
        const found = ks.filter(isFound).length;
        const open = !shut.has(f.id);
        const flip = () => { const n = new Set(shut); if (open) n.add(f.id); else n.delete(f.id); setShut(n); };
        const famN = f.kinds.reduce((a, k) => a + nOf(k), 0), famT = f.kinds.reduce((a, k) => a + kindForms(k), 0);
        return (
          <div key={f.id}>
            <div className="fam-head">
              <button className="plain row gap-s" onClick={flip} aria-expanded={open} style={{ minWidth: 0 }}><span className="fam-chev">{open ? "▾" : "▸"}</span><Ico i={f.icon} size={18} /><h2>{f.name}</h2></button>
              <span className="small muted">{found} / {ks.length} kinds</span><span className="grow" />
              <TierLabel tier={toNext(famN, famT).tier} />
            </div>
            {open && <div className="mgrid">{ks.map(card)}</div>}
          </div>
        );
      }) : <div className="mgrid">{sorted.map(card)}</div>}
    </>
  );
}

// ---------------------------------------------------------------- one kind's page

export function KindPage({ id, onBack, onEntry }: { id: string; onBack: () => void; onEntry: (cid: string) => void }) {
  const s = useGame();
  const ix = codexIndex(s);
  const k = KIND_BY_ID[id];
  const [view, setView] = useState<"forms" | "muts">("forms");
  if (!k) return <Empty icon="g:telescope:#b9a6ff" title="Not found" />;
  const f = FAM_BY_ID[k.fam];
  const found = k.entries.some((e) => s.found[e.id]);
  const n = kindFound(s, k, ix), total = kindForms(k);
  const nx = toNext(n, total);
  const times = k.entries.reduce((a, e) => a + (s.found[e.id] ?? 0), 0);
  const normal = k.entries.filter((e) => s.found[e.id]).length;
  const c = coverOf(s, k);
  const e0 = c?.e ?? k.entries[0];
  const best = Math.max(-1, ...k.entries.filter((e) => s.found[e.id]).map((e) => s.specimens[e.id]?.tier ?? e.tier));
  // mutations seen on this kind: mutation id -> entries carrying it
  const mutOn = useMemo(() => {
    const m = new Map<number, Set<string>>();
    for (const e of k.entries) for (const code of s.col.combos[`p:${e.id}`] ?? []) { const d = decodePlanet(code); if (d.mut) (m.get(d.mut) ?? m.set(d.mut, new Set()).get(d.mut)!).add(e.id); }
    return m;
  }, [id, ix]);
  const strainsHere = new Set<number>();
  for (const e of k.entries) for (const code of s.col.combos[`p:${e.id}`] ?? []) strainsHere.add(decodePlanet(code).strain);
  const canMut = k.entries.some((e) => e.variants);
  return (
    <>
      <div className="row gap-s" style={{ marginBottom: 12 }}>
        <button className="btn sm back-btn" onClick={onBack}>‹ Back</button>
        <span className="small muted">{f.name}</span>
      </div>
      <div className="card kp-card" style={{ ["--c" as string]: f.color }}>
        <div className="row gap wrap" style={{ alignItems: "center" }}>
          <span className="kp-art"><EntryArt e={e0} size={110} n={found ? 1 : 0} v={c?.v ?? 0} /></span>
          <div className="grow" style={{ minWidth: 200 }}>
            <div className="label" style={{ color: f.color }}>{f.short}</div>
            <h2 style={{ margin: "2px 0 4px" }}>{found || e0.chapter === "planets" || e0.chapter === "colossal" ? k.name : "Undiscovered"}</h2>
            <TierLabel tier={nx.tier} />
            {found && <p className="blurb" style={{ margin: "8px 0 0" }}>{k.blurb}</p>}
          </div>
          {k.entries.length === 1 && <button className="btn sm" onClick={() => onEntry(k.entries[0].id)}>Open entry</button>}
        </div>
        <div className="stat-strip" style={{ marginTop: 12 }}>
          <div><b>{fmt(n)} / {fmt(total)}</b><span>forms found</span></div>
          <div><b>{normal} / {k.entries.length}</b><span>{k.entries.length > 1 ? "surfaces" : "entry"}</span></div>
          {canMut && <div><b>{fmt(n - normal)}</b><span>mutated forms</span></div>}
          <div><b>{fmt(times)}</b><span>times found</span></div>
          {canMut && <div><b>{strainsHere.size} / {STRAINS.length}</b><span>colours seen</span></div>}
          <div><b style={{ color: best >= 0 ? TIERS[best].color : undefined }}>{best >= 0 ? TIERS[best].name : "—"}</b><span>best rarity</span></div>
          <div><b>{nx.next === null ? "Complete" : fmt(nx.need)}</b><span>{nx.next === null ? "every tier reached" : `to ${tierName(nx.next)}`}</span></div>
        </div>
      </div>
      {k.entries.length > 1 && (
        <div className="card">
          <div className="card-head row between wrap gap-s">
            <h3 style={{ margin: 0 }}>{view === "forms" ? "Surfaces" : "Mutations on this world"}</h3>
            {canMut && <Seg value={view} onChange={setView} options={[{ id: "forms", label: `Surfaces ${normal}/${k.entries.length}` }, { id: "muts", label: `Mutations ${mutOn.size}` }]} />}
          </div>
          {view === "forms" ? (
            <>
              <div className="shape-chips">
                {k.entries.map((e) => {
                  const m = ix.mutPer[e.id] ?? 0;
                  const got = s.found[e.id] ?? 0;
                  return (
                    <button key={e.id} className={`shape-chip ${got ? "own" : ""}`} onClick={() => onEntry(e.id)} title={e.name}>
                      <span className="sc-name">{e.morphName ?? "Pristine"}</span>
                      <span className="sc-n">{got ? `×${fmt(got)}${m ? ` · ${m} mut.` : ""}` : "missing"}</span>
                      {got > 0 && <span className="sc-done">✓</span>}
                      <i className="sc-bar" style={{ width: `${Math.min(100, ((got ? 1 : 0) + m) / formsOf(e) * 100)}%` }} />
                    </button>
                  );
                })}
              </div>
              <div className="kp-grid">
                <PagedGrid items={k.entries} min={148} rowH={242} resetKey={id} render={(e) => <CodexCard key={e.id} e={e} onClick={() => onEntry(e.id)} />} />
              </div>
            </>
          ) : (
            <>
              <div className="mm-sum"><span className="small muted">{fmt(n - normal)} mutated forms of {fmt(total - k.entries.length)}</span><Progress value={n - normal} max={total - k.entries.length} color="#c9a8ff" /></div>
              {mutOn.size === 0 ? <Empty icon="g:dna:#7dffb5" title="No mutations seen on this world yet" body={`About 1 in ${MUTATION_ODDS} finds is mutated.`} /> : (
                <div className="mm-grid">
                  {[...mutOn.entries()].sort((a, b) => b[1].size - a[1].size).map(([mid, set]) => {
                    const m = MUTATIONS[mid - 1];
                    return (
                      <div key={mid} className="mm-cell" style={{ ["--c" as string]: m.color }}>
                        <span className="mm-i"><Ico i={`g:dna:${m.color}`} size={16} /></span>
                        <span className="mm-t"><b>{m.name}</b><small>{set.size} / {k.entries.length} surfaces</small><i className="mm-bar"><span style={{ width: `${(set.size / k.entries.length) * 100}%` }} /></i></span>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}

// ---------------------------------------------------------------- the mutation book

export function MutationBook() {
  const s = useGame();
  const [tier, setTier] = useState("all");
  const [own, setOwn] = useState<"all" | "found" | "missing">("all");
  const found = Object.keys(s.col.mutsSeen).length;
  const total = Object.values(s.col.mutsSeen).reduce((a, b) => a + b, 0);
  const list = MUTATIONS.filter((m) => (tier === "all" || m.rarity === +tier) && (own === "all" || (own === "found") === !!s.col.mutsSeen[m.id]));
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <div className="grow" style={{ maxWidth: 420 }}><span className="muted">{fmt(found)} of {fmt(MUTATIONS.length)} mutations found · {fmt(total)} mutated finds</span><Progress value={found} max={MUTATIONS.length} color="#c9a8ff" /></div>
        <div className="row gap-s wrap">
          <Seg value={own} onChange={setOwn} options={[{ id: "all", label: "All" }, { id: "found", label: "Found" }, { id: "missing", label: "Missing" }]} />
          <Seg value={tier} onChange={setTier} options={[{ id: "all", label: "Any" }, ...TIERS.map((t) => ({ id: String(t.id), label: t.name }))]} />
        </div>
      </div>
      <PagedGrid items={list} min={170} rowH={196} gap={10} resetKey={`${tier}|${own}`} empty={<Empty icon="g:dna:#7dffb5" title="Nothing matches" />} render={(m) => {
        const n = s.col.mutsSeen[m.id] ?? 0;
        return (
          <div key={m.id} className={`mut-card ${n ? "" : "unseen"}`} style={{ ["--c" as string]: m.color }}>
            <div className={`mut-ph ${n ? "found" : ""}`}><Ico i={`g:dna:${m.color}`} size={n ? 40 : 28} /></div>
            <div className="mut-name">{n ? m.name : "???"}</div>
            <div className="small"><span style={{ color: TIERS[Math.min(5, m.rarity)].color }}>{TIERS[Math.min(5, m.rarity)].name}</span>{n ? ` · found ${fmt(n)}×` : ""}</div>
            <div className="small muted mut-blurb">{n ? m.blurb : "Not found yet."}</div>
          </div>
        );
      }} />
    </>
  );
}

// ---------------------------------------------------------------- rarity: how rare is each form you own

const MUT_W = [10, 5, 2, 0.7, 0.2, 0.05];
const MUT_BY_R = MUT_W.map((_, r) => MUTATIONS.filter((m) => m.rarity === r).length);
const MUT_WSUM = MUT_W.reduce((a, w, r) => a + (MUT_BY_R[r] ? w : 0), 0);
const STRAIN_W = STRAINS.reduce((a, x) => a + x.weight, 0);
/** "1 in N" for one exact form of a planet you've found: its colour, its variant and its mutation. */
export function formOdds(strain: number, v: number, mut: number): number {
  const st = STRAINS[strain]?.weight ? STRAIN_W / STRAINS[strain].weight : 1;
  const vo = v ? VARIANTS[v].odds : 1;
  const m = mut ? MUTATIONS[mut - 1] : null;
  const mo = m ? MUTATION_ODDS * (MUT_WSUM / MUT_W[Math.min(5, m.rarity)]) * Math.max(1, MUT_BY_R[Math.min(5, m.rarity)]) : 1;
  return st * vo * mo;
}
export const RARITY_BANDS = [
  { name: "Everyday", max: 50, color: "#cfd6e4" },
  { name: "Scarce", max: 500, color: "#5fd39a" },
  { name: "Elusive", max: 5000, color: "#4ea8ff" },
  { name: "Very elusive", max: 100000, color: "#b27cff" },
  { name: "Exceptional", max: 5e6, color: "#ffc247" },
  { name: "Fabled", max: 5e8, color: "#ff8a4a" },
  { name: "Impossible", max: Infinity, color: "#ff5c8a" },
];
const bandOf = (n: number) => RARITY_BANDS.findIndex((b) => n <= b.max);
const short = (n: number) => (n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${(n / 1e3).toFixed(1)}k` : fmt(n));

interface Owned { cid: string; strain: number; v: number; mut: number; odds: number }
function ownedForms(s: SaveData): Owned[] {
  const out: Owned[] = [];
  for (const key in s.col.combos) {
    if (!key.startsWith("p:")) continue;
    const cid = key.slice(2);
    if (!CODEX_BY_ID[cid]) continue;
    for (const code of s.col.combos[key]) { const d = decodePlanet(code); out.push({ cid, strain: d.strain, v: d.v, mut: d.mut, odds: formOdds(d.strain, d.v, d.mut) }); }
  }
  return out.sort((a, b) => b.odds - a.odds);
}
function BandPill({ odds }: { odds: number }) {
  const b = RARITY_BANDS[bandOf(odds)];
  return <span className="band-pill" style={{ ["--c" as string]: b.color }}><b>{b.name}</b> 1 in {short(odds)}</span>;
}
function FormArt({ s, f, size }: { s: SaveData; f: Owned; size: number }) {
  const e = CODEX_BY_ID[f.cid];
  const spec = s.specimens[f.cid];
  const pl = spec ? getPlanet(s.seed, spec.pid) : samplePlanet(e);
  return pl ? <Portrait planet={{ ...pl, strain: f.strain }} size={size} variant={f.v} mut={f.mut} /> : null;
}
export function RarityTab({ onEntry }: { onEntry: (cid: string) => void }) {
  const s = useGame();
  const ix = codexIndex(s);
  const [which, setWhich] = useState<"all" | "plain" | "mut">("all");
  const forms = useMemo(() => ownedForms(s), [ix]);
  const counts = RARITY_BANDS.map(() => 0);
  for (const f of forms) counts[bandOf(f.odds)]++;
  const list = forms.filter((f) => which === "all" || (which === "mut") === f.mut > 0).slice(0, 120);
  const top = forms[0];
  const label = (f: Owned) => [f.v ? VARIANTS[f.v].name : "", MUTATIONS[f.mut - 1]?.name ?? "", CODEX_BY_ID[f.cid].name].filter(Boolean).join(" ");
  return (
    <>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>How rare is each form?</h3>
        <p className="small muted">Every planet you find rolls a colour, a variant and sometimes a mutation. Each form you own gets a "1 in N": how many planets of that kind you'd find before seeing that exact form. It multiplies the colour's odds by the variant (Silver 1 in {fmt(VARIANTS[1].odds)}, Gold 1 in {fmt(VARIANTS[2].odds)}, Rainbow 1 in {fmt(VARIANTS[3].odds)}, Shiny 1 in {fmt(VARIANTS[4].odds)}) and any mutation. These are base odds with no luck, so they're the same for everyone.</p>
        <div className="band-row">
          {RARITY_BANDS.map((b, i) => (
            <div key={b.name} className="band-tile" style={{ ["--c" as string]: b.color }}>
              <b>{b.name}</b>
              <small>{i === RARITY_BANDS.length - 1 ? `past 1 in ${short(RARITY_BANDS[i - 1].max)}` : i === 0 ? `up to 1 in ${short(b.max)}` : `to 1 in ${short(b.max)}`}</small>
              <span><em>{fmt(counts[i])}</em> found</span>
            </div>
          ))}
        </div>
      </div>
      {top && (
        <button className="card rar-top" onClick={() => onEntry(top.cid)}>
          <span className="rar-top-art"><FormArt s={s} f={top} size={80} /></span>
          <div style={{ minWidth: 0 }}>
            <div className="label">Your rarest find</div>
            <div className="rar-top-n">{label(top)}</div>
            <BandPill odds={top.odds} />
          </div>
        </button>
      )}
      <div className="card">
        <div className="row between wrap gap-s" style={{ marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Rarest finds</h3>
          <Seg value={which} onChange={setWhich} options={[{ id: "all", label: "All" }, { id: "plain", label: "Not mutated" }, { id: "mut", label: "Mutated" }]} />
        </div>
        {list.length === 0 ? <Empty icon="g:telescope:#b9a6ff" title="Nothing here yet" body="Chart some systems to fill this list." /> : (
          <div className="rar-grid">
            {list.map((f, i) => (
              <button key={i} className="rar-cell" onClick={() => onEntry(f.cid)}>
                <span className="rar-art"><FormArt s={s} f={f} size={52} /></span>
                <span className="rar-t">
                  <b className="ellipsis">{CODEX_BY_ID[f.cid].name}</b>
                  <BandPill odds={f.odds} />
                  <span className="rar-tags">
                    <span className="rt-chip"><i style={{ background: STRAINS[f.strain]?.color }} />{STRAINS[f.strain]?.name}</span>
                    {f.v > 0 && <span className="rt-chip var" style={{ ["--c" as string]: VARIANTS[f.v].color }}>{VARIANTS[f.v].name}</span>}
                    {f.mut > 0 && <span className="rt-chip mut" style={{ ["--c" as string]: MUTATIONS[f.mut - 1].color }}>{MUTATIONS[f.mut - 1].name}</span>}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

// ---------------------------------------------------------------- wishlist

export function Wishlist({ onEntry }: { onEntry: (cid: string) => void }) {
  const s = useGame();
  const list = s.wish.map((id) => CODEX_BY_ID[id]).filter(Boolean);
  return (
    <>
      <p className="small muted" style={{ marginTop: 0 }}>Pin up to six entries you're hunting. Open any entry and tap ★ to add it. Wished entries show a star everywhere in the Codex.</p>
      {list.length === 0 ? <Empty icon="g:star:#ffd36b" title="Your wishlist is empty" body="Open an entry and tap ★ Wishlist to pin it here." /> : (
        <div className="wish-grid">
          {list.map((e) => (
            <div key={e.id} className="wish-cell">
              <CodexCard e={e} onClick={() => onEntry(e.id)} />
              <button className="btn sm ghost" onClick={() => toggleWish(e.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
