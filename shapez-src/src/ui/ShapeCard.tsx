import { useEffect, useRef } from "react";
import { eventStamp } from "../album";
import { ShapeIcon } from "../shape/ShapeIcon";
import { Card as CardT, ROMAN, RARITIES } from "../collection";
import { parse, trim, isCrystal, isPin, isNormal, COLOR_HEX } from "../shape/code";
import { fmt, full } from "./common";

function colorsOf(code: string) {
  const s = trim(parse(code).shape ?? []);
  const parts = s.flat();
  const cols = [...new Set(parts.filter(x => isNormal(x) || isCrystal(x)).map(x => x[1]))];
  return { s, parts, cols, glow: COLOR_HEX[cols.find(x => x !== "u") ?? "u"] };
}

/** Mastery ring: 10 segments around the tier numeral. */
export function MasteryRing({ tier, frac, size = 44 }: { tier: number; frac: number; size?: number }) {
  const r = size / 2 - 3, c = 2 * Math.PI * r, seg = c / 10;
  return (
    <svg className="mring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={`Mastery ${tier} of 10`}>
      {Array.from({ length: 10 }, (_, i) => {
        const fill = i < tier ? 1 : i === tier ? frac : 0;
        return (
          <g key={i} transform={`rotate(${-90 + i * 36} ${size / 2} ${size / 2})`}>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="3.2" strokeDasharray={`${seg - 2.2} ${c}`} />
            {fill > 0 && <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent)" strokeWidth="3.2" strokeDasharray={`${(seg - 2.2) * fill} ${c}`} />}
          </g>
        );
      })}
      <text x="50%" y="53%" textAnchor="middle" dominantBaseline="middle" className="mring-t">{tier ? ROMAN[tier - 1] : "0"}</text>
    </svg>
  );
}

/** A collectible card: clean face, rarity frame, mastery ring. Tap opens the detail view. */
export function ShapeCard({ c, isNew, onOpen }: { c: CardT; isNew?: boolean; onOpen?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const { glow } = colorsOf(c.code);
  const ri = RARITIES.indexOf(c.rarity);
  const stamp = eventStamp(c);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current!, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`); el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => { const el = ref.current!; el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
  return (
    <button ref={ref} className={`scard r${ri} ${c.mastery.tier >= 10 ? "maxed" : ""}`} onClick={onOpen} onPointerMove={move} onPointerLeave={leave}
      style={{ ["--accent" as string]: c.rarity.color, ["--glow" as string]: glow } as React.CSSProperties} aria-label={`${c.name}, ${c.rarity.name}, mastery ${c.mastery.tier}`}>
      <div className="sc-art">
        <ShapeIcon code={c.code} size={128} />
        {isNew && <span className="sc-new">New</span>}
        {stamp && <span className="sc-stamp" title={`Collected during ${stamp.name}`} style={{ ["--ev" as string]: stamp.color } as React.CSSProperties}><ShapeIcon code={stamp.icon} size={16} /></span>}
        <span className="sc-no">#{String(c.no).padStart(3, "0")}</span>
      </div>
      <div className="sc-body">
        <div className="sc-text">
          <span className="sc-rar"><i />{c.rarity.name}</span>
          <b className="sc-name">{c.name}</b>
          <span className="sc-count">{fmt(c.count)} made</span>
        </div>
        <MasteryRing tier={c.mastery.tier} frac={c.mastery.frac} />
      </div>
      {ri >= 3 && <span className="sc-holo" aria-hidden />}
    </button>
  );
}

/** Full-screen view of one card. */
export function CardDetail({ c, onClose, onPrev, onNext }: { c: CardT; onClose: () => void; onPrev?: () => void; onNext?: () => void }) {
  const { s, parts, cols } = colorsOf(c.code);
  const m = c.mastery;
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowLeft") onPrev?.(); if (e.key === "ArrowRight") onNext?.(); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [onClose, onPrev, onNext]);
  const toNext = m.next ? m.next - c.count : 0;
  return (
    <div className="cd-bg" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="cd" role="dialog" aria-label={c.name} style={{ ["--accent" as string]: c.rarity.color } as React.CSSProperties}>
        <button className="cd-x" onClick={onClose} aria-label="Close">✕</button>
        <div className="cd-art">
          <ShapeIcon code={c.code} size={240} />
          <div className="cd-nav">{onPrev && <button onClick={onPrev} aria-label="Previous card">‹</button>}{onNext && <button onClick={onNext} aria-label="Next card">›</button>}</div>
        </div>
        <div className="cd-info">
          <span className="sc-rar big"><i />{c.rarity.name} · #{String(c.no).padStart(3, "0")}</span>
          <h2 className="cd-name">{c.name}</h2>
          <code className="cd-code">{c.code}</code>
          <div className="cd-mastery">
            <MasteryRing tier={m.tier} frac={m.frac} size={64} />
            <div>
              <b>Mastery {m.tier} of 10</b>
              <div className="muted small">{m.next ? <>{full(toNext)} more to reach tier {ROMAN[m.tier]}</> : "Fully mastered"}</div>
            </div>
          </div>
          <div className="cd-ladder">
            {m.tiers.map((n, i) => <div key={i} className={i < m.tier ? "on" : i === m.tier ? "next" : ""} title={`Tier ${ROMAN[i]}: ${full(n)}`}><span>{ROMAN[i]}</span><small>{fmt(n)}</small></div>)}
          </div>
          <div className="cd-facts">
            <div><b>{fmt(c.count)}</b><span>made</span></div>
            <div><b>{s.length}</b><span>layers</span></div>
            <div><b>{cols.filter(x => x !== "u").length}</b><span>colours</span></div>
            <div><b>{parts.filter(isPin).length + parts.filter(isCrystal).length}</b><span>pins + crystals</span></div>
          </div>
          <div className="muted small">First delivered {new Date(c.firstSeen).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}</div>
          <div className="row gap-s"><a className="btn primary" href={`#/shape/${encodeURIComponent(c.code)}`}>How to make it</a></div>
        </div>
      </div>
    </div>
  );
}
