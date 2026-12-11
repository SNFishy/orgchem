// The Frontier page: outposts and colonies, sky events, the rival race, wormhole runs and card packs.
// Terraforming lives in the Workshop but is drawn here too.
import { useMemo, useState } from "react";
import { useGame } from "../game/store";
import { rankOf } from "../game/defs";
import { dayKey, weekKey } from "../game/economy";
import { ARCH_BY_ID, CODEX_BY_ID, TIERS, type ArchetypeId } from "../gen/catalog";
import { getGalaxies, getPlanet, getSystem } from "../gen/universe";
import { FRAME_BY_ID } from "../gen/collect";
import { ING_BY_ID, type IngId } from "../game/potions";
import {
  ARCH_MAT, FINISHES, GATE_KINDS, OUTPOST_CAP_H, OUTPOST_LEVELS, PACKS, RIVAL_PRIZES, SKY, SKY_BY_ID, SKY_RARITY, TERRA_BY_ID, TERRA_PATHS, WORM_COST,
  WORM_MAX, buildCost, cardsOwned, crewBonus, ensureFleet, ensureOps, outpostDustRate, outpostMatRate, outpostPending, outpostSlots, popcount,
  rivalNews, skyReward, skyWindow, SKY_MS, terraCost, terraHours, upgradeOutpostCost, wormBoard, type Outpost, type TerraPath,
} from "../game/opscore";
import {
  abandonOutpost, buildOutpost, cardPool, cancelTerraform, claimRivalPrize, collectOutposts, finishTerraform, observeSky, openPack, outpostCandidates,
  rivalState, skyNow, startTerraform, startWormRun, terraCandidates, upgradeOutpost, wormCashOut, wormJump, type PackCard,
} from "../game/ops";
import { REALM } from "../gen/realms";
import { rivalsFor } from "../game/opscore";
import { Glyph, Ico } from "./icons";
import { Modal, Portrait, Progress, Seg, countdown, fmt, useNow } from "./common";
import { ShipArt } from "./Fleet";
import { PageTour } from "./Tour";
import { RarityPills, XCard, XCardGhost, XHero } from "./XCard";
import { useEffect } from "react";
import { board, skyCounts, type Player } from "../net/online";
import { useNet } from "./Online";

/** Real captains from the online board, when you're signed in. */
function useBoard(kind: "week" | "worm") {
  const net = useNet();
  const [rows, setRows] = useState<Player[] | null>(null);
  useEffect(() => { if (net.user && net.tables) void board(kind, 20).then(setRows); }, [kind, net.user?.id, net.tables, net.me?.t]);
  return { rows, net };
}

type FTab = "colonies" | "sky" | "rivals" | "wormhole" | "cards";
const matsTxt = (m: Partial<Record<IngId, number>>) => Object.entries(m).map(([k, n]) => <span key={k} className="op-mat"><Ico i={`ing:${k}`} size={14} />{n}</span>);

export function Frontier({ initial, onGoto }: { initial?: string; onGoto: (g: number, s: number) => void }) {
  const s = useGame();
  const o = ensureOps(s);
  const f = ensureFleet(s);
  const now = useNow(1000);
  const [tab, setTab] = useState<FTab>((initial as FTab) || "colonies");
  const ready = o.outposts.reduce((a, x) => a + outpostPending(x, crewBonus(s, "engineer"), now).dust, 0);
  const sky = skyNow(s, now).filter((e) => !o.skySeen.includes(e.id)).length;
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Beyond the charts</div>
          <h1>Frontier</h1>
        </div>
      </div>
      <PageTour id="frontier" steps={[
        { t: "Put your worlds to work", b: "Build outposts on planets you own. They grow into colonies and cities and send home Stardust and materials, even while you're away." },
        { t: "Things to chase", b: "Sky events only last a few hours, rival crews race you every week, wormhole runs are a push-your-luck dive, and card packs fill a binder of foil and full-art planets." },
      ]} />
      <div className="op-hero">
        <ShipArt look={f.look} size={190} />
        <div className="op-hero-stats">
          <div><b>{o.outposts.length}</b><small>outposts</small></div>
          <div><b>✦ {fmt(ready)}</b><small>ready to collect</small></div>
          <div><b>{Object.values(o.sky).reduce((a, b) => a + b, 0)}</b><small>sky events seen</small></div>
          <div><b>{f.worm.bestDepth}</b><small>deepest wormhole</small></div>
          <div><b>{cardsOwned(o)}</b><small>cards</small></div>
        </div>
      </div>
      <div className="tabs-scroll" style={{ margin: "14px 0" }}>
        <Seg value={tab} onChange={setTab} options={[
          { id: "colonies", label: <>Colonies{ready > 0 ? " •" : ""}</> },
          { id: "sky", label: <>Sky events{sky ? <small className="muted"> {sky}</small> : null}</> },
          { id: "rivals", label: <>Rivals{o.rival.reward ? " •" : ""}</> },
          { id: "wormhole", label: <>Wormhole{f.worm.run ? " •" : ""}</> },
          { id: "cards", label: <>Cards{o.packs[0] + o.packs[1] ? " •" : ""}</> },
        ]} />
      </div>
      {tab === "colonies" && <Colonies now={now} />}
      {tab === "sky" && <Sky now={now} onGoto={onGoto} />}
      {tab === "rivals" && <Rivals now={now} />}
      {tab === "wormhole" && <Wormhole />}
      {tab === "cards" && <Cards />}
    </div>
  );
}

// ---------------------------------------------------------------- colonies
function Colonies({ now }: { now: number }) {
  const s = useGame();
  const o = ensureOps(s);
  const eng = crewBonus(s, "engineer");
  const slots = outpostSlots(rankOf(s.xp).rank);
  const [picking, setPicking] = useState(false);
  const total = o.outposts.reduce((a, x) => a + outpostDustRate(x, eng), 0);
  const pend = o.outposts.reduce((a, x) => a + outpostPending(x, eng, now).dust, 0);
  return (
    <>
      <p className="muted lead">Build an outpost on any planet you own. It sends home Stardust and a material from that kind of world, and fills up over {OUTPOST_CAP_H} hours. Upgrade it into a settlement, colony, city and capital. <span className="dust-inline">✦ {fmt(s.stardust)}</span></p>
      <div className="op-strip">
        <div><small>Slots</small><b>{o.outposts.length} / {slots}</b></div>
        <div><small>Per hour</small><b>✦ {fmt(total)}</b></div>
        <div><small>Collected, all time</small><b>✦ {fmt(o.collected)}</b></div>
        {eng > 0 && <div><small>Engineer bonus</small><b>+{Math.round(eng * 100)}%</b></div>}
        <div className="op-strip-act">
          <button className="btn primary" disabled={!pend} onClick={() => collectOutposts()}>Collect all · ✦ {fmt(pend)}</button>
          <button className="btn" disabled={o.outposts.length >= slots} onClick={() => setPicking(true)}>Build outpost · ✦ {fmt(buildCost(o.outposts.length))}</button>
        </div>
      </div>
      {o.outposts.length >= slots && <p className="muted small">All slots in use. You get another every 8 ranks (up to 10).</p>}
      {!o.outposts.length ? (
        <div className="op-empty"><Glyph name="rocket" size={40} /><b>No outposts yet</b><span className="muted">Your first one costs ✦ {fmt(buildCost(0))}. Rare worlds earn more.</span><button className="btn primary" onClick={() => setPicking(true)}>Pick a world</button></div>
      ) : (
        <div className="op-grid">{o.outposts.map((x) => <OutpostCard key={x.id} op={x} now={now} eng={eng} />)}</div>
      )}
      {picking && <PickWorld onClose={() => setPicking(false)} cost={buildCost(o.outposts.length)} />}
    </>
  );
}
function OutpostCard({ op, now, eng }: { op: Outpost; now: number; eng: number }) {
  const s = useGame();
  const p = getPlanet(s.seed, op.pid);
  const r = outpostPending(op, eng, now);
  const up = upgradeOutpostCost(op);
  const mat = ARCH_MAT[op.arch];
  const [confirm, setConfirm] = useState(false);
  return (
    <div className={`op-card lvl${op.lvl}`}>
      <div className="op-card-top">
        <div className="op-planet"><Portrait planet={p} size={64} />{op.lvl > 0 && <span className="op-lights" />}</div>
        <div className="op-card-t">
          <b>{p?.name ?? "Unknown world"}</b>
          <small><span className="op-lvl">{OUTPOST_LEVELS[op.lvl].name}</span> · {ARCH_BY_ID[op.arch]?.name} · <span style={{ color: TIERS[op.tier].color }}>{TIERS[op.tier].name}</span></small>
          <div className="pips">{OUTPOST_LEVELS.map((_, i) => <span key={i} className={i <= op.lvl ? "on" : ""} />)}</div>
        </div>
      </div>
      <div className="op-rates">
        <span>✦ {fmt(outpostDustRate(op, eng))}/h</span>
        <span><Ico i={`ing:${mat}`} size={14} /> {(outpostMatRate(op, eng)).toFixed(2)}/h</span>
        <span className="muted">made ✦ {fmt(op.made)}</span>
      </div>
      <div className="op-fill">
        <Progress value={r.hours} max={OUTPOST_CAP_H} color={r.full ? "#ffb35a" : undefined} />
        <small className="muted">{r.full ? "Full. Collect so it keeps working" : `${r.hours.toFixed(1)} h of ${OUTPOST_CAP_H} h`}</small>
      </div>
      <div className="row gap wrap">
        <button className="btn sm primary" disabled={!r.dust && !r.mat} onClick={() => collectOutposts(op.id)}>Collect ✦ {fmt(r.dust)}{r.mat ? <> · <Ico i={`ing:${mat}`} size={12} />{r.mat}</> : null}</button>
        {up ? <button className="btn sm" disabled={s.stardust < up.dust} onClick={() => upgradeOutpost(op.id)} title={`Grow into a ${OUTPOST_LEVELS[op.lvl + 1].name}`}>Grow · ✦ {fmt(up.dust)} {matsTxt(up.mats)}</button> : <span className="op-tag">Capital</span>}
        {confirm ? <button className="btn sm danger" onClick={() => abandonOutpost(op.id)}>Really close it?</button> : <button className="btn sm ghost" onClick={() => setConfirm(true)}>Close</button>}
      </div>
    </div>
  );
}
function PickWorld({ onClose, cost }: { onClose: () => void; cost: number }) {
  const s = useGame();
  const [q, setQ] = useState("");
  const list = useMemo(() => outpostCandidates(s), [s]);
  const shown = list.filter((c) => !q || (getPlanet(s.seed, c.pid)?.name ?? "").toLowerCase().includes(q.toLowerCase()) || (CODEX_BY_ID[c.cid]?.name ?? "").toLowerCase().includes(q.toLowerCase())).slice(0, 60);
  return (
    <Modal onClose={onClose} title="Pick a world for the outpost" wide>
      <p className="muted small">Rarer worlds earn more Stardust. Each kind of world also gives its own material. Costs ✦ {fmt(cost)}.</p>
      <input className="input" placeholder="Search worlds" value={q} onChange={(e) => setQ(e.target.value)} style={{ width: "100%", marginBottom: 10 }} />
      <div className="op-pick">
        {shown.map((c) => {
          const p = getPlanet(s.seed, c.pid);
          return (
            <button key={c.pid} className="op-pick-i" disabled={s.stardust < cost} onClick={() => { buildOutpost(c.pid); onClose(); }}>
              <Portrait planet={p} size={48} />
              <div><b>{p?.name}</b><small>{CODEX_BY_ID[c.cid]?.name}</small><small><span style={{ color: TIERS[c.tier].color }}>{TIERS[c.tier].name}</span> · ✦ {fmt(20 * (1 + c.tier))}/h · <Ico i={`ing:${ARCH_MAT[c.arch]}`} size={12} /></small></div>
            </button>
          );
        })}
        {!shown.length && <p className="muted">No worlds to pick. Catalogue some planets first.</p>}
      </div>
    </Modal>
  );
}

// ---------------------------------------------------------------- terraforming (shown in the Workshop)
export function Terraform() {
  const s = useGame();
  const o = ensureOps(s);
  const now = useNow(1000);
  const eng = crewBonus(s, "engineer");
  const [path, setPath] = useState<TerraPath | null>(null);
  const j = o.terra.job;
  const done = Object.keys(o.terra.done).length;
  const froms = [...new Set(TERRA_PATHS.map((p) => p.from))];
  return (
    <>
      <p className="muted lead">Reshape a world you own into another kind. Each job runs in real time, one at a time. Every new path you finish is added to your collection, and the world counts as its new kind for outposts. <span className="dust-inline">✦ {fmt(s.stardust)}</span></p>
      <div className="op-strip">
        <div><small>Paths done</small><b>{done} / {TERRA_PATHS.length}</b></div>
        <div><small>Worlds reshaped</small><b>{Object.keys(o.terra.worlds).length}</b></div>
        {eng > 0 && <div><small>Engineer</small><b>{Math.round((eng / 2) * 100)}% faster</b></div>}
      </div>
      {j && (() => {
        const p = TERRA_BY_ID[j.path];
        const pl = getPlanet(s.seed, j.pid);
        const left = j.end - now;
        return (
          <div className="terra-job">
            <Portrait planet={pl} size={72} />
            <div className="grow">
              <div className="eyebrow">Terraforming</div>
              <b>{pl?.name}</b>
              <div className="terra-arrow"><Ico i={`arch:${p.from}`} size={26} /> <Glyph name="right" size={16} /> <Ico i={`arch:${p.to}`} size={26} /> <span>{ARCH_BY_ID[p.from].name} to {ARCH_BY_ID[p.to].name}</span></div>
              <Progress value={now - j.start} max={j.end - j.start} color="#7be08a" />
              <small className="muted">{left > 0 ? `${countdown(left)} left` : "Ready"}</small>
            </div>
            {left <= 0 ? <button className="btn primary" onClick={finishTerraform}>Collect</button> : <button className="btn sm ghost" onClick={cancelTerraform}>Cancel</button>}
          </div>
        );
      })()}
      {froms.map((from) => (
        <div key={from} className="terra-group">
          <div className="terra-from"><Ico i={`arch:${from}`} size={22} /> From {ARCH_BY_ID[from].name}</div>
          <div className="terra-grid">
            {TERRA_PATHS.filter((p) => p.from === from).map((p) => {
              const c = terraCost(p);
              const n = o.terra.done[p.id] ?? 0;
              return (
                <button key={p.id} className={`terra-card ${n ? "done" : ""}`} onClick={() => setPath(p)}>
                  <div className="terra-arrow"><Ico i={`arch:${p.from}`} size={30} /><Glyph name="right" size={14} /><Ico i={`arch:${p.to}`} size={30} /></div>
                  <b>{ARCH_BY_ID[p.to].name}</b>
                  <small className="muted">{terraHours(p, eng).toFixed(1)} h · ✦ {fmt(c.dust)} {matsTxt(c.mats)}</small>
                  {n ? <span className="op-tag">Done ×{n}</span> : <span className="op-tag new">New path</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {path && <TerraPick path={path} onClose={() => setPath(null)} busy={!!j} />}
    </>
  );
}
function TerraPick({ path, onClose, busy }: { path: TerraPath; onClose: () => void; busy: boolean }) {
  const s = useGame();
  const list = terraCandidates(s, path.from);
  const c = terraCost(path);
  return (
    <Modal onClose={onClose} title={`${ARCH_BY_ID[path.from].name} to ${ARCH_BY_ID[path.to].name}`}>
      <div className="terra-arrow big"><Ico i={`arch:${path.from}`} size={56} /><Glyph name="right" size={22} /><Ico i={`arch:${path.to}`} size={56} /></div>
      <p className="muted small">{ARCH_BY_ID[path.to].blurb}</p>
      <div className="kv"><span>Takes</span><b>{terraHours(path, crewBonus(s, "engineer")).toFixed(1)} hours</b></div>
      <div className="kv"><span>Costs</span><b>✦ {fmt(c.dust)} {matsTxt(c.mats)}</b></div>
      <div className="kv"><span>Finished before</span><b>{ensureOps(s).terra.done[path.id] ?? 0} times</b></div>
      {busy && <p className="muted small">Another world is being reshaped. Finish that one first.</p>}
      <h4 style={{ margin: "14px 0 8px" }}>Pick one of your {ARCH_BY_ID[path.from].name.toLowerCase()}s</h4>
      <div className="op-pick">
        {list.slice(0, 40).map((x) => {
          const p = getPlanet(s.seed, x.pid);
          return (
            <button key={x.pid} className="op-pick-i" disabled={busy || s.stardust < c.dust} onClick={() => { startTerraform(path.id, x.pid); onClose(); }}>
              <Portrait planet={p} size={44} />
              <div><b>{p?.name}</b><small style={{ color: TIERS[x.tier].color }}>{TIERS[x.tier].name}</small></div>
            </button>
          );
        })}
        {!list.length && <p className="muted">You don't own a world of this kind yet.</p>}
      </div>
    </Modal>
  );
}

// ---------------------------------------------------------------- sky events
function Sky({ now, onGoto }: { now: number; onGoto: (g: number, s: number) => void }) {
  const s = useGame();
  const o = ensureOps(s);
  const evs = skyNow(s, now);
  const gals = getGalaxies(s.seed);
  const seen = Object.values(o.sky).reduce((a, b) => a + b, 0);
  const types = SKY.filter((e) => o.sky[e.id]).length;
  const next = (skyWindow(now) + 1) * SKY_MS - now;
  const net = useNet();
  const [seenBy, setSeenBy] = useState<Record<string, number>>({});
  const typesKey = evs.map((e) => e.type).join(",");
  useEffect(() => { if (net.tables) void skyCounts(typesKey.split(",")).then(setSeenBy); }, [typesKey, net.tables, o.skySeen.length]);
  return (
    <>
      <p className="muted lead">Comets, flares and supernovae appear for three hours at a time somewhere in the galaxies you've opened. Fly there and scan the system to watch it, or watch straight away if you've charted it already. Some only turn up once in a long while.</p>
      <div className="op-strip">
        <div><small>Next sky in</small><b>{countdown(next)}</b></div>
        <div><small>Events watched</small><b>{seen}</b></div>
        <div><small>Kinds seen</small><b>{types} / {SKY.length}</b></div>
      </div>
      <div className="sky-grid">
        {evs.map((e) => {
          const d = SKY_BY_ID[e.type];
          const sys = getSystem(s.seed, e.g, e.s);
          const charted = !!s.scanned[`${e.g}-${e.s}`];
          const got = o.skySeen.includes(e.id);
          const r = skyReward(d);
          return (
            <div key={e.id} className={`sky-card r${d.rarity} ${got ? "got" : ""}`} style={{ ["--sc" as string]: d.color }}>
              <div className="sky-art"><Glyph name={d.glyph} size={44} color={d.color} /></div>
              <div className="sky-body">
                <small style={{ color: SKY_RARITY[d.rarity].color }}>{SKY_RARITY[d.rarity].name}{!o.sky[e.type] ? " · never seen" : ""}</small>
                <b>{d.name}</b>
                <span className="muted small">{sys?.name ?? "A system"} in {gals[e.g]?.name}</span>
                <span className="muted small">{d.blurb}</span>
                {seenBy[e.type] ? <small className="sky-online"><Glyph name="user" size={12} /> {seenBy[e.type]} captain{seenBy[e.type] > 1 ? "s" : ""} online caught one</small> : null}
                <small className="sky-rew">✦ {fmt(r.dust * (o.sky[e.type] ? 1 : 2))} · <Ico i={`ing:${d.mat}`} size={12} /> {r.mat} · {r.xp} XP{d.rarity >= 3 ? " · free pack" : ""}</small>
                {got ? <span className="op-tag">Watched</span>
                  : charted ? <button className="btn sm primary" onClick={() => observeSky(e.id)}>Watch it</button>
                    : s.unlocked.includes(e.g) ? <button className="btn sm primary" onClick={() => onGoto(e.g, e.s)}>Go there and scan</button> : <span className="muted small">Galaxy locked</span>}
              </div>
            </div>
          );
        })}
      </div>
      <h3 className="op-h">Sky log <small className="muted">{types} of {SKY.length} kinds</small></h3>
      <div className="sky-log">
        {SKY.map((d) => {
          const n = o.sky[d.id] ?? 0;
          return (
            <div key={d.id} className={`sky-log-i ${n ? "" : "un"}`} title={d.blurb}>
              <Glyph name={d.glyph} size={24} color={n ? d.color : "#3a4050"} />
              <b>{n ? d.name : "???"}</b>
              <small style={{ color: SKY_RARITY[d.rarity].color }}>{SKY_RARITY[d.rarity].name}</small>
              {n > 0 && <span className="sky-n">×{n}</span>}
            </div>
          );
        })}
      </div>
    </>
  );
}

// ---------------------------------------------------------------- rivals
function Rivals({ now }: { now: number }) {
  const s = useGame();
  const o = ensureOps(s);
  const st = rivalState(s, now);
  const top = Math.max(1, ...st.rows.map((r) => r.pts));
  const news = rivalNews(s.seed, rivalsFor(s.seed, REALM), dayKey());
  return (
    <>
      <p className="muted lead">Three other survey crews are charting this universe too. Every week is a race: you score 1 point per new system and 3 for every Epic or rarer find. Top places win Stardust and card packs when the week ends.</p>
      {o.rival.reward && (
        <div className="rival-prize">
          <Glyph name="trophy" size={34} color="#ffd36b" />
          <div className="grow"><b>Last week you came {["1st", "2nd", "3rd", "4th"][o.rival.reward.place]}</b><small className="muted">✦ {fmt(o.rival.reward.dust)}{o.rival.reward.packs ? " and a Collector pack" : ""}</small></div>
          <button className="btn primary" onClick={claimRivalPrize}>Claim</button>
        </div>
      )}
      <div className="op-strip">
        <div><small>Week ends in</small><b>{countdown(st.ends - now)}</b></div>
        <div><small>You're</small><b>{["1st", "2nd", "3rd", "4th"][st.place]}</b></div>
        <div><small>Your points</small><b>{o.rival.pts}</b></div>
        <div><small>Weeks won</small><b>{o.rival.wins}</b></div>
      </div>
      <div className="rival-table">
        {st.rows.map((r, i) => (
          <div key={r.name} className={`rival-row ${r.you ? "you" : ""}`}>
            <span className="rival-pl">{i + 1}</span>
            <span className="rival-dot" style={{ background: r.color }} />
            <div className="rival-n"><b>{r.you ? "You" : r.name}</b><small className="muted">{r.ship}</small></div>
            <div className="rival-bar"><i style={{ width: `${(r.pts / top) * 100}%`, background: r.you ? "var(--accent)" : r.color }} /></div>
            <b className="rival-pts">{r.pts}</b>
          </div>
        ))}
      </div>
      {o.rival.pts > 0 && <p className="muted small">This week: {o.rival.systems} new systems and {o.rival.epic} Epic-or-better finds.</p>}
      <RealLeague kind="week" title="Real captains this week" value={(p) => p.week_pts} unit="pts" />
      <div className="two-col" style={{ marginTop: 14 }}>
        <div className="card">
          <h4 style={{ marginTop: 0 }}>Prizes</h4>
          {RIVAL_PRIZES.map((p, i) => <div key={i} className="kv"><span>{["1st", "2nd", "3rd", "4th"][i]}</span><b>✦ {fmt(p.dust)}{p.packs ? " + Collector pack" : ""}</b></div>)}
        </div>
        <div className="card">
          <h4 style={{ marginTop: 0 }}>Comms chatter</h4>
          {news.map((n, i) => <div key={i} className="rival-news"><span className="rival-dot" style={{ background: n.r.color }} />{n.text}</div>)}
        </div>
      </div>
      {o.rival.history.length > 0 && (
        <>
          <h3 className="op-h">Past weeks</h3>
          <div className="row gap wrap">{o.rival.history.map(([w, p]) => <span key={w} className={`chip ${p === 0 ? "gold" : ""}`}>{w}: {["1st", "2nd", "3rd", "4th"][p]}</span>)}</div>
        </>
      )}
    </>
  );
}

// ---------------------------------------------------------------- wormhole
function Wormhole() {
  const s = useGame();
  const f = ensureFleet(s);
  const run = f.worm.run;
  const [flash, setFlash] = useState<{ ok: boolean; text: string } | null>(null);
  const nav = crewBonus(s, "navigator");
  const freeLeft = f.worm.freeDay !== dayKey();
  const wk = weekKey();
  const board = [...wormBoard(s.seed, wk, rankOf(s.xp).rank).map((b) => ({ ...b, you: false })), { name: "You", ship: s.name || "Your ship", color: "#ffffff", depth: f.worm.bestDepth, haul: f.worm.week === wk ? f.worm.weekBest : 0, you: true }].sort((a, b) => b.haul - a.haul);
  const jump = (k: number) => {
    const r = wormJump(k);
    if (!r) return;
    setFlash(r.ok ? { ok: true, text: r.cleared ? `Cleared! ✦ ${fmt(r.haul ?? 0)} banked` : "Through!" } : { ok: false, text: `Collapsed. Lost ✦ ${fmt(r.lostPot ?? 0)}` });
    setTimeout(() => setFlash(null), 1400);
  };
  return (
    <>
      <p className="muted lead">A push-your-luck dive. Each jump offers three gates: safer ones grow your haul a little, wild ones a lot. Cash out any time to keep it. If a gate collapses you lose the whole haul. Reach depth {WORM_MAX} and it doubles, plus a relic.</p>
      {flash && <div className={`worm-flash ${flash.ok ? "ok" : "bad"}`}>{flash.text}</div>}
      {run ? (
        <div className="worm-run">
          <div className="worm-depth">
            {Array.from({ length: WORM_MAX }, (_, i) => <span key={i} className={i < run.depth ? "on" : i === run.depth ? "next" : ""} />)}
          </div>
          <div className="op-strip">
            <div><small>Depth</small><b>{run.depth} / {WORM_MAX}</b></div>
            <div><small>Haul</small><b>✦ {fmt(run.pot)}</b></div>
            {Object.keys(run.mats).length > 0 && <div><small>Loot</small><b>{matsTxt(run.mats)}</b></div>}
            {nav > 0 && <div><small>Navigator</small><b>-{Math.round(nav * 100)}% risk</b></div>}
          </div>
          <div className="worm-gates">
            {run.gates.map((g, k) => (
              <button key={k} className={`worm-gate k${k}`} onClick={() => jump(k)} style={{ ["--gc" as string]: GATE_KINDS[k].color }}>
                <div className="worm-ring"><span /><span /><span /></div>
                <b>{GATE_KINDS[k].name}</b>
                <div className="worm-odds"><span>{Math.round((1 - g.risk) * 100)}% safe</span><span>×{g.mult}</span></div>
                <small className="muted">Haul becomes ✦ {fmt(Math.round(run.pot * g.mult + 20 * (run.depth + 1)))}</small>
                {g.loot && <small className="worm-loot"><Ico i={`ing:${g.loot}`} size={14} /> {ING_BY_ID[g.loot].name}</small>}
              </button>
            ))}
          </div>
          <div className="row gap center" style={{ marginTop: 14 }}>
            <button className="btn big primary" onClick={wormCashOut}>Cash out ✦ {fmt(run.pot)}</button>
          </div>
          <div className="worm-log">{run.log.slice(0, 6).map((l, i) => <div key={i}>{l}</div>)}</div>
        </div>
      ) : (
        <div className="worm-start">
          <div className="worm-portal"><span /><span /><span /><span /></div>
          <div className="row gap wrap center">
            <button className="btn big primary" disabled={!freeLeft} onClick={() => startWormRun(true)}>{freeLeft ? "Free dive today" : "Free dive used today"}</button>
            <button className="btn big" disabled={s.stardust < WORM_COST} onClick={() => startWormRun(false)}>Dive · ✦ {WORM_COST}</button>
          </div>
        </div>
      )}
      <RealLeague kind="worm" title="Real captains: best wormhole haul this week" value={(p) => p.worm_haul} unit="✦" />
      <div className="op-strip" style={{ marginTop: 14 }}>
        <div><small>Deepest</small><b>{f.worm.bestDepth}</b></div>
        <div><small>Best haul</small><b>✦ {fmt(f.worm.bestHaul)}</b></div>
        <div><small>Runs</small><b>{f.worm.runs}</b></div>
        <div><small>Banked</small><b>✦ {fmt(f.worm.banked)}</b></div>
        <div><small>Relics</small><b>{f.worm.relics}</b></div>
      </div>
      <div className="two-col" style={{ marginTop: 14 }}>
        <div className="card">
          <h4 style={{ marginTop: 0 }}>This week's leaderboard <small className="muted">AI crews</small></h4>
          {board.map((b, i) => (
            <div key={b.name + i} className={`rival-row sm ${b.you ? "you" : ""}`}>
              <span className="rival-pl">{i + 1}</span>
              <span className="rival-dot" style={{ background: b.color }} />
              <div className="rival-n"><b>{b.you ? "You" : b.name}</b><small className="muted">depth {b.depth}</small></div>
              <b className="rival-pts">✦ {fmt(b.haul)}</b>
            </div>
          ))}
        </div>
        <div className="card">
          <h4 style={{ marginTop: 0 }}>Your last runs</h4>
          {!f.worm.history.length && <p className="muted small">No runs yet.</p>}
          {f.worm.history.slice(0, 8).map((h, i) => (
            <div key={i} className="kv"><span>{new Date(h.at).toLocaleDateString(undefined, { day: "numeric", month: "short" })} · depth {h.depth}</span><b className={h.lost ? "lost" : ""}>{h.lost ? `lost ✦ ${fmt(h.dust)}` : `✦ ${fmt(h.dust)}`}</b></div>
          ))}
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------- card packs
function Cards() {
  const s = useGame();
  const o = ensureOps(s);
  const pool = cardPool(s);
  const [reveal, setReveal] = useState<PackCard[] | null>(null);
  const [flipped, setFlipped] = useState(0);
  const [filter, setFilter] = useState<number>(-1);
  const [tier, setTier] = useState<number>(-1);
  const [page, setPage] = useState(0);
  const owned = cardsOwned(o);
  const byFin = FINISHES.map((_, i) => Object.values(o.cards).filter((m) => m & (1 << i)).length);
  const have = [...new Set([...pool, ...Object.keys(o.cards)])].filter((cid) => (o.cards[cid] ?? 0) > 0 && CODEX_BY_ID[cid]);
  const tierCounts = TIERS.map((_, i) => have.filter((cid) => CODEX_BY_ID[cid].tier === i).length);
  const list = have.filter((cid) => (filter < 0 || (o.cards[cid] ?? 0) & (1 << filter)) && (tier < 0 || CODEX_BY_ID[cid].tier === tier))
    .sort((a, b) => (CODEX_BY_ID[b].tier - CODEX_BY_ID[a].tier) || popcount(o.cards[b] ?? 0) - popcount(o.cards[a] ?? 0));
  const PER = 24;
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const open = (k: 0 | 1, free: boolean) => {
    const r = openPack(k, free);
    if (r) { setReveal(r); setFlipped(0); }
  };
  const full = pool.filter((cid) => popcount(o.cards[cid] ?? 0) === FINISHES.length).length;
  return (
    <>
      <XHero eyebrow="Your planet cards" title={owned ? `${fmt(owned)} cards in the binder` : "Empty binder"} unit="cards" value={owned} of={pool.length * FINISHES.length}
        blurb={<>Packs hold 5 cards drawn from planets you own. Each comes in a finish: plain, foil, holo, full art or gold art. Collect every finish of every world.</>}
        stats={[{ v: `${have.length} / ${pool.length}`, l: "Worlds with a card" }, { v: full, l: "All 5 finishes" }, { v: byFin[3] + byFin[4], l: "Full and gold art" }, { v: o.opened, l: "Packs opened" }]} />
      <div className="pack-row">
        {PACKS.map((p) => (
          <div key={p.id} className={`pack p${p.id}`}>
            <div className="pack-art"><Glyph name="cards" size={40} /><span>{p.name}</span></div>
            <small className="muted">{p.blurb}</small>
            <div className="pack-odds">{FINISHES.map((f, i) => p.w[i] ? <span key={f.id} style={{ color: f.color }}>{f.name} {p.w[i]}%</span> : null)}</div>
            <div className="row gap wrap">
              {o.packs[p.id] > 0 && <button className="btn primary" onClick={() => open(p.id as 0 | 1, true)}>Open free ({o.packs[p.id]})</button>}
              <button className={`btn ${o.packs[p.id] ? "" : "primary"}`} disabled={s.stardust < p.cost || pool.length < 3} onClick={() => open(p.id as 0 | 1, false)}>Buy · ✦ {fmt(p.cost)}</button>
            </div>
          </div>
        ))}
      </div>
      <RarityPills counts={tierCounts} value={tier} onChange={(v) => { setTier(v); setPage(0); }} />
      <div className="tabs-scroll" style={{ margin: "0 0 14px" }}>
        <Seg value={String(filter)} onChange={(v) => { setFilter(Number(v)); setPage(0); }} options={[{ id: "-1", label: "All finishes" }, ...FINISHES.map((f, i) => ({ id: String(i), label: <>{f.name} <small className="muted">{byFin[i]}</small></> }))]} />
      </div>
      {!list.length ? <div className="empty-coll"><XCardGhost /><b>No cards here yet</b><span className="muted">Open a pack to start the binder.</span></div> : (
        <div className="xcard-grid">
          {list.slice(page * PER, page * PER + PER).map((cid) => {
            const m = o.cards[cid] ?? 0;
            const best = filter >= 0 ? filter : 31 - Math.clz32(m);
            return <XCard key={cid} cid={cid} finish={best} owned={m} />;
          })}
        </div>
      )}
      {pages > 1 && (
        <div className="row gap center" style={{ marginTop: 12 }}>
          <button className="btn sm" disabled={page === 0} onClick={() => setPage(page - 1)}>‹ Page</button>
          <span className="muted small">Page {page + 1} of {pages}</span>
          <button className="btn sm" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Page ›</button>
        </div>
      )}
      {reveal && (
        <Modal onClose={() => setReveal(null)} title="Pack opened" wide>
          <div className="reveal-row">
            {reveal.map((c, i) => (
              <div key={i} className={`flip ${i < flipped ? "up" : ""}`} onClick={() => setFlipped(Math.max(flipped, i + 1))}>
                <div className="flip-in">
                  <div className="flip-back"><Glyph name="cards" size={34} /></div>
                  <div className="flip-front">
                    <XCard cid={c.cid} finish={c.finish} owned={o.cards[c.cid] ?? 0} isNew={c.isNew} size={80} />
                    <small className={c.isNew ? "new-tag" : "muted"}>{c.isNew ? "New!" : `Double · +✦ ${c.dupe}`}</small>
                    {c.frame && <small className="frame-chip has" style={{ ["--fr" as string]: FRAME_BY_ID[c.frame]?.css }}><i />Frame: {FRAME_BY_ID[c.frame]?.name}</small>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="row gap center" style={{ marginTop: 14 }}>
            {flipped < reveal.length ? <button className="btn primary" onClick={() => setFlipped(reveal.length)}>Flip all</button> : <button className="btn primary" onClick={() => setReveal(null)}>Done</button>}
          </div>
        </Modal>
      )}
    </>
  );
}

function RealLeague({ kind, title, value, unit }: { kind: "week" | "worm"; title: string; value: (p: Player) => number; unit: string }) {
  const { rows, net } = useBoard(kind);
  if (!net.user) return <div className="net-hint"><Glyph name="globe" size={18} /> Sign in on the Online page to race real captains here too.</div>;
  if (net.tables === false) return null;
  return (
    <div className="card" style={{ marginTop: 14 }}>
      <h4 style={{ marginTop: 0 }}>{title}</h4>
      {!rows ? <p className="muted small">Loading…</p> : !rows.length ? <p className="muted small">Nobody has scored yet this week.</p> : rows.slice(0, 10).map((p, i) => (
        <div key={p.user_id} className={`rival-row sm ${p.user_id === net.user?.id ? "you" : ""}`}>
          <span className="rival-pl">{i + 1}</span>
          <span className="rival-dot" style={{ background: "var(--cyan)" }} />
          <div className="rival-n"><b>{p.user_id === net.user?.id ? `${p.name} (you)` : p.name}</b><small className="muted">rank {p.rank}</small></div>
          <b className="rival-pts">{unit === "✦" ? `✦ ${fmt(value(p))}` : `${fmt(value(p))} ${unit}`}</b>
        </div>
      ))}
    </div>
  );
}
