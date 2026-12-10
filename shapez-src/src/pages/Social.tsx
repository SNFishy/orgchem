import { useEffect, useMemo, useRef, useState } from "react";
import { useStore, setState, latest, operatorLevel, shapeTotals, streak, scenarioOf } from "../store";
import { playerLevel } from "../progress";
import { collection, collectorTitle, RARITIES } from "../collection";
import { ShapeIcon } from "../shape/ShapeIcon";
import { parse } from "../shape/code";
const isCode = (c: string) => !!parse(c).ok;
import { syncStatus, onSync, client_ } from "../sync";
import { Card, Shape, fmt, toast, ago, copy } from "../ui/common";

function useSummary() {
  const s = useStore(x => x);
  return useMemo(() => {
    const lv = playerLevel(s);
    const cards = collection(s);
    const totals = shapeTotals(s);
    const shapes = totals.reduce((a, t) => a + t.total, 0);
    const best = [...cards].sort((a, b) => RARITIES.indexOf(b.rarity) - RARITIES.indexOf(a.rarity) || b.mastery.tier - a.mastery.tier)[0];
    return { s, lv, cards, shapes, best, op: operatorLevel(latest(s)), streak: streak(s), ct: collectorTitle(cards.length) };
  }, [s]);
}

/** Shareable profile card, drawn as SVG and turned into a PNG. */
export function Profile() {
  const m = useSummary();
  const ref = useRef<SVGSVGElement>(null);
  const name = m.s.displayName || "Factory operator";
  const top = [...m.cards].sort((a, b) => RARITIES.indexOf(b.rarity) - RARITIES.indexOf(a.rarity) || b.count - a.count).slice(0, 5);

  const png = async (): Promise<Blob> => {
    const svg = ref.current!;
    const xml = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
    await img.decode();
    const c = document.createElement("canvas");
    c.width = 1200; c.height = 630;
    c.getContext("2d")!.drawImage(img, 0, 0, 1200, 630);
    return new Promise(r => c.toBlob(b => r(b!), "image/png"));
  };
  const download = async () => { const b = await png(); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "shapez2-profile.png"; a.click(); };
  const share = async () => {
    const b = await png();
    const file = new File([b], "shapez2-profile.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: "My shapez 2 progress" }).catch(() => {});
    else { await download(); toast("Sharing isn't available here, so it was downloaded"); }
  };

  return (
    <div className="page">
      <div className="page-h"><div><h1>Profile card</h1><p className="muted">A picture of your progress to send to friends.</p></div></div>
      <Card>
        <label className="field" style={{ maxWidth: 320 }}>Name on the card<input value={m.s.displayName ?? ""} maxLength={24} placeholder="Factory operator" onChange={e => setState(x => ({ ...x, displayName: e.target.value }))} /></label>
      </Card>
      <div className="profile-wrap">
        <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" className="profile-svg" fontFamily="Space Grotesk, Segoe UI, sans-serif">
          <defs>
            <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0d1430" /><stop offset=".6" stopColor="#120a2e" /><stop offset="1" stopColor="#050814" /></linearGradient>
            <linearGradient id="pgr" x1="0" x2="1"><stop offset="0" stopColor="#3fe6f0" /><stop offset="1" stopColor="#e64cff" /></linearGradient>
            <radialGradient id="pglow" cx=".2" cy=".2" r=".7"><stop offset="0" stopColor="#3fe6f0" stopOpacity=".25" /><stop offset="1" stopColor="#3fe6f0" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="1200" height="630" rx="36" fill="url(#pbg)" />
          <rect width="1200" height="630" rx="36" fill="url(#pglow)" />
          <rect x="2" y="2" width="1196" height="626" rx="34" fill="none" stroke="url(#pgr)" strokeOpacity=".6" strokeWidth="3" />
          <g transform="translate(60 60)"><svg width="150" height="150"><ShapeIconRaw code={m.best?.code ?? "CuCuCuCu"} /></svg></g>
          <text x="240" y="98" fill="#8d96c2" fontSize="24" letterSpacing="3">SHAPEZ 2 · {scenarioOf(m.s).name.toUpperCase()}</text>
          <text x="240" y="160" fill="#e8ecff" fontSize="64" fontWeight="700">{name}</text>
          <text x="240" y="205" fill="url(#pgr)" fontSize="30" fontWeight="700">Level {m.lv.level} · {m.lv.title}</text>
          {[["Operator level", String(m.op)], ["Shapes delivered", fmt(m.shapes)], ["Cards collected", String(m.cards.length)], ["Day streak", String(m.streak)]].map(([l, v], i) => (
            <g key={l} transform={`translate(${60 + i * 275} 270)`}>
              <rect width="255" height="130" rx="20" fill="#141c3e" stroke="#7896ff" strokeOpacity=".2" />
              <text x="22" y="70" fill="#e8ecff" fontSize="48" fontWeight="700">{v}</text>
              <text x="22" y="105" fill="#8d96c2" fontSize="20">{l}</text>
            </g>
          ))}
          <text x="60" y="455" fill="#8d96c2" fontSize="20" letterSpacing="2">RAREST CARDS · {m.ct.title.toUpperCase()}</text>
          {top.map((c, i) => (
            <g key={c.code} transform={`translate(${60 + i * 140} 475)`}>
              <rect width="120" height="120" rx="18" fill="#0a0f26" stroke={c.rarity.color} strokeWidth="3" />
              <svg x="14" y="10" width="92" height="92"><ShapeIconRaw code={c.code} /></svg>
              <text x="60" y="114" fill={c.rarity.color} fontSize="13" textAnchor="middle" fontWeight="700">{c.rarity.name.toUpperCase()}</text>
            </g>
          ))}
          {!top.length && <text x="60" y="530" fill="#8d96c2" fontSize="24">No cards yet. Deliver shapes to the Vortex to start a collection.</text>}
          <text x="1140" y="600" fill="#8d96c2" fontSize="18" textAnchor="end">Factory Log</text>
        </svg>
      </div>
      <div className="row gap-s"><button className="btn primary" onClick={share}>Share</button><button className="btn" onClick={download}>Download PNG</button></div>
    </div>
  );
}

/** ShapeIcon renders its own <svg>; nested here it scales to the parent box. */
function ShapeIconRaw({ code }: { code: string }) {
  return <ShapeIcon code={code} size={150} />;
}

interface Row { user_id: string; name: string; level: number; operator: number; shapes: number; cards: number; streak: number; icon: string | null; t: string }

const SQL_HINT = "The leaderboard tables aren't set up yet. Run shapez-src/supabase/social.sql once in the Supabase SQL editor.";

/** Opt-in leaderboard of everyone who signs in with the same account system. */
export function Leaderboard() {
  const m = useSummary();
  const [sync, setSync] = useState(syncStatus());
  useEffect(() => onSync(() => setSync(syncStatus())), []);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState("");
  const [by, setBy] = useState<"level" | "operator" | "shapes" | "cards" | "streak">("level");
  const [onlyFriends, setOnlyFriends] = useState(false);
  const friends = m.s.friends ?? [];

  const load = async () => {
    try {
      const c = await client_();
      const { data, error } = await c.from("s2_leaderboard").select("*").order(by, { ascending: false }).limit(100);
      if (error) throw error;
      setRows(data as Row[]); setErr("");
    } catch (e) { setErr(/relation|does not exist|schema cache/i.test((e as Error).message) ? SQL_HINT : (e as Error).message); }
  };
  useEffect(() => { load(); }, [by]);

  const publish = async () => {
    if (!sync.user) return toast("Sign in on the Settings page first");
    const name = (m.s.displayName ?? "").trim();
    if (name.length < 2) return toast("Pick a name of 2 or more letters first");
    const c = await client_();
    const { error } = await c.from("s2_leaderboard").upsert({ user_id: sync.user.id, name, level: m.lv.level, operator: m.op, shapes: Math.round(m.shapes), cards: m.cards.length, streak: m.streak, icon: m.best?.code ?? null, t: new Date().toISOString() });
    if (error) setErr(/relation|does not exist|schema cache/i.test(error.message) ? SQL_HINT : error.message);
    else { setState(x => ({ ...x, shareStats: true })); toast("You're on the board"); load(); }
  };
  const leave = async () => {
    const c = await client_();
    await c.from("s2_leaderboard").delete().eq("user_id", sync.user!.id);
    setState(x => ({ ...x, shareStats: false })); load();
  };
  const toggleFriend = (n: string) => setState(x => ({ ...x, friends: (x.friends ?? []).includes(n) ? x.friends!.filter(f => f !== n) : [...(x.friends ?? []), n] }));
  const shown = (rows ?? []).filter(r => !onlyFriends || friends.includes(r.name) || r.user_id === sync.user?.id);

  return (
    <div className="page">
      <div className="page-h"><div><h1>Leaderboard</h1><p className="muted">Opt in to compare with friends. Only your name and the numbers below are shared.</p></div></div>
      <Card title="Your entry">
        <div className="row wrap gap-s center">
          <input value={m.s.displayName ?? ""} maxLength={24} placeholder="Display name" onChange={e => setState(x => ({ ...x, displayName: e.target.value }))} />
          <button className="btn primary" onClick={publish}>{m.s.shareStats ? "Update my entry" : "Join the leaderboard"}</button>
          {m.s.shareStats && sync.user && <button className="btn" onClick={leave}>Leave</button>}
        </div>
        {!sync.user && <p className="muted small">You need to be signed in (Settings) to join. Anyone can look.</p>}
      </Card>
      <div className="row wrap gap-s center">
        <div className="seg small">{(["level", "operator", "shapes", "cards", "streak"] as const).map(k => <button key={k} className={by === k ? "on" : ""} onClick={() => setBy(k)}>{k === "level" ? "Level" : k === "operator" ? "Operator" : k === "shapes" ? "Shapes" : k === "cards" ? "Cards" : "Streak"}</button>)}</div>
        <label className="check"><input type="checkbox" checked={onlyFriends} onChange={e => setOnlyFriends(e.target.checked)} /> Friends only ({friends.length})</label>
      </div>
      {err && <Card><p className="err small">{err}</p></Card>}
      {rows && (
        <Card>
          {shown.length === 0 ? <p className="muted">{onlyFriends ? "Star people on the full board to add them as friends." : "Nobody has joined yet. Be the first."}</p> : (
            <ol className="board">
              {shown.map((r, i) => (
                <li key={r.user_id} className={r.user_id === sync.user?.id ? "me" : ""}>
                  <span className="rank">{i + 1}</span>
                  {r.icon && isCode(r.icon) ? <ShapeIcon code={r.icon} size={40} /> : <ShapeIcon code="CuCuCuCu" size={40} />}
                  <div className="grow"><b>{r.name}</b><div className="muted small">Lv {r.level} · Operator {r.operator} · {fmt(r.shapes)} shapes · {r.cards} cards · {r.streak}🔥 · {ago(Date.parse(r.t))}</div></div>
                  <b className="board-v">{by === "shapes" ? fmt(r.shapes) : r[by]}</b>
                  {r.user_id !== sync.user?.id && <button className="linkbtn" aria-label="Friend" onClick={() => toggleFriend(r.name)}>{friends.includes(r.name) ? "★" : "☆"}</button>}
                </li>
              ))}
            </ol>
          )}
        </Card>
      )}
    </div>
  );
}

interface Rec { id: number; user_id: string; author: string; code: string; title: string; notes: string | null; rate: number | null; t: string }

/** Community recipe library: share your build notes for a shape, read other people's. */
export function Recipes({ code: initial }: { code?: string }) {
  const s = useStore(x => x);
  const [sync, setSync] = useState(syncStatus());
  useEffect(() => onSync(() => setSync(syncStatus())), []);
  const [rows, setRows] = useState<Rec[] | null>(null);
  const [err, setErr] = useState("");
  const [q, setQ] = useState(initial ?? "");
  const [form, setForm] = useState({ code: initial ?? "", title: "", notes: "", rate: "" });

  const load = async () => {
    try {
      const c = await client_();
      let r = c.from("s2_recipes").select("*").order("t", { ascending: false }).limit(60);
      if (q.trim()) r = r.ilike("code", `%${q.trim()}%`);
      const { data, error } = await r;
      if (error) throw error;
      setRows(data as Rec[]); setErr("");
    } catch (e) { setErr(/relation|does not exist|schema cache/i.test((e as Error).message) ? SQL_HINT.replace("leaderboard", "recipe") : (e as Error).message); }
  };
  useEffect(() => { load(); }, []);

  const post = async () => {
    if (!sync.user) return toast("Sign in on the Settings page first");
    if (!isCode(form.code.trim())) return toast("That isn't a shape code");
    if (!form.title.trim()) return toast("Give it a title");
    const c = await client_();
    const { error } = await c.from("s2_recipes").insert({ author: s.displayName?.trim() || "Anonymous", code: form.code.trim(), title: form.title.trim(), notes: form.notes.trim() || null, rate: form.rate ? Number(form.rate) : null });
    if (error) return setErr(error.message);
    setState(x => ({ ...x, myRecipes: { ...x.myRecipes, [form.code.trim()]: { steps: form.notes, count: 1, t: Date.now() } } }));
    setForm({ code: "", title: "", notes: "", rate: "" }); toast("Shared"); load();
  };
  const del = async (id: number) => { const c = await client_(); await c.from("s2_recipes").delete().eq("id", id); load(); };

  return (
    <div className="page">
      <div className="page-h"><div><h1>Recipe library</h1><p className="muted">Build notes from other players: layouts, tricks, and rates they reached.</p></div></div>
      <Card title="Share a build">
        <div className="form-grid">
          <label className="field">Shape code<input value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} placeholder="CuCuCuCu" /></label>
          <label className="field">Title<input value={form.title} maxLength={60} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Compact 4-floor line" /></label>
          <label className="field">Shapes/min reached<input type="number" value={form.rate} onChange={e => setForm({ ...form, rate: e.target.value })} /></label>
        </div>
        <label className="field">Notes<textarea rows={4} maxLength={2000} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="What goes where, which floor, any blueprint code…" /></label>
        <div className="row gap-s top-s"><button className="btn primary" onClick={post}>Share</button>{!sync.user && <span className="muted small">Sign in on Settings to share.</span>}</div>
      </Card>
      <div className="row gap-s"><input className="filter" value={q} onChange={e => setQ(e.target.value)} placeholder="Filter by shape code" onKeyDown={e => e.key === "Enter" && load()} /><button className="btn" onClick={load}>Search</button></div>
      {err && <Card><p className="err small">{err}</p></Card>}
      <div className="recipe-list">
        {(rows ?? []).map(r => (
          <Card key={r.id}>
            <div className="row gap center">
              {isCode(r.code) ? <Shape code={r.code} size={64} /> : null}
              <div className="grow">
                <b>{r.title}</b>
                <div className="muted small">by {r.author} · {ago(Date.parse(r.t))}{r.rate ? ` · ${r.rate}/min` : ""}</div>
                <code className="small" onClick={() => copy(r.code)}>{r.code}</code>
              </div>
              {r.user_id === sync.user?.id && <button className="linkbtn" onClick={() => del(r.id)}>Delete</button>}
            </div>
            {r.notes && <p className="pre small">{r.notes}</p>}
          </Card>
        ))}
        {rows && rows.length === 0 && <p className="muted">No recipes here yet.</p>}
      </div>
    </div>
  );
}
