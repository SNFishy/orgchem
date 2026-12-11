// The Museum: an Index of every hall and mineral, and a Hall Map of each family's floor.
// Mastery climbs from Bronze to Prismatic in ten tiers, purely from what you've found.
import { useMemo, useRef, useState } from "react";
import { CODEX_SIZE, FAMILIES, HABITS, MINERALS, PER_MINERAL, TINTS, crystal, crystalId } from "../gen/catalog";
import { WINGS } from "../game/extras-data";
import { bonuses } from "../game/extras";
import { MASTERY, SHAPE_SIZE, bestIn, hallFound, hallSize, mineralsOf, shapeCounts, thresholds, tierOf, toNext } from "../game/museum";
import { derived, useGame } from "../game/store";
import { useUI } from "../App";
import { Seg, Thumb, fmt } from "./common";
import { FamilyIcon, HabitIcon, Icon } from "./icons";

type View = "index" | "map";

export function Museum() {
  const s = useGame();
  const d = derived(s);
  const [view, setView] = useState<View>("index");
  const [hall, setHall] = useState(() => Math.max(0, FAMILIES.findIndex((f) => mineralsOf(f.id).some((m) => s.minerals[m.id]))));
  const [mineral, setMineral] = useState<number | null>(null);
  const all = toNext(d.codex, CODEX_SIZE);
  return (
    <div className="page museum">
      <div className="page-head">
        <div>
          <h1>Museum</h1>
          <p>Every crystal you find counts. Halls, minerals and shapes each climb ten mastery tiers, from Bronze to Prismatic, and each hall's tier gives a permanent bonus.</p>
        </div>
      </div>
      <TierCard title="Museum mastery" found={d.codex} size={CODEX_SIZE} unit="crystals" />
      <div className="tabs-scroll" style={{ marginBottom: 12 }}>
        <Seg value={view} onChange={setView} options={[{ id: "index", label: "Index" }, { id: "map", label: "Hall map" }]} />
      </div>
      {view === "index"
        ? <MuseumIndex hall={hall} setHall={(h) => { setHall(h); setMineral(null); }} mineral={mineral} setMineral={setMineral} />
        : <HallMap hall={hall} setHall={(h) => { setHall(h); setMineral(null); }} mineral={mineral} setMineral={setMineral} />}
      <p className="small faint" style={{ marginTop: 14 }}>Overall: {all.tier >= 0 ? MASTERY[all.tier].name : "no tier yet"}, {fmt(d.codex)} of {fmt(CODEX_SIZE)} crystals.</p>
    </div>
  );
}

/** A tier badge: a small faceted gem in the tier's colour. */
export function TierGem({ tier, size = 14 }: { tier: number; size?: number }) {
  const c = tier >= 0 ? MASTERY[tier].color : "#3a3f4a";
  return (
    <svg className={`tier-gem ${tier === 9 ? "prism" : ""}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 21 9 12 22 3 9Z" fill={c} />
      <path d="M12 2 15 9H9ZM3 9h18L12 22Z" fill="rgba(255,255,255,.18)" />
    </svg>
  );
}
export function TierLabel({ tier }: { tier: number }) {
  return <span className="tier-label" style={{ ["--c" as string]: tier >= 0 ? MASTERY[tier].color : "#6a6f7a" }}><TierGem tier={tier} size={11} />{tier >= 0 ? MASTERY[tier].name : "None"}</span>;
}

/** The progress chart: ten segments from Bronze to Prismatic, with the current one partly filled. */
export function TierCard({ title, found, size, unit, compact }: { title: string; found: number; size: number; unit: string; compact?: boolean }) {
  const n = toNext(found, size);
  const th = thresholds(size);
  return (
    <div className={`card tier-card ${compact ? "compact" : ""}`}>
      <div className="row between wrap gap-s">
        <div className="row gap-s"><TierGem tier={n.tier} size={22} /><div><div className="label" style={{ margin: 0 }}>{title}</div><b>{n.tier >= 0 ? MASTERY[n.tier].name : "Not started"}</b> <span className="muted small">· tier {n.tier + 1} / {MASTERY.length}</span></div></div>
        <div className="small muted">{n.next !== null ? <>Next: <b style={{ color: MASTERY[n.next].color }}>{MASTERY[n.next].name}</b> at {fmt(th[n.next])} {unit} · {fmt(n.need)} to go</> : "Prismatic. Complete."}</div>
      </div>
      <div className="tier-ladder" role="img" aria-label={`${fmt(found)} of ${fmt(size)} ${unit}`}>
        {MASTERY.map((t, i) => {
          const fill = i <= n.tier ? 1 : i === n.next ? n.frac : 0;
          return (
            <div key={i} className={`tl-seg ${i <= n.tier ? "done" : ""} ${i === n.next ? "cur" : ""}`} title={`${t.name}: ${fmt(th[i])} ${unit}`} style={{ ["--c" as string]: t.color }}>
              <i style={{ width: `${fill * 100}%` }} />
            </div>
          );
        })}
      </div>
      {!compact && <div className="tier-names">{MASTERY.map((t, i) => <span key={i} className={i <= n.tier ? "on" : ""}>{t.name}</span>)}</div>}
    </div>
  );
}

// ---------- index ----------
function MuseumIndex({ hall, setHall, mineral, setMineral }: { hall: number; setHall: (h: number) => void; mineral: number | null; setMineral: (m: number) => void }) {
  const s = useGame();
  const d = derived(s);
  const hf = hallFound(d.perMineral);
  const ms = mineralsOf(hall);
  const detail = useRef<HTMLDivElement>(null);
  const pick = (m: number) => {
    setMineral(m);
    if (window.innerWidth < 900) setTimeout(() => detail.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  };
  const sel = mineral ?? ms.find((m) => s.minerals[m.id])?.id ?? ms[0].id;
  return (
    <div className="mus-index">
      <div className="mi-col mi-halls">
        <div className="label">Halls</div>
        {FAMILIES.map((f) => {
          const size = hallSize(f.id);
          const n = toNext(hf[f.id], size);
          const known = mineralsOf(f.id).filter((m) => s.minerals[m.id]).length;
          return (
            <button key={f.id} className={`mi-hall ${hall === f.id ? "on" : ""}`} onClick={() => setHall(f.id)}>
              <FamilyIcon family={f.id} size={18} color={f.color} />
              <span className="grow">
                <span className="row between"><b>{f.name}</b><span className="small muted">{known}/{mineralsOf(f.id).length}</span></span>
                <span className="mi-bar"><i style={{ width: `${n.frac * 100}%`, background: n.next !== null ? MASTERY[n.next].color : MASTERY[9].color }} /></span>
              </span>
              <TierGem tier={n.tier} />
            </button>
          );
        })}
      </div>
      <div className="mi-col mi-list">
        <div className="label">{FAMILIES[hall].name} Hall · {ms.filter((m) => s.minerals[m.id]).length} of {ms.length} minerals</div>
        <div className="mi-rows">
          {ms.map((m) => {
            const found = !!s.minerals[m.id];
            const n = d.perMineral[m.id];
            const t = tierOf(n, PER_MINERAL);
            return (
              <button key={m.id} className={`mi-row ${sel === m.id ? "on" : ""} ${found ? "" : "locked"}`} onClick={() => pick(m.id)}>
                <TierGem tier={t} />
                <span className="grow ellipsis">{found ? m.name : "Undiscovered"}{m.deep && <Icon name="press" size={10} className="mc-deep" />}</span>
                <span className="small muted">{fmt(n)}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mi-col mi-detail" ref={detail}>
        <MineralDetail id={sel} />
      </div>
    </div>
  );
}

function MineralDetail({ id }: { id: number }) {
  const s = useGame();
  const ui = useUI();
  const d = derived(s);
  const m = MINERALS[id];
  const found = !!s.minerals[id];
  const n = d.perMineral[id];
  const nx = toNext(n, PER_MINERAL);
  const th = thresholds(PER_MINERAL);
  const best = useMemo(() => bestIn(s, id * PER_MINERAL, (id + 1) * PER_MINERAL, (x) => crystal(x).points), [id, d.codex]);
  const shapes = useMemo(() => shapeCounts(s, id), [id, d.codex]);
  return (
    <div className="mdet">
      <div className="row gap">
        <button className="plain" onClick={() => best && ui.inspect(best.id, best.v)} title="Best on this slot">
          <Thumb id={best?.id ?? crystalId(id, 0, 0)} variant={best?.v ?? 0} salt={best?.salt ?? 1} size={88} dim={!best} />
        </button>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="label" style={{ margin: 0 }}>{FAMILIES[m.family].name}{m.deep ? " · Deep Press" : ""}</div>
          <h3 style={{ margin: "2px 0" }}>{found ? m.name : "Undiscovered"}</h3>
          <TierLabel tier={nx.tier} />
          <div className="small muted" style={{ marginTop: 4 }}>{best ? <>Best on this slot: {crystal(best.id).name}</> : "Nothing found yet"}</div>
        </div>
      </div>
      <div className="mdet-next">
        {nx.next !== null ? <>Next: <b style={{ color: MASTERY[nx.next].color }}>{MASTERY[nx.next].name}</b> at {fmt(th[nx.next])} found · {fmt(nx.need)} to go</> : <b>Prismatic: every crystal found</b>}
      </div>
      <div className="label" style={{ marginTop: 10 }}>Mastery · tier {nx.tier + 1} / {MASTERY.length}</div>
      <div className="mastery-list">
        {MASTERY.map((t, i) => {
          const from = i ? th[i - 1] : 0;
          const frac = n >= th[i] ? 1 : n <= from ? 0 : (n - from) / (th[i] - from);
          return (
            <div key={i} className={`ml-row ${n >= th[i] ? "done" : ""}`} style={{ ["--c" as string]: t.color }}>
              <TierGem tier={n >= th[i] ? i : -1} size={12} />
              <span className="ml-name">{t.name}</span>
              <span className="ml-bar"><i style={{ width: `${frac * 100}%` }} /></span>
              <span className="ml-n small muted">{fmt(th[i])}</span>
            </div>
          );
        })}
      </div>
      <div className="label" style={{ marginTop: 10 }}>Shapes · {shapes.filter(Boolean).length} / {HABITS.length}</div>
      <div className="mdet-shapes">
        {HABITS.map((h) => {
          const t = tierOf(shapes[h.id], SHAPE_SIZE);
          return (
            <span key={h.id} className={`mds ${shapes[h.id] ? "" : "none"}`} title={`${h.name}: ${shapes[h.id]} / ${TINTS.length} · ${t >= 0 ? MASTERY[t].name : "none"}`} style={{ ["--c" as string]: t >= 0 ? MASTERY[t].color : "transparent" }}>
              <HabitIcon habit={h.id} size={16} />
            </span>
          );
        })}
      </div>
      <button className="btn sm" style={{ marginTop: 12 }} onClick={() => ui.nav("codex", `m:${id}`)}>Open in Codex</button>
    </div>
  );
}

// ---------- hall map ----------
/** Room positions on a cross-shaped floor plan, filled from the middle outwards. */
const PLAN = 9;
const CROSS: [number, number][] = (() => {
  const c = (PLAN - 1) / 2;
  const cells: [number, number][] = [];
  for (let y = 0; y < PLAN; y++) for (let x = 0; x < PLAN; x++) if (Math.abs(x - c) <= 1 || Math.abs(y - c) <= 1) cells.push([x, y]);
  // middle first, then alternate the four wings so each grows evenly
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

function HallMap({ hall, setHall, mineral, setMineral }: { hall: number; setHall: (h: number) => void; mineral: number | null; setMineral: (m: number) => void }) {
  const s = useGame();
  const ui = useUI();
  const d = derived(s);
  const [press, setPress] = useState<"all" | "normal" | "deep">("all");
  const hf = hallFound(d.perMineral);
  const b = bonuses(s);
  const all = mineralsOf(hall);
  const ms = all.filter((m) => press === "all" || (press === "deep") === m.deep);
  const sel = mineral !== null && ms.some((m) => m.id === mineral) ? mineral : ms.find((m) => s.minerals[m.id])?.id ?? ms[0]?.id;
  const shapes = useMemo(() => (sel !== undefined ? shapeCounts(s, sel) : []), [sel, d.codex]);
  const used = CROSS.slice(0, ms.length);
  const xs = used.map((p) => p[0]), ys = used.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const R = 40, G = 6;
  const W = (maxX - minX + 1) * (R + G) + G, H = (maxY - minY + 1) * (R + G) + G;
  const count = (f: (m: (typeof all)[number]) => boolean) => `${all.filter((m) => f(m) && s.minerals[m.id]).length}/${all.filter(f).length}`;
  return (
    <div className="hall-map">
      <div className="hm-tabs tabs-scroll">
        {FAMILIES.map((f) => (
          <button key={f.id} className={`hm-tab ${hall === f.id ? "on" : ""}`} onClick={() => setHall(f.id)} style={{ ["--c" as string]: f.color }}>
            <FamilyIcon family={f.id} size={14} color={f.color} />
            <span>{f.name} Hall</span>
            <span className="small muted">{mineralsOf(f.id).filter((m) => s.minerals[m.id]).length}/{mineralsOf(f.id).length}</span>
          </button>
        ))}
      </div>
      <div className="row between wrap gap-s" style={{ margin: "10px 0" }}>
        <Seg value={press} onChange={setPress} options={[{ id: "all", label: `All ${count(() => true)}` }, { id: "normal", label: `Normal ${count((m) => !m.deep)}` }, { id: "deep", label: `Deep Press ${count((m) => m.deep)}` }]} />
        <span className="small muted">Hall bonus: {WINGS[hall].bonus} per tier · now ×{b.wingLevels[hall]}</span>
      </div>
      <TierCard title={`${FAMILIES[hall].name} Hall`} found={hf[hall]} size={hallSize(hall)} unit="crystals" compact />
      <div className="hm-grid">
        <div className="hm-sections">
          <div className="label">Sections</div>
          {ms.map((m) => {
            const p = CROSS[ms.indexOf(m)];
            const t = tierOf(d.perMineral[m.id], PER_MINERAL);
            return (
              <button key={m.id} className={`hm-sec ${sel === m.id ? "on" : ""} ${s.minerals[m.id] ? "" : "locked"}`} onClick={() => setMineral(m.id)}>
                <TierGem tier={t} />
                <span className="grow" style={{ minWidth: 0 }}>
                  <span className="ellipsis" style={{ display: "block" }}>{s.minerals[m.id] ? m.name : "Undiscovered"}</span>
                  <span className="small faint">{WING_NAME(p[0], p[1])}</span>
                </span>
                <span className="small muted">{fmt(d.perMineral[m.id])}</span>
              </button>
            );
          })}
        </div>
        <div className="hm-plan">
          <svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.6 }}>
            {ms.map((m, i) => {
              const [x, y] = used[i];
              const t = tierOf(d.perMineral[m.id], PER_MINERAL);
              const known = !!s.minerals[m.id];
              const px = G + (x - minX) * (R + G), py = G + (y - minY) * (R + G);
              const c = t >= 0 ? MASTERY[t].color : "#2a2e37";
              return (
                <g key={m.id} className={`room ${sel === m.id ? "on" : ""}`} onClick={() => setMineral(m.id)} style={{ cursor: "pointer" }}>
                  <title>{known ? m.name : "Undiscovered"}{t >= 0 ? ` · ${MASTERY[t].name}` : ""}</title>
                  <rect x={px} y={py} width={R} height={R} rx={5} fill={known ? c : "#1a1d24"} fillOpacity={known ? (t >= 0 ? 0.32 : 0.12) : 1} stroke={sel === m.id ? "#fff" : known ? c : "#2a2e37"} strokeWidth={sel === m.id ? 2 : 1} />
                  <text x={px + R / 2} y={py + R / 2 + 4} textAnchor="middle" fontSize="11" fill={known ? "#e9ecf2" : "#4a4f5a"}>{known ? m.name.slice(0, 3) : "?"}</text>
                  {m.deep && <circle cx={px + R - 6} cy={py + 6} r={2.4} fill="#9aa3b5" />}
                </g>
              );
            })}
          </svg>
          <div className="small faint" style={{ textAlign: "center" }}>Rooms light up in their mastery colour. A dot marks a Deep Press mineral.</div>
        </div>
        {sel !== undefined && (
          <div className="hm-panel">
            <div className="row between"><b>{s.minerals[sel] ? MINERALS[sel].name : "Undiscovered"}</b><TierLabel tier={tierOf(d.perMineral[sel], PER_MINERAL)} /></div>
            <div className="small muted">{shapes.filter(Boolean).length} / {HABITS.length} shapes discovered · {fmt(d.perMineral[sel])} / {fmt(PER_MINERAL)} crystals</div>
            <div className="hm-entries">
              {HABITS.map((h) => {
                const n = shapes[h.id] ?? 0;
                const t = tierOf(n, SHAPE_SIZE);
                return (
                  <button key={h.id} className={`hm-entry ${n ? "" : "none"}`} onClick={() => ui.nav("codex", `m:${sel}`)} title={`${n} / ${SHAPE_SIZE} colours`}>
                    <HabitIcon habit={h.id} size={16} />
                    <span className="grow ellipsis">{h.name}</span>
                    {t >= 0 ? <TierLabel tier={t} /> : <span className="small faint">{n ? `${n}/${SHAPE_SIZE}` : "Not found"}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
