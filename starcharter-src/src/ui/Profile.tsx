// Your pilot profile: rank, title, theme, showcase and collection score.
import { Seg } from "./common";
import { Badges, Binder, Passport } from "./Collections";
import { Ico, Glyph } from "./icons";
import { useMemo, useState } from "react";
import { CODEX, CODEX_BY_ID, TIERS, VARIANTS, VARIANT_ENTRIES } from "../gen/catalog";
import { getPlanet, rarityOf } from "../gen/universe";
import { SETS, THEMES, TITLES, rankOf } from "../game/defs";
import { collectionScore, setProfile, toggleShowcase } from "../game/features";
import { ACHIEVEMENTS } from "../game/economy";
import { codexCount, maskTraits, sysKey, useGame } from "../game/store";
import { Portrait, RankRing, TierBadge, VariantTag, dur, fmt, pct } from "./common";
import { samplePlanet } from "./Atlas";
import { downloadCard } from "./card";
import { BADGES, colStats } from "../game/collect";

export function Profile({ onInspect, onNav, initial }: { onInspect: (pid: string, v?: number) => void; onNav?: (t: "online" | "frontier" | "stats" | "settings" | "shipyard" | "goals" | "vault" | "multiverse") => void; initial?: string }) {
  const s = useGame();
  const [book, setBook] = useState<"badges" | "passport" | "binder">((initial as "badges") || "badges");
  const r = rankOf(s.xp);
  const [name, setName] = useState(s.name);
  const score = useMemo(() => collectionScore(s), [s.updated]);
  const title = TITLES.find((t) => t.id === s.title)?.name ?? TITLES[0].name;
  const shinies = VARIANT_ENTRIES.filter((e) => (s.vars[e.id] ?? 0) & 0xf0).length;
  const rarest = useMemo(() => {
    let best: { cid: string; v: number; score: number } | null = null;
    for (const [cid, m] of Object.entries(s.vars)) {
      const e = CODEX_BY_ID[cid];
      if (!e) continue;
      for (let v = 0; v < 8; v++) if (m & (1 << v)) {
        const sc = VARIANTS[v].odds * (e.tier + 1);
        if (!best || sc > best.score) best = { cid, v, score: sc };
      }
    }
    return best;
  }, [s.updated]);
  return (
    <div className="page">
      {onNav && (
        <div className="profile-links">
          <button className="btn sm" onClick={() => onNav("online")}>Online</button>
          <button className="btn sm" onClick={() => onNav("frontier")}>Frontier</button>
          <button className="btn sm" onClick={() => onNav("multiverse")}>Multiverse</button>
          <button className="btn sm" onClick={() => onNav("vault")}>Vault</button>
          <button className="btn sm" onClick={() => onNav("goals")}>Goals</button>
          <button className="btn sm" onClick={() => onNav("shipyard")}>Ship</button>
          <button className="btn sm" onClick={() => onNav("stats")}>Statistics</button>
          <button className="btn sm" onClick={() => onNav("settings")}>Settings</button>
        </div>
      )}
      <div className="profile-hero">
        <RankRing rank={r.rank} frac={r.need ? r.into / r.need : 1} size={96} />
        <div className="grow">
          <input className="name-in" value={name} maxLength={32} onChange={(e) => setName(e.target.value)} onBlur={() => setProfile({ name })} aria-label="Ship name" />
          <div className="ph-title">{title}</div>
          <div className="muted small">Charter Rank {r.rank} · {fmt(s.xp)} XP · {dur(s.playMs)} played</div>
        </div>
        <div className="ph-score">
          <div className="eyebrow">Collection score</div>
          <b>{fmt(score)}</b>
        </div>
      </div>

      {s.col.badges.length > 0 && (
        <div className="badge-row">
          {s.col.badges.map((id) => { const b = BADGES.find((x) => x.id === id); return b ? <span key={id} className="badge-pin" title={b.desc}><i><Ico i={b.icon} size={16} /></i>{b.name}</span> : null; })}
        </div>
      )}
      <div className="highlights">
        <div className="hl"><b>{fmt(colStats(s).level)}</b><span>collection level</span></div>
        <div className="hl"><b>{fmt(colStats(s).minis)}</b><span>mini planets grown</span></div>
        <div className="hl"><b>{codexCount(s)}</b><span>of {CODEX.length} Codex entries ({pct(codexCount(s), CODEX.length, 1)})</span></div>
        <div className="hl"><b>{Object.keys(s.scanned).length.toLocaleString()}</b><span>systems charted</span></div>
        <div className="hl"><b>{VARIANT_ENTRIES.filter((e) => (s.vars[e.id] ?? 0) & 0xfe).length}</b><span>entries in a variant</span></div>
        <div className="hl"><b>{shinies}</b><span>Shiny entries</span></div>
        <div className="hl"><b>{ACHIEVEMENTS.filter((a) => s.ach[a.id]).length}</b><span>achievements</span></div>
        <div className="hl"><b>{SETS.filter((x) => s.sets[x.id]).length}</b><span>sets complete</span></div>
        {rarest && (
          <div className="hl rare">
            <span>Rarest catch</span>
            <b>{CODEX_BY_ID[rarest.cid].name}</b>
            <span>{VARIANTS[rarest.v].name} · about 1 in {fmt(VARIANTS[rarest.v].odds)}</span>
          </div>
        )}
      </div>

      <section className="card">
        <div className="row between wrap gap">
          <h3>Showcase</h3>
          <span className="muted small">Pin up to six favourites from any planet's inspector (Showcase).</span>
        </div>
        <div className="showcase">
          {Array.from({ length: 6 }).map((_, i) => {
            const key = s.showcase[i];
            if (!key) return <div key={i} className="show-slot empty"><span>Empty</span></div>;
            const [cid, vs] = key.split(":");
            const v = Number(vs);
            const e = CODEX_BY_ID[cid];
            const spec = s.specimens[cid];
            const p = spec ? getPlanet(s.seed, spec.pid) : samplePlanet(e);
            const rec = spec && p ? s.scanned[sysKey(p.g, p.s)] : null;
            const tier = p && rec && rec.seen[p.p] !== undefined ? rarityOf(p, maskTraits(rec.seen[p.p])) : e.tier;
            return (
              <div key={i} className={`show-slot vm${v & 3} ${v >= 4 ? "shiny" : ""} ${v ? "var" : ""}`} style={{ ["--c" as string]: v ? VARIANTS[v].color : TIERS[tier].color }}>
                <button className="show-art" onClick={() => spec && onInspect(spec.pid, v)}><Portrait planet={p} size={120} variant={v} /></button>
                <div className="show-name">{e.name}</div>
                <div className="row gap-s center"><TierBadge tier={tier} small /><VariantTag v={v} small /></div>
                <div className="row gap-s center">
                  {p && spec && <button className="btn sm ghost" onClick={() => downloadCard(s, p, v, tier, rec ? maskTraits(rec.seen[p.p]) : [])} title="Download trading card">🃏</button>}
                  <button className="btn sm ghost" onClick={() => toggleShowcase(key)} title="Unpin">✕</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card" id="collection-book">
        <div className="row between wrap gap" style={{ marginBottom: 10 }}>
          <h3 style={{ margin: 0 }}>Collection book</h3>
          <Seg value={book} onChange={setBook} options={[{ id: "badges", label: "Badges" }, { id: "passport", label: "Passport" }, { id: "binder", label: "Card binder" }]} />
        </div>
        {book === "badges" && <Badges />}
        {book === "passport" && <Passport />}
        {book === "binder" && <Binder onInspect={onInspect} />}
      </section>

      <div className="two-col">
        <section className="card">
          <h3>Title</h3>
          <div className="pick-list">
            {TITLES.map((t) => (
              <button key={t.id} className={`pick ${s.title === t.id ? "on" : ""}`} disabled={r.rank < t.rank} onClick={() => setProfile({ title: t.id })}>
                {t.name}<small>{r.rank < t.rank ? `Locked · Rank ${t.rank}` : s.title === t.id ? "Equipped" : "Unlocked"}</small>
              </button>
            ))}
          </div>
        </section>
        <section className="card">
          <h3>Interface theme</h3>
          <div className="pick-list">
            {THEMES.map((t) => (
              <button key={t.id} className={`pick theme ${s.theme === t.id ? "on" : ""}`} disabled={r.rank < t.rank} onClick={() => setProfile({ theme: t.id })} style={{ ["--a" as string]: t.a, ["--b" as string]: t.b }}>
                <span className="swatch" />{t.name}<small>{r.rank < t.rank ? `Locked · Rank ${t.rank}` : s.theme === t.id ? "Active" : "Unlocked"}</small>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
