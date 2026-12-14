import { COLLECTION_TOTALS, colStats } from "../game/collect";
import { PageTour } from "./Tour";
import { CREATURES, MINERALS, MOON_TYPES, MUTATIONS, RING_STYLES, SEEDS } from "../gen/collect";
import { CatalogGrid } from "./Catalog";
import { Constellations, Lore, Myths, PlanetForms, Seasonal, SimpleCat } from "./Collections";
import { MiniCollection, SeedIndex } from "./Garden";
import { VariantIndex } from "./Vault";
import { useEffect, useMemo, useState } from "react";
import { ComboPanel, Tap } from "./Detail";
import { CodexHero, KindPage, MutationBook, PageHead, RarityTab, Wishlist, Worlds as WorldKinds } from "./CodexHub";
import { decodePlanet } from "../game/collect";
import { Ico, Glyph } from "./icons";
import { ARCH_BY_ID, CODEX, CODEX_BY_ID, MATERIALS, PHEN_BY_ID, STAR_BY_ID, STRAINS, TIERS, VARIANTS, VARIANT_ENTRIES, type CodexChapter, type CodexEntry } from "../gen/catalog";
import { hash32 } from "../gen/rng";
import { getGalaxies, getPlanet, SHAPE_NAMES, type PlanetDef } from "../gen/universe";
import { MASTERY, masteryLevel } from "../game/economy";
import { galaxyScanned, codexCount, useGame, worldName } from "../game/store";
import { Chip, Empty, GradeMeter, Modal, PagedGrid, Portrait, Progress, Seg, Tags, TierBadge, VariantPips, VariantTag, dateStr, fmt, pct } from "./common";
import { HALL_TIERS } from "../game/museum";
import { toggleWish, universeCensus, type Census } from "../game/features";
import { luckOf, variantChances } from "../game/defs";

export function samplePlanet(e: CodexEntry): PlanetDef | null {
  if (!e.archetype) return null;
  const arch = ARCH_BY_ID[e.archetype];
  const sub = e.subtype ?? arch.subtypes[0].key;
  const seed = hash32(e.id, "sample");
  return {
    id: `sample-${e.id}`, g: 0, s: 0, p: 0, seed, name: e.name, archetype: e.archetype, subtype: sub, codexId: e.id,
    radius: 1, mass: 1, orbit: 1, period: 365, day: 24, temp: 288, atmosphere: "", tilt: 0, rings: null, moons: [], traits: [],
    faint: 0, quality: 0.5, morph: e.morph ?? "pristine", colossal: e.chapter === "colossal", basePoints: 0,
  };
}
/** Best variant owned (rarest material first, shiny wins ties). */
export function bestVariant(mask: number): number {
  let best = 0;
  for (let v = 0; v < 8; v++) if (mask & (1 << v) && ((v & 3) > (best & 3) || ((v & 3) === (best & 3) && v > best))) best = v;
  return best;
}

type Chapter = "all" | "mutations" | CodexChapter;
type Own = "all" | "owned" | "missing";
type Sort = "codex" | "tier" | "grade" | "count" | "recent";
type VFilter = "any" | "1" | "2" | "3" | "shiny" | "need1" | "need2" | "need3";

const MUT_FAMILY = new Map(MUTATIONS.filter((m) => m.mod === 0).map((m) => [m.base, m.name] as const));
type CTab = "kinds" | "planets" | "rarity" | "wish" | "forms" | "mutations" | "life" | "seeds" | "legends" | "worlds" | "galaxies";
type LifeTab = "moons" | "creatures" | "minerals" | "rings" | "constellations";
type SeedTab = "seeds" | "minis";
type LegTab = "myths" | "seasonal" | "lore";
type FormTab = "forms" | "index";

/** The Codex holds every collectible, each in exactly one tab. */
export function Atlas({ onInspect, onHunt, onGoto, initial }: { onInspect: (pid: string, v?: number) => void; onHunt: (codexId: string) => void; onGoto: (g: number, s: number) => void; initial?: string }) {
  const s = useGame();
  const [t0, t1] = (initial ?? "").split(":");
  const [tab, setTab] = useState<CTab>(t0 === "k" ? "kinds" : (t0 as CTab) || "kinds");
  const [life, setLife] = useState<LifeTab>((t0 === "life" && (t1 as LifeTab)) || "moons");
  const [seeds, setSeeds] = useState<SeedTab>((t0 === "seeds" && (t1 as SeedTab)) || "seeds");
  const [leg, setLeg] = useState<LegTab>((t0 === "legends" && (t1 as LegTab)) || "myths");
  const [form, setForm] = useState<FormTab>((t0 === "forms" && (t1 as FormTab)) || "forms");
  const st = colStats(s);
  const T = COLLECTION_TOTALS;
  const n = (a: number, b: number) => <small className="muted"> {fmt(a)}/{fmt(b)}</small>;
  const [kind, setKind] = useState<string | null>(t0 === "k" ? t1 ?? null : null);
  const [entry, setEntry] = useState<string | null>(null);
  const pick = (t: CTab) => { setKind(null); setTab(t); };
  return (
    <div className="page">
      <PageHead icon="book" color="#8fb8ff" title="Codex" sub={<>Every world the universe can hold: {fmt(CODEX.length)} entries, and {fmt(CODEX.length + VARIANT_ENTRIES.length * MUTATIONS.length)} forms counting mutations.</>} />
      <PageTour id="codex" steps={[
        { t: "One book for everything", b: "Worlds shows every kind of planet grouped by family. Tap one to see all its surfaces and mutations." },
        { t: "Quick lists", b: "Jump straight to what's closest to the next tier, what needs the most work, or what you've never found." },
        { t: "Rarity", b: "See how rare each form you own is, and your rarest finds." },
      ]} />
      {kind === null && <CodexHero />}
      <div className="tabs-scroll" style={{ marginBottom: 14 }}>
        <Seg value={tab} onChange={pick} options={[
          { id: "kinds", label: "Worlds" },
          { id: "planets", label: "All entries" },
          { id: "mutations", label: <>Mutations{n(st.muts, T.muts)}</> },
          { id: "rarity", label: "Rarity" },
          { id: "wish", label: `Wishlist${s.wish.length ? ` (${s.wish.length})` : ""}` },
          { id: "forms", label: <>Colours{n(st.forms, VARIANT_ENTRIES.length * STRAINS.length)}</> },
          { id: "life", label: <>Life and moons{n(st.moons + st.creatures + st.minerals + st.rings + st.consts, T.moons + T.creatures + T.minerals + T.rings + T.consts)}</> },
          { id: "seeds", label: <>Seeds and minis{n(st.minis, T.minis)}</> },
          { id: "legends", label: <>Legends{n(st.myths + st.seasonal + st.lore, T.myths + T.seasonal + T.lore)}</> },
          { id: "worlds", label: "Your worlds" },
          { id: "galaxies", label: "Galaxies" },
        ]} />
      </div>
      {tab === "kinds" && (kind === null ? <WorldKinds onOpen={setKind} /> : <KindPage id={kind} onBack={() => setKind(null)} onEntry={setEntry} />)}
      {tab === "mutations" && <MutationBook />}
      {tab === "rarity" && <RarityTab onEntry={setEntry} />}
      {tab === "wish" && <Wishlist onEntry={setEntry} />}
      {entry && <EntryModal id={entry} onClose={() => setEntry(null)} onInspect={onInspect} onHunt={onHunt} />}
      {tab === "planets" && <Codex onInspect={onInspect} onHunt={onHunt} />}
      {tab === "forms" && (
        <>
          <div className="sub-seg"><Seg value={form} onChange={setForm} options={[{ id: "forms", label: "Colour forms and combos" }, { id: "index", label: "Variant index" }]} /></div>
          {form === "forms" ? <PlanetForms /> : <VariantIndex />}
        </>
      )}
      {false && <CatalogGrid unit="mutations" items={MUTATIONS.map((m) => ({ ref: `mut:${m.id}`, name: m.name, base: m.baseName, form: m.formWord, rarity: m.rarity, have: s.col.mutsSeen[m.id] ?? 0, blurb: m.blurb, color: m.color, group: `${MUT_FAMILY.get(m.base)} family` }))} />}
      {tab === "life" && (
        <>
          <div className="sub-seg"><Seg value={life} onChange={setLife} options={[
            { id: "moons", label: <>Moons{n(st.moons, T.moons)}</> }, { id: "creatures", label: <>Life{n(st.creatures, T.creatures)}</> },
            { id: "minerals", label: <>Minerals{n(st.minerals, T.minerals)}</> }, { id: "rings", label: <>Rings{n(st.rings, T.rings)}</> },
            { id: "constellations", label: <>Constellations{n(st.consts, T.consts)}</> },
          ]} /></div>
          {life === "moons" && <SimpleCat kind="moon" items={MOON_TYPES} have={s.col.moons} unit="moon types" />}
          {life === "creatures" && <SimpleCat kind="cr" items={CREATURES} have={s.col.creatures} unit="life forms" />}
          {life === "minerals" && <SimpleCat kind="min" items={MINERALS} have={s.col.minerals} unit="minerals" />}
          {life === "rings" && <SimpleCat kind="ring" items={RING_STYLES} have={s.col.rings} unit="ring styles" />}
          {life === "constellations" && <Constellations onGoto={onGoto} />}
        </>
      )}
      {tab === "seeds" && (
        <>
          <div className="sub-seg"><Seg value={seeds} onChange={setSeeds} options={[{ id: "seeds", label: <>Seeds{n(Object.keys(s.col.combos).filter((k) => k.startsWith("s:")).length, SEEDS.length)}</> }, { id: "minis", label: <>Mini planets{n(st.minis, T.minis)}</> }]} /></div>
          {seeds === "seeds" ? <SeedIndex /> : <MiniCollection />}
        </>
      )}
      {tab === "legends" && (
        <>
          <div className="sub-seg"><Seg value={leg} onChange={setLeg} options={[{ id: "myths", label: <>Mythic worlds{n(st.myths, T.myths)}</> }, { id: "seasonal", label: <>Seasonal{n(st.seasonal, T.seasonal)}</> }, { id: "lore", label: <>Lore{n(st.lore, T.lore)}</> }]} /></div>
          {leg === "myths" && <Myths onGoto={onGoto} />}
          {leg === "seasonal" && <Seasonal />}
          {leg === "lore" && <Lore />}
        </>
      )}
      {tab === "worlds" && <Worlds onInspect={onInspect} />}
      {tab === "galaxies" && <Galaxies />}
    </div>
  );
}

const CHAPTERS: { id: CodexChapter; label: string; icon: string }[] = [
  { id: "planets", label: "Planets", icon: "g:ringed:#a8c8ff" },
  { id: "colossal", label: "Colossal", icon: "g:monolith:#9a979e" },
  { id: "anomalies", label: "Anomalies", icon: "g:eye:#ff8ad8" },
  { id: "stars", label: "Stars", icon: "g:star:#ffd36b" },
  { id: "phenomena", label: "Phenomena", icon: "g:comet:#b27cff" },
];

function Codex({ onInspect, onHunt, initialChapter }: { onInspect: (pid: string, v?: number) => void; onHunt: (codexId: string) => void; initialChapter?: Chapter }) {
  const s = useGame();
  const [chapter, setChapter] = useState<Chapter>(initialChapter ?? "planets");
  const mutTotal = MUTATIONS.length, mutHave = Object.keys(s.col.mutsSeen).length;
  const [own, setOwn] = useState<Own>("owned");
  const [tierF, setTierF] = useState<number | null>(null);
  const [vf, setVf] = useState<VFilter>("any");
  const [sort, setSort] = useState<Sort>("codex");
  const [q, setQ] = useState("");
  const [wishOnly, setWishOnly] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const total = CODEX.length;
  const have = codexCount(s);
  const list = useMemo(() => {
    let l = CODEX.filter((e) => chapter === "all" || e.chapter === chapter);
    if (own === "owned") l = l.filter((e) => s.found[e.id]);
    if (own === "missing") l = l.filter((e) => !s.found[e.id]);
    if (tierF !== null) l = l.filter((e) => (s.specimens[e.id]?.tier ?? e.tier) === tierF);
    if (wishOnly) l = l.filter((e) => s.wish.includes(e.id));
    if (q.trim().length >= 2) {
      const words = q.trim().toLowerCase().split(/\s+/);
      l = l.filter((e) => words.every((w) => e.name.toLowerCase().includes(w) || e.group.toLowerCase().includes(w)));
    }
    if (vf !== "any") {
      const m = (e: CodexEntry) => s.vars[e.id] ?? 0;
      const hasMat = (e: CodexEntry, mat: number) => (m(e) & (1 << mat)) !== 0 || (m(e) & (1 << (mat + 4))) !== 0;
      l = l.filter((e) => e.variants);
      if (vf === "shiny") l = l.filter((e) => m(e) & 0xf0);
      else if (vf.startsWith("need")) l = l.filter((e) => s.found[e.id] && !hasMat(e, Number(vf.slice(4))));
      else l = l.filter((e) => hasMat(e, Number(vf)));
    }
    const sp = (e: CodexEntry) => s.specimens[e.id];
    if (sort === "tier") l = [...l].sort((a, b) => (sp(b)?.tier ?? b.tier) - (sp(a)?.tier ?? a.tier));
    if (sort === "grade") l = [...l].sort((a, b) => (sp(b)?.grade ?? -1) - (sp(a)?.grade ?? -1));
    if (sort === "count") l = [...l].sort((a, b) => (s.found[b.id] ?? 0) - (s.found[a.id] ?? 0));
    if (sort === "recent") l = [...l].sort((a, b) => (sp(b)?.at ?? 0) - (sp(a)?.at ?? 0));
    return l;
  }, [chapter, own, tierF, sort, q, vf, wishOnly, s.found, s.specimens, s.vars, s.wish]);
  const groups = sort === "codex" ? Array.from(new Set(list.map((e) => e.group))) : ["All"];
  const [group, setGroup] = useState<string | null>(null);
  const [subK, setSubK] = useState<string | null>(null);
  const [flipAll, setFlipAll] = useState(false);
  const curGroup = groups.includes(group ?? "") ? group! : groups[0];
  const inGroup = sort === "codex" ? list.filter((e) => e.group === curGroup) : list;
  const subs = sort === "codex" && inGroup[0]?.chapter === "planets" ? Array.from(new Set(inGroup.map((e) => e.subtype!))) : null;
  const curSub = subs && subK && subs.includes(subK) ? subK : null;
  const shown = curSub ? inGroup.filter((e) => e.subtype === curSub) : inGroup;
  const vcount = (mat: number) => VARIANT_ENTRIES.filter((e) => (s.vars[e.id] ?? 0) & ((1 << mat) | (1 << (mat + 4)))).length;
  const once = (e: CodexEntry) => (s.found[e.id] ?? 0) === 1;
  const quick = (o: Own, so: Sort, w = false) => { setOwn(o); setSort(so); setWishOnly(w); setOnce(false); };
  const [onlyOnce, setOnce] = useState(false);
  const shownAll = (onlyOnce ? shown.filter(once) : shown);
  return (
    <>
      <div className="smart-lists">
        <span className="small muted">Quick lists</span>
        <button className={`chip ${own === "owned" && sort === "tier" && !onlyOnce ? "on" : ""}`} onClick={() => quick("owned", "tier")}>Rarest found</button>
        <button className={`chip ${own === "owned" && sort === "recent" ? "on" : ""}`} onClick={() => quick("owned", "recent")}>Newest finds</button>
        <button className={`chip ${own === "owned" && sort === "count" ? "on" : ""}`} onClick={() => quick("owned", "count")}>Found the most</button>
        <button className={`chip ${onlyOnce ? "on" : ""}`} onClick={() => { quick("owned", "codex"); setOnce(true); }}>Found only once</button>
        <button className={`chip ${own === "missing" ? "on" : ""}`} onClick={() => quick("missing", "codex")}>Never found</button>
        <button className={`chip ${wishOnly ? "on" : ""}`} onClick={() => setWishOnly((x) => !x)}>★ Wishlist {s.wish.length}/6</button>
      </div>
      <div className="inv-bar">
        <input className="input search-in grow-in" placeholder="Search, e.g. “glacial ocean”" value={q} onChange={(e) => setQ(e.target.value)} />
        <Seg value={own} onChange={(o) => { setOwn(o); setOnce(false); }} options={[{ id: "owned", label: "Found" }, { id: "missing", label: "Missing" }, { id: "all", label: "All" }]} />
      </div>
      <div className="inv-bar">
        <select className="input sel" value={chapter} onChange={(e) => { setChapter(e.target.value as Chapter); setGroup(null); setSubK(null); }}>
          <option value="all">Every chapter</option>
          {CHAPTERS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <select className="input sel" value={curGroup ?? ""} onChange={(e) => { setGroup(e.target.value || null); setSubK(null); }} disabled={sort !== "codex" || groups.length < 2}>
          {groups.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        {subs && subs.length > 1 && (
          <select className="input sel" value={curSub ?? ""} onChange={(e) => setSubK(e.target.value || null)}>
            <option value="">Any kind</option>
            {subs.map((sk) => <option key={sk} value={sk}>{inGroup.find((e) => e.subtype === sk)?.subName}</option>)}
          </select>
        )}
        <select className="input sel" value={tierF ?? ""} onChange={(e) => setTierF(e.target.value === "" ? null : Number(e.target.value))}>
          <option value="">Any rarity</option>
          {TIERS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select className="input sel" value={vf} onChange={(e) => setVf(e.target.value as VFilter)}>
          <option value="any">Any variant</option>
          <option value="1">Have Silver</option>
          <option value="2">Have Gold</option>
          <option value="3">Have Rainbow</option>
          <option value="shiny">Have Shiny</option>
          <option value="need1">Found, no Silver yet</option>
          <option value="need2">Found, no Gold yet</option>
          <option value="need3">Found, no Rainbow yet</option>
        </select>
        <select className="input sel" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="codex">By family</option>
          <option value="tier">Rarest first</option>
          <option value="grade">Best grade</option>
          <option value="count">Times found</option>
          <option value="recent">Recently updated</option>
        </select>
        <button className={`btn sm flip-btn ${flipAll ? "on" : ""}`} onClick={() => setFlipAll((x) => !x)} title="Flip every card to show its progress to each tier"><Glyph name="layers" size={13} /> {flipAll ? "Show planets" : "Tier progress"}</button>
        <span className="muted small">{fmt(shownAll.length)} entries</span>
      </div>
      <PagedGrid items={shownAll} min={148} rowH={242} resetKey={`${curGroup}|${curSub}|${chapter}|${sort}|${own}|${onlyOnce}`}
        empty={<Empty icon="g:telescope:#b9a6ff" title="Nothing matches those filters" />}
        render={(e) => <CodexCard key={e.id} e={e} flipped={flipAll} onClick={() => setOpen(e.id)} />} />
      {open && <EntryModal id={open} onClose={() => setOpen(null)} onInspect={onInspect} onHunt={onHunt} />}
    </>
  );
}

export function StarGlyph({ id, size = 84 }: { id: string; size?: number }) {
  const st = STAR_BY_ID[id as keyof typeof STAR_BY_ID];
  return (
    <div className={`star-glyph ${id === "BH" ? "bh" : ""} ${id === "PSR" || id === "NS" || id === "MAG" ? "psr" : ""}`} style={{ ["--c" as string]: st.color, ["--s" as string]: `${size}px` }}>
      <span />
    </div>
  );
}
export function PhenGlyph({ id, size = 84, sil }: { id: string; size?: number; sil?: boolean }) {
  const ph = PHEN_BY_ID[id];
  return (
    <div className={`phen-glyph ${sil ? "sil" : ""}`} style={{ ["--s" as string]: `${size}px`, ["--c" as string]: TIERS[ph.tier].color }}>
      <span>{sil ? "?" : <Ico i={ph.icon} size={26} />}</span>
    </div>
  );
}

export function EntryArt({ e, size, n, v = 0 }: { e: CodexEntry; size: number; n: number; v?: number }) {
  const s = useGame();
  const spec = s.specimens[e.id];
  if (e.chapter === "stars") return n ? <StarGlyph id={e.star!} size={size * 0.8} /> : <div className="star-glyph sil" style={{ ["--s" as string]: `${size * 0.8}px` }}><span /></div>;
  if (e.chapter === "phenomena") return <PhenGlyph id={e.phen!} size={size * 0.8} sil={!n} />;
  const planet = spec && e.chapter !== "anomalies" ? getPlanet(s.seed, spec.pid) : e.chapter === "anomalies" && spec ? getPlanet(s.seed, spec.pid) : samplePlanet(e);
  if (!planet) return <div className="portrait sil" style={{ ["--s" as string]: `${size}px` }} />;
  return <Portrait planet={planet} size={size} silhouette={!n} variant={v} />;
}

/** Tiers each codex entry climbs by how many you've found, Bronze to Prismatic. */
export const ENTRY_STEPS = [1, 2, 3, 5, 8, 12, 15, 25, 40, 60];
export const entryTier = (n: number) => ENTRY_STEPS.filter((x) => n >= x).length;

/** All ten tiers in one row: each segment fills as you find more, with its name and how many finds it needs. */
function EntryLadder({ n }: { n: number }) {
  const t = entryTier(n);
  return (
    <div className="entry-ladder">
      <div className="el-head"><span className="label" style={{ margin: 0 }}>Tiers</span><span className="muted small">{t < 10 ? <>Next: <b style={{ color: HALL_TIERS[t].color }}>{HALL_TIERS[t].name}</b> at {ENTRY_STEPS[t]} finds · {ENTRY_STEPS[t] - n} to go</> : "Prismatic: every tier reached"}</span></div>
      <div className="el-row">
        {HALL_TIERS.map((h, i) => {
          const from = i ? ENTRY_STEPS[i - 1] : 0, to = ENTRY_STEPS[i];
          const f = n >= to ? 1 : n <= from ? 0 : (n - from) / (to - from);
          return (
            <div key={h.name} className={`el-seg ${n >= to ? "done" : ""} ${i === t ? "cur" : ""}`} style={{ ["--c" as string]: h.color }} title={`${h.name}: ${to} finds`}>
              <span className="el-bar"><i style={{ width: `${f * 100}%` }} /></span>
              <span className="el-name">{h.name}</span>
              <span className="el-n">{to}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CodexCard({ e, onClick, flipped }: { e: CodexEntry; onClick: () => void; flipped?: boolean }) {
  const s = useGame();
  const n = s.found[e.id] ?? 0;
  const spec = s.specimens[e.id];
  const tier = spec?.tier ?? e.tier;
  const ml = masteryLevel(n);
  const mask = s.vars[e.id] ?? 0;
  const bv = bestVariant(mask);
  const fresh = spec && Date.now() - spec.at < 1000 * 60 * 10;
  const wished = s.wish.includes(e.id);
  const [own, setOwn] = useState(false);
  const flip = own !== !!flipped;
  const reached = ENTRY_STEPS.filter((x) => n >= x).length;
  const muts = [...new Set((s.col.combos[`p:${e.id}`] ?? []).map((x) => decodePlanet(x).mut).filter((m) => m > 0))];
  const known = n || e.chapter === "planets" || e.chapter === "colossal";
  return (
    <div className={`codex-card flipper ${flip ? "flipped" : ""} ${n ? "owned" : "missing"} m${ml} ${bv ? `var vm${bv & 3}` : ""} ${bv >= 4 ? "shiny" : ""}`} style={{ ["--c" as string]: TIERS[tier].color }}>
      <div className="flip-in">
        <button className="cc-face front" onClick={onClick}>
          {fresh && <span className="new-dot" />}
          {wished && <span className="wish-star" title="On your wishlist">★</span>}
          <div className="cc-art">
            <EntryArt e={e} size={84} n={n} v={bv} />
            {e.chapter === "anomalies" && !n && <span className="cc-q">?</span>}
          </div>
          <div className="cc-name">{known ? e.baseName ?? e.name : "???"}</div>
          <Tags tier={tier} colour={known ? e.morphName : undefined} variant={bv || undefined} mut={muts[0]}
            extra={muts.length > 1 ? <Chip kind="mut" c="#7dffb5" title={muts.map((m) => MUTATIONS[m - 1]?.name).join(", ")}>+{muts.length - 1} mutation{muts.length > 2 ? "s" : ""}</Chip> : undefined} />
          <div className="cc-foot">
            {n > 0 ? <span className="cc-count">×{n}</span> : <span className="cc-count">not found</span>}
            {reached > 0 && <span className="cc-tierword" style={{ color: HALL_TIERS[reached - 1].color }}>{HALL_TIERS[reached - 1].name}</span>}
          </div>
          {e.variants && n > 0 && <VariantPips mask={mask} size={6} />}
        </button>
        <button className="cc-face back" onClick={onClick}>
          <div className="ccb-h"><b>{known ? e.baseName ?? e.name : "???"}</b><small>{n} found</small></div>
          <div className="ccb-ladder">
            {HALL_TIERS.map((t, i) => {
              const from = i ? ENTRY_STEPS[i - 1] : 0, to = ENTRY_STEPS[i];
              const f = n >= to ? 1 : n <= from ? 0 : (n - from) / (to - from);
              return (
                <div key={t.name} className={`ccb-row ${n >= to ? "done" : ""}`} style={{ ["--c" as string]: t.color }}>
                  <span className="ccb-n">{t.name}</span>
                  <span className="ccb-bar"><i style={{ width: `${f * 100}%` }} /></span>
                  <span className="ccb-to">{to}</span>
                </div>
              );
            })}
          </div>
        </button>
      </div>
      <span role="button" tabIndex={0} className="cc-flip" title="Flip: tier progress" onClick={(ev) => { ev.stopPropagation(); setOwn((x) => !x); }}>⟲</span>
    </div>
  );
}

export function EntryModal({ id, onClose, onInspect, onHunt }: { id: string; onClose: () => void; onInspect: (pid: string, v?: number) => void; onHunt: (codexId: string) => void }) {
  const s = useGame();
  const e = CODEX_BY_ID[id];
  const n = s.found[id] ?? 0;
  const spec = s.specimens[id];
  const mask = s.vars[id] ?? 0;
  const [view, setView] = useState<number>(bestVariant(mask));
  const [census, setCensus] = useState<Census | null>(null);
  useEffect(() => {
    let live = true;
    universeCensus(s.seed).then((c) => live && setCensus(c));
    return () => {
      live = false;
    };
  }, [s.seed]);
  const finds = s.log.finds.filter((f) => f[2] === id || (e.trait && (f[7] & (1 << traitIndex(e.trait))) !== 0) || (e.chapter === "colossal" && getPlanet(s.seed, f[1])?.colossal && getPlanet(s.seed, f[1])?.archetype === e.archetype));
  const grades = finds.map((f) => f[4]);
  const gals = getGalaxies(s.seed);
  const where = new Map<number, number>();
  for (const f of finds) {
    const g = Number(f[1].split("-")[0]);
    where.set(g, (where.get(g) ?? 0) + 1);
  }
  const ml = masteryLevel(n);
  const exists = census?.by[id];
  const L = luckOf(s, null);
  const ch = variantChances(L, e.tier);
  const vChance = (v: number) => {
    const m = v & 3;
    const pm = m === 0 ? 1 - ch.silver - ch.gold - ch.rainbow : [0, ch.silver, ch.gold, ch.rainbow][m];
    return pm * (v >= 4 ? ch.shiny : 1 - ch.shiny);
  };
  const inv = s.inv[id];
  const unknownAnom = e.chapter === "anomalies" && !n;
  return (
    <Modal onClose={onClose} wide className="entry-modal" title={<><TierBadge tier={spec?.tier ?? e.tier} /> {unknownAnom ? "Unknown anomaly" : e.name}{s.wish.includes(id) && <span className="wish-star inline">★</span>}</>}>
      <div className="entry">
        <div className={`entry-art vm${view & 3} ${view >= 4 ? "shiny" : ""}`}>
          <EntryArt e={e} size={200} n={n} v={(mask & (1 << view)) ? view : 0} />
          {e.variants && (mask & (1 << view)) !== 0 && view > 0 && <VariantTag v={view} />}
        </div>
        <div className="entry-info">
          <p className="entry-blurb">{!unknownAnom ? e.blurb : "Something strange is out there. Upgrade your deep-field sensor and keep scanning."}</p>
          {e.archetype && <p className="muted small">{ARCH_BY_ID[e.archetype].blurb}</p>}
          <div className="kv-grid three">
            <div><span>Found</span><b>{n}×</b></div>
            <div><span>Tier</span><b style={{ color: entryTier(n) ? HALL_TIERS[entryTier(n) - 1].color : undefined }}>{entryTier(n) ? `${HALL_TIERS[entryTier(n) - 1].name} · ${entryTier(n)}/10` : "None yet"}</b></div>
            <div><span>Best grade</span><b>{spec && spec.grade ? spec.grade : "—"}</b></div>
            <div><span>First found</span><b>{finds[0] ? dateStr(finds[0][0]) : spec ? dateStr(spec.at) : "—"}</b></div>
            <div><span>Average grade</span><b>{grades.length ? Math.round(grades.reduce((a, b) => a + b, 0) / grades.length) : "—"}</b></div>
            <div title="How many exist in your whole universe"><span>Exist in universe</span><b>{census ? (exists ? fmt(exists) : e.chapter === "phenomena" ? "Many" : "—") : "…"}</b></div>
            {census && exists && e.chapter !== "stars" && e.chapter !== "phenomena" && <div><span>Planet odds</span><b>1 in {fmt(census.planets / exists)}</b></div>}
            {census && exists && e.chapter === "stars" && <div><span>Star odds</span><b>1 in {fmt(census.systems / exists)}</b></div>}
          </div>
          <EntryLadder n={n} />
          <div className="row gap wrap">
            {spec && e.chapter !== "stars" && e.chapter !== "phenomena" && <button className="btn primary" onClick={() => onInspect(spec.pid, (mask & (1 << view)) ? view : spec.v)}>Inspect in 3D</button>}
            {e.chapter !== "stars" && (n > 0 || e.chapter === "planets" || e.chapter === "colossal" || e.chapter === "phenomena") && <button className="btn" onClick={() => onHunt(id)}><Glyph name="compass" size={14} /> Hunt for one</button>}
            <button className={`btn ${s.wish.includes(id) ? "fav" : ""}`} onClick={() => toggleWish(id)}>{s.wish.includes(id) ? "★ On wishlist" : "☆ Add to wishlist"}</button>
          </div>
        </div>
      </div>
      {e.variants && (
        <div className="variant-gallery">
          <div className="label">Variants · {VARIANTS.filter((v) => mask & (1 << v.id)).length}/8 owned</div>
          <div className="vg-grid">
            {VARIANTS.map((v) => {
              const has = (mask & (1 << v.id)) !== 0;
              const planet = spec ? getPlanet(s.seed, spec.pid) : samplePlanet(e);
              return (
                <button key={v.id} className={`vg-cell vm${v.id & 3} ${v.id >= 4 ? "shiny" : ""} ${has ? "has" : ""} ${view === v.id ? "on" : ""}`} onClick={() => setView(v.id)}>
                  <Portrait planet={planet} size={70} silhouette={!has} variant={v.id} />
                  <span className="vg-name">{v.name}</span>
                  <span className="vg-sub">{has ? `${inv?.[v.id] ?? 0} in vault` : `1 in ${fmt(1 / Math.max(1e-9, vChance(v.id)))}`}</span>
                </button>
              );
            })}
          </div>
          <div className="muted small" style={{ marginBottom: 14 }}>Odds are per planet of this kind under your current luck. The Forge turns 5 Normal copies into a Silver, 5 Silver into a Gold and 4 Gold into a Rainbow; Shine Shards make any copy Shiny.</div>
        </div>
      )}
      {e.variants && <ComboPanel title="Every combo of this planet" codes={s.col.combos[`p:${id}`] ?? []} perRow="planet" art={(v, m, st) => { const pl = spec ? getPlanet(s.seed, spec.pid) : samplePlanet(e); return pl ? <Portrait planet={{ ...pl, strain: st }} size={40} variant={v} mut={m} /> : null; }} />}
      {e.variants && (
        <div className="dt-sec">
          <div className="label">Colour forms · {new Set((s.col.combos[`p:${id}`] ?? []).map((x) => decodePlanet(x).strain)).size}/20</div>
          <div className="forms-row">
            {STRAINS.map((st) => {
              const pl = spec ? getPlanet(s.seed, spec.pid) : samplePlanet(e);
              const has = (s.col.combos[`p:${id}`] ?? []).some((x) => decodePlanet(x).strain === st.id);
              return <Tap key={st.id} r={`strain:${st.id}`} className={`form-cell ${has ? "has" : ""}`} title={st.name}>{pl ? <Portrait planet={{ ...pl, strain: st.id }} size={46} silhouette={!has && n === 0} /> : null}<small>{st.name}</small></Tap>;
            })}
          </div>
        </div>
      )}
      {where.size > 0 && (
        <div className="where">
          <div className="label">Where you've found it</div>
          {[...where.entries()].map(([g, c]) => <div key={g} className="row between small"><span>{gals[g].name}</span><span>{c}</span></div>)}
        </div>
      )}
      {finds.length > 0 && (
        <div className="find-list">
          <div className="label">Recent finds</div>
          {finds.slice(-8).reverse().map((f, i) => {
            const p = getPlanet(s.seed, f[1]);
            const fv = f[10] ?? 0;
            return (
              <button key={i} className="find-row" onClick={() => onInspect(f[1], fv)}>
                <span>{p ? worldName(s, p) : f[1]} {fv > 0 && <VariantTag v={fv} small />}</span>
                <span className="muted small">{dateStr(f[0])}</span>
                <GradeMeter grade={f[4]} />
              </button>
            );
          })}
        </div>
      )}
    </Modal>
  );
}

import { TRAITS } from "../gen/catalog";
const traitIndex = (id: string) => TRAITS.findIndex((t) => t.id === id);

function Worlds({ onInspect }: { onInspect: (pid: string, v?: number) => void }) {
  const s = useGame();
  const [favOnly, setFavOnly] = useState(false);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"tier" | "grade" | "recent" | "name">("tier");
  const worlds = useMemo(() => {
    const pids = new Set<string>();
    for (const [cid, sp] of Object.entries(s.specimens)) if (!cid.startsWith("star.") && !cid.startsWith("phen.")) pids.add(sp.pid);
    for (const pid of Object.keys(s.pv)) pids.add(pid);
    for (const [pid, m] of Object.entries(s.worlds)) if (m.fav || m.name) pids.add(pid);
    const out = [...pids].flatMap((pid) => {
      const p = getPlanet(s.seed, pid);
      if (!p) return [];
      const sp = Object.values(s.specimens).find((x) => x.pid === pid);
      const f = s.log.finds.find((x) => x[1] === pid);
      return [{ p, tier: sp?.tier ?? f?.[3] ?? 0, grade: sp?.grade ?? f?.[4] ?? 0, at: sp?.at ?? f?.[0] ?? 0, name: worldName(s, p), fav: !!s.worlds[pid]?.fav }];
    });
    return out;
  }, [s.specimens, s.worlds, s.pv]);
  let list = worlds.filter((w) => (!favOnly || w.fav) && (!q || w.name.toLowerCase().includes(q.toLowerCase())));
  list = [...list].sort((a, b) => (sort === "tier" ? b.tier - a.tier || b.grade - a.grade : sort === "grade" ? b.grade - a.grade : sort === "recent" ? b.at - a.at : a.name.localeCompare(b.name)));
  if (!worlds.length) return <Empty icon="g:ringed:#a8c8ff" title="No worlds yet" body="Scan a star system on the Map to catalogue your first planets." />;
  return (
    <>
      <div className="filters">
        <input className="input" placeholder="Search worlds…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className={`btn sm ${favOnly ? "fav" : ""}`} onClick={() => setFavOnly((x) => !x)}>{favOnly ? "★ Favourites" : "☆ Favourites"}</button>
        <select className="input sel" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
          <option value="tier">Rarity</option>
          <option value="grade">Grade</option>
          <option value="recent">Newest</option>
          <option value="name">Name</option>
        </select>
        <span className="muted small">{list.length} worlds</span>
      </div>
      <div className="worlds-grid">
        {list.map((w) => (
          <button key={w.p.id} className={`world-card ${s.pv[w.p.id] ? `var vm${s.pv[w.p.id] & 3}` : ""} ${(s.pv[w.p.id] ?? 0) >= 4 ? "shiny" : ""}`} style={{ ["--c" as string]: TIERS[w.tier].color }} onClick={() => onInspect(w.p.id, s.pv[w.p.id] ?? 0)}>
            <Portrait planet={w.p} size={120} variant={s.pv[w.p.id] ?? 0} />
            <div className="wc-name">{w.fav && "★ "}{w.name}</div>
            <div className="wc-sub">{CODEX_BY_ID[w.p.codexId].name}</div>
            <div className="wc-foot"><TierBadge tier={w.tier} small /><VariantTag v={s.pv[w.p.id] ?? 0} small /><span className="muted small">G{w.grade}</span></div>
          </button>
        ))}
      </div>
    </>
  );
}

function Galaxies() {
  const s = useGame();
  const gals = getGalaxies(s.seed);
  return (
    <div className="gal-table">
      {gals.map((g) => {
        const open = s.unlocked.includes(g.index);
        const n = galaxyScanned(s, g.index);
        const finds = s.log.finds.filter((f) => f[1].startsWith(`${g.index}-`) && f[5] !== 3);
        const entries = new Set(finds.map((f) => f[2])).size;
        const best = finds.reduce((b, f) => Math.max(b, f[3]), -1);
        return (
          <div key={g.index} className={`gal-row ${open ? "" : "locked"}`}>
            <div className="gal-swatch" style={{ background: `radial-gradient(circle, ${g.core}, ${g.arm} 45%, transparent 70%)` }} />
            <div className="gal-info">
              <div className="gal-name">{open ? g.name : "Uncharted galaxy"} <span className="muted small">· Tier {g.tier} · {SHAPE_NAMES[g.shape]}</span></div>
              <Progress value={n} max={g.systemCount} />
              <div className="row gap small muted wrap">
                <span>{fmt(n)}/{fmt(g.systemCount)} systems ({pct(n, g.systemCount, 1)})</span>
                <span>{fmt(finds.length)} planets</span>
                <span>{entries} entries</span>
                {best >= 0 && <span>Best: <TierBadge tier={best} small /></span>}
              </div>
            </div>
            {!open && <span className="lock"><Glyph name="lock" size={16} /></span>}
          </div>
        );
      })}
    </div>
  );
}
