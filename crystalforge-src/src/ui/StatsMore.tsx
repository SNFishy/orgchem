// The deeper Stats pages: every mineral, every shape and colour, play sessions and a forecast of what's next.
import { useMemo, useState, type ReactNode } from "react";
import { COLOURS, FAMILIES, HABITS, MINERALS, PER_MINERAL, TINTS, TONES, TRACES, VARIANTS, pairsFor, pairKey } from "../gen/catalog";
import { CODEX_MILESTONES, FORM_MULT, codexRev, derived, mutIndex, useGame, useSlowKey } from "../game/store";
import { grownPerMineral, plainSweptMinerals } from "../game/sweep-core";
import { MASTERY, toNext } from "../game/museum";
import { rankOf } from "../game/defs";
import type { SaveData } from "../game/types";
import { useUI } from "../App";
import { Columns, HBars, LineChart } from "./charts";
import { Seg, Stat, dateStr, dur, fmt, fmt1, pct } from "./common";
import { FamilyIcon, HabitIcon } from "./icons";
import { TierGem } from "./Collection";
import { SortSelect } from "./Sorting";

const DAY = 86400_000;
const keyOf = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const SHORT_F = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" });
function Card({ title, right, children, note }: { title: ReactNode; right?: ReactNode; children: ReactNode; note?: ReactNode }) {
  return (
    <div className="card">
      <div className="card-head"><h3>{title}</h3>{right}</div>
      {note && <p className="small muted stat-note">{note}</p>}
      {children}
    </div>
  );
}
function download(name: string, rows: unknown[][]) {
  const cell = (v: unknown) => { const t = String(v); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map(cell).join(",")).join("\n")], { type: "text/csv" }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const lastDays = (s: SaveData, n: number, i: number) => { let t = 0; for (let k = 0; k < n; k++) t += s.agg.days[keyOf(Date.now() - k * DAY)]?.[i] ?? 0; return t; };

/** One pass over the collection for per-mineral, per-shape and per-colour numbers. */
interface Breakdown { mFound: number[]; mGrown: number[]; mVar: number[]; hFound: number[]; hMin: Set<number>[]; tFound: number[]; tMin: Set<number>[] }
function useBreakdown(s: SaveData): Breakdown {
  const d = derived(s);
  const slow = useSlowKey(s.counters.crystals);
  return useMemo(() => {
    const mFound = d.perMineral, mGrown = grownPerMineral(s), mVar = new Array(MINERALS.length).fill(0);
    const hFound = new Array(HABITS.length).fill(0), tFound = new Array(TINTS.length).fill(0);
    const hMin = HABITS.map(() => new Set<number>()), tMin = TINTS.map(() => new Set<number>());
    const swM = new Set(plainSweptMinerals(s));
    for (const k in s.own) {
      const id = +k, mask = s.own[id];
      if (!mask) continue;
      const m = Math.floor(id / PER_MINERAL), r = id % PER_MINERAL, h = Math.floor(r / TINTS.length), t = r % TINTS.length;
      mVar[m] |= mask;
      if (swM.has(m)) continue;
      hFound[h]++; tFound[t]++; hMin[h].add(m); tMin[t].add(m);
    }
    // a swept mineral has every shape in every colour
    for (const m of swM) {
      mVar[m] |= 1;
      for (let h = 0; h < HABITS.length; h++) { hFound[h] += TINTS.length; hMin[h].add(m); }
      for (let t = 0; t < TINTS.length; t++) { tFound[t] += HABITS.length; tMin[t].add(m); }
    }
    return { mFound, mGrown, mVar, hFound, hMin, tFound, tMin };
  }, [codexRev(s), slow]); // eslint-disable-line react-hooks/exhaustive-deps
}
const bestVar = (mask: number) => { for (let v = 7; v >= 0; v--) if (mask & (1 << v)) return v; return -1; };

// ---------- every mineral ----------
type MS = "id" | "found" | "grown" | "pct" | "first" | "name" | "variants";
export function MineralStats() {
  const s = useGame();
  const mi = mutIndex(s);
  const ui = useUI();
  const b = useBreakdown(s);
  const [q, setQ] = useState("");
  const [fam, setFam] = useState(-1);
  const [sort, setSort] = useState<MS>("found");
  const [show, setShow] = useState<"all" | "found" | "unfound">("found");
  const rows = useMemo(() => {
    const l = MINERALS.filter((m) => (fam < 0 || m.family === fam) && (!q || m.name.toLowerCase().includes(q.toLowerCase())) && (show === "all" || (show === "found") === !!s.minerals[m.id]));
    const vc = (m: number) => { let n = 0; for (let v = 0; v < 8; v++) if (b.mVar[m] & (1 << v)) n++; return n; };
    const f: Record<MS, (a: (typeof l)[number], c: (typeof l)[number]) => number> = {
      id: (a, c) => a.id - c.id, found: (a, c) => b.mFound[c.id] - b.mFound[a.id], grown: (a, c) => b.mGrown[c.id] - b.mGrown[a.id],
      pct: (a, c) => b.mFound[c.id] - b.mFound[a.id], first: (a, c) => (s.minerals[c.id] ?? 0) - (s.minerals[a.id] ?? 0),
      name: (a, c) => a.name.localeCompare(c.name), variants: (a, c) => vc(c.id) - vc(a.id) || b.mFound[c.id] - b.mFound[a.id],
    };
    return l.sort((a, c) => f[sort](a, c) || a.id - c.id);
  }, [q, fam, sort, show, b]);
  const found = MINERALS.filter((m) => s.minerals[m.id]);
  const top = [...found].sort((a, c) => b.mGrown[c.id] - b.mGrown[a.id]).slice(0, 10);
  const famRows = FAMILIES.map((f) => {
    const ms = MINERALS.filter((m) => m.family === f.id);
    return { label: f.short, value: ms.reduce((a, m) => a + b.mFound[m.id] + mi.mineral[m.id], 0), color: f.color, sub: `${ms.filter((m) => s.minerals[m.id]).length}/${ms.length}` };
  });
  const mastered = MASTERY.map((_, i) => found.filter((m) => toNext(b.mFound[m.id], PER_MINERAL).tier >= i).length);
  return (
    <>
      <div className="stats-row">
        <Stat label="Minerals discovered" value={`${found.length} / ${MINERALS.length}`} sub={pct(found.length, MINERALS.length, 0)} />
        <Stat label="Deep Press minerals" value={`${found.filter((m) => m.deep).length} / ${MINERALS.filter((m) => m.deep).length}`} />
        <Stat label="Average per mineral" value={fmt(found.length ? found.reduce((a, m) => a + b.mFound[m.id] + mi.mineral[m.id], 0) / found.length : 0)} sub={`of ${fmt(PER_MINERAL * FORM_MULT)} forms`} />
        <Stat label="Bronze or better" value={mastered[0]} sub={`${mastered[2]} Gold or better`} />
        <Stat label="Most grown" value={top[0] ? top[0].name : "—"} sub={top[0] ? `${fmt(b.mGrown[top[0].id])} crystals` : ""} />
        <Stat label="Ore pairs tried" value={`${Object.keys(s.recipes).length} / 136`} />
      </div>
      <div className="grid2">
        <Card title="Crystals found by family"><HBars rows={famRows.map((r) => ({ label: `${r.label} (${r.sub})`, value: r.value, color: r.color }))} /></Card>
        <Card title="Most grown minerals"><HBars rows={top.map((m) => ({ label: m.name, value: b.mGrown[m.id], color: FAMILIES[m.family].color }))} /></Card>
      </div>
      <Card title="Mastery ladder" note="How many minerals have reached each mastery tier.">
        <Columns values={mastered} labels={MASTERY.map((t) => t.name)} color={MASTERY.map((t) => t.color)} height={120} />
      </Card>
      <Card title="Every mineral" right={<button className="btn sm" onClick={() => download("minerals.csv", [["Mineral", "Family", "Deep", "Normal found", "Mutated found", "Of", "Grown", "Best variant", "First found"], ...MINERALS.map((m) => [m.name, FAMILIES[m.family].name, m.deep ? "yes" : "", b.mFound[m.id], mi.mineral[m.id], PER_MINERAL * FORM_MULT, b.mGrown[m.id], bestVar(b.mVar[m.id]) >= 0 ? VARIANTS[bestVar(b.mVar[m.id])].name : "", s.minerals[m.id] ? new Date(s.minerals[m.id]).toISOString() : ""])])}>Download CSV</button>}>
        <div className="inv-bar">
          <input className="input sm" placeholder="Search minerals" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="input sm auto" value={fam} onChange={(e) => setFam(+e.target.value)}><option value={-1}>Every family</option>{FAMILIES.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</select>
          <SortSelect value={show} onChange={setShow} options={[["found", "Found"], ["unfound", "Not found"], ["all", "All"]]} />
          <SortSelect value={sort} onChange={setSort} options={[["found", "Most found"], ["grown", "Most grown"], ["variants", "Most variants"], ["first", "Newest"], ["name", "Name"], ["id", "Catalogue order"]]} />
          <span className="small muted">{rows.length} shown</span>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Mineral</th><th className="desk-only">Family</th><th className="r">Found</th><th className="r">Grown</th><th className="desk-only">Variants</th><th className="desk-only">Mastery</th><th className="r desk-only">First found</th></tr></thead>
            <tbody>
              {rows.slice(0, 250).map((m) => {
                const nx = toNext(b.mFound[m.id], PER_MINERAL);
                return (
                  <tr key={m.id} className="click" onClick={() => ui.nav("codex", `m:${m.id}`)}>
                    <td><span className="row gap-s"><FamilyIcon family={m.family} size={14} color={FAMILIES[m.family].color} />{s.minerals[m.id] ? m.name : <span className="faint">Undiscovered</span>}</span></td>
                    <td className="desk-only muted">{FAMILIES[m.family].short}{m.deep ? " · Deep" : ""}</td>
                    <td className="r">{fmt(b.mFound[m.id] + mi.mineral[m.id])}<span className="faint"> ({pct(b.mFound[m.id] + mi.mineral[m.id], PER_MINERAL * FORM_MULT, 2)})</span></td>
                    <td className="r">{fmt(b.mGrown[m.id])}</td>
                    <td className="desk-only"><span className="vdots">{VARIANTS.map((v) => <i key={v.id} title={v.name} style={b.mVar[m.id] & (1 << v.id) ? { background: v.color } : undefined} />)}</span></td>
                    <td className="desk-only"><span className="row gap-s"><TierGem tier={nx.tier} size={12} />{nx.tier >= 0 ? MASTERY[nx.tier].name : <span className="faint">None</span>}</span></td>
                    <td className="r desk-only muted">{s.minerals[m.id] ? dateStr(s.minerals[m.id]) : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

// ---------- shapes and colours ----------
export function ShapeColourStats() {
  const s = useGame();
  const b = useBreakdown(s);
  const [view, setView] = useState<"shapes" | "colours">("shapes");
  const mi = mutIndex(s);
  // every total counts each crystal plain and with each mutation (× 51)
  const per = MINERALS.length * TINTS.length * FORM_MULT;
  const perT = MINERALS.length * HABITS.length * FORM_MULT;
  const toneFound = TONES.map((t) => b.tFound.filter((_, i) => i % 5 === t.id).reduce((a, x) => a + x, 0));
  const traceFound = TRACES.map((t) => b.tFound.slice(t.id * 25, t.id * 25 + 25).reduce((a, x) => a + x, 0));
  return (
    <>
      <div className="stats-row">
        <Stat label="Shapes seen" value={`${b.hFound.filter((x) => x).length} / ${HABITS.length}`} />
        <Stat label="Colours seen" value={`${b.tFound.filter((x) => x).length} / ${TINTS.length}`} />
        <Stat label="Most found shape" value={HABITS[b.hFound.indexOf(Math.max(...b.hFound))].name} sub={`${fmt(Math.max(...b.hFound))} crystals`} />
        <Stat label="Most found colour" value={TINTS[b.tFound.indexOf(Math.max(...b.tFound))].name} sub={`${fmt(Math.max(...b.tFound))} crystals`} />
        <Stat label="Rarest shape grown" value={(() => { const h = [...HABITS].sort((a, c) => c.rar - a.rar || b.hFound[a.id] - b.hFound[c.id]).find((x) => b.hFound[x.id]); return h ? h.name : "—"; })()} />
      </div>
      <div className="grid2">
        <Card title="By trace element"><HBars rows={TRACES.map((t, i) => ({ label: t.name, value: traceFound[i], color: t.color }))} /></Card>
        <Card title="By tone"><Columns values={toneFound} labels={TONES.map((t) => t.name)} color="#8b92a3" height={130} /></Card>
      </div>
      <div className="tabs-scroll" style={{ marginTop: 4 }}><Seg value={view} onChange={setView} options={[{ id: "shapes", label: `Shapes (${HABITS.length})` }, { id: "colours", label: `Colours (${COLOURS.length} × 5 tones)` }]} /></div>
      {view === "shapes" ? (
        <div className="sc-grid">
          {HABITS.map((h) => (
            <div key={h.id} className="sc-card">
              <div className="row gap-s"><HabitIcon habit={h.id} size={22} /><b className="grow" style={{ minWidth: 0 }}>{h.name}</b><span className={`rar r${h.rar}`}>{["Common", "Uncommon", "Rare", "Epic"][h.rar]}</span></div>
              <div className="sc-n"><b>{fmt(b.hFound[h.id] + mi.habit[h.id])}</b><span className="faint"> / {fmt(per)}</span></div>
              <div className="meter-b"><span style={{ width: `${Math.min(100, ((b.hFound[h.id] + mi.habit[h.id]) / per) * 100 * 20)}%` }} /></div>
              <div className="small muted">{fmt(b.hFound[h.id])} normal · {fmt(mi.habit[h.id])} mutated · {b.hMin[h.id].size} minerals · {fmt(s.agg.habit[h.id] ?? 0)} grown</div>
            </div>
          ))}
        </div>
      ) : (
        <Card title="Colour grid" note={`Each square is one colour in one tone. Brighter means more found (out of ${fmt(perT)} each).`}>
          <div className="tone-head"><span />{TONES.map((t) => <span key={t.id}>{t.name}</span>)}<span className="r">Found</span></div>
          {COLOURS.map((c) => {
            const tot = [0, 1, 2, 3, 4].reduce((a, k) => a + b.tFound[c.id * 5 + k] + mi.tint[c.id * 5 + k], 0);
            return (
              <div key={c.id} className="tone-row">
                <span className="row gap-s" style={{ minWidth: 0 }}><i className="ore-dot" style={{ background: c.hex, width: 10, height: 10 }} /><span className="ellipsis">{c.name}</span></span>
                {[0, 1, 2, 3, 4].map((k) => {
                  const t = TINTS[c.id * 5 + k], n = b.tFound[t.id];
                  return <span key={k} className="tone-cell" title={`${t.name}: ${fmt(n)} normal and ${fmt(mi.tint[t.id])} mutated found in ${b.tMin[t.id].size} minerals`} style={{ background: n ? t.hex : "var(--surface-3)", opacity: n ? 0.35 + Math.min(0.65, n / 120) : 1 }} />;
                })}
                <span className="r num small">{fmt(tot)}</span>
              </div>
            );
          })}
        </Card>
      )}
    </>
  );
}

// ---------- sessions ----------
export function SessionStats() {
  const s = useGame();
  const list = [...s.sessions].reverse();
  const lens = s.sessions.map((x) => x.end - x.start);
  const total = lens.reduce((a, b) => a + b, 0);
  const best = s.sessions.reduce<SaveData["sessions"][number] | null>((a, x) => (!a || x.newEntries > a.newEntries ? x : a), null);
  const longest = Math.max(0, ...lens);
  const recent = s.sessions.slice(-30);
  return (
    <>
      <div className="stats-row">
        <Stat label="Sessions" value={fmt(s.sessions.length)} sub={`${dur(total)} in total`} />
        <Stat label="Average session" value={dur(s.sessions.length ? total / s.sessions.length : 0)} />
        <Stat label="Longest session" value={dur(longest)} />
        <Stat label="Best session" value={best ? `+${fmt(best.newEntries)}` : "—"} sub={best ? `new entries on ${dateStr(best.start)}` : ""} />
        <Stat label="Crystals per session" value={fmt1(s.sessions.length ? s.sessions.reduce((a, x) => a + x.crystals, 0) / s.sessions.length : 0)} />
      </div>
      {recent.length > 1 && (
        <div className="grid2">
          <Card title="Last 30 sessions: minutes played"><Columns values={recent.map((x) => Math.round((x.end - x.start) / 60000))} labels={recent.map((x) => SHORT_F.format(x.start))} color="#8b92a3" highlight={recent.length - 1} /></Card>
          <Card title="Last 30 sessions: new entries"><Columns values={recent.map((x) => x.newEntries)} labels={recent.map((x) => SHORT_F.format(x.start))} color="#a99bff" highlight={recent.length - 1} /></Card>
        </div>
      )}
      <Card title="Session history">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Started</th><th className="r">Length</th><th className="r">Forges</th><th className="r">Crystals</th><th className="r">New</th><th className="r desk-only">Shards</th></tr></thead>
            <tbody>
              {list.slice(0, 100).map((x, i) => (
                <tr key={i}><td>{new Date(x.start).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td><td className="r">{dur(x.end - x.start)}</td><td className="r">{fmt(x.forges)}</td><td className="r">{fmt(x.crystals)}</td><td className="r">{fmt(x.newEntries)}</td><td className="r desk-only">{fmt(x.shards)}</td></tr>
              ))}
              {!list.length && <tr><td colSpan={6} className="muted">No sessions recorded yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

// ---------- forecast ----------
export function ForecastStats() {
  const s = useGame();
  const d = derived(s);
  const b = useBreakdown(s);
  const r = rankOf(s.xp);
  const [win, setWin] = useState<7 | 30>(7);
  const newPer = lastDays(s, win, 2) / win;
  const grownPer = lastDays(s, win, 1) / win;
  const xpNow = s.xp;
  const mineralTimes = Object.values(s.minerals).filter((t) => t > Date.now() - win * DAY).length / win;
  const eta = (left: number, per: number) => (per > 0 ? (left <= 0 ? "Done" : left / per > 3650 ? "Over 10 years" : `${fmt(Math.ceil(left / per))} days · ${dateStr(Date.now() + (left / per) * DAY)}`) : "Not enough recent play");
  const nextCodex = CODEX_MILESTONES.filter((m) => m > d.codex).slice(0, 4);
  const closeMinerals = MINERALS.filter((m) => s.minerals[m.id]).map((m) => ({ m, nx: toNext(b.mFound[m.id], PER_MINERAL) })).filter((x) => x.nx.next !== null).sort((a, c) => a.nx.need - c.nx.need).slice(0, 8);
  // projected codex for the next 30 days at this pace
  const proj: [number, number][] = Array.from({ length: 31 }, (_, i) => [Date.now() + i * DAY, Math.min(PER_MINERAL * MINERALS.length, d.codex + newPer * i)]);
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <p className="small muted" style={{ margin: 0 }}>Forecasts use your pace over the last {win} days. Play more or less and they change.</p>
        <Seg value={win} onChange={setWin} options={[{ id: 7, label: "Last 7 days" }, { id: 30, label: "Last 30 days" }]} />
      </div>
      <div className="stats-row">
        <Stat label="New entries a day" value={fmt1(newPer)} />
        <Stat label="Crystals grown a day" value={fmt1(grownPer)} />
        <Stat label="New minerals a day" value={fmt1(mineralTimes)} />
        <Stat label="Rank" value={r.rank} sub={`${fmt(r.need - r.into)} XP to rank ${r.rank + 1}`} />
        <Stat label="XP so far" value={fmt(xpNow)} />
      </div>
      <div className="grid2">
        <Card title="Codex milestones ahead">
          <table className="table"><tbody>
            {nextCodex.map((m) => <tr key={m}><td>{fmt(m)} crystals</td><td className="r muted desk-only">{fmt(m - d.codex)} to go</td><td className="r">{eta(m - d.codex, newPer)}</td></tr>)}
            <tr><td>Every mineral found</td><td className="r muted desk-only">{MINERALS.length - d.minerals} to go</td><td className="r">{eta(MINERALS.length - d.minerals, mineralTimes)}</td></tr>
          </tbody></table>
        </Card>
        <Card title="Codex over the next 30 days" note="If you keep your current pace.">
          <LineChart series={[{ name: "Codex", color: "#a99bff", points: proj }]} xFmt={(x) => SHORT_F.format(x)} />
        </Card>
      </div>
      <Card title="Minerals closest to their next mastery tier">
        <table className="table"><tbody>
          {closeMinerals.map(({ m, nx }) => (
            <tr key={m.id}><td><span className="row gap-s"><TierGem tier={nx.tier} size={12} />{m.name}</span></td><td className="r muted">{fmt(nx.need)} more for {MASTERY[nx.next!].name}</td><td className="r" style={{ width: "34%" }}><div className="meter-b"><span style={{ width: `${nx.frac * 100}%`, background: MASTERY[nx.next!].color }} /></div></td></tr>
          ))}
          {!closeMinerals.length && <tr><td className="muted">Find a few minerals first.</td></tr>}
        </tbody></table>
      </Card>
      <Card title="Untried ore pairs" note="Pairs you have never forged. Each one makes a mineral, maybe a new one.">
        <div className="small muted">{136 - Object.keys(s.recipes).length} of 136 left · {MINERALS.filter((m) => !m.deep && !s.minerals[m.id] && pairsFor(m.id).every(([a, c]) => !s.recipes[pairKey(a, c)])).length} undiscovered minerals still have no tried pair</div>
      </Card>
    </>
  );
}
