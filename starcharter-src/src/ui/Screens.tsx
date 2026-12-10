import { useEffect, useMemo, useRef, useState } from "react";
import { CODEX, CODEX_BY_ID, TIERS } from "../gen/catalog";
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
import { Empty, Modal, Progress, Seg, TierBadge, ago, dateTime, dur, fmt } from "./common";

// ---------- Shipyard ----------
export function Shipyard() {
  const s = useGame();
  return (
    <div className="page">
      <div className="page-head">
        <h1>Shipyard</h1>
        <div className="dust-big">✦ {fmt(s.stardust)}</div>
      </div>
      <p className="muted lead">Spend Stardust on your survey ship. Better scanners pick up fainter, rarer worlds, so it's worth rescanning old systems after an upgrade.</p>
      <div className="up-grid">
        {UPGRADES.map((u) => {
          const lvl = s.up[u.id];
          const cost = upgradeCost(u.id, lvl);
          const max = cost === null;
          const can = !max && s.stardust >= cost!;
          return (
            <div key={u.id} className={`up-card ${max ? "max" : ""}`}>
              <div className="up-top">
                <span className="up-icon">{u.icon}</span>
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
                  <button className="btn primary block" disabled={!can} onClick={() => buyUpgrade(u.id)}>
                    Upgrade · ✦ {fmt(cost!)}
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- Exchange ----------
export function Exchange({ huntFor, onGoto }: { huntFor: string | null; onGoto: (g: number, s: number) => void }) {
  const s = useGame();
  const [msg, setMsg] = useState<string | null>(null);
  const [hunt, setHunt] = useState<string>(huntFor ?? "");
  useEffect(() => {
    if (huntFor) setHunt(huntFor);
  }, [huntFor]);
  const gals = getGalaxies(s.seed);
  const huntable = CODEX.filter((e) => e.chapter !== "stars" && (e.chapter === "planets" || s.found[e.id]));
  const run = (fn: () => string | null) => setMsg(fn());
  return (
    <div className="page">
      <div className="page-head">
        <h1>Exchange</h1>
        <div className="dust-big">✦ {fmt(s.stardust)}</div>
      </div>
      <p className="muted lead">Converted duplicates sometimes leave a fragment of their rarity (rarer ones more often). Trade fragments and Stardust for leads: marked systems that hold what you're after.</p>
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
          <select className="input sel grow" value={hunt} onChange={(e) => setHunt(e.target.value)}>
            <option value="">Choose an entry…</option>
            {huntable.map((e) => <option key={e.id} value={e.id}>{s.found[e.id] ? "✓ " : ""}{e.name} · {TIERS[e.tier].name}</option>)}
          </select>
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

// ---------- Goals: contracts & achievements ----------
export function Goals() {
  const s = useGame();
  const [tab, setTab] = useState<"contracts" | "achievements">("contracts");
  useEffect(() => {
    if (ensureContracts(s)) store.emit();
  }, []);
  const ctx = useMemo(() => achContext(s), [s.updated]);
  const got = ACHIEVEMENTS.filter((a) => s.ach[a.id]).length;
  const items = [...s.contracts.items, ...(s.contracts.bounty ? [s.contracts.bounty] : [])];
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return (
    <div className="page">
      <div className="page-head">
        <h1>Goals</h1>
        <Seg value={tab} onChange={setTab} options={[{ id: "contracts", label: "Contracts" }, { id: "achievements", label: `Achievements ${got}/${ACHIEVEMENTS.length}` }]} />
      </div>
      {tab === "contracts" ? (
        <>
          <p className="muted lead">Three new contracts every day and a bounty every week. Nothing is lost if you skip a day. New contracts in {dur(tomorrow.getTime() - now.getTime())}.</p>
          <div className="contract-list">
            {items.map((c) => (
              <div key={c.id} className={`contract ${c.done ? "done" : ""} ${c.claimed ? "claimed" : ""} ${c.id.startsWith("bounty") ? "bounty" : ""}`}>
                <div className="ct-main">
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
      ) : (
        <div className="ach-grid">
          {[...ACHIEVEMENTS].sort((a, b) => Number(!!s.ach[b.id]) - Number(!!s.ach[a.id])).map((a) => {
            const done = !!s.ach[a.id];
            const pr = a.progress?.(ctx);
            return (
              <div key={a.id} className={`ach ${done ? "done" : ""}`}>
                <div className="ach-i">{a.icon}</div>
                <div className="ach-b">
                  <div className="ach-n">{a.name}</div>
                  <div className="muted small">{a.desc}</div>
                  {done ? <div className="small accent">Earned {dateTime(s.ach[a.id])}</div> : pr && <><Progress value={pr[0]} max={pr[1]} /><div className="muted small">{fmt(pr[0])}/{fmt(pr[1])}</div></>}
                </div>
              </div>
            );
          })}
        </div>
      )}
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
        <Toggle label="Auto-keep higher grade" desc="Skip the Keep/Convert choice after scans and always keep the better specimen." value={s.settings.autoKeep} onChange={(v) => updateSettings({ autoKeep: v })} />
        <Toggle label="Orbit lines" desc="Show orbits in system view." value={s.settings.showOrbits} onChange={(v) => updateSettings({ showOrbits: v })} />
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
