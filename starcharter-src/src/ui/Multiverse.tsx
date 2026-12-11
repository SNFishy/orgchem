// The universe dropdown (like a scenario picker) and the Multiverse page: every universe's own stats,
// cross-universe milestones, rift worlds, this week's limited mutations and your companions.
import { useEffect, useRef, useState } from "react";
import { REALMS, REALM, type RealmMeta } from "../gen/realms";
import { LIMITED, PETS, PET_BOOST_LABEL, PET_MULT, RIFTS, eventEndsIn, featuredLimited } from "../gen/multi";
import { specialPlanet, rarityColor, rarityName } from "../gen/collect";
import { CODEX } from "../gen/catalog";
import {
  HEAT_MAX, MV_GOALS, VENT_COST, allSummaries, allVisited, claimMv, enterRealm, ensureMv, realmLock, realmOf, setPet, totalSummary, vent, type RealmSummary,
} from "../game/multiverse";
import { useGame } from "../game/store";
import { Modal, Portrait, Progress, Seg, countdown, fmt, useNow } from "./common";
import { Glyph } from "./icons";
import { RealmArt } from "./RealmArt";
import { PageTour } from "./Tour";

type Go = (tab: string, sub?: string) => void;

function StatLine({ x }: { x: RealmSummary }) {
  return (
    <div className="rl-stats">
      <span><b>{fmt(x.codex)}</b>/{fmt(CODEX.length)} Codex</span>
      <span><b>{fmt(x.systems)}</b> systems</span>
      <span><b>{fmt(x.muts)}</b> mutations</span>
      <span><b>{fmt(x.minis)}</b> minis</span>
      <span><b>{fmt(x.seeds)}</b> seeds</span>
    </div>
  );
}

/** The dropdown in the top bar: which universe you're in, and the way to the others. */
export function RealmPicker({ onGo }: { onGo: Go }) {
  const s = useGame();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState<RealmMeta | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const cur = REALMS[realmOf(s)];
  useEffect(() => {
    if (!open) return;
    const k = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("mousedown", k);
    addEventListener("keydown", esc);
    return () => { removeEventListener("mousedown", k); removeEventListener("keydown", esc); };
  }, [open]);
  const sums = open ? allSummaries(s) : [];
  return (
    <div className="realm-pick" ref={ref} style={{ ["--rc" as string]: cur.color }}>
      <button className="rp-btn" onClick={() => setOpen(!open)} aria-expanded={open} title="Switch universe">
        <Glyph name={cur.icon} size={16} />
        <span className="rp-name">{cur.name}</span>
        <span className="rp-caret">▾</span>
      </button>
      {open && (
        <div className="rp-pop" role="menu">
          <div className="rp-h">Universes</div>
          {REALMS.map((m) => {
            const x = sums[m.id];
            const lock = realmLock(s, m.id);
            const here = m.id === realmOf(s);
            return (
              <button key={m.id} className={`rp-item ${here ? "on" : ""} ${lock ? "locked" : ""}`} style={{ ["--rc" as string]: m.color }} disabled={!!lock && !here}
                onClick={() => { if (here) return setOpen(false); setErr(null); setConfirm(m); setOpen(false); }}>
                <span className="rp-ic"><Glyph name={lock ? "lock" : m.icon} size={18} /></span>
                <span className="grow" style={{ minWidth: 0 }}>
                  <span className="row between gap-s"><b>{m.name}</b>{here ? <em className="pill sm">You're here</em> : lock ? <small className="faint">{lock}</small> : x.visited ? null : <em className="pill sm new">New</em>}</span>
                  {x.visited ? <StatLine x={x} /> : <small className="muted">{m.tagline}</small>}
                </span>
              </button>
            );
          })}
          <button className="rp-item all" onClick={() => { setOpen(false); onGo("multiverse"); }}>
            <span className="rp-ic"><Glyph name="orrery" size={18} /></span>
            <span className="grow"><b>All universes</b><StatLine x={totalSummary(sums)} /></span>
          </button>
        </div>
      )}
      {confirm && (
        <Modal onClose={() => setConfirm(null)} title={`Travel to ${confirm.name}?`}>
          <p>{confirm.tagline}</p>
          <p className="small muted"><b>Twist:</b> {confirm.twist}</p>
          <p className="small muted">Your Codex, map, museum, garden, mutations, seeds and minis are separate in each universe. Stardust, rank, your Bag, potions and companions come with you.</p>
          {err && <p className="small" style={{ color: "var(--danger)" }}>{err}</p>}
          <div className="row gap" style={{ justifyContent: "flex-end" }}>
            <button className="btn ghost" onClick={() => setConfirm(null)}>Stay</button>
            <button className="btn primary" disabled={busy} onClick={async () => { setBusy(true); const e = await enterRealm(confirm.id); if (e) { setErr(e); setBusy(false); } }}>{busy ? "Travelling…" : `Go to ${confirm.name}`}</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/** Ember's heat gauge, shown on the map. */
export function HeatGauge() {
  const s = useGame();
  useNow(1000);
  if (REALM !== 2) return null;
  const h = Math.round(s.heat ?? 0);
  return (
    <div className={`heat ${h >= HEAT_MAX ? "max" : h >= 70 ? "hot" : ""}`} title="Each scan adds heat. It cools while you play.">
      <Glyph name="flame" size={14} />
      <div className="heat-bar"><i style={{ width: `${h}%` }} /></div>
      <span>{h}%</span>
      {h > 0 && <button className="btn sm ghost" onClick={() => vent()} title={`Vent all heat for ✦ ${VENT_COST}`}>Vent ✦{VENT_COST}</button>}
    </div>
  );
}

type MTab = "universes" | "milestones" | "rifts" | "event" | "pets";
export function Multiverse({ initial }: { initial?: string }) {
  const s = useGame();
  const [tab, setTab] = useState<MTab>((initial as MTab) || "universes");
  const sums = allSummaries(s);
  const mv = ensureMv(s);
  const ready = MV_GOALS.filter((g) => !mv.claimed.includes(g.id) && g.progress(s, sums) >= g.target).length;
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Four universes, one ship</div>
          <h1>Multiverse</h1>
        </div>
      </div>
      <PageTour id="multiverse" steps={[
        { t: "Four universes", b: "Prime, Verdant, Ember and Abyss each have their own planets, mutations, seeds and minis. They open in order as your rank grows." },
        { t: "Switching", b: "Use the universe dropdown at the top. Each universe keeps its own map, Codex, museum and garden, and every page shows the one you're in." },
        { t: "Across all four", b: "Milestones here reward progress in every universe. Once you've visited all four, rift worlds start to appear." },
      ]} />
      <div className="tabs-scroll" style={{ marginBottom: 14 }}>
        <Seg value={tab} onChange={setTab} options={[
          { id: "universes", label: "Universes" },
          { id: "milestones", label: <>Milestones {ready ? <em className="badge inline">{ready}</em> : <small className="muted">{mv.claimed.length}/{MV_GOALS.length}</small>}</> },
          { id: "rifts", label: <>Rift worlds <small className="muted">{Object.keys(mv.rifts).length}/{RIFTS.length}</small></> },
          { id: "event", label: "Weekly event" },
          { id: "pets", label: <>Companions <small className="muted">{Object.keys(mv.pets).length}/{PETS.length}</small></> },
        ]} />
      </div>
      {tab === "universes" && <Universes sums={sums} />}
      {tab === "milestones" && <Milestones sums={sums} />}
      {tab === "rifts" && <Rifts />}
      {tab === "event" && <WeeklyEvent />}
      {tab === "pets" && <Companions />}
    </div>
  );
}

function Universes({ sums }: { sums: RealmSummary[] }) {
  const s = useGame();
  const [err, setErr] = useState<string | null>(null);
  const tot = totalSummary(sums);
  return (
    <>
      <div className="card mv-total">
        <div className="label">All universes</div>
        <div className="mv-nums">
          <div><b>{fmt(tot.codex)}</b><small>Codex entries</small></div>
          <div><b>{fmt(tot.systems)}</b><small>Systems scanned</small></div>
          <div><b>{fmt(tot.muts)}</b><small>Mutations</small></div>
          <div><b>{fmt(tot.minis)}</b><small>Mini planets</small></div>
          <div><b>{fmt(tot.seeds)}</b><small>Seed kinds</small></div>
          <div><b>{fmt(tot.galaxies)}</b><small>Galaxies open</small></div>
        </div>
      </div>
      <div className="realm-grid">
        {REALMS.map((m) => {
          const x = sums[m.id];
          const lock = realmLock(s, m.id);
          const here = m.id === realmOf(s);
          return (
            <div key={m.id} className={`realm-card ${here ? "here" : ""} ${lock ? "locked" : ""}`} style={{ ["--rc" as string]: m.color, ["--ra" as string]: m.accent }}>
              <div className="realm-art"><RealmArt realm={m.id} />{lock && <span className="realm-lock"><Glyph name="lock" size={26} /></span>}</div>
              <div className="row between gap-s"><h3>{m.name}</h3>{here && <span className="pill sm">You're here</span>}</div>
              <p className="small muted">{m.tagline}</p>
              <p className="small"><b>Twist:</b> {m.twist}</p>
              {x.visited ? (
                <>
                  <div className="realm-prog"><span className="small muted">Codex</span><Progress value={x.codex} max={CODEX.length} color={m.color} /><span className="small">{Math.round((x.codex / CODEX.length) * 100)}%</span></div>
                  <StatLine x={x} />
                </>
              ) : <p className="small faint">{lock ?? "Not visited yet"}</p>}
              {!here && <button className="btn sm primary" disabled={!!lock} onClick={async () => { const e = await enterRealm(m.id); if (e) setErr(e); }}>{lock ? lock : x.visited ? `Go to ${m.name}` : `Open ${m.name}`}</button>}
            </div>
          );
        })}
      </div>
      {err && <p className="small" style={{ color: "var(--danger)" }}>{err}</p>}
    </>
  );
}

function Milestones({ sums }: { sums: RealmSummary[] }) {
  const s = useGame();
  const mv = ensureMv(s);
  return (
    <div className="lab-reqs">
      {MV_GOALS.map((g) => {
        const p = Math.min(g.target, g.progress(s, sums));
        const done = p >= g.target;
        const claimed = mv.claimed.includes(g.id);
        return (
          <div key={g.id} className={`card lab-req ${claimed ? "claimed" : done ? "done" : ""}`}>
            <div className="row between gap"><b>{g.text}</b><span className="small muted">{fmt(p)}/{fmt(g.target)}</span></div>
            <Progress value={p} max={g.target} />
            <div className="row between gap wrap">
              <span className="small"><span className="rc ok">✦ {fmt(g.reward.dust)}</span>{g.reward.potion ? <span className="rc ok"> + potion</span> : null}{g.reward.items ? <span className="rc ok"> + cache</span> : null}</span>
              {claimed ? <span className="pill sm">Claimed</span> : <button className="btn primary sm" disabled={!done} onClick={() => claimMv(g.id)}>Claim</button>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Rifts() {
  const s = useGame();
  const mv = ensureMv(s);
  const open = allVisited(s);
  return (
    <>
      <p className="lead">{open ? "Rift worlds are planets caught between universes. About one in 120 new star systems hides one, in any universe." : "Rift worlds only appear once you've visited all four universes."}</p>
      <div className="world-grid">
        {RIFTS.map((w) => {
          const n = mv.rifts[w.id] ?? 0;
          return (
            <div key={w.id} className={`sw-card ${n ? "has" : ""}`} style={{ ["--c" as string]: w.color }}>
              <Portrait planet={specialPlanet("myth", { ...w, name: `rift ${w.name}` })} size={110} silhouette={!n} variant={w.variant} mut={w.mut} />
              <b>{n ? w.name : "???"}</b>
              <small className="muted">{n ? w.blurb : `Between ${REALMS[w.realms[0]].name} and ${REALMS[w.realms[1]].name}`}</small>
              {n > 1 && <small className="faint">Found {n} times</small>}
            </div>
          );
        })}
      </div>
    </>
  );
}

function WeeklyEvent() {
  const s = useGame();
  const now = useNow(30000);
  const mv = ensureMv(s);
  const f = featuredLimited(now);
  return (
    <>
      <div className="card event-card">
        <div className="label">This week · ends in {countdown(eventEndsIn(now))}</div>
        <p className="small muted">About one in 35 new finds carries one of this week's limited mutations, in any universe. Luck boosts help. Once the week ends they're gone until they come round again.</p>
        <div className="lim-row">
          {f.map((m) => (
            <div key={m.id} className="lim-card" style={{ ["--c" as string]: m.color }}>
              <div className="lim-orb" />
              <b>{m.name}</b>
              <small className="muted">{m.blurb}</small>
              <small>You have {mv.limited[m.id] ?? 0}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="disc-group" style={{ marginTop: 14 }}>All limited mutations · {Object.keys(mv.limited).length}/{LIMITED.length}</div>
      <div className="lim-grid">
        {LIMITED.map((m) => {
          const n = mv.limited[m.id] ?? 0;
          return (
            <div key={m.id} className={`lim-card sm ${n ? "" : "unseen"}`} style={{ ["--c" as string]: m.color }}>
              <div className="lim-orb" />
              <b>{n ? m.name : "???"}</b>
              <small className="muted">{n ? `×${n}` : "Not found yet"}</small>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function Companions() {
  const s = useGame();
  const mv = ensureMv(s);
  return (
    <>
      <p className="lead">Companions turn up while you harvest in the Garden. Each universe has six of its own. Pick one to travel with you, and it boosts one thing everywhere you go.</p>
      {REALMS.map((r) => (
        <section key={r.id} className="bag-sec">
          <div className="disc-group" style={{ color: r.color }}>{r.name} · {PETS.filter((p) => p.realm === r.id && mv.pets[p.id]).length}/6</div>
          <div className="bag-grid">
            {PETS.filter((p) => p.realm === r.id).map((p) => {
              const n = mv.pets[p.id] ?? 0;
              const on = mv.pet === p.id;
              return (
                <div key={p.id} className={`bag-card pet ${n ? "" : "none"} ${on ? "on" : ""}`} style={{ ["--c" as string]: p.color }}>
                  {n > 1 && <span className="bag-n">×{n}</span>}
                  <div className="pet-art"><Glyph name={n ? p.glyph : "question"} size={30} /></div>
                  <b>{n ? p.name : "???"}</b>
                  <span className="small" style={{ color: rarityColor(p.rarity) }}>{rarityName(p.rarity)}</span>
                  <span className="small muted">{n ? `${p.blurb} ×${PET_MULT[p.rarity]} ${PET_BOOST_LABEL[p.boost].toLowerCase()}.` : `Found while harvesting in ${r.name}`}</span>
                  {n > 0 && <button className={`btn sm ${on ? "" : "primary"}`} onClick={() => setPet(on ? undefined : p.id)}>{on ? "Travelling with you" : "Bring along"}</button>}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
