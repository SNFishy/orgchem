// Friends and leaderboards (online, through Supabase).
import { useEffect, useMemo, useState } from "react";
import { WORLD, crystal } from "../gen/catalog";
import { WORLDS } from "../gen/worlds";
import { useGame } from "../game/store";
import { onlineConfigured } from "../online/config";
import {
  METRICS, accept, addFriend, currentUser, friendships, goOnline, inviteLink, leaderboard, leaveOnline, linkEmail, placeOf, profilesById,
  pushStats, removeFriend, rename, signOut, statsOf, wantsOnline, type Friendship, type Metric, type Profile,
} from "../online/online";
import { useUI } from "../App";
import { Empty, Modal, Seg, Thumb, fmt } from "./common";
import { PageHead } from "./PageHead";
import { Icon } from "./icons";
import { sfx } from "./sfx";

type FTab = "board" | "friends" | "account";
const fmtM = (m: Metric, v: number) => (m === "best_carats" ? `${(+v).toFixed(2)} ct` : fmt(+v));
const ago = (iso: string) => {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  return m < 2 ? "just now" : m < 60 ? `${m}m ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : `${Math.round(m / 1440)}d ago`;
};

export function Friends({ initial }: { initial?: string }) {
  const s = useGame();
  const invite = initial?.startsWith("add:") ? initial.slice(4) : undefined;
  const [me, setMe] = useState<Profile | null>(null);
  const [state, setState] = useState<"loading" | "off" | "on" | "error">(onlineConfigured() ? "loading" : "off");
  const [err, setErr] = useState("");
  const [tab, setTab] = useState<FTab>(invite ? "friends" : "board");
  const [signedAs, setSignedAs] = useState<string | null>(null);

  useEffect(() => {
    if (!onlineConfigured()) return;
    (async () => {
      try {
        const u = await currentUser();
        if (!u || !wantsOnline()) { setSignedAs(u ? (u.email || "a guest account") : null); setState("off"); return; }
        setMe(await pushStats());
        setState("on");
      } catch (e) { setErr((e as Error).message); setState("error"); }
    })();
  }, []);

  const head = (
    <PageHead icon="crown" color="#ffc451" label="Online" title={me ? me.name : "Friends and leaderboards"}
      sub={me ? <>Your friend code is <b className="fcode">{me.code}</b>. Your stats update every few minutes while you play.</> : "See how your forge stacks up against friends and everyone else."} />
  );

  if (!onlineConfigured()) {
    return (
      <div className="page">
        {head}
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Online play isn't switched on yet</h3>
          <p className="muted">This copy of Crystal Forge isn't connected to an online server yet, so friends and leaderboards are turned off. Everything else works as normal, and your progress stays on this device.</p>
        </div>
      </div>
    );
  }
  if (state === "loading") return <div className="page">{head}<div className="card muted">Connecting…</div></div>;
  if (state !== "on" || !me) {
    return <div className="page">{head}<JoinCard err={state === "error" ? err : ""} onJoined={(p) => { setMe(p); setState("on"); }} invite={invite} defaultName={s.name} signedAs={signedAs} /></div>;
  }
  return (
    <div className="page">
      {head}
      <div className="hero-tiles">
        <div className="htile"><span>Codex (all mines)</span><b>{fmt(me.codex)}</b></div>
        <div className="htile"><span>Crystals grown</span><b>{fmt(me.crystals)}</b></div>
        <div className="htile"><span>Rank</span><b>{me.rank}</b></div>
        <div className="htile"><span>Bosses beaten</span><b>{fmt(me.bosses)}</b></div>
        <div className="htile"><span>Achievements</span><b>{me.achievements}</b></div>
      </div>
      <div className="tabs-scroll">
        <Seg value={tab} onChange={setTab} options={[{ id: "board", label: "Leaderboards" }, { id: "friends", label: "Friends" }, { id: "account", label: "Account" }]} />
      </div>
      {tab === "board" && <Boards me={me} />}
      {tab === "friends" && <FriendsTab me={me} invite={invite} />}
      {tab === "account" && <Account me={me} onChange={setMe} onLeave={() => { setMe(null); setState("off"); }} />}
    </div>
  );
}

function JoinCard({ onJoined, err, invite, defaultName, signedAs }: { onJoined: (p: Profile) => void; err: string; invite?: string; defaultName: string; signedAs: string | null }) {
  const [name, setName] = useState(defaultName && defaultName !== "My Forge" ? defaultName : "");
  const [busy, setBusy] = useState(false);
  const [e, setE] = useState(err);
  const [note, setNote] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const s = useGame();
  const st = statsOf(s);
  const join = async (auth?: { email: string; password: string; create: boolean } | "guest") => {
    setBusy(true); setE(""); setNote("");
    try {
      const r = await goOnline(name.trim() || "Forger", auth);
      if ("confirm" in r) { setNote("Account created. Check your email to confirm it, then sign in here."); setBusy(false); return; }
      if (invite) { try { await addFriend(invite); } catch { /* shown on the friends tab */ } }
      sfx.achievement();
      void import("../online/cloud").then((m) => m.startCloud());
      onJoined(r.me);
    } catch (x) { setE((x as Error).message); }
    setBusy(false);
  };
  const okForm = email.includes("@") && pw.length >= 6;
  return (
    <div className="grid2">
      <div className="card">
        <h3 style={{ marginTop: 0 }}>{invite ? "A friend invited you" : "Go online"}</h3>
        <p className="muted small" style={{ marginTop: 0 }}>You'll get a friend code to share, and appear on the leaderboards with your name and these numbers:</p>
        <div className="kv" style={{ marginBottom: 14 }}>
          <span>Codex across mines</span><span>{fmt(st.codex)}</span>
          <span>Crystals grown</span><span>{fmt(st.crystals)}</span>
          <span>Rank and title</span><span>{st.rank} · {st.title}</span>
          <span>Bosses, achievements, quests</span><span>{st.bosses} · {st.achievements} · {st.quests}</span>
          <span>Trophy shelf</span><span>{st.showcase.length} crystals</span>
        </div>
        <label className="label">Name others will see</label>
        <input className="input" style={{ width: "100%" }} maxLength={24} placeholder="Forger" value={name} onChange={(x) => setName(x.target.value)} />
        <p className="small faint" style={{ marginBottom: 0 }}>Your save itself stays on this device. You can leave at any time from Account, which deletes your public profile.</p>
      </div>
      <div className="card">
        {signedAs ? (
          <>
            <h3 style={{ marginTop: 0 }}>You're signed in</h3>
            <p className="muted small" style={{ marginTop: 0 }}>As {signedAs}, the same account as the other games on this site.</p>
            <div className="row gap-s wrap">
              <button className="btn primary" disabled={busy} onClick={() => join()}>{busy ? "Joining…" : invite ? "Join and add friend" : "Go online"}</button>
              <button className="btn ghost" onClick={async () => { await signOut(); location.reload(); }}>Use another account</button>
            </div>
          </>
        ) : (
          <>
            <h3 style={{ marginTop: 0 }}>Sign in</h3>
            <p className="muted small" style={{ marginTop: 0 }}>Use the same account as the other games on this site, or make one. It lets you sign in on any device.</p>
            <div className="col gap-s">
              <input className="input" type="email" autoComplete="email" placeholder="Email" value={email} onChange={(x) => setEmail(x.target.value)} />
              <input className="input" type="password" autoComplete="current-password" placeholder="Password (6+ characters)" value={pw} onChange={(x) => setPw(x.target.value)} onKeyDown={(x) => x.key === "Enter" && okForm && join({ email: email.trim(), password: pw, create: false })} />
              <div className="row gap-s wrap">
                <button className="btn primary" disabled={busy || !okForm} onClick={() => join({ email: email.trim(), password: pw, create: false })}>{busy ? "Working…" : "Sign in"}</button>
                <button className="btn" disabled={busy || !okForm} onClick={() => join({ email: email.trim(), password: pw, create: true })}>Create account</button>
                <button className="btn ghost" disabled={busy} onClick={() => join("guest")}>Play as guest</button>
              </div>
            </div>
          </>
        )}
        {note && <p className="small muted">{note}</p>}
        {e && <p className="small" style={{ color: "var(--danger)" }}>{e}</p>}
      </div>
    </div>
  );
}

function Rows({ list, metric, meId, onOpen, start = 1 }: { list: Profile[]; metric: Metric; meId: string; onOpen: (p: Profile) => void; start?: number }) {
  if (!list.length) return <Empty title="Nobody here yet" body="Add friends with their code to fill this up." />;
  return (
    <div className="lb">
      {list.map((p, i) => {
        const place = start + i;
        return (
          <button key={p.id} className={`lb-row ${p.id === meId ? "me" : ""} ${place <= 3 ? `top${place}` : ""}`} onClick={() => onOpen(p)}>
            <span className="lb-place">{place}</span>
            <span className="lb-who"><b>{p.name}</b><small>{p.title} · rank {p.rank} · {WORLDS[p.world]?.short ?? ""}</small></span>
            <span className="lb-val">{fmtM(metric, (p as unknown as Record<string, number>)[metric])}</span>
          </button>
        );
      })}
    </div>
  );
}

function Boards({ me }: { me: Profile }) {
  const [metric, setMetric] = useState<Metric>("codex");
  const [scope, setScope] = useState<"friends" | "global">("friends");
  const [list, setList] = useState<Profile[] | null>(null);
  const [place, setPlace] = useState(0);
  const [open, setOpen] = useState<Profile | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let live = true;
    setList(null); setErr("");
    (async () => {
      try {
        let ids: string[] | undefined;
        if (scope === "friends") {
          const fs = await friendships();
          ids = [me.id, ...fs.filter((f) => f.status === "accepted").map((f) => (f.requester === me.id ? f.addressee : f.requester))];
        }
        const l = await leaderboard(metric, ids);
        const p = scope === "global" ? await placeOf(metric, (me as unknown as Record<string, number>)[metric]) : 0;
        if (live) { setList(l); setPlace(p); }
      } catch (e) { if (live) setErr((e as Error).message); }
    })();
    return () => { live = false; };
  }, [metric, scope, me]);
  const m = METRICS.find((x) => x.id === metric)!;
  return (
    <>
      <div className="row between wrap gap" style={{ marginBottom: 12 }}>
        <Seg value={scope} onChange={setScope} options={[{ id: "friends", label: "Friends" }, { id: "global", label: "Everyone" }]} />
        <select className="input sm auto" value={metric} onChange={(e) => setMetric(e.target.value as Metric)} aria-label="Ranked by">
          {METRICS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
        </select>
      </div>
      <div className="card">
        <div className="card-head"><h3>{m.label}</h3><span className="small muted">{scope === "global" ? `You're #${fmt(place)} of everyone` : "You and your friends"}</span></div>
        {err ? <p className="small" style={{ color: "var(--danger)" }}>{err}</p> : !list ? <p className="muted small">Loading…</p> : <Rows list={list} metric={metric} meId={me.id} onOpen={setOpen} />}
      </div>
      {open && <PlayerModal p={open} onClose={() => setOpen(null)} me={me} />}
    </>
  );
}

function FriendsTab({ me, invite }: { me: Profile; invite?: string }) {
  const [fs, setFs] = useState<Friendship[] | null>(null);
  const [people, setPeople] = useState<Record<string, Profile>>({});
  const [code, setCode] = useState(invite ?? "");
  const [msg, setMsg] = useState("");
  const [open, setOpen] = useState<Profile | null>(null);
  const [copied, setCopied] = useState(false);
  const load = async () => {
    try {
      const list = await friendships();
      const ids = list.map((f) => (f.requester === me.id ? f.addressee : f.requester));
      const ps = await profilesById(ids);
      setPeople(Object.fromEntries(ps.map((p) => [p.id, p])));
      setFs(list);
    } catch (e) { setMsg((e as Error).message); }
  };
  useEffect(() => { void load(); }, []);
  const other = (f: Friendship) => (f.requester === me.id ? f.addressee : f.requester);
  const friends = (fs ?? []).filter((f) => f.status === "accepted");
  const incoming = (fs ?? []).filter((f) => f.status === "pending" && f.addressee === me.id);
  const outgoing = (fs ?? []).filter((f) => f.status === "pending" && f.requester === me.id);
  const add = async () => {
    setMsg("");
    try { const p = await addFriend(code); setMsg(`Request sent to ${p.name}.`); setCode(""); sfx.coin(); await load(); }
    catch (e) { setMsg((e as Error).message); }
  };
  const share = async () => {
    const link = inviteLink(me.code);
    const text = `Add me on Crystal Forge! My friend code is ${me.code}: ${link}`;
    try {
      if (navigator.share) await navigator.share({ title: "Crystal Forge", text, url: link });
      else { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    } catch { /* cancelled */ }
  };
  return (
    <>
      <div className="grid2">
        <div className="card">
          <div className="label">Your friend code</div>
          <div className="row gap wrap" style={{ alignItems: "center" }}>
            <span className="fcode big">{me.code}</span>
            <button className="btn sm primary" onClick={share}>{copied ? "Copied" : "Share invite"}</button>
            <button className="btn sm" onClick={async () => { await navigator.clipboard.writeText(me.code); setCopied(true); setTimeout(() => setCopied(false), 1800); }}>Copy code</button>
          </div>
          <p className="small muted" style={{ marginBottom: 0 }}>Friends who open your invite link land here with your code filled in.</p>
        </div>
        <div className="card">
          <div className="label">Add a friend</div>
          <div className="row gap-s">
            <input className="input grow-in fcode-in" maxLength={12} placeholder="Friend code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === "Enter" && code && add()} />
            <button className="btn primary" disabled={code.trim().length < 4} onClick={add}>Add</button>
          </div>
          {msg && <p className="small muted" style={{ marginBottom: 0 }}>{msg}</p>}
        </div>
      </div>
      {incoming.length > 0 && (
        <div className="card">
          <div className="card-head"><h3>Requests</h3><span className="small muted">{incoming.length} waiting</span></div>
          <div className="lb">
            {incoming.map((f) => { const p = people[other(f)]; return (
              <div key={other(f)} className="lb-row static">
                <span className="lb-place"><Icon name="mail" size={14} /></span>
                <span className="lb-who"><b>{p?.name ?? "A forger"}</b><small>{p ? `rank ${p.rank} · ${fmt(p.codex)} in the Codex` : ""}</small></span>
                <span className="row gap-s"><button className="btn sm primary" onClick={async () => { await accept(other(f)); sfx.achievement(); await load(); }}>Accept</button><button className="btn sm ghost" onClick={async () => { await removeFriend(other(f)); await load(); }}>Decline</button></span>
              </div>
            ); })}
          </div>
        </div>
      )}
      <div className="card">
        <div className="card-head"><h3>Friends</h3><span className="small muted">{friends.length} friend{friends.length === 1 ? "" : "s"}{outgoing.length ? ` · ${outgoing.length} sent` : ""}</span></div>
        {!fs ? <p className="muted small">Loading…</p> : !friends.length && !outgoing.length ? <Empty title="No friends yet" body="Share your code, or add theirs above." /> : (
          <div className="lb">
            {friends.map((f) => { const p = people[other(f)]; if (!p) return null; return (
              <button key={p.id} className="lb-row" onClick={() => setOpen(p)}>
                <span className="lb-place"><Icon name="star" size={14} /></span>
                <span className="lb-who"><b>{p.name}</b><small>{p.title} · rank {p.rank} · active {ago(p.updated_at)}</small></span>
                <span className="lb-val">{fmt(p.codex)}<small> Codex</small></span>
              </button>
            ); })}
            {outgoing.map((f) => { const p = people[other(f)]; return (
              <div key={other(f)} className="lb-row static faded">
                <span className="lb-place"><Icon name="hourglass" size={14} /></span>
                <span className="lb-who"><b>{p?.name ?? "A forger"}</b><small>Request sent</small></span>
                <button className="btn sm ghost" onClick={async () => { await removeFriend(other(f)); await load(); }}>Cancel</button>
              </div>
            ); })}
          </div>
        )}
      </div>
      {open && <PlayerModal p={open} me={me} onClose={() => setOpen(null)} onRemove={async () => { await removeFriend(open.id); setOpen(null); await load(); }} />}
    </>
  );
}

function PlayerModal({ p, me, onClose, onRemove }: { p: Profile; me: Profile; onClose: () => void; onRemove?: () => void }) {
  const ui = useUI();
  const rows = useMemo(() => METRICS.map((m) => {
    const a = (p as unknown as Record<string, number>)[m.id], b = (me as unknown as Record<string, number>)[m.id];
    return { m, a, b };
  }), [p, me]);
  return (
    <Modal onClose={onClose} title={p.name} wide>
      <p className="muted small" style={{ marginTop: 0 }}>{p.title} · rank {p.rank} · {p.mines} mine{p.mines === 1 ? "" : "s"} open · last seen {ago(p.updated_at)}</p>
      {p.showcase.length > 0 && p.world !== WORLD && <p className="small muted">Their trophy shelf is from {WORLDS[p.world]?.name}. Travel there to see it.</p>}
      {p.showcase.length > 0 && p.world === WORLD && (
        <div className="pm-shelf">
          {p.showcase.map(([id, v], i) => (
            <button key={i} className="shelf-b" onClick={() => ui.inspect(id, v)} title={crystal(id).name}><Thumb id={id} variant={v} size={96} /></button>
          ))}
        </div>
      )}
      <table className="table cmp" style={{ marginTop: 12 }}>
        <thead><tr><th /><th className="r">{p.id === me.id ? "You" : p.name}</th>{p.id !== me.id && <th className="r">You</th>}</tr></thead>
        <tbody>
          {rows.map(({ m, a, b }) => (
            <tr key={m.id}>
              <th scope="row">{m.label}</th>
              <td className={`r ${p.id !== me.id && a > b ? "cmp-top" : ""}`}>{fmtM(m.id, a)}</td>
              {p.id !== me.id && <td className={`r ${b > a ? "cmp-top" : ""}`}>{fmtM(m.id, b)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {onRemove && <div className="row" style={{ justifyContent: "flex-end", marginTop: 12 }}><button className="btn sm ghost" onClick={onRemove}>Remove friend</button></div>}
    </Modal>
  );
}

function Account({ me, onChange, onLeave }: { me: Profile; onChange: (p: Profile) => void; onLeave: () => void }) {
  const [name, setName] = useState(me.name);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="grid2">
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Name</h3>
        <div className="row gap-s">
          <input className="input grow-in" maxLength={24} value={name} onChange={(e) => setName(e.target.value)} />
          <button className="btn" disabled={!name.trim() || name === me.name} onClick={async () => { try { await rename(name); onChange({ ...me, name: name.trim() }); setMsg("Saved."); } catch (e) { setMsg((e as Error).message); } }}>Save</button>
        </div>
        <h3>Guest? Keep your account</h3>
        <p className="small muted" style={{ marginTop: 0 }}>Link an email so you can sign in on another device, or get back in if this browser's data is cleared. We only use it for sign-in links.</p>
        <div className="row gap-s">
          <input className="input grow-in" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn" disabled={!email.includes("@")} onClick={async () => { try { await linkEmail(email.trim()); setMsg("Check your inbox to confirm the email."); } catch (e) { setMsg((e as Error).message); } }}>Link email</button>
        </div>
        {msg && <p className="small muted">{msg}</p>}
      </div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Leave online play</h3>
        <p className="small muted" style={{ marginTop: 0 }}>Deletes your Crystal Forge profile, friends and leaderboard places. Your save on this device and your account for the other games are not touched.</p>
        {confirm
          ? <div className="row gap-s"><button className="btn" onClick={() => setConfirm(false)}>Cancel</button><button className="btn danger" onClick={async () => { await leaveOnline(); onLeave(); }}>Delete my profile</button></div>
          : <div className="row gap-s"><button className="btn" onClick={() => setConfirm(true)}>Leave</button><button className="btn ghost" onClick={async () => { await signOut(); onLeave(); }}>Sign out</button></div>}
      </div>
    </div>
  );
}
