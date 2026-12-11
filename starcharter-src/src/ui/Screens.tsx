import { TechTree } from "./TechTree";
import { useEffect, useMemo, useRef, useState } from "react";
import { Ico, Glyph } from "./icons";
import { CODEX, CODEX_BY_ID, TIERS } from "../gen/catalog";
import { DAILY, EXPEDITIONS, ITEM_BY_ID, RANK_UNLOCKS, SETS, expeditionSlots, rankOf, rankReward, setProgress, xpStep, MAX_RANK } from "../game/defs";
import { claimExpedition, claimSet, dailyState, recallExpedition, startExpedition } from "../game/features";
import { getGalaxies, getSystem } from "../gen/universe";
import { ACHIEVEMENTS, UPGRADES } from "../game/economy";
import {
  CATEGORY_LEADS, achContext, buyUpgrade, categoryLead, claimContract, codexHunt, ensureContracts, huntCost, store, tradeUp,
  updateSettings, upgradeCost, useGame,
} from "../game/store";
import {
  SLOTS, applyImport, deleteSlot, downloadSave, exportText, listBackups, newGameInSlot, parseImport, restoreBackup, saveNow,
  slotSummaries, switchSlot, type Backup, type ImportPreview, type SlotSummary,
} from "../game/persist";
import { resetTours } from "./Tour";
import { Crew, Customise } from "./Fleet";
import { Empty, Modal, Progress, RankRing, Seg, TierBadge, ago, countdown, dateTime, dur, fmt, useNow } from "./common";

// ---------- Shipyard ----------
export function Shipyard({ initial, onGoto }: { initial?: string; onGoto: (g: number, s: number) => void }) {
  const s = useGame();
  const [tab, setTab] = useState<"tech" | "upgrades" | "expeditions" | "crew" | "look">((["tech", "upgrades", "expeditions", "crew", "look"].includes(initial ?? "") ? initial : "tech") as "tech");
  void onGoto;
  return (
    <div className={`page ${tab === "tech" ? "fit" : ""}`}>
      <div className="page-head">
        <div>
          <div className="eyebrow">Your survey ship</div>
          <h1>Ship</h1>
        </div>
      </div>
      <div className="tabs-scroll" style={{ marginBottom: 14 }}>
        <Seg value={tab} onChange={setTab} options={[{ id: "tech", label: "Tech tree" }, { id: "upgrades", label: "Ship parts" }, { id: "expeditions", label: `Expeditions${s.expeditions.some((e) => e.end <= Date.now()) ? " •" : ""}` }, { id: "crew", label: <>Crew <small className="muted">{s.fleet?.crew.length ?? 0}</small></> }, { id: "look", label: "Customise" }]} />
      </div>
      {tab === "tech" && <TechTree />}
      {tab === "upgrades" && <Upgrades />}
      {tab === "expeditions" && <Expeditions />}
      {tab === "crew" && <Crew />}
      {tab === "look" && <Customise />}
    </div>
  );
}

function Upgrades() {
  const s = useGame();
  return (
    <>
      <p className="muted lead">Spend Stardust on your survey ship. Better scanners pick up fainter, rarer worlds, so it's worth rescanning old systems after an upgrade. <span className="dust-inline">✦ {fmt(s.stardust)}</span></p>
      <div className="up-grid">
        {UPGRADES.map((u) => {
          const lvl = s.up[u.id] ?? 0;
          const cost = upgradeCost(u.id, lvl);
          const max = cost === null;
          const can = !max && s.stardust >= cost!;
          return (
            <div key={u.id} className={`up-card ${max ? "max" : ""} ${can ? "can" : ""}`}>
              <div className="up-top">
                <span className="up-icon"><Ico i={u.icon} size={30} /></span>
                <div>
                  <div className="up-name">{u.name}</div>
                  <div className="up-lvl">Level {lvl} / {u.costs.length}</div>
                </div>
              </div>
              <div className="pips">{u.costs.map((_, i) => <span key={i} className={i < lvl ? "on" : ""} />)}</div>
              <p className="muted small">{u.blurb}</p>
              <div className="up-now"><span className="muted small">Now</span> {u.levelText(lvl)}</div>
              {!max && <div className="up-next"><span className="muted small">Next</span> {u.levelText(lvl + 1)}</div>}
              {max ? (
                <div className="maxed">Fully upgraded</div>
              ) : (
                <>
                  {!can && <Progress value={s.stardust} max={cost!} />}
                  <button className="btn block" disabled={!can} onClick={() => buyUpgrade(u.id)}>
                    Upgrade · ✦ {fmt(cost!)}
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

function Expeditions() {
  const s = useGame();
  const now = useNow(1000);
  const rank = rankOf(s.xp).rank;
  const slots = expeditionSlots(rank);
  const gals = getGalaxies(s.seed);
  const [g, setG] = useState(s.galaxy);
  const [dur, setDur] = useState(1);
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <>
      <p className="muted lead">Send a scout crew to sweep a galaxy while you do other things, even with the game closed. They bring back planets to reveal, with the same variant luck you have now. Slots: {slots}/3 (more at Charter Rank 12 and 25).</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      {slots === 0 ? (
        <Empty icon="g:compass:#5ec8ff" title="Expeditions open at Charter Rank 3" body={`You're rank ${rank}. Scan, find new entries and claim contracts to earn XP.`} />
      ) : (
        <>
          <div className="exp-list">
            {s.expeditions.map((e) => {
              const done = e.end <= now;
              const frac = Math.min(1, (now - e.start) / (e.end - e.start));
              return (
                <div key={e.id} className={`exp ${done ? "done" : ""}`}>
                  <div className="exp-ship"><Glyph name="ship" size={30} /></div>
                  <div className="grow">
                    <div className="exp-t">{EXPEDITIONS[e.dur].name} · {gals[e.g].name}</div>
                    <Progress value={frac} max={1} />
                    <div className="muted small">{done ? `Back with about ${EXPEDITIONS[e.dur].finds} planets` : `Returns in ${countdown(e.end - now)}`}</div>
                  </div>
                  {done ? (
                    <button className="btn primary" disabled={!!s.pending} onClick={() => claimExpedition(e.id)}>Reveal finds</button>
                  ) : (
                    <button className="btn ghost sm" onClick={() => recallExpedition(e.id)}>Recall</button>
                  )}
                </div>
              );
            })}
            {Array.from({ length: Math.max(0, slots - s.expeditions.length) }).map((_, i) => <div key={i} className="exp empty">Empty slot</div>)}
          </div>
          {s.pending && s.pending.mode === 4 && <div className="banner">Your expedition's finds are waiting on the Map.</div>}
          {s.expeditions.length < slots && (
            <section className="card">
              <h3>Launch an expedition</h3>
              <div className="label">Galaxy</div>
              <div className="chip-pick">
                {s.unlocked.map((gi) => <button key={gi} className={`pick ${g === gi ? "on" : ""}`} onClick={() => setG(gi)}>{gals[gi].name}<small>Tier {gals[gi].tier}</small></button>)}
              </div>
              <div className="label">Length</div>
              <div className="chip-pick">
                {EXPEDITIONS.map((x, i) => <button key={i} className={`pick ${dur === i ? "on" : ""}`} onClick={() => setDur(i)}>{x.label}<small>~{x.finds} planets</small></button>)}
              </div>
              <button className="btn primary big" onClick={() => setMsg(startExpedition(g, dur))}>Launch · {EXPEDITIONS[dur].name}</button>
            </section>
          )}
        </>
      )}
    </>
  );
}

// ---------- Exchange ----------
export function Exchange({ huntFor, onGoto }: { huntFor: string | null; onGoto: (g: number, s: number) => void }) {
  const [q, setQ] = useState("");
  const s = useGame();
  const [msg, setMsg] = useState<string | null>(null);
  const [hunt, setHunt] = useState<string>(huntFor ?? "");
  useEffect(() => {
    if (huntFor) setHunt(huntFor);
  }, [huntFor]);
  const gals = getGalaxies(s.seed);
  const huntable = CODEX.filter((e) => e.chapter !== "stars" && (e.chapter === "planets" || e.chapter === "colossal" || s.found[e.id]));
  const matches = q.trim().length >= 2 ? huntable.filter((e) => e.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 40) : [];
  const run = (fn: () => string | null) => setMsg(fn());
  return (
    <div>
      <p className="muted lead">Recycled copies sometimes leave a fragment of their rarity (rarer ones more often). Trade fragments and Stardust for leads: marked systems that hold what you're after.</p>
      {msg && <div className="banner warn" onClick={() => setMsg(null)}>{msg}</div>}
      <section className="card">
        <h3>Trade-up</h3>
        <p className="muted small">Five fragments of one rarity become a Signal Lead to a system guaranteed to hold a planet one rarity higher.</p>
        <div className="frag-row">
          {TIERS.slice(0, 5).map((t) => (
            <div key={t.id} className="frag" style={{ ["--c" as string]: t.color }}>
              <div className="frag-n">{s.fragments[t.id]}</div>
              <div className="frag-l">{t.name}</div>
              <Progress value={Math.min(5, s.fragments[t.id])} max={5} color={t.color} />
              <button className="btn sm" disabled={s.fragments[t.id] < 5} onClick={() => run(() => tradeUp(t.id))}>5 → {TIERS[t.id + 1].name}</button>
            </div>
          ))}
        </div>
        <div className="muted small">Mythic fragments: {s.fragments[5]} (kept as trophies)</div>
      </section>
      <section className="card">
        <h3>Codex hunt</h3>
        <p className="muted small">Pay Stardust to locate the nearest system holding a specific entry your current gear can detect.</p>
        <div className="row gap wrap">
          <div className="grow hunt-pick">
            <input className="input" placeholder={hunt ? CODEX_BY_ID[hunt].name : "Search the Codex, e.g. “luminous ocean”"} value={q} onChange={(e) => setQ(e.target.value)} />
            {matches.length > 0 && (
              <div className="search-res">
                {matches.map((e) => <button key={e.id} onClick={() => { setHunt(e.id); setQ(""); }}>{s.found[e.id] ? "✓ " : ""}{e.name} <span className="muted small">· {TIERS[e.tier].name}</span></button>)}
              </div>
            )}
          </div>
          {hunt && <span className="pill">{CODEX_BY_ID[hunt].name}</span>}
          <button className="btn primary" disabled={!hunt || s.stardust < Math.round(huntCost(hunt))} onClick={() => run(() => codexHunt(hunt))}>
            Locate · ✦ {hunt ? fmt(huntCost(hunt)) : "—"}
          </button>
        </div>
      </section>
      <section className="card">
        <h3>Prototype modules</h3>
        <p className="muted small">One-use scanner modules built from fragments. Each points you to a world of its kind, preferring ones you haven't mastered.</p>
        <div className="mod-grid">
          {CATEGORY_LEADS.map((c) => {
            const can = c.cost.every((n, t) => s.fragments[t] >= n);
            return (
              <div key={c.id} className="mod">
                <div className="mod-name">{c.name}</div>
                <div className="muted small">{c.desc}</div>
                <div className="mod-cost">{c.cost.map((n, t) => (n ? <span key={t} style={{ color: TIERS[t].color }}>{n} {TIERS[t].name}</span> : null))}</div>
                <button className="btn sm" disabled={!can} onClick={() => run(() => categoryLead(c.id))}>Build</button>
              </div>
            );
          })}
        </div>
      </section>
      <section className="card">
        <h3>Active leads</h3>
        {s.leads.length === 0 ? <div className="muted small">No leads yet.</div> : (
          <div className="lead-list">
            {s.leads.map((l) => {
              const sys = getSystem(s.seed, l.g, l.s)!;
              return (
                <button key={`${l.g}-${l.s}`} className="lead-item" onClick={() => onGoto(l.g, l.s)}>
                  <span className="lead-dot" />
                  <span><b>{sys.name}</b> <span className="muted small">· {gals[l.g].name}</span></span>
                  <span className="muted small">{l.label}</span>
                  <span className="go">Go →</span>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

// ---------- Goals: daily, rank, contracts, sets, achievements ----------
type GoalTab = "rank" | "contracts" | "sets" | "achievements";
export function Goals({ initial, onDaily }: { initial?: string; onDaily: () => void }) {
  const s = useGame();
  const [tab, setTab] = useState<GoalTab>((initial as GoalTab) ?? "contracts");
  useEffect(() => {
    if (ensureContracts(s)) store.emit();
  }, []);
  const got = ACHIEVEMENTS.filter((a) => s.ach[a.id]).length;
  const setsDone = SETS.filter((x) => s.sets[x.id]).length;
  const daily = dailyState(s);
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Things to aim for</div>
          <h1>Goals</h1>
        </div>
        <Seg value={tab} onChange={setTab} options={[{ id: "contracts", label: "Contracts" }, { id: "rank", label: "Rank" }, { id: "sets", label: `Sets ${setsDone}/${SETS.length}` }, { id: "achievements", label: `Achievements ${got}/${ACHIEVEMENTS.length}` }]} />
      </div>
      <button className={`daily-banner ${daily.claimable ? "ready" : ""}`} onClick={onDaily}>
        <span className="db-i"><Glyph name="gift" size={26} /></span>
        <span className="grow">
          <b>{daily.claimable ? `Day ${daily.idx + 1} reward is ready` : "Daily reward claimed"}</b>
          <small className="muted">{daily.claimable ? DAILY[daily.idx].label : `Streak ${s.daily.streak} day${s.daily.streak === 1 ? "" : "s"}. Come back tomorrow for ${DAILY[s.daily.streak % 7].label}.`}</small>
        </span>
        <span className="btn sm">{daily.claimable ? "Claim" : "View"}</span>
      </button>
      {tab === "contracts" && <Contracts />}
      {tab === "rank" && <RankTrack />}
      {tab === "sets" && <Sets />}
      {tab === "achievements" && <Achievements />}
    </div>
  );
}

function Contracts() {
  const s = useGame();
  const items = [...s.contracts.items, ...(s.contracts.bounty ? [s.contracts.bounty] : [])];
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return (
    <>
      <p className="muted lead">Three new contracts every day and a bounty every week. Each one also pays Charter XP. New contracts in {dur(tomorrow.getTime() - now.getTime())}.</p>
      <div className="contract-list">
        {items.map((c) => (
          <div key={c.id} className={`contract ${c.done ? "done" : ""} ${c.claimed ? "claimed" : ""} ${c.id.startsWith("bounty") ? "bounty" : ""}`}>
            <div className="ct-main">
              {c.id.startsWith("bounty") && <div className="eyebrow">Weekly bounty</div>}
              <div className="ct-text">{c.text}</div>
              <Progress value={c.progress} max={c.target} />
              <div className="muted small">{c.progress}/{c.target}</div>
            </div>
            <div className="ct-side">
              <div className="ct-reward">✦ {fmt(c.reward)}</div>
              {c.claimed ? <span className="muted small">Claimed</span> : <button className="btn primary sm" disabled={!c.done} onClick={() => claimContract(c.id)}>Claim</button>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function RankTrack() {
  const s = useGame();
  const r = rankOf(s.xp);
  const from = Math.max(1, r.rank - 2);
  const list = Array.from({ length: Math.min(MAX_RANK - from + 1, 14) }, (_, i) => from + i);
  return (
    <>
      <div className="rank-hero card">
        <RankRing rank={r.rank} frac={r.need ? r.into / r.need : 1} size={84} />
        <div className="grow">
          <div className="eyebrow">Charter Rank</div>
          <h2>Rank {r.rank}{r.rank >= MAX_RANK ? " (max)" : ""}</h2>
          {r.need > 0 && <><Progress value={r.into} max={r.need} /><div className="muted small">{fmt(r.into)} / {fmt(r.need)} XP to rank {r.rank + 1} · {fmt(s.xp)} XP in total</div></>}
          <div className="muted small">Every rank adds +1% variant luck and pays Stardust. Ranks 5, 10, 15… give caches.</div>
        </div>
      </div>
      <div className="rank-list">
        {list.map((n) => {
          const rw = rankReward(n);
          const reached = n <= r.rank;
          return (
            <div key={n} className={`rank-row ${reached ? "done" : ""} ${n === r.rank + 1 ? "next" : ""}`}>
              <span className="rr-n">{n}</span>
              <span className="grow">
                <b>✦ {fmt(rw.dust)}</b>
                {Object.entries(rw.items).map(([k, c]) => <span key={k} className="rr-item"><Ico i={ITEM_BY_ID[k].icon} size={14} /> {c > 1 ? `${c}× ` : ""}{ITEM_BY_ID[k].name}</span>)}
                {rw.unlock && <span className="rr-unlock">Unlocks {rw.unlock}</span>}
              </span>
              <span className="muted small">{n > 1 ? `${fmt(xpStep(n - 1))} XP` : "Start"}</span>
            </div>
          );
        })}
      </div>
      <section className="card">
        <h3>Unlocks</h3>
        <div className="unlock-list">
          {RANK_UNLOCKS.map((u) => <div key={u.rank} className={`unl ${r.rank >= u.rank ? "ok" : ""}`}><b>Rank {u.rank}</b> {u.text}</div>)}
        </div>
      </section>
    </>
  );
}

function Sets() {
  const s = useGame();
  const [filter, setFilter] = useState<"themed" | "forms">("themed");
  const list = SETS.filter((x) => (filter === "forms") === x.id.startsWith("sub."));
  const sorted = [...list].sort((a, b) => {
    const pa = setProgress(s, a) / a.need, pb = setProgress(s, b) / b.need;
    const ca = !s.sets[a.id] && pa >= 1 ? 1 : 0, cb = !s.sets[b.id] && pb >= 1 ? 1 : 0;
    return cb - ca || Number(!!s.sets[a.id]) - Number(!!s.sets[b.id]) || pb - pa;
  });
  return (
    <>
      <div className="row between wrap gap">
        <p className="muted lead" style={{ margin: 0 }}>Collection sets pay out once when you fill them. Themed sets cross the whole Codex; form sets ask for all thirteen forms of one kind of planet.</p>
        <Seg value={filter} onChange={setFilter} options={[{ id: "themed", label: "Themed" }, { id: "forms", label: "Planet forms" }]} />
      </div>
      <div className="set-grid">
        {sorted.map((x) => {
          const n = setProgress(s, x);
          const ready = n >= x.need && !s.sets[x.id];
          return (
            <div key={x.id} className={`set-card ${s.sets[x.id] ? "done" : ""} ${ready ? "ready" : ""}`}>
              <div className="set-i"><Ico i={x.icon} size={28} /></div>
              <div className="grow">
                <div className="set-n">{x.name}</div>
                <div className="muted small">{x.blurb}</div>
                <Progress value={n} max={x.need} />
                <div className="row between small"><span className="muted">{Math.min(n, x.need)}/{x.need}</span><span className="muted">✦ {fmt(x.reward.dust)}{x.reward.items ? " + " + Object.entries(x.reward.items).map(([k, c]) => `${c > 1 ? c + "× " : ""}${ITEM_BY_ID[k].name}`).join(" ") : ""}</span></div>
              </div>
              {ready && <button className="btn primary sm" onClick={() => claimSet(x.id)}>Claim</button>}
              {s.sets[x.id] && <span className="set-check">✓</span>}
            </div>
          );
        })}
      </div>
    </>
  );
}

function Achievements() {
  const s = useGame();
  const ctx = useMemo(() => achContext(s), [s.updated]);
  return (
    <div className="ach-grid">
      {[...ACHIEVEMENTS].sort((a, b) => Number(!!s.ach[b.id]) - Number(!!s.ach[a.id])).map((a) => {
        const done = !!s.ach[a.id];
        const pr = a.progress?.(ctx);
        return (
          <div key={a.id} className={`ach ${done ? "done" : ""}`}>
            <div className="ach-i"><Ico i={a.icon} size={26} /></div>
            <div className="ach-b">
              <div className="ach-n">{a.name}</div>
              <div className="muted small">{a.desc}</div>
              {done ? <div className="small accent">Earned {dateTime(s.ach[a.id])}</div> : pr && <><Progress value={pr[0]} max={pr[1]} /><div className="muted small">{fmt(pr[0])}/{fmt(pr[1])}</div></>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- Settings & saves ----------
export function Settings() {
  const s = useGame();
  const [slots, setSlots] = useState<SlotSummary[]>([]);
  const [backups, setBackups] = useState<Backup[]>([]);
  const [code, setCode] = useState("");
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<null | { text: string; go: () => void }>(null);
  const [newName, setNewName] = useState("");
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const refresh = async () => {
    await saveNow();
    setSlots(await slotSummaries());
    setBackups(await listBackups(s.slot));
  };
  useEffect(() => {
    void refresh();
  }, [s.slot]);
  const tryParse = (text: string) => {
    try {
      setPreview(parseImport(text));
      setErr(null);
    } catch (e) {
      setPreview(null);
      setErr((e as Error).message);
    }
  };
  return (
    <div className="page">
      <div className="page-head"><h1>Settings</h1></div>
      <section className="card">
        <h3>Gameplay</h3>
        <Toggle label="Scan style" desc="The signal-lock minigame gives better grades. Quick scan is one tap." value={s.settings.scanMode === "minigame"} on="Minigame" off="Quick" onChange={(v) => updateSettings({ scanMode: v ? "minigame" : "quick" })} />
        <Toggle label="Auto-catalogue" desc="Catalogue scan results automatically once they've been revealed." value={s.settings.autoKeep} onChange={(v) => updateSettings({ autoKeep: v })} />
        <div className="setting">
          <div><div className="set-l">Normal copies to keep</div><div className="muted small">Extra Normal copies of an entry are recycled into Stardust automatically. Five are needed to forge a Silver. Silver, Gold, Rainbow and Shiny copies are never recycled automatically.</div></div>
          <Seg value={String(s.settings.keepCopies)} onChange={(v) => updateSettings({ keepCopies: Number(v) })} options={[{ id: "0", label: "0" }, { id: "5", label: "5" }, { id: "6", label: "6" }, { id: "10", label: "10" }, { id: "25", label: "25" }, { id: "-1", label: "All" }]} />
        </div>
        <Toggle label="Orbit lines" desc="Show orbits in system view." value={s.settings.showOrbits} onChange={(v) => updateSettings({ showOrbits: v })} />
        <Toggle label="Sound effects" desc="Synthesised interface sounds for locks, reveals, caches and rank-ups." value={s.settings.sound} onChange={(v) => updateSettings({ sound: v })} />
        {s.settings.sound && (
          <div className="setting">
            <div><div className="set-l">Volume</div></div>
            <input type="range" min={0} max={1} step={0.05} value={s.settings.volume} onChange={(e) => updateSettings({ volume: Number(e.target.value) })} />
          </div>
        )}
        <Toggle label="Reduced motion" desc="Calmer camera moves and reveals." value={s.settings.reducedMotion} onChange={(v) => updateSettings({ reducedMotion: v })} />
        <div className="setting">
          <div><div className="set-l">Graphics quality</div><div className="muted small">Auto picks Low on weaker phones.</div></div>
          <Seg value={s.settings.quality} onChange={(v) => updateSettings({ quality: v })} options={[{ id: "auto", label: "Auto" }, { id: "high", label: "High" }, { id: "low", label: "Low" }]} />
        </div>
      </section>

      <section className="card">
        <h3>Save slots</h3>
        <p className="muted small">Each slot is its own universe. Your game saves automatically after every action{store.savedAt ? ` (last saved ${ago(store.savedAt)})` : ""}.</p>
        <div className="slots">
          {slots.map((sl) => (
            <div key={sl.slot} className={`slot ${sl.slot === s.slot ? "active" : ""}`}>
              <div className="slot-n">Slot {sl.slot + 1}{sl.slot === s.slot && <span className="pill sm">Playing</span>}</div>
              {sl.exists ? (
                <>
                  <div className="slot-name">{sl.name}</div>
                  <div className="muted small">{sl.codex} entries · {fmt(sl.systems ?? 0)} systems · {sl.galaxies} galax{sl.galaxies === 1 ? "y" : "ies"} · {dur(sl.playMs ?? 0)}</div>
                  <div className="muted small">Saved {sl.updated ? ago(sl.updated) : ""}</div>
                  <div className="row gap wrap">
                    {sl.slot !== s.slot && <button className="btn sm primary" onClick={async () => { await switchSlot(sl.slot); await refresh(); }}>Play</button>}
                    <button className="btn sm danger" onClick={() => setConfirm({ text: `Start over in slot ${sl.slot + 1}? A backup is kept first.`, go: async () => { await newGameInSlot(sl.slot, sl.name ?? "Survey Ship"); await refresh(); } })}>New universe</button>
                    {sl.slot !== s.slot && <button className="btn sm ghost" onClick={() => setConfirm({ text: `Delete slot ${sl.slot + 1}? A backup is kept.`, go: async () => { await deleteSlot(sl.slot); await refresh(); } })}>Delete</button>}
                  </div>
                </>
              ) : (
                <>
                  <div className="muted small">Empty</div>
                  <div className="row gap">
                    <input className="input sm" placeholder="Ship name" value={newName} maxLength={24} onChange={(e) => setNewName(e.target.value)} />
                    <button className="btn sm primary" onClick={async () => { await newGameInSlot(sl.slot, newName.trim() || "Survey Ship"); setNewName(""); await refresh(); }}>Start</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="setting">
          <div><div className="set-l">Ship name</div></div>
          <input className="input sm" value={s.name} maxLength={24} onChange={(e) => { s.name = e.target.value; store.emit(); }} />
        </div>
      </section>

      <section className="card">
        <h3>Backups</h3>
        <p className="muted small">A snapshot is kept at the start of each play session and before any import, restore or reset. The last 5 are kept for this slot.</p>
        {backups.length === 0 ? <div className="muted small">No backups yet. One is made next time you open the game.</div> : (
          <div className="backup-list">
            {backups.map((b, i) => (
              <div key={i} className="backup">
                <div><b>{dateTime(b.at)}</b> <span className="muted small">· {b.reason}</span></div>
                <div className="muted small">{b.codex} entries · {fmt(b.systems)} systems</div>
                <button className="btn sm" onClick={() => setConfirm({ text: `Restore the backup from ${dateTime(b.at)}? Your current save is backed up first.`, go: async () => { await restoreBackup(b); await refresh(); } })}>Restore</button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <h3>Export and import</h3>
        <div className="row gap wrap">
          <button className="btn primary" onClick={downloadSave}>Download save file</button>
          <button className="btn" onClick={async () => { await navigator.clipboard.writeText(exportText()); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Copied ✓" : "Copy save code"}</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>Import file…</button>
          <input ref={fileRef} type="file" accept=".starcharter,.json,application/json" hidden onChange={async (e) => { const f = e.target.files?.[0]; if (f) tryParse(await f.text()); e.target.value = ""; }} />
        </div>
        <textarea className="input mono" rows={3} placeholder="…or paste a save code (SC1:…) here" value={code} onChange={(e) => { setCode(e.target.value); if (e.target.value.trim()) tryParse(e.target.value); else { setPreview(null); setErr(null); } }} />
        {err && <div className="banner warn">{err}</div>}
        {preview && (
          <div className="import-preview">
            <div><b>{preview.name}</b></div>
            <div className="muted small">{preview.codex} Codex entries · {fmt(preview.systems)} systems · {preview.galaxies} galaxies · {dur(preview.playMs)} played</div>
            <button className="btn primary sm" onClick={() => setConfirm({ text: `Replace the save in slot ${s.slot + 1} with "${preview.name}"? Your current save is backed up first.`, go: async () => { await applyImport(preview); setPreview(null); setCode(""); await refresh(); } })}>Import into this slot</button>
          </div>
        )}
      </section>

      <section className="card">
        <h3>Help</h3>
        <div className="setting">
          <div><div className="set-l">Page tours</div><div className="muted small">Show the short first-time tours on the Codex, Workshop, Potion Lab, Bag and Museum again.</div></div>
          <button className="btn sm" onClick={() => resetTours()}>{(s.tours ?? []).length ? "Replay tours" : "Tours are on"}</button>
        </div>
      </section>

      <section className="card">
        <h3>About</h3>
        <p className="muted small">Star Charter · universe seed <code>{s.seed}</code> · {SLOTS} save slots · saves are stored on this device in your browser. Export a file to move your save to another device.</p>
      </section>

      {confirm && (
        <Modal onClose={() => setConfirm(null)} title="Are you sure?">
          <p>{confirm.text}</p>
          <div className="row gap">
            <button className="btn primary" onClick={async () => { const c = confirm; setConfirm(null); await c.go(); }}>Yes, continue</button>
            <button className="btn ghost" onClick={() => setConfirm(null)}>Cancel</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Toggle({ label, desc, value, onChange, on = "On", off = "Off" }: { label: string; desc?: string; value: boolean; onChange: (v: boolean) => void; on?: string; off?: string }) {
  return (
    <div className="setting">
      <div><div className="set-l">{label}</div>{desc && <div className="muted small">{desc}</div>}</div>
      <button className={`toggle ${value ? "on" : ""}`} role="switch" aria-checked={value} onClick={() => onChange(!value)}>
        <span className="knob" />
        <span className="tl">{value ? on : off}</span>
      </button>
    </div>
  );
}

export { Empty, TierBadge, CODEX_BY_ID };
