// Online: sign in (shared with the other sites), cloud save, leaderboards, captain profiles and card trades.
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useGame } from "../game/store";
import { CODEX, CODEX_BY_ID, TIERS } from "../gen/catalog";
import { ensureOps, FINISHES, popcount, type ShipLook } from "../game/opscore";
import { cardPool } from "../game/ops";
import {
  answerTrade, board, cancelTrade, keepLocal, myTrades, netStatus, onNet, publish, sendTrade, signIn, signOut, syncNow, useCloud,
  type BoardKind, type Player, type Trade,
} from "../net/online";
import { Glyph } from "./icons";
import { Modal, Seg, ago, fmt } from "./common";
import { ShipArt } from "./Fleet";
import { XCard, XHero } from "./XCard";

export const useNet = () => useSyncExternalStore(onNet, netStatus);
type OTab = "account" | "board" | "trades" | "card";

export function Online({ initial }: { initial?: string }) {
  const net = useNet();
  const [tab, setTab] = useState<OTab>((initial as OTab) || (net.user ? "board" : "account"));
  const [incoming, setIncoming] = useState(0);
  useEffect(() => { if (net.me) void myTrades().then((ts) => setIncoming(ts.filter((t) => t.status === "sent" && t.to_name === net.me?.name).length)); }, [net.me?.name]);
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Play with other captains</div>
          <h1>Online</h1>
        </div>
        <span className={`net-dot s-${net.state}`}>{net.user ? (net.me ? `${net.me.name} · ${net.msg}` : net.msg) : "Not signed in"}</span>
      </div>
      {net.conflict && <ConflictBanner />}
      {net.tables === false && <SetupBanner />}
      <div className="tabs-scroll" style={{ marginBottom: 14 }}>
        <Seg value={tab} onChange={setTab} options={[
          { id: "account", label: "Account and cloud save" },
          { id: "board", label: "Leaderboards" },
          { id: "trades", label: <>Card trades{incoming ? <small className="muted"> {incoming}</small> : null}</> },
          { id: "card", label: "Your captain card" },
        ]} />
      </div>
      {tab === "account" && <Account />}
      {tab === "board" && <Boards />}
      {tab === "trades" && <Trades />}
      {tab === "card" && <MyCard />}
    </div>
  );
}

function SetupBanner() {
  return (
    <div className="net-banner warn">
      <Glyph name="alert" size={22} />
      <div><b>Online tables aren't set up yet</b><span className="muted small">Run <code>starcharter-src/supabase/starcharter.sql</code> once in the Supabase SQL editor, then reload.</span></div>
    </div>
  );
}
function ConflictBanner() {
  const net = useNet();
  const s = useGame();
  const c = net.conflict!;
  return (
    <div className="net-banner">
      <Glyph name="refresh" size={22} />
      <div className="grow"><b>This device and another one were both played</b>
        <span className="muted small">Cloud: {c.name}, rank {c.rank}, {c.codex} codex entries, saved {ago(c.t)}. This device: {s.name}, saved {ago(s.updated)}.</span></div>
      <div className="row gap-s wrap">
        <button className="btn primary sm" onClick={() => void useCloud()}>Use cloud save</button>
        <button className="btn sm" onClick={() => void keepLocal()}>Keep this device</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- account
function Account() {
  const net = useNet();
  const s = useGame();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState(net.me?.name ?? s.name ?? "");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const go = async (create: boolean) => { setErr(""); setBusy(true); try { await signIn(email, pw, create); } catch (e) { setErr((e as Error).message); } setBusy(false); };
  if (!net.user) return (
    <div className="grid2">
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Sign in</h3>
        <p className="muted small">Use the same account as OrgChem and the shapez tracker. Signed in on one, signed in on all of them.</p>
        <div className="net-form">
          <input className="input" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          <input className="input" type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" onKeyDown={(e) => e.key === "Enter" && void go(false)} />
          {err && <span className="err small">{err}</span>}
          <div className="row gap-s"><button className="btn primary" disabled={busy || !email || pw.length < 6} onClick={() => void go(false)}>Sign in</button><button className="btn" disabled={busy || !email || pw.length < 6} onClick={() => void go(true)}>Create account</button></div>
        </div>
      </div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>What you get</h3>
        <ul className="net-list">
          <li><Glyph name="refresh" size={16} /> Automatic cloud save: play on any device, no backups needed</li>
          <li><Glyph name="trophy" size={16} /> Leaderboards for rank, codex, cards and sky events</li>
          <li><Glyph name="target" size={16} /> Race real captains in the weekly rival race</li>
          <li><Glyph name="hole" size={16} /> Real players on the wormhole board</li>
          <li><Glyph name="cards" size={16} /> Trade planet cards with other captains</li>
          <li><Glyph name="comet" size={16} /> See how many captains caught each sky event</li>
        </ul>
      </div>
    </div>
  );
  return (
    <div className="grid2">
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Captain name</h3>
        <p className="muted small">{net.me ? "Your name on the leaderboards. Other captains use it to send you trades." : "Pick a name to appear on the leaderboards and receive trades. 2 to 24 characters."}</p>
        <div className="row gap-s wrap">
          <input className="input grow" maxLength={24} value={name} onChange={(e) => setName(e.target.value)} placeholder="Captain name" />
          <button className="btn primary" disabled={name.trim().length < 2 || net.tables === false} onClick={() => void publish(name)}>{net.me ? "Update" : "Join the board"}</button>
        </div>
        {net.state === "err" && <p className="err small">{net.msg}</p>}
        <p className="muted small" style={{ marginTop: 12 }}>Signed in as {net.user.email}</p>
        <button className="btn sm" onClick={() => void signOut()}>Sign out</button>
      </div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Cloud save</h3>
        <p className="muted small">Automatic. Changes upload about every 20 seconds and when you close the game. When you open the game on another device, it picks up your newest progress by itself. It only asks if both devices were played without syncing.</p>
        <div className="kv"><span>Cloud copy</span><b>{net.cloud ? `${net.cloud.name}, rank ${net.cloud.rank}, ${net.cloud.codex} codex` : "None yet"}</b></div>
        <div className="kv"><span>Last upload</span><b>{net.lastPush ? ago(net.lastPush) : net.cloud ? ago(net.cloud.t) : "Never"}</b></div>
        <div className="row gap-s wrap" style={{ marginTop: 12 }}>
          <button className="btn primary sm" disabled={!!net.conflict || net.tables === false} onClick={() => void syncNow()}>Sync now</button>
          {net.cloud && !net.conflict && <button className="btn sm" onClick={() => void useCloud()}>Load the cloud copy</button>}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- leaderboards
const KINDS: { id: BoardKind; label: string; v: (p: Player) => number; unit: string }[] = [
  { id: "rank", label: "Rank", v: (p) => p.rank, unit: "rank" },
  { id: "codex", label: "Codex", v: (p) => p.codex, unit: "entries" },
  { id: "week", label: "Rival race", v: (p) => p.week_pts, unit: "points this week" },
  { id: "worm", label: "Wormhole", v: (p) => p.worm_haul, unit: "best haul this week" },
  { id: "cards", label: "Cards", v: (p) => p.cards, unit: "cards" },
  { id: "sky", label: "Sky events", v: (p) => p.sky, unit: "watched" },
];
function Boards() {
  const net = useNet();
  const [kind, setKind] = useState<BoardKind>("rank");
  const [rows, setRows] = useState<Player[] | null>(null);
  const [open, setOpen] = useState<Player | null>(null);
  useEffect(() => { setRows(null); void board(kind).then(setRows); }, [kind, net.me?.t]);
  const K = KINDS.find((k) => k.id === kind)!;
  const meAt = rows?.findIndex((r) => r.user_id === net.user?.id) ?? -1;
  return (
    <>
      <XHero eyebrow="Leaderboards" title={meAt >= 0 ? `You're #${meAt + 1} for ${K.label.toLowerCase()}` : net.me ? "Climb the board" : "Join the board"} unit="captains" value={rows?.length ?? 0} of={50}
        blurb={net.me ? "Every captain's stats update while they play. Tap a captain to see their card." : "Sign in and pick a captain name to appear here."}
        stats={[{ v: net.me?.rank ?? "–", l: "Your rank" }, { v: net.me?.codex ?? "–", l: "Your codex" }, { v: net.me?.week_pts ?? "–", l: "Race points" }, { v: net.me?.cards ?? "–", l: "Your cards" }]} />
      <div className="tabs-scroll" style={{ marginBottom: 12 }}><Seg value={kind} onChange={setKind} options={KINDS.map((k) => ({ id: k.id, label: k.label }))} /></div>
      {!rows ? <p className="muted">Loading…</p> : !rows.length ? <p className="muted">Nobody here yet. Be the first.</p> : (
        <div className="lb">
          {rows.map((p, i) => (
            <button key={p.user_id} className={`lb-row ${p.user_id === net.user?.id ? "you" : ""} ${i < 3 ? `top${i + 1}` : ""}`} onClick={() => setOpen(p)}>
              <span className="lb-pl">{i + 1}</span>
              <span className="lb-ship"><ShipArt look={lookOf(p)} size={64} moving={false} /></span>
              <div className="lb-n"><b>{p.name}</b><small className="muted">Rank {p.rank} · {p.codex} codex · {p.cards} cards</small></div>
              <div className="lb-v"><b>{fmt(K.v(p))}</b><small className="muted">{K.unit}</small></div>
            </button>
          ))}
        </div>
      )}
      {open && <Modal onClose={() => setOpen(null)} title={open.name}><CaptainCard p={open} /></Modal>}
    </>
  );
}
const lookOf = (p: Player): ShipLook => ({ hull: p.look?.hull ?? "survey", trail: p.look?.trail ?? "ion", decal: p.look?.decal ?? "none", trinket: p.look?.trinket ?? "none" });
const REALMS = ["Prime", "Verdant", "Ember", "Abyss"];
export function CaptainCard({ p }: { p: Player }) {
  return (
    <div className="cap-card">
      <div className="cap-top">
        <ShipArt look={lookOf(p)} size={220} />
        <div>
          <div className="eyebrow">Captain · {REALMS[p.realm] ?? "Prime"}</div>
          <h2 style={{ margin: "2px 0" }}>{p.name}</h2>
          <div className="muted small">Rank {p.rank} · last seen {ago(new Date(p.t).getTime())}</div>
        </div>
      </div>
      <div className="xstats">
        <div><b>{p.codex}</b><small>Codex</small></div>
        <div><b>{fmt(p.systems)}</b><small>Systems</small></div>
        <div><b>{fmt(p.cards)}</b><small>Cards</small></div>
        <div><b>{p.outposts}</b><small>Outposts</small></div>
        <div><b>{p.sky}</b><small>Sky events</small></div>
        <div><b>{p.worm_depth}</b><small>Deepest dive</small></div>
        <div><b>{p.wins}</b><small>Weeks won</small></div>
        <div><b>{p.week_pts}</b><small>Race points</small></div>
      </div>
    </div>
  );
}
function MyCard() {
  const net = useNet();
  if (!net.me) return <p className="muted">Sign in and pick a captain name on the Account tab to get your card.</p>;
  return <div className="card" style={{ maxWidth: 720 }}><CaptainCard p={net.me} /></div>;
}

// ---------------------------------------------------------------- trades
function Trades() {
  const net = useNet();
  const s = useGame();
  const o = ensureOps(s);
  const [list, setList] = useState<Trade[] | null>(null);
  const [rev, setRev] = useState(0);
  const [form, setForm] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => { if (net.me) void myTrades().then(setList); }, [net.me?.name, rev]);
  if (!net.me) return <p className="muted">Sign in and pick a captain name on the Account tab to trade cards.</p>;
  const inc = (list ?? []).filter((t) => t.to_name === net.me!.name && t.status === "sent");
  const out = (list ?? []).filter((t) => t.from_user === net.user?.id);
  const past = (list ?? []).filter((t) => t.to_name === net.me!.name && t.status !== "sent");
  const act = async (f: () => Promise<void>) => { setErr(""); try { await f(); } catch (e) { setErr((e as Error).message); } setRev((r) => r + 1); };
  return (
    <>
      <XHero eyebrow="Card trades" title={inc.length ? `${inc.length} offer${inc.length > 1 ? "s" : ""} waiting` : "Swap cards with other captains"} unit="offers" value={inc.length} of={Math.max(1, inc.length)}
        blurb="Offer one of your cards to a captain by name. You can ask for one of theirs back, or send it as a gift. Your card leaves the binder while the offer is open and comes back if they say no."
        stats={[{ v: inc.length, l: "Waiting for you" }, { v: out.filter((t) => t.status === "sent").length, l: "You sent, open" }, { v: (list ?? []).filter((t) => t.status === "done" || t.status === "accepted").length, l: "Trades done" }, { v: Object.keys(o.cards).length, l: "Worlds in your binder" }]} />
      <div className="row gap-s" style={{ marginBottom: 12 }}><button className="btn primary" onClick={() => setForm(true)}>Offer a card</button><button className="btn" onClick={() => setRev((r) => r + 1)}>Refresh</button></div>
      {err && <p className="err small">{err}</p>}
      <h3 className="op-h">Offers for you</h3>
      {!inc.length ? <p className="muted small">Nothing waiting.</p> : <div className="trade-grid">{inc.map((t) => (
        <TradeCard key={t.id} t={t} mine={false} actions={<>
          <button className="btn primary sm" onClick={() => void act(() => answerTrade(t, true))}>Accept</button>
          <button className="btn sm" onClick={() => void act(() => answerTrade(t, false))}>No thanks</button></>} />))}</div>}
      <h3 className="op-h">You sent</h3>
      {!out.length ? <p className="muted small">You haven't offered anything yet.</p> : <div className="trade-grid">{out.map((t) => (
        <TradeCard key={t.id} t={t} mine actions={t.status === "sent" ? <button className="btn sm" onClick={() => void act(() => cancelTrade(t))}>Take it back</button> : null} />))}</div>}
      {past.length > 0 && <><h3 className="op-h">Answered</h3><div className="trade-grid">{past.slice(0, 8).map((t) => <TradeCard key={t.id} t={t} mine={false} actions={null} />)}</div></>}
      {form && <TradeForm onClose={() => setForm(false)} onSent={() => { setForm(false); setRev((r) => r + 1); }} />}
    </>
  );
}
const STATUS: Record<Trade["status"], string> = { sent: "Waiting", accepted: "Accepted", declined: "Declined", done: "Finished", cancelled: "Taken back" };
function TradeCard({ t, mine, actions }: { t: Trade; mine: boolean; actions: React.ReactNode }) {
  return (
    <div className="trade">
      <div className="trade-h"><b>{mine ? `To ${t.to_name}` : `From ${t.from_name}`}</b><span className={`op-tag ${t.status === "sent" ? "new" : ""}`}>{STATUS[t.status]}</span></div>
      <div className="trade-body">
        <div className="trade-card"><XCard cid={t.give_card} finish={t.give_finish} owned={1 << t.give_finish} size={70} /><small className="muted">{mine ? "You give" : "You get"}</small></div>
        {t.want_card != null && t.want_finish != null ? <>
          <Glyph name="refresh" size={18} />
          <div className="trade-card"><XCard cid={t.want_card} finish={t.want_finish} owned={1 << t.want_finish} size={70} /><small className="muted">{mine ? "You get" : "You give"}</small></div>
        </> : <span className="muted small">A gift</span>}
      </div>
      {t.note && <p className="small" style={{ margin: "6px 0" }}>“{t.note}”</p>}
      <div className="row gap-s wrap"><small className="muted grow">{ago(new Date(t.t).getTime())}</small>{actions}</div>
    </div>
  );
}
function TradeForm({ onClose, onSent }: { onClose: () => void; onSent: () => void }) {
  const s = useGame();
  const o = ensureOps(s);
  const [to, setTo] = useState("");
  const [give, setGive] = useState("");
  const [want, setWant] = useState("");
  const [wantFin, setWantFin] = useState(0);
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const [names, setNames] = useState<string[]>([]);
  useEffect(() => { void board("rank", 100).then((r) => setNames(r.map((p) => p.name))); }, []);
  const mine = useMemo(() => Object.entries(o.cards).flatMap(([cid, m]) => FINISHES.map((f, i) => (m & (1 << i) ? { k: `${cid}|${i}`, label: `${CODEX_BY_ID[cid]?.name ?? cid} · ${f.name}` } : null)).filter(Boolean) as { k: string; label: string }[]), [o.cards]);
  const planets = useMemo(() => CODEX.filter((e) => e.chapter === "planets" || e.chapter === "colossal"), []);
  const send = async () => {
    setErr("");
    try {
      const [cid, fin] = give.split("|");
      await sendTrade(to, cid, Number(fin), want ? { cid: want, fin: wantFin } : null, note);
      onSent();
    } catch (e) { setErr((e as Error).message); }
  };
  void cardPool; void popcount; void TIERS;
  return (
    <Modal onClose={onClose} title="Offer a card">
      <div className="net-form">
        <label className="small muted">To captain</label>
        <input className="input" list="sc-captains" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Their captain name" />
        <datalist id="sc-captains">{names.map((n) => <option key={n} value={n} />)}</datalist>
        <label className="small muted">Your card</label>
        <select className="input" value={give} onChange={(e) => setGive(e.target.value)}>
          <option value="">Pick one of your cards…</option>
          {mine.map((c) => <option key={c.k} value={c.k}>{c.label}</option>)}
        </select>
        <label className="small muted">Ask for (optional)</label>
        <div className="row gap-s">
          <select className="input grow" value={want} onChange={(e) => setWant(e.target.value)}>
            <option value="">Nothing, it's a gift</option>
            {planets.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
          {want && <select className="input" value={wantFin} onChange={(e) => setWantFin(Number(e.target.value))}>{FINISHES.map((f, i) => <option key={f.id} value={i}>{f.name}</option>)}</select>}
        </div>
        <input className="input" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} placeholder="A note (optional)" />
        {err && <span className="err small">{err}</span>}
        <button className="btn primary" disabled={!to.trim() || !give} onClick={() => void send()}>Send offer</button>
      </div>
    </Modal>
  );
}
