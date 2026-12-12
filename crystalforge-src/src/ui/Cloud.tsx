// Cloud save: the conflict prompt (shown anywhere) and the Settings card.
import { useEffect, useState, useSyncExternalStore } from "react";
import { crystalsGrown } from "../game/sweep-core";
import { cloudState, cloudWanted, keepLocal, pullCheck, pushNow, setCloudWanted, startCloud, subscribeCloud, useCloud } from "../online/cloud";
import { hasStoredSession, signInAccount, signOut } from "../online/online";
import { onlineConfigured } from "../online/config";
import { WORLDS } from "../gen/worlds";
import { useGame } from "../game/store";
import { Modal, dur, fmt } from "./common";
import { Icon } from "./icons";

const useCloudState = () => useSyncExternalStore(subscribeCloud, cloudState);
const when = (t: number) => {
  if (!t) return "never";
  const m = Math.round((Date.now() - t) / 60000);
  return m < 1 ? "just now" : m < 60 ? `${m} min ago` : new Date(t).toLocaleString();
};

/** Asks which save to keep when both devices have new progress. */
export function CloudPrompt() {
  const st = useCloudState();
  const s = useGame();
  const [busy, setBusy] = useState(false);
  const c = st.conflict;
  if (st.status !== "conflict" || !c) return null;
  const codexHere = Object.keys(s.own).length;
  return (
    <Modal onClose={() => {}} className="no-close" title="Which save do you want?">
      <p className="muted" style={{ marginTop: 0 }}>This device and your other device both have new progress. Pick one to keep. The other one is saved as a backup in Settings, so nothing is lost.</p>
      <div className="cloud-pick">
        <button className="cloud-opt" disabled={busy} onClick={async () => { setBusy(true); await useCloud(); setBusy(false); }}>
          <span className="label">Other device</span>
          <b>{c.name}</b>
          <span className="small muted">{fmt(c.codex)} in the Codex · {fmt(c.crystals)} crystals · {dur(c.play_ms)} played</span>
          <span className="small faint">{WORLDS[c.world]?.name} · saved {new Date(c.saved_at).toLocaleString()}</span>
        </button>
        <button className="cloud-opt" disabled={busy} onClick={async () => { setBusy(true); await keepLocal(); setBusy(false); }}>
          <span className="label">This device</span>
          <b>{s.name}</b>
          <span className="small muted">{fmt(codexHere)} in the Codex · {fmt(crystalsGrown(s))} crystals · {dur(s.playMs)} played</span>
          <span className="small faint">{WORLDS[s.world ?? 0]?.name} · now</span>
        </button>
      </div>
    </Modal>
  );
}

/** Email and password sign-in that starts cloud sync. */
export function CloudSignIn({ onDone, create = true }: { onDone?: () => void; create?: boolean }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const go = async (auth: Parameters<typeof signInAccount>[0]) => {
    setBusy(true); setErr(""); setNote("");
    try {
      const r = await signInAccount(auth);
      if (r === "confirm") setNote("Account created. Confirm it from your email, then sign in here.");
      else { await startCloud(); await pullCheck(); onDone?.(); }
    } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  };
  const ok = email.includes("@") && pw.length >= 6;
  return (
    <>
      <div className="col gap-s">
        <input className="input" type="email" autoComplete="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="input" type="password" autoComplete="current-password" placeholder="Password (6+ characters)" value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ok && go({ email: email.trim(), password: pw, create: false })} />
        <div className="row gap-s wrap">
          <button className="btn sm primary" disabled={busy || !ok} onClick={() => go({ email: email.trim(), password: pw, create: false })}>{busy ? "Working…" : "Sign in"}</button>
          {create && <button className="btn sm" disabled={busy || !ok} onClick={() => go({ email: email.trim(), password: pw, create: true })}>Create account</button>}
        </div>
      </div>
      {note && <p className="small muted">{note}</p>}
      {err && <p className="small" style={{ color: "var(--danger)" }}>{err}</p>}
    </>
  );
}

export function CloudCard() {
  const st = useCloudState();
  const [on, setOn] = useState(cloudWanted());
  useEffect(() => { if (onlineConfigured() && hasStoredSession()) void startCloud().then(() => pullCheck()); }, []);
  if (!onlineConfigured()) return null;
  const signedIn = !!st.email;
  return (
    <section className="card cloud-card">
      <div className="card-head">
        <h3><Icon name="sparkle" size={14} /> Cloud save</h3>
        {signedIn && <span className={`pill cloud-s ${st.status}`}>{st.status === "syncing" ? "Syncing…" : st.status === "error" ? "Problem" : st.status === "conflict" ? "Needs a choice" : on ? "On" : "Off"}</span>}
      </div>
      {signedIn ? (
        <>
          <p className="small muted" style={{ marginTop: 0 }}>Signed in as <b>{st.email}</b>. Your save uploads as you play and loads automatically on any device you sign in on. Last synced {when(st.lastSync)}.</p>
          {st.status === "error" && <p className="small" style={{ color: "var(--danger)" }}>{st.msg}</p>}
          <div className="row gap-s wrap">
            <button className="btn sm primary" disabled={!on || st.status === "syncing"} onClick={async () => { await pullCheck(); if (cloudState().status !== "conflict") await pushNow(); }}>Sync now</button>
            <button className="btn sm" onClick={() => { const v = !on; setOn(v); setCloudWanted(v); }}>{on ? "Turn off on this device" : "Turn on"}</button>
            <button className="btn sm ghost" onClick={async () => { await signOut(); location.reload(); }}>Sign out</button>
          </div>
        </>
      ) : (
        <>
          <p className="small muted" style={{ marginTop: 0 }}>Sign in to keep your progress on every device automatically, with no backups to manage. It's the same account as the other games on this site.</p>
          <CloudSignIn />
        </>
      )}
    </section>
  );
}

export default CloudSignIn;
