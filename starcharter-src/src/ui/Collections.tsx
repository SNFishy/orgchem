// Collections hub: mutations, moons, creatures, minerals, rings, constellations, myths, seasonal
// worlds, the Fusion lab, lore, passport, badges, the card binder and your own solar system.
import { Ico, Glyph } from "./icons";
import { useMemo, useState, type ReactNode } from "react";
import {
  CREATURES, FRAMES, FRAME_BY_ID, HYBRIDS, LORE, MINERALS, MOON_TYPES, MUTATIONS, MYTHS, MYTH_CLUES, RING_STYLES, SEASONAL, hybridFor, hybridRarity,
  rarityColor, rarityName, specialPlanet, type SimpleItem,
} from "../gen/collect";
import { ARCHETYPES, ARCH_BY_ID, CODEX, CODEX_BY_ID, STARS, STAR_BY_ID, STRAINS, TIERS, VARIANTS, VARIANT_ENTRIES, type ArchetypeId } from "../gen/catalog";
import { getGalaxies, getPlanet, getSystems } from "../gen/universe";
import {
  BADGES, COLLECTION_TOTALS, FUSE_COPIES, PLANET_COMBOS_PER, colStats, decodePlanet, constellationsFor, fuse, fusionCandidates, fusionCost, nameConstellation, setCardFrame, setOrrery, toggleBadge,
} from "../game/collect";
import { sysKey, useGame } from "../game/store";
import { Modal, Portrait, Progress, VariantTag, fmt } from "./common";
import { sfx } from "./sfx";
import { CatalogGrid } from "./Catalog";
import { Tap } from "./Detail";

/** Simple page state for long lists. */
function usePaged<T>(list: T[], per: number) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(list.length / per));
  const pg = Math.min(page, pages - 1);
  const slice = list.slice(pg * per, pg * per + per);
  const pager = pages > 1 ? (
    <div className="pager">
      <button className="btn sm" disabled={pg === 0} onClick={() => setPage(pg - 1)}>Previous</button>
      <span className="muted small">Page {pg + 1} of {pages}</span>
      <button className="btn sm" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}>Next</button>
    </div>
  ) : null;
  return { slice, pager, setPage };
}
function FoundToggle({ only, set, n, total }: { only: boolean; set: (b: boolean) => void; n: number; total: number }) {
  return (
    <div className="chips-scroll" style={{ marginBottom: 12 }}>
      <button className={`fchip ${only ? "on" : ""}`} onClick={() => set(true)}>Found · {fmt(n)}</button>
      <button className={`fchip ${!only ? "on" : ""}`} onClick={() => set(false)}>All · {fmt(total)}</button>
    </div>
  );
}

type Sec = "home" | "types" | "mutations" | "moons" | "creatures" | "minerals" | "rings" | "constellations" | "myths" | "seasonal" | "fusion" | "lore" | "passport" | "badges" | "binder" | "system";

export function Collections({ onGoto, onInspect }: { onGoto: (g: number, s: number) => void; onInspect: (pid: string, v?: number, sp?: number) => void }) {
  const s = useGame();
  const [sec, setSec] = useState<Sec>("home");
  const st = colStats(s);
  const gals = getGalaxies(s.seed);
  const stamps = new Set(Object.keys(s.scanned).map((k) => k.split("-")[0])).size;
  const cards: { id: Sec; name: string; icon: string; have: number; total: number; blurb: string }[] = [
    { id: "types", name: "Planet forms", icon: "g:layers:#9fd8ff", have: st.forms, total: VARIANT_ENTRIES.length * STRAINS.length, blurb: "Every planet kind in 20 colour forms, each with 8 variants and every mutation." },
    { id: "mutations", name: "Mutations", icon: "g:dna:#7dffb5", have: st.muts, total: COLLECTION_TOTALS.muts, blurb: "1 in 30 finds and harvests is mutated." },
    { id: "moons", name: "Moons", icon: "g:moon:#d9d9e6", have: st.moons, total: COLLECTION_TOTALS.moons, blurb: "Every moon you scan is a moon type." },
    { id: "creatures", name: "Bestiary", icon: "g:paw:#ff9a5a", have: st.creatures, total: COLLECTION_TOTALS.creatures, blurb: "Life on oceans, jungles, tundra and living worlds." },
    { id: "minerals", name: "Minerals", icon: "g:gem:#b6f0ff", have: st.minerals, total: COLLECTION_TOTALS.minerals, blurb: "Samples from every kind of world." },
    { id: "rings", name: "Ring styles", icon: "g:ring:#ffd36b", have: st.rings, total: COLLECTION_TOTALS.rings, blurb: "Every ringed planet has one of these styles." },
    { id: "constellations", name: "Constellations", icon: "g:constellation:#fff3a0", have: st.consts, total: COLLECTION_TOTALS.consts, blurb: "Chart every star in a pattern to light it up." },
    { id: "myths", name: "Mythic worlds", icon: "g:scroll:#e8d8b0", have: st.myths, total: COLLECTION_TOTALS.myths, blurb: "Find three clues to locate each one." },
    { id: "seasonal", name: "Seasonal worlds", icon: "g:leaf:#ff9a3a", have: st.seasonal, total: COLLECTION_TOTALS.seasonal, blurb: "Twenty per month, only in that month." },
    { id: "fusion", name: "Fusion lab", icon: "g:fuse:#b27cff", have: st.hybrids, total: COLLECTION_TOTALS.hybrids, blurb: "Fuse two kinds of planet into one of 20 hybrid forms." },
    { id: "lore", name: "Lore", icon: "g:book:#b9a6ff", have: st.lore, total: COLLECTION_TOTALS.lore, blurb: "The story of the universe, page by page." },
    { id: "passport", name: "Passport", icon: "g:passport:#5ec8ff", have: stamps, total: gals.length, blurb: "A stamp and medals for every galaxy." },
    { id: "badges", name: "Badges", icon: "g:badge:#ffcf4a", have: BADGES.filter((b) => b.test(s, st)).length, total: BADGES.length, blurb: "Pin your favourites to your profile." },
    { id: "binder", name: "Card binder", icon: "g:cards:#ff9fe0", have: st.frames, total: FRAMES.length, blurb: "A card for every entry, with collectible frames." },
    { id: "system", name: "My solar system", icon: "g:ringed:#a8c8ff", have: s.col.orrery.items.length, total: 8, blurb: "Build your own system from planets you own." },
  ];
  const cur = cards.find((c) => c.id === sec);
  return (
    <div className="page collections-page">
      <div className="page-head">
        {sec === "home" ? <h1>Collections</h1> : <div className="row gap"><button className="btn sm" onClick={() => setSec("home")}><Glyph name="left" size={14} /> All</button><h1 className="row gap"><Ico i={cur?.icon} size={26} /> {cur?.name}</h1></div>}
        {sec === "home" && <span className="muted">Collection level <b className="text">{fmt(st.level)}</b></span>}
      </div>
      {sec === "home" && (
        <div className="col-grid">
          {cards.map((c) => (
            <button key={c.id} className="col-card" onClick={() => setSec(c.id)}>
              <span className="cc-icon"><Ico i={c.icon} size={30} /></span>
              <span className="cc-body">
                <b>{c.name}</b>
                <small>{c.blurb}</small>
                <span className="row between"><Progress value={c.have} max={c.total} /><em>{fmt(c.have)}/{fmt(c.total)}</em></span>
              </span>
            </button>
          ))}
        </div>
      )}
      {sec === "types" && <PlanetForms />}
      {sec === "mutations" && <CatalogGrid unit="mutations" items={MUTATIONS.map((m) => ({ ref: `mut:${m.id}`, name: m.name, rarity: m.rarity, have: s.col.mutsSeen[m.id] ?? 0, blurb: m.blurb, color: m.color }))} />}
      {sec === "moons" && <SimpleCat kind="moon" items={MOON_TYPES} have={s.col.moons} unit="moon types" />}
      {sec === "creatures" && <SimpleCat kind="cr" items={CREATURES} have={s.col.creatures} unit="creatures" />}
      {sec === "minerals" && <SimpleCat kind="min" items={MINERALS} have={s.col.minerals} unit="minerals" />}
      {sec === "rings" && <SimpleCat kind="ring" items={RING_STYLES} have={s.col.rings} unit="ring styles" />}
      {sec === "constellations" && <Constellations onGoto={onGoto} />}
      {sec === "myths" && <Myths onGoto={onGoto} />}
      {sec === "seasonal" && <Seasonal />}
      {sec === "fusion" && <Fusion />}
      {sec === "lore" && <Lore />}
      {sec === "passport" && <Passport />}
      {sec === "badges" && <Badges />}
      {sec === "binder" && <Binder onInspect={onInspect} />}
      {sec === "system" && <MySystem />}
    </div>
  );
}

function SimpleCat({ kind, items, have, unit }: { kind: string; items: SimpleItem[]; have: Record<number, number>; unit: string }) {
  const list = useMemo(() => items.map((it) => ({ ref: `${kind}:${it.id}`, name: it.name, rarity: it.rarity, have: have[it.id] ?? 0, blurb: it.blurb, color: it.color })), [items, have, kind]);
  return <CatalogGrid items={list} unit={unit} />;
}

/** Every codex planet kind: its forms and combos, with the archetype icons up top. */
function PlanetForms() {
  const s = useGame();
  const [arch, setArch] = useState<ArchetypeId | "">("");
  const list = VARIANT_ENTRIES.filter((e) => !arch || e.archetype === arch);
  const { slice, pager, setPage } = usePaged(list, 40);
  const st = colStats(s);
  return (
    <>
      <p className="lead">Every kind of planet comes in 20 colour forms, and each form can be any of 8 variants with any of {fmt(MUTATIONS.length)} mutations (or none). That's {fmt(PLANET_COMBOS_PER)} combos per kind and {fmt(PLANET_COMBOS_PER * VARIANT_ENTRIES.length)} in all. You've owned <b>{fmt(st.combos)}</b> combos across planets, seeds and minis.</p>
      <div className="arch-row" style={{ marginBottom: 12 }}>
        <button className={`arch-cell ${!arch ? "on" : ""}`} onClick={() => { setArch(""); setPage(0); }}><Glyph name="grid" size={26} /></button>
        {ARCHETYPES.map((a) => <button key={a.id} className={`arch-cell ${arch === a.id ? "on" : ""}`} onClick={() => { setArch(a.id); setPage(0); }} title={a.name}><Ico i={`arch:${a.id}`} size={34} /></button>)}
      </div>
      {arch && <Tap r={`arch:${arch}`} className="link small">About {ARCH_BY_ID[arch].name.toLowerCase()}s</Tap>}
      <div className="form-list">
        {slice.map((e) => {
          const codes = s.col.combos[`p:${e.id}`] ?? [];
          const strains = new Set(codes.map((x) => decodePlanet(x).strain));
          const sp = s.specimens[e.id];
          return (
            <Tap key={e.id} r={`codex:${e.id}`} className={`form-card ${codes.length ? "has" : ""}`}>
              <span className="fc-art">{sp ? <Portrait planet={getPlanet(s.seed, sp.pid)} size={54} variant={sp.v} /> : <Ico i={`arch:${e.archetype}`} size={48} />}</span>
              <span className="fc-body">
                <b>{s.found[e.id] ? e.name : "Undiscovered"}</b>
                <span className="fc-strains">{STRAINS.map((x) => <i key={x.id} className={strains.has(x.id) ? "on" : ""} style={{ ["--c" as string]: x.color }} title={x.name} />)}</span>
                <small>{strains.size}/20 forms · {fmt(codes.length)}/{fmt(PLANET_COMBOS_PER)} combos</small>
              </span>
            </Tap>
          );
        })}
      </div>
      {pager}
    </>
  );
}

function Constellations({ onGoto }: { onGoto: (g: number, s: number) => void }) {
  const s = useGame();
  const list = useMemo(() => constellationsFor(s), [s.seed]);
  const gals = getGalaxies(s.seed);
  const [naming, setNaming] = useState<number | null>(null);
  const [nm, setNm] = useState("");
  const [only, setOnly] = useState(false);
  const shown = only ? list.filter((k) => s.col.consts[k.id]) : [...list].sort((a, b) => Number(s.unlocked.includes(b.g)) - Number(s.unlocked.includes(a.g)) || a.g - b.g);
  const cp = usePaged(shown, 24);
  return (
    <>
      <p className="lead">Each constellation is a pattern of star systems in one galaxy. Chart every system in it to complete it for Stardust and a seed, then give it your own name.</p>
      <FoundToggle only={only} set={(b) => { setOnly(b); cp.setPage(0); }} n={Object.keys(s.col.consts).length} total={list.length} />
      <div className="const-grid">
        {cp.slice.map((k) => {
          const done = k.systems.filter((si) => s.scanned[sysKey(k.g, si)]).length;
          const complete = !!s.col.consts[k.id];
          const reachable = s.unlocked.includes(k.g);
          const next = k.systems.find((si) => !s.scanned[sysKey(k.g, si)]);
          const sys = getSystems(s.seed, gals[k.g]);
          return (
            <div key={k.id} className={`const-card ${complete ? "done" : ""}`}>
              <ConstArt pts={k.systems.map((si) => sys[si].pos)} lit={k.systems.map((si) => !!s.scanned[sysKey(k.g, si)])} />
              <b>{s.col.constNames[k.id] || k.name}</b>
              <small className="muted">{gals[k.g].name} · {done}/{k.systems.length} charted</small>
              <div className="row gap-s">
                {complete ? <button className="btn sm" onClick={() => { setNaming(k.id); setNm(s.col.constNames[k.id] ?? ""); }}>Rename</button>
                  : reachable && next !== undefined ? <button className="btn sm" onClick={() => onGoto(k.g, next)}>Go to next star</button>
                  : <span className="muted small">Unlock {gals[k.g].name} first</span>}
              </div>
            </div>
          );
        })}
      </div>
      {cp.pager}
      {naming !== null && (
        <Modal onClose={() => setNaming(null)} title="Name your constellation">
          <input className="input" value={nm} maxLength={32} onChange={(e) => setNm(e.target.value)} />
          <div className="row gap" style={{ marginTop: 12 }}><button className="btn primary" onClick={() => { nameConstellation(naming, nm); setNaming(null); }}>Save</button></div>
        </Modal>
      )}
    </>
  );
}
function ConstArt({ pts, lit }: { pts: [number, number, number][]; lit: boolean[] }) {
  const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[2]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const sx = (x: number) => 10 + ((x - minX) / Math.max(1e-6, maxX - minX)) * 100;
  const sz = (z: number) => 10 + ((z - minZ) / Math.max(1e-6, maxZ - minZ)) * 60;
  return (
    <svg viewBox="0 0 120 80" className="const-art">
      {pts.slice(1).map((p, i) => <line key={i} x1={sx(pts[i][0])} y1={sz(pts[i][2])} x2={sx(p[0])} y2={sz(p[2])} className={lit[i] && lit[i + 1] ? "on" : ""} />)}
      {pts.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sz(p[2])} r={lit[i] ? 3 : 2} className={lit[i] ? "on" : ""} />)}
    </svg>
  );
}

function Myths({ onGoto }: { onGoto: (g: number, s: number) => void }) {
  const s = useGame();
  const gals = getGalaxies(s.seed);
  const pg = usePaged(MYTHS, 24);
  return (
    <>
      <p className="lead">{fmt(MYTHS.length)} worlds from old stories. Scanning planets with anomalies can turn up clues. Find three clues and the world appears on your map as a lead.</p>
      <div className="world-grid">
        {pg.slice.map((m) => {
          const found = !!s.col.myths[m.id];
          const clues = s.col.mythClues[m.id] ?? 0;
          const loc = s.col.mythLoc[m.id];
          return (
            <div key={m.id} className={`sw-card ${found ? "has" : ""}`} style={{ ["--c" as string]: m.color }}>
              <Portrait planet={specialPlanet("myth", m)} size={110} silhouette={!found} variant={m.variant} mut={m.mut} />
              <b>{found ? m.name : clues ? m.name : "???"}</b>
              <small className="muted">{found ? m.blurb : `Clues ${clues}/${MYTH_CLUES}`}</small>
              {!found && loc && <button className="btn sm" onClick={() => onGoto(loc[0], loc[1])}>Go to {getSystems(s.seed, gals[loc[0]])[loc[1]].name}</button>}
            </div>
          );
        })}
      </div>
      {pg.pager}
    </>
  );
}

function Seasonal() {
  const s = useGame();
  const month = new Date().getMonth();
  const [m, setM] = useState(month);
  const list = SEASONAL.filter((w) => w.month === m);
  return (
    <>
      <p className="lead">Twenty worlds for each month of the year. During its month, about 1 in 120 planets you find also brings one of that month's worlds. Miss it and you'll wait a year.</p>
      <div className="chips-scroll" style={{ marginBottom: 12 }}>
        {Array.from({ length: 12 }, (_, i) => <button key={i} className={`fchip ${m === i ? "on" : ""}`} onClick={() => setM(i)}>{new Date(2026, i, 1).toLocaleString(undefined, { month: "short" })} <small>{SEASONAL.filter((w) => w.month === i && s.col.seasonal[w.id]).length}/20</small></button>)}
      </div>
      <div className="world-grid">
        {list.map((w) => {
          const n = s.col.seasonal[w.id] ?? 0;
          return (
            <div key={w.id} className={`sw-card ${n ? "has" : ""} ${w.month === month ? "now" : ""}`} style={{ ["--c" as string]: w.color }}>
              <Portrait planet={specialPlanet("season", w)} size={100} silhouette={!n} mut={w.mut} />
              <b>{n ? w.name : "???"}</b>
              <small className="muted">{new Date(2026, w.month, 1).toLocaleString(undefined, { month: "long" })}{w.month === month ? " · available now" : ""}</small>
              {n > 0 && <em>×{n}</em>}
            </div>
          );
        })}
      </div>
    </>
  );
}

function Fusion() {
  const s = useGame();
  const cands = fusionCandidates(s);
  const archs = Object.keys(cands) as ArchetypeId[];
  const [a, setA] = useState<string>("");
  const [b, setB] = useState<string>("");
  const [res, setRes] = useState<{ hybrid: number; isNew: boolean } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [only, setOnly] = useState(false);
  const hp = usePaged(only ? HYBRIDS.filter((x) => s.col.hybrids[x.id]) : HYBRIDS, 36);
  const ea = CODEX_BY_ID[a], eb = CODEX_BY_ID[b];
  const h = ea && eb && ea.archetype !== eb.archetype ? hybridFor(ea.archetype!, eb.archetype!) : null;
  const opts = (exclude?: string) => archs.flatMap((ar) => cands[ar]!.filter((c) => CODEX_BY_ID[c].archetype !== exclude).map((c) => <option key={c} value={c}>{CODEX_BY_ID[c].name} (×{s.inv[c][0]})</option>));
  return (
    <>
      <p className="lead">Pick two planets of different kinds that you hold at least {FUSE_COPIES} Normal copies of. The lab uses {FUSE_COPIES} copies of each and some Stardust to make a hybrid. Every pair of planet kinds has 20 hybrid forms, so there are {fmt(HYBRIDS.length)} in all. Rarer forms come up less often.</p>
      {err && <div className="banner warn" onClick={() => setErr(null)}>{err}</div>}
      <div className="fusion-box">
        <select className="input" value={a} onChange={(e) => setA(e.target.value)}><option value="">First planet…</option>{opts()}</select>
        <span className="fx-plus">+</span>
        <select className="input" value={b} onChange={(e) => setB(e.target.value)}><option value="">Second planet…</option>{opts(ea?.archetype)}</select>
        <button className="btn primary" disabled={!h} onClick={() => { const r = fuse(a, b); if (typeof r === "string") setErr(r); else { sfx.crateOpen(2); setRes(r); } }}>
          Fuse{h ? ` · ✦ ${fusionCost(ea!.archetype!, eb!.archetype!)}` : ""}
        </button>
      </div>
      {h && <div className="muted small" style={{ marginBottom: 16 }}>Makes: {s.col.hybrids[h.id] ? h.name : "an undiscovered hybrid"}</div>}
      <FoundToggle only={only} set={(b) => { setOnly(b); hp.setPage(0); }} n={Object.values(s.col.hybrids).filter((x) => x > 0).length} total={HYBRIDS.length} />
      <div className="world-grid small">
        {hp.slice.map((x) => {
          const n = s.col.hybrids[x.id] ?? 0;
          return (
            <div key={x.id} className={`sw-card ${n ? "has" : ""}`} title={n ? x.blurb : `${ARCH_BY_ID[x.a].name} + ?`}>
              <Portrait planet={specialPlanet("hybrid", x)} size={64} silhouette={!n} variant={x.variant} mut={x.mut} />
              <b>{n ? x.name : "???"}</b>
              <small style={{ color: rarityColor(hybridRarity(x)) }}>{rarityName(hybridRarity(x))}</small>
            </div>
          );
        })}
      </div>
      {hp.pager}
      {res && (
        <Modal onClose={() => setRes(null)} title={res.isNew ? "New hybrid!" : "Hybrid made"}>
          <div className="harvest">
            <Portrait planet={specialPlanet("hybrid", HYBRIDS[res.hybrid])} size={170} variant={HYBRIDS[res.hybrid].variant} mut={HYBRIDS[res.hybrid].mut} />
            <h2>{HYBRIDS[res.hybrid].name}</h2>
            <p className="muted">{HYBRIDS[res.hybrid].blurb}</p>
          </div>
          <button className="btn primary block" onClick={() => setRes(null)}>Nice</button>
        </Modal>
      )}
    </>
  );
}

function Lore() {
  const s = useGame();
  const [open, setOpen] = useState<number | null>(null);
  const lp = usePaged(LORE.map((p, i) => [p, i] as const), 40);
  return (
    <>
      <p className="lead">Pages turn up when you scan new systems, find mythic worlds and explore anomalies. {s.col.lore} of {LORE.length} found.</p>
      <div className="lore-list">
        {lp.slice.map(([p, i]) => (
          <button key={i} className={`lore-row ${i < s.col.lore ? "has" : ""}`} disabled={i >= s.col.lore} onClick={() => setOpen(i)}>
            <span className="lore-n">{i + 1}</span>
            <span className="grow">{i < s.col.lore ? p.title : "Missing page"}</span>
          </button>
        ))}
      </div>
      {lp.pager}
      {open !== null && <Modal onClose={() => setOpen(null)} title={`Page ${open + 1}: ${LORE[open].title}`}><p className="lore-text">{LORE[open].text}</p></Modal>}
    </>
  );
}

function Passport() {
  const s = useGame();
  const gals = getGalaxies(s.seed);
  return (
    <>
      <p className="lead">A stamp for every galaxy you've charted in, and medals at 10%, 50% and 100% of its systems.</p>
      <div className="passport">
        {gals.map((g, gi) => {
          const total = getSystems(s.seed, g).length;
          const done = Object.keys(s.scanned).filter((k) => k.startsWith(`${gi}-`)).length;
          const f = done / total;
          return (
            <div key={gi} className={`stamp ${done ? "has" : ""}`} style={{ ["--c" as string]: TIERS[Math.min(5, g.tier)].color }}>
              <div className="stamp-ring">{done ? "✓" : "?"}</div>
              <b>{done ? g.name : "Unvisited"}</b>
              <small className="muted">{done}/{total} systems</small>
              <div className="medals">{[0.1, 0.5, 1].map((t, i) => <span key={t} className={`medal m${i} ${f >= t ? "on" : ""}`}><Ico i={["g:medal:#e0965a", "g:medal:#dfe6f0", "g:medal:#ffcf4a"][i]} size={18} /></span>)}</div>
            </div>
          );
        })}
      </div>
      <h3 style={{ marginTop: 24 }}>Star classes</h3>
      <div className="star-stamps">
        {STARS.map((st) => <span key={st.id} className={`star-stamp ${s.found[`star.${st.id}`] ? "has" : ""}`} style={{ ["--c" as string]: st.color }}>{s.found[`star.${st.id}`] ? st.name : "???"}</span>)}
      </div>
    </>
  );
}

function Badges() {
  const s = useGame();
  const st = colStats(s);
  const [only, setOnly] = useState(true);
  const bp = usePaged(only ? BADGES.filter((b) => b.test(s, st)) : BADGES, 48);
  return (
    <>
      <p className="lead">Tap a badge you've earned to pin it to your profile. You can pin up to eight.</p>
      <FoundToggle only={only} set={(b) => { setOnly(b); bp.setPage(0); }} n={BADGES.filter((b) => b.test(s, st)).length} total={BADGES.length} />
      <div className="badge-grid">
        {bp.slice.map((b) => {
          const ok = b.test(s, st);
          const pinned = s.col.badges.includes(b.id);
          return (
            <button key={b.id} className={`badge-card ${ok ? "has" : ""} ${pinned ? "pinned" : ""}`} disabled={!ok} onClick={() => toggleBadge(b.id)}>
              <span className="bd-i"><Ico i={ok ? b.icon : "g:lock"} size={24} /></span>
              <b>{b.name}</b>
              <small>{b.desc}</small>
              {pinned && <em>Pinned</em>}
            </button>
          );
        })}
      </div>
      {bp.pager}
    </>
  );
}

export function FramedCard({ children, frame, title, sub }: { children: ReactNode; frame: string; title: string; sub?: ReactNode }) {
  return (
    <div className="tcard" style={{ ["--fr" as string]: FRAME_BY_ID[frame]?.css ?? FRAMES[0].css }}>
      <div className="tcard-in">
        <div className="tcard-art">{children}</div>
        <b>{title}</b>
        {sub && <small>{sub}</small>}
      </div>
    </div>
  );
}

function Binder({ onInspect }: { onInspect: (pid: string, v?: number, sp?: number) => void }) {
  const s = useGame();
  const [page, setPage] = useState(0);
  const [edit, setEdit] = useState<string | null>(null);
  const owned = CODEX.filter((e) => s.specimens[e.id] && (e.chapter === "planets" || e.chapter === "colossal"));
  const PER = 12;
  const pages = Math.max(1, Math.ceil(owned.length / PER));
  const list = owned.slice(page * PER, page * PER + PER);
  return (
    <>
      <p className="lead">A card for every planet entry you own. Frames come from collectors, auctions and caches: tap a card to change its frame.</p>
      <div className="row gap wrap" style={{ marginBottom: 14 }}>
        {FRAMES.filter((f) => s.col.frames[f.id]).map((f) => <span key={f.id} className="frame-chip has" style={{ ["--fr" as string]: f.css }}><i />{f.name} ×{s.col.frames[f.id]}</span>)}
        <span className="muted small">{FRAMES.filter((f) => s.col.frames[f.id]).length}/{FRAMES.length} frames owned</span>
      </div>
      <div className="binder">
        {list.map((e) => {
          const sp = s.specimens[e.id];
          const p = getPlanet(s.seed, sp.pid);
          return (
            <button key={e.id} className="binder-slot" onClick={() => setEdit(e.id)}>
              <FramedCard frame={s.col.cardFrame[e.id] ?? "std"} title={e.name} sub={<>{TIERS[e.tier].name}{sp.v ? <> · <VariantTag v={sp.v} small /></> : null}</>}>
                <Portrait planet={p} size={84} variant={sp.v} />
              </FramedCard>
            </button>
          );
        })}
      </div>
      <div className="row gap center" style={{ marginTop: 14 }}>
        <button className="btn sm" disabled={page === 0} onClick={() => setPage(page - 1)}>‹ Page</button>
        <span className="muted small">Page {page + 1} of {pages}</span>
        <button className="btn sm" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Page ›</button>
      </div>
      {edit && (
        <Modal onClose={() => setEdit(null)} title={`Frame for ${CODEX_BY_ID[edit].name}`}>
          <div className="frame-pick">
            {FRAMES.filter((f) => s.col.frames[f.id]).map((f) => (
              <button key={f.id} className={`frame-opt ${(s.col.cardFrame[edit] ?? "std") === f.id ? "on" : ""}`} disabled={!s.col.frames[f.id]} onClick={() => { setCardFrame(edit, f.id); setEdit(null); }} style={{ ["--fr" as string]: f.css }}>
                <i /><span>{f.name}</span><small style={{ color: rarityColor(f.rarity) }}>{s.col.frames[f.id] ? rarityName(f.rarity) : "Not owned"}</small>
              </button>
            ))}
          </div>
          <button className="btn block" style={{ marginTop: 12 }} onClick={() => { const sp = s.specimens[edit]; setEdit(null); onInspect(sp.pid, sp.v); }}>Inspect planet</button>
        </Modal>
      )}
    </>
  );
}

function MySystem() {
  const s = useGame();
  const [adding, setAdding] = useState(false);
  const { star, items } = s.col.orrery;
  const starsOwned = STARS.filter((x) => s.found[`star.${x.id}`]);
  const st = STAR_BY_ID[star as keyof typeof STAR_BY_ID] ?? STARS[2];
  const owned = CODEX.filter((e) => s.specimens[e.id] && e.chapter === "planets");
  return (
    <>
      <p className="lead">Build your own solar system: pick a star class you've found and place up to eight of your planets around it. Nothing is used up.</p>
      <div className="row gap wrap" style={{ marginBottom: 14 }}>
        <select className="input sel" value={star} onChange={(e) => setOrrery(e.target.value, items)}>
          {starsOwned.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
        <button className="btn" disabled={items.length >= 8} onClick={() => setAdding(true)}>Add planet</button>
        {items.length > 0 && <button className="btn ghost" onClick={() => setOrrery(star, items.slice(0, -1))}>Remove last</button>}
      </div>
      <div className="orrery">
        <div className="orr-star" style={{ ["--c" as string]: st.color }} />
        {items.map((cid, i) => {
          const sp = s.specimens[cid];
          const p = sp ? getPlanet(s.seed, sp.pid) : null;
          const r = 70 + i * 38;
          return (
            <div key={cid + i} className="orr-orbit" style={{ width: r * 2, height: r * 2, animationDuration: `${12 + i * 7}s`, animationDelay: `-${(i * 5.3) % (12 + i * 7)}s` }}>
              <div className="orr-planet"><Portrait planet={p} size={28 + Math.min(14, i * 2)} variant={sp?.v ?? 0} /></div>
            </div>
          );
        })}
      </div>
      {adding && (
        <Modal onClose={() => setAdding(false)} wide title="Add a planet">
          <div className="pick-grid">
            {owned.filter((e) => !items.includes(e.id)).slice(0, 150).map((e) => (
              <button key={e.id} className="pick-item" onClick={() => { setOrrery(star, [...items, e.id]); setAdding(false); }}>
                <Portrait planet={getPlanet(s.seed, s.specimens[e.id].pid)} size={56} variant={s.specimens[e.id].v} />
                <b>{e.name}</b>
                <small>{TIERS[e.tier].name}{s.specimens[e.id].v ? ` · ${VARIANTS[s.specimens[e.id].v].name}` : ""}</small>
              </button>
            ))}
          </div>
        </Modal>
      )}
    </>
  );
}
