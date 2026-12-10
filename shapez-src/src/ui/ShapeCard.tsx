import { eventStamp } from "../album";
import { useRef, useState } from "react";
import { ShapeIcon } from "../shape/ShapeIcon";
import { Card as CardT, ROMAN, RARITIES } from "../collection";
import { parse, trim, isCrystal, isPin, isNormal, COLOR_HEX } from "../shape/code";
import { fmt, full } from "./common";

/** A collectible trading card for one shape: tilts, shines and flips. */
export function ShapeCard({ c, isNew, onSeen }: { c: CardT; isNew?: boolean; onSeen?: () => void }) {
  const stamp = eventStamp(c);
  const ref = useRef<HTMLDivElement>(null);
  const [flip, setFlip] = useState(false);
  const s = trim(parse(c.code).shape ?? []);
  const parts = s.flat();
  const cols = [...new Set(parts.filter(x => isNormal(x) || isCrystal(x)).map(x => x[1]))];
  const glow = COLOR_HEX[cols.find(x => x !== "u") ?? "u"];
  const ri = RARITIES.indexOf(c.rarity);
  const m = c.mastery;

  const move = (e: React.PointerEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 18}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => { const el = ref.current!; el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };

  return (
    <div ref={ref} className={`tcard r-${c.rarity.id} m${m.tier >= 10 ? 10 : m.tier >= 8 ? 8 : m.tier >= 5 ? 5 : 0} ${flip ? "flipped" : ""}`}
      style={{ ["--accent" as string]: c.rarity.color, ["--glow" as string]: glow } as React.CSSProperties}
      onPointerMove={move} onPointerLeave={leave} onClick={() => { setFlip(!flip); onSeen?.(); }} role="button" tabIndex={0}
      onKeyDown={e => (e.key === "Enter" || e.key === " ") && setFlip(!flip)} aria-label={`${c.name}, ${c.rarity.name}, mastery ${m.tier}`}>
      <div className="tc-inner">
        <div className="tc-face tc-front">
          <div className="tc-top">
            <span className="tc-no">#{String(c.no).padStart(3, "0")}</span>
            <span className="tc-rar"><i />{c.rarity.name}</span>
            <span className="tc-m">{m.tier ? ROMAN[m.tier - 1] : "–"}</span>
          </div>
          <div className="tc-art">
            <div className="tc-stars" />
            <div className="tc-float"><ShapeIcon code={c.code} size={150} /></div>
            {isNew && <span className="tc-new">NEW</span>}
            {stamp && <span className="tc-stamp" style={{ ["--accent" as string]: stamp.color } as React.CSSProperties} title={`Collected during ${stamp.name}`}><ShapeIcon code={stamp.icon} size={18} /></span>}
          </div>
          <div className="tc-name">{c.name}</div>
          <code className="tc-code">{c.code}</code>
          <div className="tc-pips" aria-hidden>{ROMAN.map((_, i) => <i key={i} className={i < m.tier ? "on" : ""} />)}</div>
          <div className="tc-bar"><div style={{ width: `${m.frac * 100}%` }} /></div>
          <div className="tc-count"><b>{fmt(c.count)}</b> made{m.next ? <span> · {fmt(m.next)} for {ROMAN[m.tier]}</span> : <span> · fully mastered</span>}</div>
          <div className="tc-stats">
            <span>{s.length}<small>layers</small></span>
            <span>{cols.length}<small>colours</small></span>
            <span>{parts.filter(isPin).length}<small>pins</small></span>
            <span>{parts.filter(isCrystal).length}<small>crystals</small></span>
          </div>
          <div className="tc-foil" style={{ opacity: 0.12 + ri * 0.09 }} />
        </div>
        <div className="tc-face tc-back">
          <div className="tc-top"><span className="tc-rar"><i />{c.rarity.name}</span><span className="tc-m">Mastery {m.tier}/10</span></div>
          <ol className="tc-ladder">
            {m.tiers.map((n, i) => <li key={i} className={i < m.tier ? "on" : i === m.tier ? "next" : ""}><span>{ROMAN[i]}</span><b>{full(n)}</b>{i < m.tier ? <em>✓</em> : i === m.tier ? <em>{Math.round(m.frac * 100)}%</em> : null}</li>)}
          </ol>
          <div className="small muted">First delivered {new Date(c.firstSeen).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</div>
          <a className="btn primary" href={`#/shape/${encodeURIComponent(c.code)}`} onClick={e => e.stopPropagation()}>Recipe & 3D →</a>
        </div>
      </div>
    </div>
  );
}
