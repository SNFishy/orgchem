// The Museum, laid out like Crystal Forge's: an Index of every hall (one per galaxy) and its rooms,
// and a Hall map of each galaxy's floor. Mastery climbs from Bronze to Prismatic in ten tiers,
// purely from what you have discovered. Nothing to donate: every discovery counts the moment you make it.
import { PageTour } from "./Tour";
import { useMemo, useRef, useState } from "react";
import { CODEX_BY_ID, STAR_BY_ID } from "../gen/catalog";
import { getGalaxies } from "../gen/universe";
import { HALL_TIERS, TIER_REWARD, hallBonus, hallFor, sectionTier, thresholds, tierColor, tierName, toNext, type Hall, type Row, type Section, type SectionId } from "../game/museum";
import { useGame } from "../game/store";
import { openDetail } from "./Detail";
import { Glyph, Ico } from "./icons";
import { Seg, fmt } from "./common";
import { Journal, Totals } from "./MuseumJournal";

type View = "journal" | "index" | "map" | "totals";

export function Museum({ initial, onNav }: { onGoto?: (g: number, s: number) => void; initial?: string; onNav: (tab: string, sub?: string) => void }) {
  const s = useGame();
  const gals = getGalaxies(s.seed);
  const [view, setView] = useState<View>((["journal", "index", "map", "totals"].includes(initial ?? "") ? initial : "journal") as View);
  const [g, setG] = useState<number>(s.unlocked[0] ?? 0);
  const [sec, setSec] = useState<SectionId | null>(null);
  const key = `${Object.keys(s.scanned).length}:${s.log.finds.length}:${Object.keys(s.col.consts).length}`;
  const halls = useMemo(() => new Map(s.unlocked.map((x) => [x, hallFor(s, x)] as const)), [key, s.unlocked.length]);
  const found = [...halls.values()].reduce((a, h) => a + h.found, 0);
  const total = [...halls.values()].reduce((a, h) => a + h.total, 0);
  const hall = halls.get(g) ?? halls.values().next().value!;
  const pickHall = (x: number) => { if (halls.has(x)) { setG(x); setSec(null); } };
  return (
    <div className="page fit museum">
      <div className="page-hero">
        <span className="hero-emblem"><Glyph name="museum" size={28} /></span>
        <div className="grow" style={{ minWidth: 0 }}>
          <h1>Museum</h1>
          <p>Everything you've found, in one place. Halls, rooms and entries climb ten tiers from Bronze to Prismatic just by finding more.</p>
        </div>
        <div className="hero-stat"><TierGem tier={toNext(found, total).tier} size={18} /><span><b>{tierName(toNext(found, total).tier)}</b><small>×{hallBonus(s).toFixed(2)} museum Stardust</small></span></div>
      </div>
      <PageTour id="museum" steps={[
        { t: "Journal", b: "How much of everything you've found, with milestones for each kind of discovery." },
        { t: "Halls and rooms", b: "Each galaxy has a hall. Rooms inside group its discoveries by kind. Index lists them; Hall map lays them out like a floor plan." },
        { t: "Mastery tiers", b: "Every hall and room climbs ten tiers from Bronze to Prismatic as you find more. Hall tiers pay Stardust and add a permanent bonus." },
      ]} />
      <div className="tabs-scroll" style={{ marginBottom: 10 }}>
        <Seg value={view} onChange={setView} options={[{ id: "journal", label: "Journal" }, { id: "index", label: "Index" }, { id: "map", label: "Hall map" }, { id: "totals", label: "Totals" }]} />
      </div>
      {(view === "index" || view === "map") && <TierCard title="Museum mastery" found={found} total={total} unit="discoveries" compact />}
      {view === "journal" && <Journal onNav={onNav} />}
      {view === "index" && <MuseumIndex halls={halls} hall={hall} gals={gals} pickHall={pickHall} sec={sec} setSec={setSec} />}
      {view === "map" && <HallMap halls={halls} hall={hall} gals={gals} pickHall={pickHall} sec={sec} setSec={setSec} />}
      {view === "totals" && <Totals />}
    </div>
  );
}

// ---------------------------------------------------------------- tier pieces
/** A tier badge: a small faceted gem in the tier's colour. tier 0 = none yet, 1..10. */
export function TierGem({ tier, size = 14 }: { tier: number; size?: number }) {
  const c = tier > 0 ? tierColor(tier) : "#323a52";
  return (
    <svg className={`tier-gem ${tier === 10 ? "prism" : ""}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 21 9 12 22 3 9Z" fill={c} />
      <path d="M12 2 15 9H9ZM3 9h18L12 22Z" fill="rgba(255,255,255,.18)" />
    </svg>
  );
}
export function TierLabel({ tier }: { tier: number }) {
  return <span className="tier-label" style={{ ["--c" as string]: tier > 0 ? tierColor(tier) : "#6a7390" }}><TierGem tier={tier} size={11} />{tier > 0 ? tierName(tier) : "None"}</span>;
}

/** The progress chart: ten segments from Bronze to Prismatic, with the current one partly filled. */
export function TierCard({ title, found, total, unit, compact, icon }: { title: string; found: number; total: number; unit: string; compact?: boolean; icon?: string }) {
  const n = toNext(found, total);
  const th = thresholds(Math.max(1, total));
  return (
    <div className={`card tier-card ${compact ? "compact" : ""}`}>
      <div className="row between wrap gap-s">
        <div className="row gap-s">
          {icon ? <Ico i={icon} size={22} /> : <TierGem tier={n.tier} size={22} />}
          <div>
            <div className="label" style={{ margin: 0 }}>{title}</div>
            <b>{n.tier ? tierName(n.tier) : "Not started"}</b> <span className="muted small">· tier {n.tier} / {HALL_TIERS.length}</span>
          </div>
        </div>
        <div className="small muted">
          {n.next !== null ? <>Next: <b style={{ color: tierColor(n.next) }}>{tierName(n.next)}</b> at {fmt(n.at)} {unit} · {fmt(n.need)} to go</> : "Prismatic. Complete."}
        </div>
      </div>
      <div className="tier-ladder" role="img" aria-label={`${fmt(found)} of ${fmt(total)} ${unit}`}>
        {HALL_TIERS.map((t, i) => {
          const fill = i < n.tier ? 1 : i === n.tier ? n.frac : 0;
          return (
            <div key={i} className={`tl-seg ${i < n.tier ? "done" : ""} ${i === n.tier ? "cur" : ""}`} title={`${t.name}: ${fmt(th[i])} ${unit}`} style={{ ["--c" as string]: t.color }}>
              <i style={{ width: `${Math.max(0, Math.min(1, fill)) * 100}%` }} />
            </div>
          );
        })}
      </div>
      {!compact && <div className="tier-names">{HALL_TIERS.map((t, i) => <span key={i} className={i < n.tier ? "on" : ""}>{t.name}</span>)}</div>}
    </div>
  );
}

/** Ten rows, one per tier, each with its own bar and threshold. */
function MasteryList({ found, total }: { found: number; total: number }) {
  const th = thresholds(Math.max(1, total));
  return (
    <div className="mastery-list">
      {HALL_TIERS.map((t, i) => {
        const from = i ? th[i - 1] : 0;
        const frac = found >= th[i] ? 1 : found <= from ? 0 : (found - from) / (th[i] - from);
        return (
          <div key={i} className={`ml-row ${found >= th[i] ? "done" : ""}`} style={{ ["--c" as string]: t.color }}>
            <TierGem tier={found >= th[i] ? i + 1 : 0} size={12} />
            <span className="ml-name">{t.name}</span>
            <span className="ml-bar"><i style={{ width: `${frac * 100}%` }} /></span>
            <span className="ml-n small muted">{fmt(th[i])}</span>
          </div>
        );
      })}
    </div>
  );
}

function RowArt({ sec, r, size = 16 }: { sec: SectionId; r: Row; size?: number }) {
  if (!r.found) return <Glyph name="lock" size={size * 0.7} />;
  if (sec === "worlds" || sec === "forms") { const e = CODEX_BY_ID[r.key.split("~")[0]]; return e?.archetype ? <Ico i={`arch:${e.archetype}`} size={size} /> : null; }
  if (sec === "stars") return <Glyph name="sun" size={size} color={STAR_BY_ID[r.key as keyof typeof STAR_BY_ID]?.color} />;
  if (sec === "anomalies") return <Ico i={`trait:${r.key}`} size={size} />;
  if (sec === "phenomena") return <Ico i={`phen:${r.key}`} size={size} />;
  if (sec === "constellations") return <Glyph name="constellation" size={size} color="#fff3a0" />;
  return r.ref ? <Ico i={r.ref} size={size} /> : null;
}
const rowRef = (sec: SectionId, r: Row): string | null => {
  if (!r.found) return null;
  if (sec === "worlds" || sec === "forms") return `codex:${r.key.split("~")[0]}`;
  return r.ref ?? null;
};

interface HallProps { halls: Map<number, Hall>; hall: Hall; gals: ReturnType<typeof getGalaxies>; pickHall: (g: number) => void; sec: SectionId | null; setSec: (s: SectionId) => void }

// ---------------------------------------------------------------- index
function MuseumIndex({ halls, hall, gals, pickHall, sec, setSec }: HallProps) {
  const detail = useRef<HTMLDivElement>(null);
  const pick = (x: SectionId) => {
    setSec(x);
    if (window.innerWidth < 900) setTimeout(() => detail.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  };
  const cur = hall.sections.find((x) => x.id === sec) ?? hall.sections.find((x) => x.found) ?? hall.sections[0];
  return (
    <div className="mus-index fit-body">
      <div className="mi-col mi-halls">
        <div className="label">Halls</div>
        {gals.map((gx) => {
          const h = halls.get(gx.index);
          if (!h) {
            return (
              <button key={gx.index} className="mi-hall locked" disabled title="Open this galaxy to unlock its hall">
                <Glyph name="lock" size={16} />
                <span className="grow"><span className="row between"><b>{gx.name}</b><span className="small faint">Locked</span></span><span className="mi-bar" /></span>
                <TierGem tier={0} />
              </button>
            );
          }
          const n = toNext(h.found, h.total);
          return (
            <button key={gx.index} className={`mi-hall ${hall.g === gx.index ? "on" : ""}`} onClick={() => pickHall(gx.index)}>
              <Glyph name="galaxy" size={18} color={n.tier ? tierColor(n.tier) : "#8b97ba"} />
              <span className="grow" style={{ minWidth: 0 }}>
                <span className="row between"><b className="ellipsis">{gx.name}</b><span className="small muted">{fmt(h.found)}/{fmt(h.total)}</span></span>
                <span className="mi-bar"><i style={{ width: `${n.frac * 100}%`, background: n.next !== null ? tierColor(n.next) : tierColor(10) }} /></span>
              </span>
              <TierGem tier={n.tier} />
            </button>
          );
        })}
      </div>
      <div className="mi-col mi-list">
        <div className="label">{hall.name} Hall · {hall.sections.filter((x) => x.found).length} of {hall.sections.length} rooms open</div>
        <div className="mi-rows">
          {hall.sections.map((x) => {
            const t = sectionTier(x);
            return (
              <button key={x.id} className={`mi-row ${cur.id === x.id ? "on" : ""} ${x.found ? "" : "locked"}`} onClick={() => pick(x.id)}>
                <TierGem tier={t} />
                <Ico i={x.icon} size={16} />
                <span className="grow ellipsis">{x.name}</span>
                <span className="small muted">{fmt(x.found)} / {fmt(x.total)}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mi-col mi-detail" ref={detail}>
        <SectionDetail hall={hall} sec={cur} />
      </div>
    </div>
  );
}

function SectionDetail({ hall, sec }: { hall: Hall; sec: Section }) {
  const nx = toNext(sec.found, sec.total);
  const best = sec.rows.filter((r) => r.found);
  return (
    <div className="mdet">
      <div className="row gap">
        <div className="mdet-art"><Ico i={sec.icon} size={56} /></div>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ margin: 0 }}>{hall.name} Hall</div>
          <h3 style={{ margin: "2px 0" }}>{sec.name}</h3>
          <TierLabel tier={nx.tier} />
          <div className="small muted" style={{ marginTop: 4 }}>{fmt(sec.found)} of {fmt(sec.total)} discovered</div>
        </div>
      </div>
      <div className="mdet-next">
        {nx.next !== null ? <>Next: <b style={{ color: tierColor(nx.next) }}>{tierName(nx.next)}</b> at {fmt(nx.at)} found · {fmt(nx.need)} to go · pays with the hall</> : <b>Prismatic: everything here found</b>}
      </div>
      <div className="label" style={{ marginTop: 10 }}>Mastery · tier {nx.tier} / {HALL_TIERS.length}</div>
      <MasteryList found={sec.found} total={sec.total} />
      {sec.rows.length > 0 ? (
        <>
          <div className="label" style={{ marginTop: 10 }}>Entries · {best.length} / {sec.rows.length}</div>
          <div className="mdet-shapes">
            {sec.rows.slice(0, 200).map((r) => {
              const ref = rowRef(sec.id, r);
              return (
                <button key={r.key} className={`mds plain ${r.found ? "" : "none"}`} title={r.found ? r.name : "Not found yet"} onClick={() => ref && openDetail(ref)} style={{ ["--c" as string]: r.found ? tierColor(Math.max(1, nx.tier)) : "transparent" }}>
                  <RowArt sec={sec.id} r={r} />
                </button>
              );
            })}
          </div>
          {sec.rows.length > 200 && <div className="small faint" style={{ marginTop: 4 }}>Showing the first 200. The Hall map lists every entry.</div>}
        </>
      ) : <div className="small faint" style={{ marginTop: 10 }}>Chart more systems in this galaxy to fill this room.</div>}
    </div>
  );
}

// ---------------------------------------------------------------- hall map
const PLAN = 7;
const CROSS: [number, number][] = (() => {
  const c = (PLAN - 1) / 2;
  const cells: [number, number][] = [];
  for (let y = 0; y < PLAN; y++) for (let x = 0; x < PLAN; x++) if (Math.abs(x - c) <= 1 || Math.abs(y - c) <= 1) cells.push([x, y]);
  return cells.sort((a, b) => {
    const da = Math.max(Math.abs(a[0] - c), Math.abs(a[1] - c)), db = Math.max(Math.abs(b[0] - c), Math.abs(b[1] - c));
    if (da !== db) return da - db;
    return Math.atan2(a[1] - c, a[0] - c) - Math.atan2(b[1] - c, b[0] - c);
  });
})();
const WING_NAME = (x: number, y: number) => {
  const c = (PLAN - 1) / 2;
  if (Math.abs(x - c) <= 1 && Math.abs(y - c) <= 1) return "Central court";
  if (y < c - 1) return "North wing";
  if (y > c + 1) return "South wing";
  return x < c ? "West wing" : "East wing";
};

function HallMap({ halls, hall, gals, pickHall, sec, setSec }: HallProps) {
  const [show, setShow] = useState<"all" | "found" | "missing">("all");
  const ms = hall.sections;
  const cur = ms.find((x) => x.id === sec) ?? ms.find((x) => x.found) ?? ms[0];
  const used = CROSS.slice(0, ms.length);
  const xs = used.map((p) => p[0]), ys = used.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const R = 44, G = 6;
  const W = (maxX - minX + 1) * (R + G) + G, H = (maxY - minY + 1) * (R + G) + G;
  const rows = cur.rows.filter((r) => show === "all" || (show === "found") === r.found);
  const ht = toNext(hall.found, hall.total);
  return (
    <div className="hall-map fit-body">
      <div className="hm-tabs tabs-scroll">
        {gals.map((gx) => {
          const h = halls.get(gx.index);
          return (
            <button key={gx.index} className={`hm-tab ${hall.g === gx.index ? "on" : ""}`} disabled={!h} onClick={() => pickHall(gx.index)} style={{ ["--c" as string]: h ? tierColor(Math.max(1, toNext(h.found, h.total).tier)) : "#323a52" }}>
              {h ? <TierGem tier={toNext(h.found, h.total).tier} /> : <Glyph name="lock" size={12} />}
              <span>{gx.name} Hall</span>
              <span className="small muted">{h ? `${fmt(h.found)}/${fmt(h.total)}` : "Locked"}</span>
            </button>
          );
        })}
      </div>
      <div className="row between wrap gap-s" style={{ margin: "10px 0" }}>
        <Seg value={show} onChange={setShow} options={[{ id: "all", label: `All ${cur.rows.length}` }, { id: "found", label: `Found ${cur.rows.filter((r) => r.found).length}` }, { id: "missing", label: `Missing ${cur.rows.filter((r) => !r.found).length}` }]} />
        <span className="small muted">Hall reward: {ht.next !== null ? <>+{fmt(TIER_REWARD[ht.next])} Stardust at {tierName(ht.next)}</> : "all paid"} · +4% museum Stardust per tier</span>
      </div>
      <TierCard title={`${hall.name} Hall`} found={hall.found} total={hall.total} unit="discoveries" compact />
      <div className="hm-grid">
        <div className="hm-sections">
          <div className="label">Rooms</div>
          {ms.map((x, i) => {
            const p = CROSS[i];
            return (
              <button key={x.id} className={`hm-sec ${cur.id === x.id ? "on" : ""} ${x.found ? "" : "locked"}`} onClick={() => setSec(x.id)}>
                <TierGem tier={sectionTier(x)} />
                <span className="grow" style={{ minWidth: 0 }}>
                  <span className="ellipsis" style={{ display: "block" }}>{x.name}</span>
                  <span className="small faint">{WING_NAME(p[0], p[1])}</span>
                </span>
                <span className="small muted">{fmt(x.found)}/{fmt(x.total)}</span>
              </button>
            );
          })}
        </div>
        <div className="hm-plan">
          <svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.7 }}>
            {ms.map((x, i) => {
              const [cx, cy] = used[i];
              const t = sectionTier(x);
              const known = x.found > 0;
              const px = G + (cx - minX) * (R + G), py = G + (cy - minY) * (R + G);
              const c = t > 0 ? tierColor(t) : "#2a3350";
              const f = x.total ? x.found / x.total : 0;
              return (
                <g key={x.id} className={`room ${cur.id === x.id ? "on" : ""}`} onClick={() => setSec(x.id)} style={{ cursor: "pointer" }}>
                  <title>{x.name}{t > 0 ? ` · ${tierName(t)}` : ""} · {x.found}/{x.total}</title>
                  <rect x={px} y={py} width={R} height={R} rx={6} fill={known ? c : "#121830"} fillOpacity={known ? (t > 0 ? 0.3 : 0.12) : 1} stroke={cur.id === x.id ? "#fff" : known ? c : "#2a3350"} strokeWidth={cur.id === x.id ? 2 : 1} />
                  <rect x={px + 4} y={py + R - 7} width={(R - 8) * f} height={3} rx={1.5} fill={c} />
                  <text x={px + R / 2} y={py + R / 2 + 2} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={known ? "#e8eeff" : "#4a5578"}>{x.name.slice(0, 4)}</text>
                </g>
              );
            })}
          </svg>
          <div className="small faint" style={{ textAlign: "center" }}>Rooms light up in their mastery colour. The bar under each shows how full it is.</div>
        </div>
        <div className="hm-panel">
          <div className="row between"><b className="row gap-s"><Ico i={cur.icon} size={16} />{cur.name}</b><TierLabel tier={sectionTier(cur)} /></div>
          <div className="small muted">{fmt(cur.found)} / {fmt(cur.total)} discovered in {hall.name}</div>
          <div className="hm-entries">
            {cur.rows.length === 0 && <div className="small faint">Chart more systems to fill this room.</div>}
            {rows.map((r) => {
              const ref = rowRef(cur.id, r);
              return (
                <button key={r.key} className={`hm-entry ${r.found ? "" : "none"}`} onClick={() => ref && openDetail(ref)} disabled={!ref}>
                  <RowArt sec={cur.id} r={r} />
                  <span className="grow ellipsis">{r.found ? r.name : "Undiscovered"}</span>
                  {r.found ? <span className="small" style={{ color: "var(--good)" }}>Found</span> : <span className="small faint">Not found</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
