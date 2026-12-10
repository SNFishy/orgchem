import { useEffect, useState } from "react";
import { useStore, setState, getState, merge, State } from "../store";
import { SCENARIOS, ScenarioId } from "../data/game";
import { syncStatus, onSync, signIn, signOut, pull, lastConflict, clearConflict } from "../sync";
import { STATS } from "../data/stats";
import { Card, toast, ago } from "../ui/common";
import { enableNotify, notifySupported, canInstall, onInstallChange, install, isInstalled } from "../notify";
import { liveStatus, onLive, startLive, stopLive, checkNow } from "../live";
import { folderSupported } from "../save/parse";
import { exportSpreadsheets } from "../export";

export const THEMES = [
  { id: "vortex", name: "Vortex", swatch: ["#080c1c", "#3fe6f0", "#e64cff"] },
  { id: "crystal", name: "Crystal", swatch: ["#07141a", "#7ff7ff", "#9b8cff"] },
  { id: "ember", name: "Ember", swatch: ["#140a08", "#ffb13d", "#ff4f6a"] },
  { id: "retro", name: "Retro terminal", swatch: ["#030803", "#4dff7a", "#d4ff3d"] },
  { id: "light", name: "Light", swatch: ["#f3f5fc", "#0b8fa0", "#a22ec4"] },
];

export function Settings() {
  const s = useStore(x => x);
  const [st, setSt] = useState(syncStatus());
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  useEffect(() => onSync(() => setSt(syncStatus())), []);
  const [, bump] = useState(0);
  useEffect(() => onInstallChange(() => bump(x => x + 1)), []);
  const [live, setLive] = useState(liveStatus());
  useEffect(() => onLive(() => setLive(liveStatus())), []);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(getState(), null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `shapez2-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };
  const importJson = (f: File) => f.text().then(t => { const other = JSON.parse(t) as State; setState(cur => merge(cur, other)); toast("Backup merged in"); }).catch(() => toast("That file isn't a backup from this app"));

  return (
    <div className="page">
      <div className="page-h"><div><h1>Settings</h1></div></div>
      <Card title="Sync between phone and laptop">
        {st.user ? (
          <>
            <p>Signed in as <b>{st.user.email}</b>. {st.state === "ok" ? `Synced ${st.last ? ago(st.last) : ""}.` : st.msg}</p>
            <div className="row gap-s"><button className="btn" onClick={() => pull()}>Sync now</button><button className="btn" onClick={() => signOut()}>Sign out</button></div>
          </>
        ) : (
          <>
            <p className="small">Use the same account as your OrgChem revision site. If you're already signed in there in this browser, you're signed in here too.</p>
            <div className="row wrap gap-s">
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
              <input type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" />
              <button className="btn primary" onClick={() => signIn(email, pw).catch(() => {})}>Sign in</button>
              <button className="btn" onClick={() => signIn(email, pw, true).catch(() => {})}>Create account</button>
            </div>
            {st.msg && <p className={st.state === "err" ? "err small" : "muted small"}>{st.msg}</p>}
          </>
        )}
      </Card>
      <SyncReport />
      <Card title="Game">
        <p className="small">Tracking <b>{SCENARIOS[s.scenario].name}</b>. Use the difficulty menu at the top left to switch; each difficulty keeps its own progress.</p>
        <label className="check"><input type="checkbox" checked={s.colorBlind} onChange={e => setState(x => ({ ...x, colorBlind: e.target.checked }))} /> Colour-blind mode (letters on every part)</label>
      </Card>
      <Card title="Theme">
        <div className="theme-grid">
          {THEMES.map(t => (
            <button key={t.id} className={`theme-btn ${s.theme === t.id ? "on" : ""}`} onClick={() => setState(x => ({ ...x, theme: t.id }))}>
              <span className="sw">{t.swatch.map(c => <i key={c} style={{ background: c }} />)}</span>{t.name}
            </button>
          ))}
        </div>
      </Card>
      <Card title="Live mode">
        <p className="small">Leave the app open on your gaming PC and it checks your newest save every minute (the game autosaves), importing it when it changes. Your phone gets the update through sync.</p>
        {folderSupported() ? (
          <>
            <label className="check"><input type="checkbox" checked={s.live} onChange={e => { const on = e.target.checked; setState(x => ({ ...x, live: on })); if (on) { checkNow(true).then(() => startLive()); } else stopLive(); }} /> Watch my savegames folder</label>
            <div className="row gap-s center top-s"><button className="btn" onClick={() => checkNow(true)}>Check now</button><span className="muted small">{live.msg}{live.last ? ` · last import ${ago(live.last)}` : ""}</span></div>
          </>
        ) : <p className="muted small">Needs Chrome or Edge on a computer, with the savegames folder connected on the Import page.</p>}
      </Card>
      <Card title="Notifications">
        {notifySupported() ? (
          <label className="check"><input type="checkbox" checked={s.notify} onChange={async e => { const on = e.target.checked && await enableNotify(); setState(x => ({ ...x, notify: on })); if (e.target.checked && !on) toast("Notifications are blocked in this browser's settings"); }} /> Tell me about level-ups, new cards, finished quests and a streak about to break</label>
        ) : <p className="muted small">This browser doesn't support notifications. On iPhone, add the app to your Home Screen first.</p>}
      </Card>
      <Card title="Install as an app">
        {isInstalled() ? <p className="small">Installed. It opens in its own window and works offline.</p> : canInstall() ? (
          <div className="row gap-s center"><button className="btn primary" onClick={() => install()}>Install Factory Log</button><span className="muted small">Its own window, works offline, and live mode keeps running while it's open.</span></div>
        ) : <p className="small muted">In Chrome or Edge, use the install icon in the address bar. On iPhone, tap Share, then Add to Home Screen.</p>}
        <p className="muted small">Installed on your gaming PC with live mode on, it works like a desktop companion: it watches the saves folder while open, no extra download needed.</p>
      </Card>
      <Card title="Export to a spreadsheet">
        <p className="small">Stats, shape totals, collection, every update, sessions and your log as CSV files that open in Excel, Numbers or Google Sheets.</p>
        <div className="row wrap gap-s"><button className="btn primary" onClick={() => exportSpreadsheets(false)}>Export {SCENARIOS[s.scenario].name}</button><button className="btn" onClick={() => exportSpreadsheets(true)}>Export every difficulty</button></div>
      </Card>
      <Card title="Backup">
        <div className="row wrap gap-s">
          <button className="btn" onClick={exportJson}>Download backup</button>
          <label className="btn">Restore backup<input type="file" accept="application/json" hidden onChange={e => e.target.files?.[0] && importJson(e.target.files[0])} /></label>
          <button className="btn danger" onClick={() => { if (window.confirm("Delete all imported progress on this device?")) setState(x => ({ ...x, snapshots: [], log: [] })); }}>Clear progress</button>
        </div>
        <p className="muted small">{s.snapshots.length} updates and {s.log.length} logged entries stored.</p>
      </Card>
      <Card title="About">
        <p className="small">An unofficial fan-made tracker for shapez 2 by tobspr Games. Game facts come from the community wiki:{" "}
          <a href="https://shapez2.wiki.gg/wiki/Operator_Level" target="_blank" rel="noreferrer">Operator Level</a>,{" "}
          <a href="https://shapez2.wiki.gg/wiki/Milestones" target="_blank" rel="noreferrer">Milestones</a>,{" "}
          <a href="https://shapez2.wiki.gg/wiki/Crystals" target="_blank" rel="noreferrer">Crystals</a>,{" "}
          <a href="https://shapez2.wiki.gg/wiki/Game_Files" target="_blank" rel="noreferrer">Game Files</a>,{" "}
          <a href="https://shapez2.wiki.gg/wiki/Simulated_Painter" target="_blank" rel="noreferrer">Simulated Buildings</a>, and the{" "}
          <a href="https://gist.github.com/Loupau38/926b8c8db5b8bce813384c0e00611eb0" target="_blank" rel="noreferrer">savegames guide</a>.</p>
      </Card>
    </div>
  );
}

/** What changed at the last sync, and a choice for any stat the two copies disagreed on. */
function SyncReport() {
  const [c, setC] = useState(lastConflict());
  const [done, setDone] = useState<Record<string, "mine" | "theirs">>({});
  useEffect(() => onSync(() => setC(lastConflict())), []);
  if (!c) return null;
  const name = (id: string) => STATS.find(x => x.id === id)?.name ?? id;
  const pick = (id: string, v: number, which: "mine" | "theirs") => {
    setState(x => ({ ...x, stats: { ...x.stats, [id]: { v, t: Date.now(), src: "manual" } } }));
    setDone(d => ({ ...d, [id]: which }));
  };
  const line = (o: { snapshots: number; log: number; cards: number }) => [o.snapshots && `${o.snapshots} update${o.snapshots > 1 ? "s" : ""}`, o.log && `${o.log} logged entr${o.log > 1 ? "ies" : "y"}`, o.cards && `${o.cards} card${o.cards > 1 ? "s" : ""}`].filter(Boolean).join(", ") || "nothing new";
  return (
    <Card title="Last sync" action={<button className="linkbtn" onClick={clearConflict}>Dismiss</button>}>
      <p className="small">At {new Date(c.t).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}: from your other devices came <b>{line(c.fromCloud)}</b>; this device added <b>{line(c.fromHere)}</b>. Both were kept.</p>
      {c.stats.length > 0 && (
        <>
          <p className="small">These stats had different values. The newer one was kept; pick the right one if that's wrong:</p>
          <table className="mini wide"><thead><tr><th>Stat</th><th>This device</th><th>Other device</th></tr></thead><tbody>
            {c.stats.map(x => (
              <tr key={x.id}><td>{name(x.id)}</td>
                <td><button className={`chip ${done[x.id] === "mine" ? "on" : ""}`} onClick={() => pick(x.id, x.mine, "mine")}>{x.mine.toLocaleString()} <small className="muted">{new Date(x.mineT).toLocaleDateString()}</small></button></td>
                <td><button className={`chip ${done[x.id] === "theirs" ? "on" : ""}`} onClick={() => pick(x.id, x.theirs, "theirs")}>{x.theirs.toLocaleString()} <small className="muted">{new Date(x.theirsT).toLocaleDateString()}</small></button></td></tr>
            ))}
          </tbody></table>
        </>
      )}
      {c.settings.length > 0 && <p className="small muted">Settings that differed (the most recently changed copy won): {c.settings.map(x => `${x.key}: ${x.mine} here vs ${x.theirs}`).join("; ")}.</p>}
    </Card>
  );
}
