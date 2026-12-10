import { useEffect, useState } from "react";
import { useRoute, Toast } from "./ui/common";
import { Home } from "./pages/Home";
import { Operator } from "./pages/Operator";
import { Totals } from "./pages/Totals";
import { Generator } from "./pages/Generator";
import { IndexPage } from "./pages/IndexPage";
import { ShapePage } from "./pages/ShapePage";
import { Import } from "./pages/Import";
import { Settings } from "./pages/Settings";
import { Planner } from "./pages/Planner";
import { History } from "./pages/History";
import { Challenge } from "./pages/Challenge";
import { Steam } from "./pages/Steam";
import { Stats } from "./pages/Stats";
import { Collection } from "./pages/Collection";
import { Difficulty } from "./pages/Difficulty";
import { Quests, Quiz, Compare, Wires } from "./pages/Extras";
import { Blueprints, Platforms } from "./pages/Builds";
import { Profile, Leaderboard, Recipes, Swaps } from "./pages/Social";
import { Album } from "./pages/Album";
import { Session } from "./pages/Session";
import { Hints } from "./pages/Hints";
import { Wrapped, Records } from "./pages/Wrapped";
import { CanMake } from "./pages/CanMake";
import { Palette, openPalette } from "./ui/Palette";
import { HoverPreview } from "./ui/common";
import { collection } from "./collection";
import { toast } from "./ui/common";
import { notify, streakReminder } from "./notify";
import { startLive } from "./live";
import { rateDrops } from "./alerts";
import { streak } from "./store";
import { useStore, setState } from "./store";
import { playerLevel } from "./progress";
import { levelFromXp } from "./data/stats";
import { useMemo } from "react";
import { ShapeIcon } from "./shape/ShapeIcon";
import { DifficultyPicker } from "./ui/DifficultyPicker";
import { GROUPS, Group } from "./nav";
import { syncStatus, onSync } from "./sync";

const groupOf = (path: string) => GROUPS.find(g => g.items.some(i => i.path === path)) ?? GROUPS[0];
const TABS = ["home", "cards", "progress", "shapes", "more"];

function More() {
  return (
    <div className="page">
      <h1>More</h1>
      {GROUPS.filter(g => !TABS.includes(g.id)).map(g => (
        <section key={g.id} className="more-sec">
          <h2 className="eyebrow">{g.label}</h2>
          <div className="more-grid">
            {g.items.map(n => <a key={n.path} href={`#/${n.path}`} className="more-item"><ShapeIcon code={n.icon} size={44} /><span>{n.label}</span></a>)}
          </div>
        </section>
      ))}
    </div>
  );
}

function SubNav({ g, cur }: { g: Group; cur: string }) {
  if (g.items.length < 2) return null;
  return (
    <nav className="subnav" aria-label={g.label}>
      {g.items.map(i => <a key={i.path} href={`#/${i.path}`} className={cur === i.path ? "on" : ""}><ShapeIcon code={i.icon} size={20} />{i.label}</a>)}
    </nav>
  );
}

export function App() {
  const [page, arg, arg2] = useRoute();
  const [sync, setSync] = useState(syncStatus());
  useEffect(() => onSync(() => setSync(syncStatus())), []);
  const cur = page === "shape" ? "index" : page === "more" ? "more" : (page ?? "");
  const grp = cur === "more" ? { id: "more", label: "More", icon: "", items: [] } as Group : groupOf(cur);
  const st = useStore(x => x);
  const lv = useMemo(() => playerLevel(st), [st]);
  const seen = levelFromXp(st.seenXp ?? 0).level;
  const levelUp = lv.level > seen && (st.seenXp ?? 0) > 0;
  useEffect(() => { if ((st.seenXp ?? 0) === 0 && lv.xp > 0) setState(x => ({ ...x, seenXp: lv.xp }), { touch: false }); }, [lv.xp]);
  useEffect(() => { if (levelUp) notify(`Level ${lv.level}!`, lv.title, "level"); }, [levelUp, lv.level]);
  // A shape becomes a card the first time it has been delivered.
  const cards = useMemo(() => collection(st), [st]);
  useEffect(() => {
    const fresh = cards.filter(c => !st.collected?.[c.code]);
    if (!fresh.length) return;
    const first = Object.keys(st.collected ?? {}).length === 0 && fresh.length > 3;
    setState(x => ({ ...x, collected: { ...x.collected, ...Object.fromEntries(fresh.map(c => [c.code, { t: Date.now(), seen: first }])) } }), { touch: false });
    if (first) { toast(`${fresh.length} cards added to your collection`); return; }
    const best = [...fresh].sort((a, b) => b.rarity.div - a.rarity.div)[0];
    toast(fresh.length > 1 ? `${fresh.length} new cards! Best: ${best.rarity.name}` : `New ${best.rarity.name} card: ${best.name}`);
    notify("New card unlocked", `${best.rarity.name}: ${best.name}`, "card");
  }, [cards]);
  useEffect(() => {
    if (st.live) startLive();
    const today = new Date().toDateString();
    streakReminder(streak(st), [...st.snapshots, ...st.log].some(x => new Date(x.t).toDateString() === today));
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = st.theme || "vortex"; }, [st.theme]);
  useEffect(() => { document.documentElement.dataset.diff = st.scenario; }, [st.scenario]);
  // Tell me when a goal line slows down a lot between updates (once per update).
  const lastSnap = st.snapshots.at(-1)?.id;
  useEffect(() => {
    if (!lastSnap || localStorage.getItem("s2:alerted") === lastSnap) return;
    localStorage.setItem("s2:alerted", lastSnap);
    const d = rateDrops(st);
    if (!d.length) return;
    toast(`⚠ ${d[0].name} slowed down ${Math.round(d[0].drop * 100)}%`);
    notify("A goal line slowed down", d.map(x => `${x.name}: ${Math.round(x.drop * 100)}% down`).join(", "), "rate");
  }, [lastSnap]);
  const chip = <a className="lvchip" href="#/stats" title={`${lv.xp.toLocaleString()} XP`}><b>Lv {lv.level}</b><span className="lvbar"><i style={{ width: `${lv.frac * 100}%` }} /></span></a>;
  let body;
  switch (page) {
    case "operator": body = <Operator />; break;
    case "totals": body = <Totals />; break;
    case "make": body = <Generator initial={arg} />; break;
    case "index": body = <IndexPage />; break;
    case "shape": body = <ShapePage code={arg ?? ""} key={arg} />; break;
    case "import": body = <Import />; break;
    case "settings": body = <Settings />; break;
    case "plan": body = <Planner />; break;
    case "history": body = <History />; break;
    case "daily": body = <Challenge />; break;
    case "steam": body = <Steam />; break;
    case "more": body = <More />; break;
    case "stats": body = <Stats />; break;
    case "collection": body = <Collection />; break;
    case "difficulty": body = <Difficulty />; break;
    case "quests": body = <Quests />; break;
    case "quiz": body = <Quiz />; break;
    case "compare": body = <Compare a={arg} b={arg2} key={`${arg}/${arg2}`} />; break;
    case "wires": body = <Wires />; break;
    case "blueprints": body = <Blueprints />; break;
    case "platforms": body = <Platforms />; break;
    case "profile": body = <Profile />; break;
    case "leaderboard": body = <Leaderboard />; break;
    case "recipes": body = <Recipes code={arg} />; break;
    case "album": body = <Album />; break;
    case "session": body = <Session />; break;
    case "hints": body = <Hints />; break;
    case "wrapped": body = <Wrapped />; break;
    case "records": body = <Records />; break;
    case "canmake": body = <CanMake />; break;
    case "swaps": body = <Swaps />; break;
    default: body = <Home />;
  }
  return (
    <div className="app">
      <nav className="side">
        <a className="brand" href="#/"><ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={36} /><span>Factory&nbsp;Log<small>for shapez 2</small></span></a>
        <DifficultyPicker />
        <button className="search-btn" onClick={openPalette}><span>⌕ Search</span><kbd>Ctrl K</kbd></button>
        <div className="side-groups">
          {GROUPS.map(g => {
            const on = grp.id === g.id;
            return (
              <div key={g.id} className={`sgroup ${on ? "open" : ""}`}>
                <a href={`#/${g.items[0].path}`} className={`sg-h ${on ? "on" : ""}`}><ShapeIcon code={g.icon} size={26} />{g.label}{g.items.length > 1 && <span className="sg-n">{g.items.length}</span>}</a>
                {on && g.items.length > 1 && <div className="sg-items">{g.items.map(i => <a key={i.path} href={`#/${i.path}`} className={cur === i.path ? "on" : ""}>{i.label}</a>)}</div>}
              </div>
            );
          })}
        </div>
        <div className="side-foot">{chip}<div className={`sync-dot s-${sync.state}`} title={sync.msg}>{sync.user ? "Synced" : "Not syncing"}</div></div>
      </nav>
      <header className="top">
        <div className="row gap-s center"><a className="brand" href="#/"><ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={30} /></a><DifficultyPicker compact /></div>
        <div className="row gap-s center">
          {chip}
          <button className="icon-btn" onClick={openPalette} aria-label="Search">⌕</button>
          <a className={`icon-btn sync-${sync.state}`} href="#/settings" aria-label="Settings">⚙</a>
        </div>
      </header>
      <main key={st.scenario}><SubNav g={grp} cur={cur} />{body}</main>
      <nav className="tabbar">
        {TABS.map(id => {
          const g = GROUPS.find(x => x.id === id);
          const on = id === "more" ? !TABS.includes(grp.id) : grp.id === id;
          return <a key={id} href={`#/${g ? g.items[0].path : "more"}`} className={on ? "on" : ""}><ShapeIcon code={g?.icon ?? "cwcwcwcw"} size={24} /><span>{id === "cards" ? "Cards" : g?.label ?? "More"}</span></a>;
        })}
      </nav>
      <Toast />
      <Palette />
      <HoverPreview />
      {levelUp && (
        <div className="levelup" role="dialog" aria-label="Level up" onClick={() => setState(x => ({ ...x, seenXp: lv.xp }), { touch: false })}>
          <div className="lu-card">
            <div className="confetti">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ ["--i" as string]: i } as React.CSSProperties} />)}</div>
            <ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={120} />
            <div className="eyebrow">Level up!</div>
            <h2>Level {lv.level}</h2>
            <p>{lv.title}</p>
            <button className="btn primary">Nice</button>
          </div>
        </div>
      )}
    </div>
  );
}
