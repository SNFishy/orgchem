// The Museum. Hall map: one hall per galaxy, each with rooms (sections) and ten mastery tiers from
// Bronze to Prismatic. Index: every collection with its own tier. Exhibits: pedestals that earn
// Stardust from visitors.
import { Ico, Glyph } from "./icons";
import { useMemo, useState } from "react";
import { CREATURES, HYBRIDS, MINERALS, MOON_TYPES, MUSEUM_CAP_H, MUTATIONS, MYTHS, PEDESTALS, RING_STYLES, SEASONAL, SEEDS, hybridRarity, rarityColor, specialPlanet } from "../gen/collect";
import { CODEX_BY_ID, STAR_BY_ID, TIERS, VARIANT_ENTRIES } from "../gen/catalog";
import { getGalaxies, getSystems } from "../gen/universe";
import { BADGES, colStats, collectMuseum, decodePlanet, museumItem, museumOptions, museumPending, museumRate, pedestalOf, placeInMuseum, slotRate, type MuseumItem } from "../game/collect";
import { HALL_TIERS, TIER_REWARD, hallBonus, hallFor, hallHistory, sectionTier, tierColor, tierFor, tierName, type Row, type SectionId } from "../game/museum";
import { CatalogGrid, type CatItem } from "./Catalog";
import { Tap } from "./Detail";
import { darker, lighter } from "./icons";
import { useGame } from "../game/store";
import { Empty, Modal, Portrait, Progress, Seg, VariantTag, fmt, useNow } from "./common";
import { MiniArt } from "./Garden";
import { sfx } from "./sfx";

export function ItemArt({ it, size }: { it: MuseumItem; size: number }) {
  const [k, a] = it.ref.split(":");
  if (it.icon) { const [sd, idx] = it.icon.split("-").map(Number); return <MiniArt seed={sd} idx={idx} size={size} v={it.v} mut={it.mut} />; }
  if (k === "myth") return <Portrait planet={specialPlanet("myth", MYTHS[+a])} size={size} variant={it.v} mut={it.mut} />;
  if (k === "season") return <Portrait planet={specialPlanet("season", SEASONAL[+a])} size={size} variant={it.v} mut={it.mut} />;
  if (k === "hybrid") return <Portrait planet={specialPlanet("hybrid", HYBRIDS[+a])} size={size} variant={it.v} mut={it.mut} />;
  return <Portrait planet={it.planet} size={size} variant={it.v} mut={it.mut} />;
}

type MTab = "halls" | "index" | "exhibits";
export function Museum({ onGoto }: { onGoto: (g: number, s: number) => void }) {
  const [tab, setTab] = useState<MTab>("halls");
  return (
    <div className="page museum-page">
      <div className="page-head">
        <h1>Museum</h1>
        <Seg value={tab} onChange={setTab} options={[{ id: "halls", label: "Hall map" }, { id: "index", label: "Index" }, { id: "exhibits", label: "Exhibits" }]} />
      </div>
      {tab === "halls" && <Halls onGoto={onGoto} />}
      {tab === "index" && <Index />}
      {tab === "exhibits" && <Exhibits />}
    </div>
  );
}

// ---------------------------------------------------------------- tier art & charts
export function TierGem({ tier, size = 40 }: { tier: number; size?: number }) {
  const c = tierColor(tier);
  const id = `tg${tier}${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className="tier-gem" aria-label={tierName(tier)}>
      <defs>
        {tier === 10 ? (
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7aa0" /><stop offset=".25" stopColor="#ffc46b" /><stop offset=".5" stopColor="#8be0a8" /><stop offset=".75" stopColor="#7cc6ff" /><stop offset="1" stopColor="#b99bff" /></linearGradient>
        ) : (
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={lighter(c, 0.55)} /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={darker(c, 0.45)} /></linearGradient>
        )}
      </defs>
      <path d="M20 2l15 9v18l-15 9-15-9V11z" fill={tier ? `url(#${id})` : "#262c38"} stroke={tier ? lighter(c, 0.3) : "#3a4252"} strokeWidth="1.5" />
      <path d="M20 9l8 5v12l-8 5-8-5V14z" fill="#fff" opacity={tier ? 0.22 : 0.05} />
      <path d="M12 14l8 5 8-5M20 19v12" stroke="#fff" strokeOpacity={tier ? 0.35 : 0.08} fill="none" />
      {tier > 0 && <text x="20" y="24.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0b0f18" opacity=".75" fontFamily="system-ui">{tier}</text>}
    </svg>
  );
}

/** The 10-tier progress chart: a track with every tier's threshold and where you are. */
export function TierLadder({ frac, found, total }: { frac: number; found: number; total: number }) {
  const t = tierFor(frac);
  const next = HALL_TIERS[t];
  const prevAt = t ? HALL_TIERS[t - 1].at : 0;
  const need = next ? Math.max(0, Math.ceil(next.at * total - found)) : 0;
  const into = next ? (frac - prevAt) / Math.max(1e-9, next.at - prevAt) : 1;
  // the track uses a square-root scale so the early tiers aren't squashed together
  const X = (f: number) => Math.sqrt(Math.max(0, Math.min(1, f))) * 100;
  return (
    <div className="ladder">
      <div className="ladder-track">
        <div className="ladder-fill" style={{ width: `${X(frac)}%`, background: `linear-gradient(90deg, ${HALL_TIERS[0].color}, ${tierColor(Math.max(1, t))})` }} />
        {HALL_TIERS.map((ht, i) => (
          <span key={ht.name} className={`ladder-node ${t > i ? "on" : ""} ${t === i ? "next" : ""}`} style={{ left: `${X(ht.at)}%`, ["--c" as string]: ht.color }} title={`${ht.name} at ${Math.round(ht.at * 100)}%`}>
            <i />
            <small>{ht.name}</small>
          </span>
        ))}
      </div>
      <div className="ladder-next">
        {next ? (
          <>
            <span>Next: <b style={{ color: next.color }}>{next.name}</b> at {Math.round(next.at * 100)}%</span>
            <span className="ladder-mini"><span style={{ width: `${Math.max(0, Math.min(1, into)) * 100}%`, background: next.color }} /></span>
            <span className="muted">{fmt(need)} more to go</span>
          </>
        ) : <span><b style={{ color: tierColor(10) }}>Prismatic</b> · this hall is complete</span>}
      </div>
    </div>
  );
}

function Spark({ pts }: { pts: [number, number][] }) {
  if (pts.length < 2) return null;
  const t0 = pts[0][0], t1 = pts[pts.length - 1][0];
  const max = Math.max(...pts.map((p) => p[1]), 1);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${((p[0] - t0) / Math.max(1, t1 - t0)) * 120},${36 - (p[1] / max) * 32}`).join(" ");
  return <svg className="spark" viewBox="0 0 120 38" preserveAspectRatio="none"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
}

function RowIcon({ sec, r }: { sec: SectionId; r: Row }) {
  if (!r.found) return <span className="row-q">?</span>;
  if (sec === "worlds" || sec === "forms") { const e = CODEX_BY_ID[r.key.split("~")[0]]; return e?.archetype ? <Ico i={`arch:${e.archetype}`} size={26} /> : null; }
  if (sec === "stars") return <Glyph name="sun" size={22} color={STAR_BY_ID[r.key as keyof typeof STAR_BY_ID]?.color} />;
  if (sec === "anomalies") return <Ico i={`trait:${r.key}`} size={22} />;
  if (sec === "phenomena") return <Ico i={`phen:${r.key}`} size={22} />;
  if (sec === "constellations") return <Glyph name="constellation" size={22} color="#fff3a0" />;
  return r.ref ? <Ico i={r.ref} size={26} /> : null;
}

// ---------------------------------------------------------------- hall map
const ROOMS: Record<SectionId, string> = {
  worlds: "1 / 1 / 3 / 4", forms: "1 / 4 / 2 / 6", stars: "1 / 6 / 3 / 7", moons: "2 / 4 / 3 / 5", life: "2 / 5 / 3 / 6",
  minerals: "3 / 1 / 4 / 2", rings: "3 / 2 / 4 / 3", anomalies: "3 / 3 / 4 / 5", phenomena: "3 / 5 / 4 / 7", systems: "4 / 1 / 5 / 4", constellations: "4 / 4 / 5 / 7",
};
function Halls({ onGoto }: { onGoto: (g: number, s: number) => void }) {
  const s = useGame();
  const gals = getGalaxies(s.seed);
  const [g, setG] = useState(s.galaxy ?? 0);
  const [sec, setSec] = useState<SectionId>("worlds");
  const [more, setMore] = useState(false);
  const hall = useMemo(() => hallFor(s, g), [s.seed, g, Object.keys(s.scanned).length, s.updated]);
  const halls = useMemo(() => gals.map((x, i) => (s.unlocked.includes(i) ? hallFor(s, i) : null)), [s.seed, Object.keys(s.scanned).length, s.unlocked.length]);
  const cur = hall.sections.find((x) => x.id === sec)!;
  const open = s.unlocked.includes(g);
  const missing = cur.rows.filter((r) => !r.found);
  const target = sec === "systems"
    ? getSystems(s.seed, gals[g]).find((x) => !s.scanned[`${g}-${x.s}`])?.s
    : (missing.find((r) => !s.scanned[`${g}-${r.sys}`]) ?? missing[0])?.sys;
  const rows = [...cur.rows].sort((a, b) => Number(b.found) - Number(a.found));
  return (
    <>
      <div className="hall-tabs">
        {gals.map((x, i) => {
          const h = halls[i];
          return (
            <button key={i} className={`hall-tab ${g === i ? "on" : ""} ${h ? "" : "locked"}`} onClick={() => { setG(i); setMore(false); }}>
              {h ? <TierGem tier={h.tier} size={22} /> : <Glyph name="lock" size={16} />}
              <span className="ht-name">{x.name}</span>
              <small>{h ? `${fmt(h.found)}/${fmt(h.total)}` : "Locked"}</small>
            </button>
          );
        })}
      </div>
      <div className="hall-hero" style={{ ["--tc" as string]: tierColor(hall.tier) }}>
        <TierGem tier={hall.tier} size={64} />
        <div className="hh-info">
          <div className="label">{gals[g].name} hall · {tierName(hall.tier)}</div>
          <div className="hh-pct">{(hall.frac * 100).toFixed(hall.frac < 0.1 ? 2 : 1)}%<small> · {fmt(hall.found)} of {fmt(hall.total)} discovered</small></div>
          <TierLadder frac={hall.frac} found={hall.found} total={hall.total} />
        </div>
        <div className="hh-spark"><div className="label">Progress over time</div><Spark pts={hallHistory(s, g)} /><small className="muted">Tier rewards: {HALL_TIERS.map((_, i) => i + 1).filter((t) => t > hall.tier).slice(0, 1).map((t) => `✦ ${fmt(TIER_REWARD[t])} at ${tierName(t)}`)[0] ?? "all claimed"}</small></div>
      </div>
      {!open && <div className="banner">This galaxy is locked. Upgrade your warp drive to reach it. Everything below is what's waiting there.</div>}
      <div className="hall-body">
        <div className="hall-sections">
          {hall.sections.map((x) => {
            const t = sectionTier(x);
            return (
              <button key={x.id} className={`hs-row ${sec === x.id ? "on" : ""}`} onClick={() => { setSec(x.id); setMore(false); }}>
                <Ico i={x.icon} size={20} />
                <span className="grow">{x.name}</span>
                <small>{fmt(x.found)}/{fmt(x.total)}</small>
                <span className="hs-tier" style={{ background: tierColor(t) }} title={tierName(t)} />
              </button>
            );
          })}
        </div>
        <div className="floor">
          {hall.sections.map((x) => {
            const t = sectionTier(x);
            const f = x.total ? x.found / x.total : 0;
            return (
              <button key={x.id} className={`room ${sec === x.id ? "on" : ""} ${f >= 1 ? "done" : ""}`} style={{ gridArea: ROOMS[x.id], ["--tc" as string]: tierColor(t) }} onClick={() => { setSec(x.id); setMore(false); }}>
                <span className="room-n">{x.name}</span>
                <span className="room-c">{fmt(x.found)}/{fmt(x.total)}</span>
                <span className="room-bar"><i style={{ width: `${f * 100}%` }} /></span>
                <span className="room-door" />
              </button>
            );
          })}
        </div>
        <div className="hall-detail">
          <div className="hd-head">
            <Ico i={cur.icon} size={26} />
            <div className="grow"><b>{cur.name}</b><div className="muted small">{fmt(cur.found)}/{fmt(cur.total)} discovered · {tierName(sectionTier(cur))}</div></div>
            <TierGem tier={sectionTier(cur)} size={30} />
          </div>
          <TierLadder frac={cur.total ? cur.found / cur.total : 0} found={cur.found} total={cur.total} />
          {sec === "systems" ? <p className="muted small">Chart every star system in {gals[g].name} to finish this room.</p> : (
            <div className="hd-rows">
              {rows.slice(0, more ? 600 : 40).map((r) => {
                const body = (
                  <>
                    <span className="hd-i"><RowIcon sec={sec} r={r} /></span>
                    <span className="grow">{r.found ? r.name : "???"}</span>
                    <small className={r.found ? "ok" : "muted"}>{sec === "constellations" ? (r.found ? "complete" : `${r.n} charted`) : r.found ? "found" : "not yet"}</small>
                  </>
                );
                return r.found && r.ref ? <Tap key={r.key} r={r.ref} className="hd-row has">{body}</Tap> : <div key={r.key} className={`hd-row ${r.found ? "has" : ""}`}>{body}</div>;
              })}
              {!more && rows.length > 40 && <button className="btn sm ghost" onClick={() => setMore(true)}>Show all {fmt(rows.length)}</button>}
            </div>
          )}
          <button className="btn primary block go-there" disabled={!open || target === undefined} onClick={() => target !== undefined && onGoto(g, target)}>
            <Glyph name="compass" size={16} /> {missing.length || sec === "systems" ? "Go there" : "Room complete"}
          </button>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------- index
type Cat = "worlds" | "forms" | "muts" | "seeds" | "moons" | "life" | "minerals" | "rings" | "myths" | "seasonal" | "hybrids" | "badges";
function Index() {
  const s = useGame();
  const [cat, setCat] = useState<Cat>("worlds");
  const st = colStats(s);
  const cats: { id: Cat; name: string; icon: string; have: number; total: number }[] = [
    { id: "worlds", name: "Worlds", icon: "g:planet:#8fb8ff", have: VARIANT_ENTRIES.filter((e) => s.found[e.id]).length, total: VARIANT_ENTRIES.length },
    { id: "forms", name: "Colour forms", icon: "g:layers:#9fd8ff", have: st.forms, total: VARIANT_ENTRIES.length * 20 },
    { id: "muts", name: "Mutations", icon: "g:dna:#7dffb5", have: st.muts, total: MUTATIONS.length },
    { id: "seeds", name: "Seeds", icon: "g:seed:#a0703a", have: SEEDS.filter((x) => s.col.combos[`s:${x.id}`]?.length).length, total: SEEDS.length },
    { id: "moons", name: "Moons", icon: "g:moon:#d9d9e6", have: st.moons, total: MOON_TYPES.length },
    { id: "life", name: "Life", icon: "g:paw:#ff9a5a", have: st.creatures, total: CREATURES.length },
    { id: "minerals", name: "Minerals", icon: "g:gem:#b6f0ff", have: st.minerals, total: MINERALS.length },
    { id: "rings", name: "Rings", icon: "g:ring:#ffd36b", have: st.rings, total: RING_STYLES.length },
    { id: "myths", name: "Myths", icon: "g:scroll:#e8d8b0", have: st.myths, total: MYTHS.length },
    { id: "seasonal", name: "Seasonal", icon: "g:leaf:#ff9a3a", have: st.seasonal, total: SEASONAL.length },
    { id: "hybrids", name: "Hybrids", icon: "g:fuse:#b27cff", have: st.hybrids, total: HYBRIDS.length },
    { id: "badges", name: "Badges", icon: "g:badge:#ffcf4a", have: BADGES.filter((b) => b.test(s, st)).length, total: BADGES.length },
  ];
  const c = cats.find((x) => x.id === cat)!;
  const items: CatItem[] = useMemo(() => {
    switch (cat) {
      case "worlds": return VARIANT_ENTRIES.map((e) => ({ ref: `codex:${e.id}`, name: e.name, rarity: Math.min(5, e.tier), have: s.found[e.id] ?? 0, art: <Ico i={`arch:${e.archetype}`} size={48} /> }));
      case "forms": return VARIANT_ENTRIES.filter((e) => s.found[e.id]).map((e) => { const n = new Set((s.col.combos[`p:${e.id}`] ?? []).map((x) => decodePlanet(x).strain)).size; return { ref: `codex:${e.id}`, name: e.name, rarity: Math.min(5, e.tier), have: n, sub: `${n}/20 forms`, art: <Ico i={`arch:${e.archetype}`} size={48} /> }; });
      case "muts": return MUTATIONS.map((m) => ({ ref: `mut:${m.id}`, name: m.name, rarity: m.rarity, have: s.col.mutsSeen[m.id] ?? 0 }));
      case "seeds": return SEEDS.map((x) => ({ ref: `seed:${x.id}`, name: x.name, rarity: x.rarity, have: s.col.combos[`s:${x.id}`]?.length ?? 0, secret: x.rarity === 6, sub: `${s.col.combos[`s:${x.id}`]?.length ?? 0} combos` }));
      case "moons": return MOON_TYPES.map((x) => ({ ref: `moon:${x.id}`, name: x.name, rarity: x.rarity, have: s.col.moons[x.id] ?? 0 }));
      case "life": return CREATURES.map((x) => ({ ref: `cr:${x.id}`, name: x.name, rarity: x.rarity, have: s.col.creatures[x.id] ?? 0 }));
      case "minerals": return MINERALS.map((x) => ({ ref: `min:${x.id}`, name: x.name, rarity: x.rarity, have: s.col.minerals[x.id] ?? 0 }));
      case "rings": return RING_STYLES.map((x) => ({ ref: `ring:${x.id}`, name: x.name, rarity: x.rarity, have: s.col.rings[x.id] ?? 0 }));
      case "myths": return MYTHS.map((x) => ({ ref: `myth:${x.id}`, name: x.name, rarity: 5, have: s.col.myths[x.id] ? 1 : 0, art: <Portrait planet={specialPlanet("myth", x)} size={48} silhouette={!s.col.myths[x.id]} /> }));
      case "seasonal": return SEASONAL.map((x) => ({ ref: `season:${x.id}`, name: x.name, rarity: 4, have: s.col.seasonal[x.id] ?? 0, art: <Portrait planet={specialPlanet("season", x)} size={48} silhouette={!s.col.seasonal[x.id]} /> }));
      case "hybrids": return HYBRIDS.map((x) => ({ ref: `hybrid:${x.id}`, name: x.name, rarity: hybridRarity(x), have: s.col.hybrids[x.id] ?? 0, art: <Portrait planet={specialPlanet("hybrid", x)} size={48} silhouette={!s.col.hybrids[x.id]} /> }));
      case "badges": return BADGES.map((b) => ({ ref: `badge:${b.id}`, name: b.name, rarity: 0, have: b.test(s, st) ? 1 : 0, art: <Ico i={b.icon} size={40} /> }));
    }
  }, [cat, s.updated]);
  return (
    <div className="index">
      <div className="index-cats">
        {cats.map((x) => {
          const t = tierFor(x.total ? x.have / x.total : 0);
          return (
            <button key={x.id} className={`ic-row ${cat === x.id ? "on" : ""}`} onClick={() => setCat(x.id)}>
              <Ico i={x.icon} size={20} />
              <span className="grow">{x.name}</span>
              <small>{fmt(x.have)}/{fmt(x.total)}</small>
              <span className="hs-tier" style={{ background: tierColor(t) }} title={tierName(t)} />
            </button>
          );
        })}
      </div>
      <div className="index-main">
        <div className="index-head">
          <TierGem tier={tierFor(c.total ? c.have / c.total : 0)} size={44} />
          <div className="grow"><b>{c.name}</b><div className="muted small">Mastery · {tierName(tierFor(c.total ? c.have / c.total : 0))}</div></div>
        </div>
        <TierLadder frac={c.total ? c.have / c.total : 0} found={c.have} total={c.total} />
        <CatalogGrid key={cat} items={items} unit={c.name.toLowerCase()} />
      </div>
    </div>
  );
}

function Exhibits() {
  const s = useGame();
  const now = useNow(1000);
  const st = colStats(s);
  const [pick, setPick] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const rate = museumRate(s);
  const pending = museumPending(s, now);
  const nextPed = PEDESTALS.find((p) => p.need > st.level);
  const prevNeed = [...PEDESTALS].reverse().find((p) => p.need <= st.level)?.need ?? 0;
  const capped = (now - s.col.museumLast) / 3600000 >= MUSEUM_CAP_H;
  let slot = 0;
  return (
    <>
      <div className="museum-hero">
        <div>
          <div className="label">Collection level</div>
          <div className="mh-level">{fmt(st.level)}</div>
          {nextPed ? (
            <>
              <Progress value={st.level - prevNeed} max={nextPed.need - prevNeed} />
              <div className="muted small">{fmt(nextPed.need - st.level)} more to unlock <b style={{ color: nextPed.color }}>{nextPed.name}</b> pedestals</div>
            </>
          ) : <div className="muted small">Every pedestal unlocked.</div>}
        </div>
        <div>
          <div className="label">Visitors</div>
          <div className="mh-level">{fmt(rate * 3)}<small>/h</small></div>
          <div className="muted small">earning ✦ {fmt(rate)} an hour · {fmt(s.col.museumEarned)} so far · halls add ×{hallBonus(s).toFixed(2)}</div>
        </div>
        <div className="mh-collect">
          <div className="label">Ticket sales</div>
          <div className="mh-level gold">✦ {fmt(pending)}</div>
          <button className="btn primary" disabled={!pending} onClick={() => { const n = collectMuseum(); if (n) sfx.coin(); }}>Collect</button>
          {capped && <div className="muted small">Full. The till holds {MUSEUM_CAP_H} hours.</div>}
        </div>
      </div>
      <p className="lead">Your collection level goes up with everything you collect: Codex entries, mini planets, mutations, moons, creatures, myths and more. Higher levels open rarer pedestals, and a rarer pedestal multiplies what its item earns.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      {PEDESTALS.map((ped) => {
        const locked = st.level < ped.need;
        const first = slot;
        slot += ped.slots;
        return (
          <section key={ped.tier} className={`hall ${locked ? "locked" : ""}`} style={{ ["--pc" as string]: ped.color }}>
            <div className="hall-h">
              <span className="hall-name">{ped.name} hall</span>
              <span className="muted small">×{ped.mult} earnings{locked ? ` · unlocks at level ${fmt(ped.need)}` : ""}</span>
            </div>
            <div className="pedestals">
              {Array.from({ length: ped.slots }, (_, k) => first + k).map((i) => {
                const ref = s.col.museum[i];
                const it = ref ? museumItem(s, ref) : null;
                return (
                  <button key={i} className={`pedestal t${ped.tier} ${it ? "full" : ""}`} disabled={locked} onClick={() => setPick(i)}>
                    <div className="ped-item">
                      {locked ? <span className="ped-lock"><Glyph name="lock" size={26} /></span> : it ? <ItemArt it={it} size={92} /> : <span className="ped-empty">+</span>}
                    </div>
                    <div className="ped-top" />
                    <div className="ped-col" />
                    <div className="ped-base" />
                    <div className="ped-label">
                      {it ? <><b>{it.name}</b><small>{it.sub} · ✦ {fmt(slotRate(s, i))}/h</small></> : <small>{locked ? `Level ${fmt(ped.need)}` : "Empty pedestal"}</small>}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
      {pick !== null && <PickItem slot={pick} onClose={() => setPick(null)} onErr={setMsg} />}
    </>
  );
}

function PickItem({ slot, onClose, onErr }: { slot: number; onClose: () => void; onErr: (m: string) => void }) {
  const s = useGame();
  const [q, setQ] = useState("");
  const opts = useMemo(() => museumOptions(s), [s.updated, s.col.specials.length]);
  const ped = pedestalOf(slot);
  const cur = s.col.museum[slot];
  const list = opts.filter((o) => !q || `${o.name} ${o.sub}`.toLowerCase().includes(q.toLowerCase())).slice(0, 120);
  const put = (ref: string | null) => { const e = placeInMuseum(slot, ref); if (e) onErr(e); else sfx.coin(); onClose(); };
  return (
    <Modal onClose={onClose} wide title={`${ped.name} pedestal · ×${ped.mult}`}>
      <div className="filters">
        <input className="input" placeholder="Search your collection…" value={q} onChange={(e) => setQ(e.target.value)} />
        {cur && <button className="btn" onClick={() => put(null)}>Take down</button>}
      </div>
      {!list.length ? <Empty icon="g:card:#e8d8b0" title="Nothing to show yet" body="Scan planets and grow minis to fill your museum." /> : (
        <div className="pick-grid">
          {list.map((o) => (
            <button key={o.ref} className="pick-item" onClick={() => put(o.ref)} style={{ ["--c" as string]: TIERS[Math.min(5, o.tier)].color }}>
              <ItemArt it={o} size={64} />
              <b>{o.name}</b>
              <small>{o.v ? <VariantTag v={o.v} small /> : null} {o.mut ? <Ico i={`mut:${o.mut}`} size={14} /> : null} {o.sub}</small>
              <span className="pi-v" style={{ color: rarityColor(Math.min(5, o.tier)) }}>✦ {fmt(o.value * ped.mult * 0.25)}/h</span>
            </button>
          ))}
        </div>
      )}
    </Modal>
  );
}
