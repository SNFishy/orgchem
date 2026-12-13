import { useEffect, useState, useSyncExternalStore } from "react";
import { MODES, type ModeId } from "../game/modes";
import { fmt, fmtTime, pow10 } from "../game/num";
import { onlineConfigured } from "../online/config";
import { METRICS, keepLocal, leaderboard, onlineState, pushAll, setName, signIn, signOut, subscribeOnline, useRemote, type Metric, type Row } from "../online/online";
import { useGame } from "./hooks";
import { Card, Chips, PageHead, Stat } from "./common";
import { Icon } from "./icons";

export const useOnline = () => useSyncExternalStore(subscribeOnline, onlineState);

export function OnlinePage() {
  const g = useGame();
  const o = useOnline();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [mode, setMode] = useState<ModeId>(g.save.mode);
  const [metric, setMetric] = useState<Metric>("prestiges");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    if (!o.user) return;
    setRows(null); setErr("");
    leaderboard(mode, metric).then(setRows, (e) => setErr((e as Error).message));
  }, [o.user, mode, metric, o.lastSync]);
  if (!onlineConfigured()) return <><PageHead icon="cloud" color="#7cc6ff" label="Online" title="Offline copy" sub="Online play isn't set up for this copy of the game." /></>;
  return (
    <>
      <PageHead icon="cloud" color="#7cc6ff" label="Online" title={o.user ? "Cloud save and leaderboards" : "Go online"} sub={o.user ? <>Signed in as <b>{o.user.email ?? "guest"}</b>. Your current mode uploads every 90 seconds and when you leave.</> : "Back up every mode, carry progress between devices and join the leaderboards."}>
        {o.user && <button className="btn sm" onClick={() => signOut()}>Sign out</button>}
      </PageHead>
      {o.user && <div className="stats-row">
        <Stat c="var(--good)" label="Status" value={o.busy ? "Syncing" : "Online"} sub={o.lastSync ? `last upload ${fmtTime(Date.now() - o.lastSync)} ago` : "not uploaded yet"} />
        <Stat c="var(--accent)" label="Name on the boards" value={o.name || "—"} />
        <Stat c="var(--gold)" label="Your prestiges here" value={g.save.c.all.prestiges.toLocaleString()} sub={`life ${g.save.life.toLocaleString()}`} />
      </div>}
      <div className="grid2">
      {!o.user ? (
        <Card title="Sign in" sub="Your sign-in is shared with the other games on this site.">
                    <label className="field"><span className="label">Name on the boards</span><input className="input" value={o.name} maxLength={24} onChange={(e) => setName(e.target.value)} /></label>
          <button className="btn primary block" disabled={o.busy} onClick={() => signIn("guest")}>Play online as a guest</button>
          <div className="or">or</div>
          <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          <input className="input" style={{ marginTop: 8 }} placeholder="Password" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
          <div className="row gap-s" style={{ marginTop: 10 }}><button className="btn" disabled={o.busy || !email || !pw} onClick={() => signIn({ email, password: pw, create: false })}>Sign in</button><button className="btn ghost" disabled={o.busy || !email || pw.length < 6} onClick={() => signIn({ email, password: pw, create: true })}>Create account</button></div>
          {o.status && <p className="small">{o.status}</p>}
        </Card>
      ) : (
        <Card title="Cloud save">
          <label className="field"><span className="label">Name on the boards</span><input className="input" value={o.name} maxLength={24} onChange={(e) => setName(e.target.value)} /></label>
          <div className="row gap" style={{ marginTop: 10 }}><button className="btn sm" onClick={() => pushAll().catch((e) => setErr((e as Error).message))}>Upload now</button><span className="muted small">{o.lastSync ? `Last upload ${fmtTime(Date.now() - o.lastSync)} ago` : ""}</span></div>
          {o.status && <p className="small muted">{o.status}</p>}
        </Card>
      )}
      {!o.user && <Card title="What you get"><div className="col gap">{([["cloud", "Every difficulty backed up"], ["user", "One sign-in across devices"], ["trophy", "Leaderboards per mode"]] as [string, string][]).map(([i, t]) => <div key={t} className="row gap"><span className="emblem xs"><Icon name={i} size={16} /></span>{t}</div>)}</div></Card>}
      </div>
      {o.conflict && (
        <Card title="Which save do you want?">
          <p>The cloud has a newer {o.conflict.mode} save (life {o.conflict.remote.life}, saved {new Date(o.conflict.at).toLocaleString()}). This device has life {g.save.life}.</p>
          <div className="row gap"><button className="btn primary" onClick={() => useRemote(o.conflict!.remote)}>Load the cloud save</button><button className="btn ghost" onClick={keepLocal}>Keep this device's</button></div>
        </Card>
      )}
      {o.user && (
        <Card title="Leaderboards">
          <div className="chips-scroll"><Chips value={mode} options={MODES.map((m) => [m.id, m.name] as [ModeId, string])} onChange={setMode} /></div>
          <div className="chips-scroll"><Chips value={metric} options={METRICS} onChange={setMetric} /></div>
          {err && <p className="warn-t small">{err}</p>}
          {!rows && !err && <p className="muted">Loading…</p>}
          {rows && (
            <div className="table-wrap"><table className="table">
              <thead><tr><th>#</th><th>Name</th><th>{METRICS.find((m) => m[0] === metric)![1]}</th><th>Life</th></tr></thead>
              <tbody>{rows.map((r, i) => (
                <tr key={r.id} className={r.id === o.user!.id ? "current" : ""}><td>{i + 1}</td><td>{r.name}</td>
                  <td>{metric === "cash_log" ? "$" + fmt(pow10(r.cash_log)) : metric === "play_ms" ? fmtTime(r.play_ms) : r[metric].toLocaleString()}</td><td>{r.life.toLocaleString()}</td></tr>
              ))}</tbody>
            </table></div>
          )}
          {rows && !rows.length && <p className="muted">No one on this board yet.</p>}
        </Card>
      )}
    </>
  );
}
