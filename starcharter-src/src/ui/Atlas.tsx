import { useMemo, useState } from "react";
import { ARCHETYPES, CODEX, CODEX_BY_ID, STAR_BY_ID, TIERS, type CodexEntry } from "../gen/catalog";
import { hash32 } from "../gen/rng";
import { getGalaxies, getPlanet, SHAPE_NAMES, type PlanetDef } from "../gen/universe";
import { MASTERY, masteryLevel } from "../game/economy";
import { galaxyScanned, codexCount, useGame, worldName } from "../game/store";
import { Empty, GradeMeter, Modal, Portrait, Progress, Seg, TierBadge, dateStr, fmt, pct } from "./common";

export function samplePlanet(e: CodexEntry): PlanetDef | null {
  if (!e.archetype) return null;
  const [, sub] = e.id.split(".");
  const seed = hash32(e.id, "sample");
  return {
    id: `sample-${e.id}`, g: 0, s: 0, p: 0, seed, name: e.name, archetype: e.archetype, subtype: sub, codexId: e.id,
    radius: 1, mass: 1, orbit: 1, period: 365, day: 24, temp: 288, atmosphere: "", tilt: 0, rings: null, moons: [], traits: [],
    faint: 0, quality: 0.5, prismatic: false, basePoints: 0,
  };
}

type Chapter = "all" | "planets" | "anomalies" | "stars";
type Own = "all" | "owned" | "missing";
type Sort = "codex" | "tier" | "grade" | "count" | "recent";

export function Atlas({ onInspect, onHunt }: { onInspect: (pid: string) => void; onHunt: (codexId: string) => void }) {
  const [tab, setTab] = useState<"codex" | "worlds" | "galaxies">("codex");
  return (
    <div className="page">
      <div className="page-head">
        <h1>Atlas</h1>
        <Seg value={tab} onChange={setTab} options={[{ id: "codex", label: "Codex" }, { id: "worlds", label: "Worlds" }, { id: "galaxies", label: "Galaxies" }]} />
      </div>
      {tab === "codex" && <Codex onInspect={onInspect} onHunt={onHunt} />}
      {tab === "worlds" && <Worlds onInspect={onInspect} />}
      {tab === "galaxies" && <Galaxies />}
    </div>
  );
}

function Codex({ onInspect, onHunt }: { onInspect: (pid: string) => void; onHunt: (codexId: string) => void }) {
  const s = useGame();
  const [chapter, setChapter] = useState<Chapter>("all");
  const [own, setOwn] = useState<Own>("all");
  const [tierF, setTierF] = useState<number | null>(null);
  const [sort, setSort] = useState<Sort>("codex");
  const [open, setOpen] = useState<string | null>(null);
  const total = CODEX.length;
  const have = codexCount(s);
  const byChapter = (c: Chapter) => CODEX.filter((e) => c === "all" || e.chapter === c);
  const list = useMemo(() => {
    let l = byChapter(chapter);
    if (own === "owned") l = l.filter((e) => s.found[e.id]);
    if (own === "missing") l = l.filter((e) => !s.found[e.id]);
    if (tierF !== null) l = l.filter((e) => (s.specimens[e.id]?.tier ?? e.tier) === tierF);
    const sp = (e: CodexEntry) => s.specimens[e.id];
    if (sort === "tier") l = [...l].sort((a, b) => (sp(b)?.tier ?? b.tier) - (sp(a)?.tier ?? a.tier));
    if (sort === "grade") l = [...l].sort((a, b) => (sp(b)?.grade ?? -1) - (sp(a)?.grade ?? -1));
    if (sort === "count") l = [...l].sort((a, b) => (s.found[b.id] ?? 0) - (s.found[a.id] ?? 0));
    if (sort === "recent") l = [...l].sort((a, b) => (sp(b)?.at ?? 0) - (sp(a)?.at ?? 0));
    return l;
  }, [chapter, own, tierF, sort, s.found, s.specimens]);
  const groups = sort === "codex" ? Array.from(new Set(list.map((e) => e.group))) : ["All"];
  return (
    <>
      <div className="codex-summary">
        <div className="cs-main">
          <div className="cs-num">{have}<span>/{total}</span></div>
          <div className="cs-label">Codex entries</div>
          <Progress value={have} max={total} />
        </div>
        {(["planets", "anomalies", "stars"] as const).map((c) => {
          const l = byChapter(c);
          const h = l.filter((e) => s.found[e.id]).length;
          return (
            <div key={c} className="cs-ch">
              <div className="cs-ch-n">{h}/{l.length}</div>
              <div className="cs-ch-l">{c[0].toUpperCase() + c.slice(1)}</div>
              <Progress value={h} max={l.length} />
            </div>
          );
        })}
        <div className="cs-ch">
          <div className="cs-ch-n">{Object.values(s.found).filter((n) => n >= 15).length}</div>
          <div className="cs-ch-l">Gold mastery</div>
        </div>
        <div className="cs-ch">
          <div className="cs-ch-n">{Object.keys(s.prismatic).length}</div>
          <div className="cs-ch-l">Prismatics</div>
        </div>
      </div>
      <div className="filters">
        <Seg value={chapter} onChange={setChapter} options={[{ id: "all", label: "All" }, { id: "planets", label: "Planets" }, { id: "anomalies", label: "Anomalies" }, { id: "stars", label: "Stars" }]} />
        <Seg value={own} onChange={setOwn} options={[{ id: "all", label: "Any" }, { id: "owned", label: "Found" }, { id: "missing", label: "Missing" }]} />
        <select className="input sel" value={tierF ?? ""} onChange={(e) => setTierF(e.target.value === "" ? null : Number(e.target.value))}>
          <option value="">All rarities</option>
          {TIERS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select className="input sel" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="codex">Codex order</option>
          <option value="tier">Rarity</option>
          <option value="grade">Best grade</option>
          <option value="count">Times found</option>
          <option value="recent">Recently updated</option>
        </select>
      </div>
      {list.length === 0 && <Empty icon="🔭" title="Nothing matches those filters" />}
      {groups.map((grp) => (
        <section key={grp} className="codex-group">
          {sort === "codex" && (
            <h3 className="group-h">
              {grp}
              <span className="muted"> {list.filter((e) => e.group === grp && s.found[e.id]).length}/{list.filter((e) => e.group === grp).length}</span>
            </h3>
          )}
          <div className="codex-grid">
            {list.filter((e) => sort !== "codex" || e.group === grp).map((e) => <CodexCard key={e.id} e={e} onClick={() => setOpen(e.id)} />)}
          </div>
        </section>
      ))}
      {open && <EntryModal id={open} onClose={() => setOpen(null)} onInspect={onInspect} onHunt={onHunt} />}
    </>
  );
}

export function StarGlyph({ id, size = 84 }: { id: string; size?: number }) {
  const st = STAR_BY_ID[id as keyof typeof STAR_BY_ID];
  return (
    <div className={`star-glyph ${id === "BH" ? "bh" : ""} ${id === "PSR" || id === "NS" ? "psr" : ""}`} style={{ ["--c" as string]: st.color, ["--s" as string]: `${size}px` }}>
      <span />
    </div>
  );
}

function CodexCard({ e, onClick }: { e: CodexEntry; onClick: () => void }) {
  const s = useGame();
  const n = s.found[e.id] ?? 0;
  const spec = s.specimens[e.id];
  const tier = spec?.tier ?? e.tier;
  const ml = masteryLevel(n);
  const planet = spec && e.chapter !== "stars" ? getPlanet(s.seed, spec.pid) : samplePlanet(e);
  const fresh = spec && Date.now() - spec.at < 1000 * 60 * 10;
  return (
    <button className={`codex-card ${n ? "owned" : "missing"} m${ml}`} style={{ ["--c" as string]: TIERS[tier].color }} onClick={onClick}>
      {fresh && <span className="new-dot" />}
      <div className="cc-art">
        {e.chapter === "stars" ? (n ? <StarGlyph id={e.star!} size={70} /> : <div className="star-glyph sil"><span /></div>) : planet ? <Portrait planet={planet} size={88} silhouette={!n} /> : <div className="portrait sil" />}
        {e.chapter === "anomalies" && !n && <span className="cc-q">?</span>}
        {spec && s.prismatic[e.id] && <span className="prism-dot" title="Prismatic found" />}
      </div>
      <div className="cc-name">{n ? e.name : e.chapter === "planets" ? e.name : "???"}</div>
      <div className="cc-foot">
        <span className={`cc-tier t${tier}`}>{TIERS[tier].name}</span>
        {n > 0 && <span className="cc-count">×{n}</span>}
      </div>
      {n > 0 && ml < 3 && <div className="cc-mastery"><span style={{ width: `${(n / MASTERY[ml]) * 100}%` }} /></div>}
    </button>
  );
}

function EntryModal({ id, onClose, onInspect, onHunt }: { id: string; onClose: () => void; onInspect: (pid: string) => void; onHunt: (codexId: string) => void }) {
  const s = useGame();
  const e = CODEX_BY_ID[id];
  const n = s.found[id] ?? 0;
  const spec = s.specimens[id];
  const finds = s.log.finds.filter((f) => f[2] === id || (e.trait && (f[7] & (1 << traitIndex(e.trait))) !== 0));
  const grades = finds.map((f) => f[4]);
  const gals = getGalaxies(s.seed);
  const where = new Map<number, number>();
  for (const f of finds) {
    const g = Number(f[1].split("-")[0]);
    where.set(g, (where.get(g) ?? 0) + 1);
  }
  const ml = masteryLevel(n);
  const planet = spec && e.chapter !== "stars" ? getPlanet(s.seed, spec.pid) : samplePlanet(e);
  return (
    <Modal onClose={onClose} title={<><TierBadge tier={spec?.tier ?? e.tier} /> {n || e.chapter === "planets" ? e.name : "Unknown anomaly"}</>}>
      <div className="entry">
        <div className="entry-art">
          {e.chapter === "stars" ? (n ? <StarGlyph id={e.star!} size={160} /> : <div className="star-glyph sil big"><span /></div>) : planet && <Portrait planet={planet} size={180} silhouette={!n} />}
        </div>
        <p className="entry-blurb">{n || e.chapter !== "anomalies" ? e.blurb : "Something strange is out there. Upgrade your deep-field sensor and keep scanning."}</p>
        {e.archetype && <p className="muted small">{ARCHETYPES.find((a) => a.id === e.archetype)!.blurb}</p>}
        <div className="kv-grid three">
          <div><span>Found</span><b>{n}×</b></div>
          <div><span>Mastery</span><b>{["None", "Bronze", "Silver", "Gold"][ml]}</b></div>
          <div><span>Best grade</span><b>{spec && e.chapter !== "stars" ? spec.grade : "—"}</b></div>
          <div><span>First found</span><b>{finds[0] ? dateStr(finds[0][0]) : spec ? dateStr(spec.at) : "—"}</b></div>
          <div><span>Average grade</span><b>{grades.length ? Math.round(grades.reduce((a, b) => a + b, 0) / grades.length) : "—"}</b></div>
          <div><span>Prismatic</span><b>{s.prismatic[id] ? "Yes ✦" : "Not yet"}</b></div>
        </div>
        {ml < 3 && <div className="mastery-row"><span className="muted small">Next mastery at {MASTERY[ml]} finds</span><Progress value={n} max={MASTERY[ml]} /></div>}
        {where.size > 0 && (
          <div className="where">
            <div className="label">Where you've found it</div>
            {[...where.entries()].map(([g, c]) => <div key={g} className="row between small"><span>{gals[g].name}</span><span>{c}</span></div>)}
          </div>
        )}
        <div className="row gap wrap">
          {spec && e.chapter !== "stars" && <button className="btn primary" onClick={() => onInspect(spec.pid)}>Inspect specimen in 3D</button>}
          {s.prismatic[id] && <button className="btn" onClick={() => onInspect(s.prismatic[id])}>Inspect Prismatic</button>}
          {e.chapter !== "stars" && (n > 0 || e.chapter === "planets") && <button className="btn" onClick={() => onHunt(id)}>Hunt for one</button>}
        </div>
        {finds.length > 0 && (
          <div className="find-list">
            <div className="label">Recent finds</div>
            {finds.slice(-8).reverse().map((f, i) => {
              const p = getPlanet(s.seed, f[1]);
              return (
                <button key={i} className="find-row" onClick={() => onInspect(f[1])}>
                  <span>{p ? worldName(s, p) : f[1]}</span>
                  <span className="muted small">{dateStr(f[0])}</span>
                  <GradeMeter grade={f[4]} />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </Modal>
  );
}

import { TRAITS } from "../gen/catalog";
const traitIndex = (id: string) => TRAITS.findIndex((t) => t.id === id);

function Worlds({ onInspect }: { onInspect: (pid: string) => void }) {
  const s = useGame();
  const [favOnly, setFavOnly] = useState(false);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"tier" | "grade" | "recent" | "name">("tier");
  const worlds = useMemo(() => {
    const pids = new Set<string>();
    for (const [cid, sp] of Object.entries(s.specimens)) if (!cid.startsWith("star.")) pids.add(sp.pid);
    for (const pid of Object.values(s.prismatic)) pids.add(pid);
    for (const [pid, m] of Object.entries(s.worlds)) if (m.fav || m.name) pids.add(pid);
    const out = [...pids].map((pid) => {
      const p = getPlanet(s.seed, pid)!;
      const sp = Object.values(s.specimens).find((x) => x.pid === pid);
      const f = s.log.finds.find((x) => x[1] === pid);
      return { p, tier: sp?.tier ?? f?.[3] ?? 0, grade: sp?.grade ?? f?.[4] ?? 0, at: sp?.at ?? f?.[0] ?? 0, name: worldName(s, p), fav: !!s.worlds[pid]?.fav };
    });
    return out;
  }, [s.specimens, s.worlds, s.prismatic]);
  let list = worlds.filter((w) => (!favOnly || w.fav) && (!q || w.name.toLowerCase().includes(q.toLowerCase())));
  list = [...list].sort((a, b) => (sort === "tier" ? b.tier - a.tier || b.grade - a.grade : sort === "grade" ? b.grade - a.grade : sort === "recent" ? b.at - a.at : a.name.localeCompare(b.name)));
  if (!worlds.length) return <Empty icon="🪐" title="No worlds yet" body="Scan a star system on the Map to catalogue your first planets." />;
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
          <button key={w.p.id} className="world-card" style={{ ["--c" as string]: TIERS[w.tier].color }} onClick={() => onInspect(w.p.id)}>
            <Portrait planet={w.p} size={120} />
            <div className="wc-name">{w.fav && "★ "}{w.name}</div>
            <div className="wc-sub">{CODEX_BY_ID[w.p.codexId].name}</div>
            <div className="wc-foot"><TierBadge tier={w.tier} small /><span className="muted small">G{w.grade}</span></div>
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
            {!open && <span className="lock">🔒</span>}
          </div>
        );
      })}
    </div>
  );
}
