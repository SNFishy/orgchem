import { useEffect, useState, useSyncExternalStore } from "react";
import { MODES, type ModeId } from "../game/modes";
import { fmt, fmtTime, pow10 } from "../game/num";
import { onlineConfigured } from "../online/config";
import { METRICS, keepLocal, leaderboard, onlineState, pushAll, setName, signIn, signOut, subscribeOnline, useRemote, type Metric, type Row } from "../online/online";
import { useGame } from "./hooks";
import { Chips, Section } from "./common";

export const useOnline = () => useSyncExternalStore(subscribeOnline, onlineState);

export function OnlinePanel() {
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
  if (!onlineConfigured()) return <div className="panel-body"><p className="muted">Online play isn't set up for this copy of the game.</p></div>;
  return (
    <div className="panel-body">
      {!o.user ? (
        <Section title="Go online">
          <p className="muted">Sign in to back up every mode to the cloud, carry progress between devices and join the leaderboards. Your sign-in is shared with the other games on this site.</p>
          <label className="field">Name on the boards <input value={o.name} maxLength={24} onChange={(e) => setName(e.target.value)} /></label>
          <button className="primary" disabled={o.busy} onClick={() => signIn("guest")}>Play online as a guest</button>
          <div className="or">or</div>
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          <input placeholder="Password" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
          <div className="row gap"><button disabled={o.busy || !email || !pw} onClick={() => signIn({ email, password: pw, create: false })}>Sign in</button><button className="ghost" disabled={o.busy || !email || pw.length < 6} onClick={() => signIn({ email, password: pw, create: true })}>Create account</button></div>
          {o.status && <p className="small">{o.status}</p>}
        </Section>
      ) : (
        <Section title="Cloud save" right={<button className="ghost small" onClick={() => signOut()}>Sign out</button>}>
          <p className="small">Signed in as <b>{o.user.email ?? "guest"}</b>. Your current mode uploads every 90 seconds and when you leave.</p>
          <label className="field">Name on the boards <input value={o.name} maxLength={24} onChange={(e) => setName(e.target.value)} /></label>
          <div className="row gap"><button onClick={() => pushAll().catch((e) => setErr((e as Error).message))}>Upload now</button><span className="muted small">{o.lastSync ? `Last upload ${fmtTime(Date.now() - o.lastSync)} ago` : ""}</span></div>
          {o.status && <p className="small muted">{o.status}</p>}
        </Section>
      )}
      {o.conflict && (
        <Section title="Which save do you want?">
          <p>The cloud has a newer {o.conflict.mode} save (life {o.conflict.remote.life}, saved {new Date(o.conflict.at).toLocaleString()}). This device has life {g.save.life}.</p>
          <div className="row gap"><button className="primary" onClick={() => useRemote(o.conflict!.remote)}>Load the cloud save</button><button className="ghost" onClick={keepLocal}>Keep this device's</button></div>
        </Section>
      )}
      {o.user && (
        <Section title="Leaderboards">
          <div className="chips-scroll"><Chips value={mode} options={MODES.map((m) => [m.id, m.name] as [ModeId, string])} onChange={setMode} /></div>
          <div className="chips-scroll"><Chips value={metric} options={METRICS} onChange={setMetric} /></div>
          {err && <p className="warn small">{err}</p>}
          {!rows && !err && <p className="muted">Loading…</p>}
          {rows && (
            <table className="table">
              <thead><tr><th>#</th><th>Name</th><th>{METRICS.find((m) => m[0] === metric)![1]}</th><th>Life</th></tr></thead>
              <tbody>{rows.map((r, i) => (
                <tr key={r.id} className={r.id === o.user!.id ? "current" : ""}><td>{i + 1}</td><td>{r.name}</td>
                  <td>{metric === "cash_log" ? "$" + fmt(pow10(r.cash_log)) : metric === "play_ms" ? fmtTime(r.play_ms) : r[metric].toLocaleString()}</td><td>{r.life.toLocaleString()}</td></tr>
              ))}</tbody>
            </table>
          )}
          {rows && !rows.length && <p className="muted">No one on this board yet.</p>}
        </Section>
      )}
    </div>
  );
}
