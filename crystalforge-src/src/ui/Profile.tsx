import { useState } from "react";
import { CODEX_SIZE, MINERALS, crystal } from "../gen/catalog";
import { TITLES, rankOf } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import { derived, rename, setTitle, titleCtx, toggleShowcase, useGame } from "../game/store";
import { useUI } from "../App";
import { PetCard } from "./Pet";
import { lookColor } from "../game/extras";
import { PRESTIGE_BADGES } from "../game/extras-data";
import { RankRing, Thumb, TierBadge, VariantTag, dateStr, dur, fmt, pct } from "./common";

export function Profile() {
  const s = useGame();
  const ui = useUI();
  const d = derived(s);
  const r = rankOf(s.xp);
  const [name, setName] = useState(s.name);
  const ctx = titleCtx(s);
  const title = TITLES.find((t) => t.id === s.title)?.name ?? "Apprentice";
  const favs = s.favs.slice(-24).reverse();
  return (
    <div className="page">
      <div className="card">
        <div className="profile-hero">
          <span className="frame" style={{ ["--c" as string]: lookColor(s, "frame") }}><RankRing rank={r.rank} frac={r.need ? r.into / r.need : 1} size={72} /></span>
          <div className="grow">
            <input className="input" style={{ fontSize: 20, fontWeight: 650, maxWidth: 360, background: "transparent", border: "1px solid transparent", padding: "2px 6px", marginLeft: -6 }} value={name} onChange={(e) => setName(e.target.value)} onBlur={() => rename(name)} onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()} aria-label="Forge name" />
            <div className="muted">{title} · Rank {r.rank} · {fmt(r.into)} / {fmt(r.need)} XP to next rank</div>
            <div className="small faint">Forging since {dateStr(s.created)} · {dur(s.playMs)} played</div>
            {s.x.reforges > 0 && <div className="small" style={{ marginTop: 4 }}><span className="badge-dot" style={{ background: PRESTIGE_BADGES[Math.min(PRESTIGE_BADGES.length - 1, s.x.reforges - 1)] }} /> Reforged {s.x.reforges}× · {s.x.embers} Embers</div>}
          </div>
          <div className="kv" style={{ minWidth: 220 }}>
            <span>Codex</span><span>{fmt(d.codex)} ({pct(d.codex, CODEX_SIZE, 2)})</span>
            <span>Minerals</span><span>{d.minerals} / {MINERALS.length}</span>
            <span>Crystals grown</span><span>{fmt(s.counters.crystals)}</span>
            <span>Achievements</span><span>{Object.keys(s.ach).length} / {ACHIEVEMENTS.length}</span>
          </div>
        </div>
      </div>
      <PetCard />
      <div className="card">
        <div className="card-head"><h3>Showcase</h3><span className="small muted">Your six favourite pieces. Add them from any crystal's page.</span></div>
        <div className="showcase">
          {Array.from({ length: 6 }, (_, i) => {
            const it = s.showcase[i];
            return it ? (
              <button key={i} className="show-slot" style={{ borderStyle: "solid" }} onClick={() => ui.inspect(it[0], it[1])} title={crystal(it[0]).name}>
                <Thumb id={it[0]} variant={it[1]} salt={s.best[it[0]]?.[2] ?? 1} size={160} />
              </button>
            ) : <div key={i} className="show-slot">Empty</div>;
          })}
        </div>
        {s.showcase.length > 0 && (
          <div className="col gap-s" style={{ marginTop: 12 }}>
            {s.showcase.map(([id, v]) => (
              <div key={`${id}:${v}`} className="row gap-s small">
                <TierBadge tier={crystal(id).tier} /><VariantTag v={v} /><span className="grow">{crystal(id).name}</span>
                <button className="btn sm ghost" onClick={() => toggleShowcase(id, v)}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="card">
        <div className="card-head"><h3>Titles</h3><span className="small muted">Shown under your name.</span></div>
        <div className="titles">
          {TITLES.map((t) => {
            const ok = t.test(ctx);
            return <button key={t.id} className={`title-btn ${s.title === t.id ? "on" : ""}`} disabled={!ok} title={t.how} onClick={() => setTitle(t.id)}>{t.name}</button>;
          })}
        </div>
      </div>
      {favs.length > 0 && (
        <div className="card">
          <div className="card-head"><h3>Favourites</h3></div>
          <div className="cgrid">
            {favs.map((id) => (
              <button key={id} className="ccard" onClick={() => ui.inspect(id)}>
                <Thumb id={id} variant={s.best[id]?.[3] ?? 0} salt={s.best[id]?.[2] ?? 1} size={110} />
                <span className="cc-name">{crystal(id).name}</span>
                <span className="cc-meta"><TierBadge tier={crystal(id).tier} /></span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
