import { useEffect, useState } from "react";
import { useStore, setState, getState, merge, State } from "../store";
import { SCENARIOS, ScenarioId } from "../data/game";
import { syncStatus, onSync, signIn, signOut, pull } from "../sync";
import { Card, toast, ago } from "../ui/common";

export function Settings() {
  const s = useStore(x => x);
  const [st, setSt] = useState(syncStatus());
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  useEffect(() => onSync(() => setSt(syncStatus())), []);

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
      <Card title="Game">
        <label className="field">Scenario<select value={s.scenario} onChange={e => setState(x => ({ ...x, scenario: e.target.value as ScenarioId }))}>{Object.values(SCENARIOS).map(x => <option key={x.id} value={x.id}>{x.name} ({x.maxLayers} layers, {x.parts} parts)</option>)}</select></label>
        <label className="check"><input type="checkbox" checked={s.colorBlind} onChange={e => setState(x => ({ ...x, colorBlind: e.target.checked }))} /> Colour-blind mode (letters on every part)</label>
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
