// Trading cards in the style of the shapez 2 tracker: rarity rim, starfield art, finish pips,
// tilt on hover and a flip to the back for details.
import { useRef, useState, type ReactNode } from "react";
import { ARCH_BY_ID, CODEX, CODEX_BY_ID, TIERS } from "../gen/catalog";
import { getGalaxies, getPlanet } from "../gen/universe";
import { FRAME_BY_ID } from "../gen/collect";
import { useGame } from "../game/store";
import { FINISHES } from "../game/opscore";
import { Portrait, fmt } from "./common";

const CARD_NO = Object.fromEntries(CODEX.map((c, i) => [c.id, i + 1])) as Record<string, number>;

export function XCard({ cid, finish = 0, owned = 0, isNew, frame, onOpen, back, size = 112 }: {
  cid: string; finish?: number; owned?: number; isNew?: boolean; frame?: string; onOpen?: () => void; back?: ReactNode; size?: number;
}) {
  const s = useGame();
  const ref = useRef<HTMLButtonElement>(null);
  const [flip, setFlip] = useState(false);
  const e = CODEX_BY_ID[cid];
  const sp = s.specimens[cid];
  const p = sp ? getPlanet(s.seed, sp.pid) : null;
  const tier = e?.tier ?? 0;
  const T = TIERS[tier];
  const fr = frame && frame !== "std" ? FRAME_BY_ID[frame] : null;
  const move = (ev: React.PointerEvent) => {
    const el = ref.current;
    if (!el || ev.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 16}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => { const el = ref.current; if (!el) return; el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
  const gal = p ? getGalaxies(s.seed)[p.g]?.name : null;
  return (
    <button ref={ref} className={`xcard r${tier} f${finish} ${flip ? "flipped" : ""} ${fr ? "framed" : ""}`} onPointerMove={move} onPointerLeave={leave}
      onClick={() => (onOpen ? onOpen() : setFlip(!flip))}
      style={{ ["--ra" as string]: finish === 4 ? "#ffc63a" : T.color, ["--glow" as string]: T.glow, ...(fr ? { ["--frame" as string]: fr.css } : {}) }}>
      <div className="xc-inner">
        <div className="xc-face xc-front">
          <div className="xc-top">
            <span className="xc-no">#{String(CARD_NO[cid] ?? 0).padStart(3, "0")}</span>
            <span className="xc-rar"><i />{T.name}</span>
            <span className="xc-fin">{FINISHES[finish]?.name ?? "Plain"}</span>
          </div>
          <div className="xc-art">
            <div className="xc-stars" />
            <div className="xc-float"><Portrait planet={p} size={finish >= 3 ? size * 1.3 : size} variant={finish === 4 ? 2 : sp?.v ?? 0} /></div>
            {isNew && <span className="xc-new">NEW</span>}
          </div>
          <div className="xc-name">{e?.name ?? cid}</div>
          <div className="xc-sub">{p ? `${p.name} · ${ARCH_BY_ID[p.archetype]?.name ?? ""}` : "Unknown world"}</div>
          <div className="xc-pips" aria-hidden>{FINISHES.map((f, i) => <i key={f.id} className={owned & (1 << i) ? "on" : ""} style={{ ["--fc" as string]: f.color }} title={f.name} />)}</div>
          <div className="xc-stats">
            <div>{sp ? Math.round(sp.grade) : "–"}<small>Grade</small></div>
            <div>{fmt(s.found[cid] ?? 0)}<small>Found</small></div>
            <div>{fmt((s.inv[cid] ?? []).reduce((a, b) => a + b, 0))}<small>Copies</small></div>
          </div>
          <div className="xc-foil" />
        </div>
        <div className="xc-face xc-back">
          <div className="xc-top"><span className="xc-rar"><i />{T.name}</span><span className="xc-fin">{FINISHES[finish]?.name}</span></div>
          {back ?? (
            <ul className="xc-list">
              {FINISHES.map((f, i) => <li key={f.id} className={owned & (1 << i) ? "on" : ""}><span>{f.name}</span><b>{owned & (1 << i) ? "Owned" : "–"}</b></li>)}
              {p && <li><span>Galaxy</span><b>{gal}</b></li>}
              {p && <li><span>Temperature</span><b>{Math.round(p.temp)} K</b></li>}
              {p && <li><span>Size</span><b>{p.radius.toFixed(1)} Earths</b></li>}
              {p && <li><span>Moons</span><b>{p.moons.length}</b></li>}
              {sp && <li><span>Found</span><b>{new Date(sp.at).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</b></li>}
              {fr && <li><span>Frame</span><b>{fr.name}</b></li>}
            </ul>
          )}
        </div>
      </div>
    </button>
  );
}

/** Empty slot for a card you don't have yet. */
export function XCardGhost({ tier = 0 }: { tier?: number }) {
  return (
    <div className="xcard ghost" style={{ ["--ra" as string]: TIERS[tier].color, ["--glow" as string]: TIERS[tier].glow }}>
      <div className="xc-inner"><div className="xc-face"><div className="xc-art"><div className="xc-stars" /><b>?</b></div></div></div>
    </div>
  );
}

/** The tracker's hero block: a progress ring, a title and a row of stat boxes. */
export function XHero({ eyebrow, title, blurb, value, of, unit, stats, art }: {
  eyebrow: string; title: string; blurb?: ReactNode; value: number; of: number; unit: string; stats: { v: ReactNode; l: string }[]; art?: ReactNode;
}) {
  return (
    <div className="xhero">
      {art ?? <div className="xring" style={{ ["--p" as string]: of ? Math.min(1, value / of) : 0 }}><div><b>{fmt(value)}</b><span>{unit}</span></div></div>}
      <div className="xhero-body">
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        {blurb && <p>{blurb}</p>}
        <div className="xstats">{stats.map((x) => <div key={x.l}><b>{x.v}</b><small>{x.l}</small></div>)}</div>
      </div>
    </div>
  );
}

export function RarityPills({ counts, value, onChange }: { counts: number[]; value: number; onChange: (v: number) => void }) {
  return (
    <div className="rarity-row">
      {TIERS.map((t, i) => (
        <button key={t.id} className={`rar-pill ${value === i ? "on" : ""}`} style={{ ["--ra" as string]: t.color }} onClick={() => onChange(value === i ? -1 : i)}>
          <i />{t.name} <b>{counts[i] ?? 0}</b>
        </button>
      ))}
    </div>
  );
}
