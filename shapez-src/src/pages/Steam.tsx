import { useEffect, useState } from "react";
import { useStore, setState } from "../store";
import { steamAchievements, syncStatus, onSync } from "../sync";
import { Card, Bar } from "../ui/common";

type Data = Awaited<ReturnType<typeof steamAchievements>>;
const CACHE = "s2:steam";

export function Steam() {
  const s = useStore(x => x);
  const [profile, setProfile] = useState(s.steamId ?? "");
  const [data, setData] = useState<Data | null>(() => { try { return JSON.parse(localStorage.getItem(CACHE) || "null"); } catch { return null; } });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState(syncStatus().user);
  const [filter, setFilter] = useState<"all" | "got" | "todo">("all");
  useEffect(() => onSync(() => setUser(syncStatus().user)), []);

  const load = async () => {
    setBusy(true); setErr("");
    try {
      const d = await steamAchievements(profile);
      setData(d);
      localStorage.setItem(CACHE, JSON.stringify(d));
      setState(st => ({ ...st, steamId: profile }));
    } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  };

  const list = (data?.achievements ?? []).filter(a => filter === "all" || (filter === "got" ? a.unlocked : !a.unlocked))
    .sort((a, b) => Number(b.unlocked) - Number(a.unlocked) || (b.globalPercent ?? 0) - (a.globalPercent ?? 0));
  const got = data?.achievements.filter(a => a.unlocked).length ?? 0;
  const total = data?.achievements.length ?? 0;

  return (
    <div className="page">
      <div className="page-h"><div><h1>Steam achievements</h1><p className="muted">Your shapez 2 achievements, straight from Steam.</p></div></div>
      <Card>
        {!user ? <p>Sign in on the <a href="#/settings">Settings</a> page first, so your Steam key can only be used by you.</p> : (
          <div className="row wrap gap-s">
            <input className="grow" placeholder="Steam profile link, custom URL name, or 17-digit ID" value={profile} onChange={e => setProfile(e.target.value)} onKeyDown={e => e.key === "Enter" && load()} />
            <button className="btn primary" disabled={!profile || busy} onClick={load}>{busy ? "Loading…" : data ? "Refresh" : "Load achievements"}</button>
          </div>
        )}
        {err && <p className="err small">{err}</p>}
        {data && (
          <div className="top-s">
            <div className="row between"><b>{got} / {total} unlocked</b><span className="muted small">{total ? Math.round((got / total) * 100) : 0}%</span></div>
            <Bar value={total ? got / total : 0} tone="gold" />
          </div>
        )}
      </Card>
      {data && (
        <Card title="Achievements" action={<div className="seg small"><button className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>All</button><button className={filter === "got" ? "on" : ""} onClick={() => setFilter("got")}>Unlocked</button><button className={filter === "todo" ? "on" : ""} onClick={() => setFilter("todo")}>To do</button></div>}>
          <div className="ach-grid">
            {list.map(a => (
              <div key={a.id} className={`ach ${a.unlocked ? "got" : ""}`}>
                <img src={a.unlocked ? a.icon : a.iconGray} alt="" width={52} height={52} loading="lazy" />
                <div>
                  <b>{a.name}</b>
                  <span>{a.hidden && !a.unlocked && !a.description ? "Hidden achievement" : a.description}</span>
                  <span className="muted">{a.unlocked && a.unlockTime ? `Unlocked ${new Date(a.unlockTime * 1000).toLocaleDateString()}` : "Locked"}{a.globalPercent !== null ? ` · ${a.globalPercent.toFixed(1)}% of players` : ""}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
      <Card title="One-time setup">
        <ol className="small setup">
          <li>Get a free Steam Web API key at <a href="https://steamcommunity.com/dev/apikey" target="_blank" rel="noreferrer">steamcommunity.com/dev/apikey</a> (any domain name works).</li>
          <li>In your Supabase dashboard, open <b>Edge Functions → Secrets</b> and add <code>STEAM_API_KEY</code> with that key.</li>
          <li>Open <b>Edge Functions → Deploy a new function → Via editor</b>, name it <code>steam-achievements</code>, and paste in the code from <code>shapez-src/supabase/functions/steam-achievements/index.ts</code> in the repo.</li>
          <li>In Steam, set <b>Profile → Edit profile → Privacy → Game details</b> to Public.</li>
        </ol>
      </Card>
    </div>
  );
}
