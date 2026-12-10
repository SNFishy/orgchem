import { useMemo, useRef, useState } from "react";
import { useStore, shapeTotals, operatorLevel, State } from "../store";
import { collection, RARITIES, Card as CardT } from "../collection";
import { SCENARIOS } from "../data/game";
import { ShapeIcon } from "../shape/ShapeIcon";
import { Card, Shape, fmt, duration, toast } from "../ui/common";

const atTime = (s: State, t: number): State => ({ ...s, snapshots: s.snapshots.filter(x => x.t <= t), log: s.log.filter(x => x.t <= t) });
const totalsMap = (s: State) => new Map(shapeTotals(s).map(x => [x.code, x.total]));
const lvlAt = (s: State, t: number) => operatorLevel(s.snapshots.filter(x => x.t <= t).at(-1));

function dayKeys(s: State) {
  return new Set([...s.snapshots.map(x => x.t), ...s.log.map(x => x.t), ...Object.values(s.challenges ?? {}).map(x => x.t), ...(s.sessions ?? []).map(x => x.t)].map(t => new Date(t).toDateString()));
}

export function recap(s: State, from: number, to: number) {
  const a = totalsMap(atTime(s, from)), b = totalsMap(atTime(s, to));
  const gains = [...b.entries()].map(([code, v]) => ({ code, gain: v - (a.get(code) ?? 0) })).filter(x => x.gain > 0).sort((x, y) => y.gain - x.gain);
  const shapes = gains.reduce((p, x) => p + x.gain, 0);
  const cards = collection(s).filter(c => c.firstSeen >= from && c.firstSeen < to);
  const rarest = [...cards].sort((x, y) => RARITIES.indexOf(y.rarity) - RARITIES.indexOf(x.rarity) || y.count - x.count)[0] as CardT | undefined;
  const sessions = (s.sessions ?? []).filter(x => x.t >= from && x.t < to);
  const hours = sessions.reduce((p, x) => p + (x.end - x.t) / 36e5, 0);
  const biggest = [...sessions].sort((x, y) => y.shapes - x.shapes)[0];
  const days = [...dayKeys(s)].filter(d => { const t = new Date(d).getTime(); return t >= from - 864e5 && t < to; }).length;
  const levels = Math.max(0, lvlAt(s, to) - lvlAt(s, from));
  const challenges = Object.values(s.challenges ?? {}).filter(x => x.t >= from && x.t < to).length;
  const busiest = (() => { const m = new Map<string, number>(); for (const x of sessions) { const k = new Date(x.t).toLocaleDateString(undefined, { weekday: "long" }); m.set(k, (m.get(k) ?? 0) + (x.end - x.t)); } return [...m.entries()].sort((x, y) => y[1] - x[1])[0]?.[0]; })();
  return { gains, shapes, cards, rarest, sessions, hours, biggest, days, levels, challenges, busiest };
}

type Period = "month" | "last" | "year";
function range(p: Period) {
  const d = new Date();
  if (p === "year") return { from: new Date(d.getFullYear(), 0, 1).getTime(), to: Date.now(), label: `${d.getFullYear()} so far` };
  if (p === "last") { const f = new Date(d.getFullYear(), d.getMonth() - 1, 1); return { from: f.getTime(), to: new Date(d.getFullYear(), d.getMonth(), 1).getTime(), label: f.toLocaleDateString(undefined, { month: "long", year: "numeric" }) }; }
  return { from: new Date(d.getFullYear(), d.getMonth(), 1).getTime(), to: Date.now(), label: d.toLocaleDateString(undefined, { month: "long", year: "numeric" }) };
}

export function Wrapped() {
  const s = useStore(x => x);
  const [p, setP] = useState<Period>("month");
  const r = range(p);
  const w = useMemo(() => recap(s, r.from, r.to), [s, p]);
  const ref = useRef<SVGSVGElement>(null);
  const name = s.displayName || "Factory operator";
  const top = w.gains.slice(0, 3);
  const slides = [
    { k: "shapes", big: fmt(w.shapes), small: "shapes made", note: w.gains.length ? `${w.gains.length} different shapes` : "Import a save to fill this in" },
    { k: "levels", big: `+${w.levels}`, small: "Operator levels", note: `on ${SCENARIOS[s.scenario].name}` },
    { k: "cards", big: String(w.cards.length), small: "new cards", note: w.rarest ? `rarest: ${w.rarest.rarity.name} ${w.rarest.name}` : "Deliver new shapes to collect" },
    { k: "time", big: w.hours ? duration(w.hours * 60) : `${w.days}`, small: w.hours ? "of tracked play" : "days played", note: w.biggest ? `biggest session: ${fmt(w.biggest.shapes)} shapes` : `${w.days} active days` },
  ];

  const png = async () => {
    const xml = new XMLSerializer().serializeToString(ref.current!);
    const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml); await img.decode();
    const c = document.createElement("canvas"); c.width = 1080; c.height = 1350; c.getContext("2d")!.drawImage(img, 0, 0, 1080, 1350);
    return new Promise<Blob>(res => c.toBlob(b => res(b!), "image/png"));
  };
  const share = async () => {
    const b = await png(); const f = new File([b], "factory-wrapped.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], title: "My Factory Wrapped" }).catch(() => {});
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); toast("Downloaded"); }
  };

  return (
    <div className="page">
      <div className="page-h"><div><h1>Factory Wrapped</h1><p className="muted">Your {r.label} in shapez 2.</p></div>
        <div className="seg small"><button className={p === "month" ? "on" : ""} onClick={() => setP("month")}>This month</button><button className={p === "last" ? "on" : ""} onClick={() => setP("last")}>Last month</button><button className={p === "year" ? "on" : ""} onClick={() => setP("year")}>This year</button></div></div>
      <div className="wrap-slides">
        {slides.map((x, i) => (
          <section key={x.k} className={`wslide ws${i}`}>
            <div className="ws-big">{x.big}</div><div className="ws-small">{x.small}</div><div className="ws-note">{x.note}</div>
          </section>
        ))}
      </div>
      <div className="grid2">
        <Card title="Your top shapes">
          {top.length ? <ol className="wtop">{top.map((g, i) => <li key={g.code}><span className="wrank">{i + 1}</span><Shape code={g.code} size={52} /><code className="grow">{g.code}</code><b>{fmt(g.gain)}</b></li>)}</ol> : <p className="muted">Nothing counted in this period yet.</p>}
        </Card>
        <Card title="Highlights">
          <ul className="wlist">
            <li>📅 Played on <b>{w.days}</b> day{w.days === 1 ? "" : "s"}{w.busiest ? <>, mostly on <b>{w.busiest}s</b></> : null}</li>
            <li>🧩 Solved <b>{w.challenges}</b> daily challenge{w.challenges === 1 ? "" : "s"}</li>
            <li>⏱ <b>{w.sessions.length}</b> tracked session{w.sessions.length === 1 ? "" : "s"}{w.biggest ? <>, best {fmt(w.biggest.shapes / Math.max(1 / 60, (w.biggest.end - w.biggest.t) / 36e5))} shapes/hour</> : null}</li>
            {w.rarest && <li>💎 Rarest new card: <b style={{ color: w.rarest.rarity.color }}>{w.rarest.rarity.name}</b> {w.rarest.name}</li>}
          </ul>
        </Card>
      </div>
      <Card title="Share it" action={<button className="btn primary" onClick={share}>Share image</button>}>
        <div className="wrap-share">
          <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" fontFamily="Space Grotesk, Segoe UI, sans-serif">
            <defs>
              <linearGradient id="wbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a0b3a" /><stop offset=".5" stopColor="#0b1a3a" /><stop offset="1" stopColor="#04060f" /></linearGradient>
              <linearGradient id="wgr" x1="0" x2="1"><stop offset="0" stopColor="#3fe6f0" /><stop offset="1" stopColor="#e64cff" /></linearGradient>
            </defs>
            <rect width="1080" height="1350" fill="url(#wbg)" />
            <circle cx="900" cy="180" r="320" fill="#e64cff" opacity=".12" /><circle cx="120" cy="1200" r="360" fill="#3fe6f0" opacity=".1" />
            <text x="80" y="140" fill="#8d96c2" fontSize="34" letterSpacing="6">FACTORY WRAPPED</text>
            <text x="80" y="220" fill="url(#wgr)" fontSize="76" fontWeight="700">{r.label}</text>
            <text x="80" y="280" fill="#e8ecff" fontSize="36">{name} · {SCENARIOS[s.scenario].name}</text>
            {slides.map((x, i) => (
              <g key={x.k} transform={`translate(${80 + (i % 2) * 470} ${340 + Math.floor(i / 2) * 290})`}>
                <rect width="450" height="260" rx="30" fill="#ffffff" fillOpacity=".06" stroke="#7896ff" strokeOpacity=".25" />
                <text x="34" y="125" fill="#e8ecff" fontSize="88" fontWeight="700">{x.big}</text>
                <text x="34" y="180" fill="#3fe6f0" fontSize="32">{x.small}</text>
                <text x="34" y="222" fill="#8d96c2" fontSize="22">{x.note.slice(0, 36)}</text>
              </g>
            ))}
            <text x="80" y="990" fill="#8d96c2" fontSize="28" letterSpacing="4">TOP SHAPES</text>
            {top.map((g, i) => (
              <g key={g.code} transform={`translate(${80 + i * 310} 1020)`}>
                <rect width="290" height="250" rx="28" fill="#0a0f26" stroke="url(#wgr)" strokeWidth="2" />
                <svg x="70" y="22" width="150" height="150"><ShapeIcon code={g.code} size={150} /></svg>
                <text x="145" y="215" fill="#e8ecff" fontSize="34" fontWeight="700" textAnchor="middle">{fmt(g.gain)}</text>
              </g>
            ))}
            <text x="1000" y="1320" fill="#8d96c2" fontSize="22" textAnchor="end">Factory Log</text>
          </svg>
        </div>
      </Card>
    </div>
  );
}

/** Personal bests across everything you've tracked on this difficulty. */
export function Records() {
  const s = useStore(x => x);
  const rec = useMemo(() => {
    const out: { icon: string; title: string; value: string; when?: number; note?: string }[] = [];
    const sess = (s.sessions ?? []).filter(x => x.end > x.t);
    const most = [...sess].sort((a, b) => b.shapes - a.shapes)[0];
    if (most) out.push({ icon: "WyWyWyWy", title: "Biggest session", value: `${fmt(most.shapes)} shapes`, when: most.t, note: duration((most.end - most.t) / 6e4) });
    const fastest = [...sess].filter(x => x.end - x.t > 6e5).sort((a, b) => b.shapes / (b.end - b.t) - a.shapes / (a.end - a.t))[0];
    if (fastest) out.push({ icon: "SrSrSrSr", title: "Fastest session", value: `${fmt(fastest.shapes / ((fastest.end - fastest.t) / 36e5))}/hour`, when: fastest.t });
    const longest = [...sess].sort((a, b) => (b.end - b.t) - (a.end - a.t))[0];
    if (longest) out.push({ icon: "CgCgCgCg", title: "Longest session", value: duration((longest.end - longest.t) / 6e4), when: longest.t });
    // Longest streak ever.
    const days = [...dayKeys(s)].map(d => new Date(d).getTime()).sort((a, b) => a - b);
    let best = 0, cur = 0, bestEnd = 0;
    days.forEach((t, i) => { cur = i && Math.round((t - days[i - 1]) / 864e5) === 1 ? cur + 1 : 1; if (cur > best) { best = cur; bestEnd = t; } });
    if (best) out.push({ icon: "CrCgCbCy", title: "Longest streak", value: `${best} day${best > 1 ? "s" : ""}`, when: bestEnd });
    // Most Operator levels in one day, and the biggest single update.
    const snaps = s.snapshots;
    const byDay = new Map<string, { a: number; b: number; t: number }>();
    snaps.forEach((x, i) => { if (!i) return; const k = new Date(x.t).toDateString(); const gain = operatorLevel(x) - operatorLevel(snaps[i - 1]); const e = byDay.get(k) ?? { a: 0, b: 0, t: x.t }; e.a += Math.max(0, gain); byDay.set(k, e); });
    const bestDay = [...byDay.values()].sort((a, b) => b.a - a.a)[0];
    if (bestDay?.a) out.push({ icon: "RbRbRbRb:CrCrCrCr", title: "Best levelling day", value: `+${bestDay.a} Operator levels`, when: bestDay.t });
    const cards = collection(s);
    const perDay = new Map<string, { n: number; t: number }>();
    cards.forEach(c => { const k = new Date(c.firstSeen).toDateString(); const e = perDay.get(k) ?? { n: 0, t: c.firstSeen }; e.n++; perDay.set(k, e); });
    const cardDay = [...perDay.values()].sort((a, b) => b.n - a.n)[0];
    if (cardDay) out.push({ icon: "cmRmcmCm:SyScSySc", title: "Most cards in a day", value: `${cardDay.n} cards`, when: cardDay.t });
    const top = [...cards].sort((a, b) => RARITIES.indexOf(b.rarity) - RARITIES.indexOf(a.rarity))[0];
    if (top) out.push({ icon: top.code, title: "Rarest card", value: `${top.rarity.name}`, when: top.firstSeen, note: top.name });
    const mast = [...cards].sort((a, b) => b.mastery.tier - a.mastery.tier || b.count - a.count)[0];
    if (mast) out.push({ icon: mast.code, title: "Highest mastery", value: `Tier ${mast.mastery.tier}`, note: mast.name });
    const ch = Object.values(s.challenges ?? {}).sort((a, b) => a.secs - b.secs)[0];
    if (ch) out.push({ icon: "CrCgCbCy", title: "Fastest daily challenge", value: `${ch.secs}s`, when: ch.t });
    const most2 = shapeTotals(s)[0];
    if (most2) out.push({ icon: most2.code, title: "Most-made shape", value: fmt(most2.total), note: most2.code });
    const first = cards.sort((a, b) => a.firstSeen - b.firstSeen)[0];
    if (first) out.push({ icon: first.code, title: "First card", value: first.name, when: first.firstSeen });
    return out;
  }, [s]);
  return (
    <div className="page">
      <div className="page-h"><div><h1>Personal records</h1><p className="muted">Your bests on {SCENARIOS[s.scenario].name}. They update as you play.</p></div></div>
      {rec.length === 0 ? <Card><p className="muted">No records yet. Play a session or import a save.</p></Card> : (
        <div className="records">
          {rec.map(r => (
            <div key={r.title} className="record">
              <div className="rec-ico"><ShapeIcon code={r.icon} size={58} /></div>
              <div className="rec-t">{r.title}</div>
              <div className="rec-v">{r.value}</div>
              <div className="rec-n">{[r.note, r.when ? new Date(r.when).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : ""].filter(Boolean).join(" · ")}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
