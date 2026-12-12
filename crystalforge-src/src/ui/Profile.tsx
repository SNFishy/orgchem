import { useState } from "react";
import { crystalsGrown } from "../game/sweep-core";
import { CODEX_SIZE, MINERALS, crystal } from "../gen/catalog";
import { TITLES, rankOf } from "../game/defs";
import { ACHIEVEMENTS } from "../game/achievements";
import { ALL_FORMS, derived, mutatedCount, rename, setTitle, store, titleCtx, toggleShowcase, useGame } from "../game/store";
import { Viewer } from "../three/Viewer";
import { pickQuality } from "../three/specimen";
import { WORLDS } from "../gen/worlds";
import { THEMES } from "../game/quests";
import { BossArt } from "./Quests";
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
            <span>Codex</span><span>{fmt(d.codex + mutatedCount(s))} ({pct(d.codex + mutatedCount(s), ALL_FORMS, 4)})</span>
            <span>Minerals</span><span>{d.minerals} / {MINERALS.length}</span>
            <span>Crystals grown</span><span>{fmt(crystalsGrown(s))}</span>
            <span>Achievements</span><span>{Object.keys(s.ach).length} / {ACHIEVEMENTS.length}</span>
          </div>
        </div>
      </div>
      <PetCard />
      <TrophyShelf />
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

/** The trophy shelf: six favourite pieces (the first turns in 3D), plus boss badges from every mine. */
function TrophyShelf() {
  const s = useGame();
  const ui = useUI();
  const best = () => {
    const pool: [number, number, number][] = [];
    for (const k in s.inv) {
      const id = +k;
      s.inv[k].forEach((n, v) => { if (n > 0) pool.push([id, v, crystal(id).tier * 10 + (v & 3) * 3 + (v >= 4 ? 4 : 0)]); });
    }
    pool.sort((a, b) => b[2] - a[2]);
    const pick = pool.slice(0, 6).map(([id, v]) => [id, v] as [number, number]);
    s.showcase.splice(0, s.showcase.length, ...pick);
    store.emit();
  };
  const first = s.showcase[0];
  const wins = s.x.bossWins ?? {};
  return (
    <div className="card trophy">
      <div className="card-head">
        <h3>Trophy shelf</h3>
        <div className="row gap-s">
          <button className="btn sm" onClick={best}>Fill with my best</button>
        </div>
      </div>
      <div className="shelf">
        <div className="shelf-main">
          {first ? (
            <button className="shelf-feature" onClick={() => ui.inspect(first[0], first[1])} title={crystal(first[0]).name}>
              <Viewer id={first[0]} variant={first[1]} salt={s.best[first[0]]?.[2] ?? 1} quality={pickQuality(s.settings.quality)} className="shelf-viewer" />
              <span className="shelf-cap"><b>{crystal(first[0]).name}</b><span className="row gap-s"><TierBadge tier={crystal(first[0]).tier} /><VariantTag v={first[1]} /></span></span>
            </button>
          ) : <div className="shelf-feature empty">Add a crystal from its page, or tap "Fill with my best".</div>}
        </div>
        <div className="shelf-row">
          {Array.from({ length: 5 }, (_, j) => {
            const i = j + 1;
            const it = s.showcase[i];
            return it ? (
              <div key={i} className="shelf-slot">
                <button className="shelf-b" onClick={() => ui.inspect(it[0], it[1])} title={crystal(it[0]).name}>
                  <Thumb id={it[0]} variant={it[1]} salt={s.best[it[0]]?.[2] ?? 1} size={120} />
                </button>
                <span className="shelf-name">{crystal(it[0]).name}</span>
                <button className="link small" onClick={() => toggleShowcase(it[0], it[1])}>Remove</button>
              </div>
            ) : <div key={i} className="shelf-slot empty"><span>Empty</span></div>;
          })}
        </div>
      </div>
      <div className="label" style={{ margin: "16px 0 8px" }}>Boss badges</div>
      <div className="badges">
        {WORLDS.map((w) => {
          const n = wins[w.id] ?? 0;
          const th = THEMES[w.id];
          return (
            <div key={w.id} className={`bbadge ${n ? "got" : ""}`} style={{ ["--bc" as string]: th.color }}>
              <BossArt world={w.id} size={44} />
              <div className="grow" style={{ minWidth: 0 }}>
                <b>{th.badge}</b>
                <span className="small muted">{n ? `${th.boss} beaten ${n}×` : `Beat ${th.boss} in ${w.short}`}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
