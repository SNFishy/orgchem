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
import { Profile, Leaderboard, Recipes } from "./pages/Social";
import { collection } from "./collection";
import { toast } from "./ui/common";
import { notify, streakReminder } from "./notify";
import { startLive } from "./live";
import { streak } from "./store";
import { useStore, setState } from "./store";
import { playerLevel } from "./progress";
import { levelFromXp } from "./data/stats";
import { useMemo } from "react";
import { ShapeIcon } from "./shape/ShapeIcon";
import { DifficultyPicker } from "./ui/DifficultyPicker";
import { syncStatus, onSync } from "./sync";

type Item = { path: string; label: string; icon: string };
type Group = { id: string; label: string; icon: string; items: Item[] };
/** Broad sections; each has its own pages, shown as sub-tabs. */
export const GROUPS: Group[] = [
  { id: "home", label: "Home", icon: "CuCuCuCu", items: [{ path: "", label: "Home", icon: "CuCuCuCu" }] },
  { id: "cards", label: "Collection", icon: "cmRmcmCm:SyScSySc", items: [
    { path: "collection", label: "Cards", icon: "cmRmcmCm:SyScSySc" },
    { path: "quests", label: "Weekly quests", icon: "CgCgCgCg:Sy--Sy--" },
    { path: "daily", label: "Daily challenge", icon: "CrCgCbCy" },
    { path: "quiz", label: "Shape quiz", icon: "RmRmRmRm" },
  ] },
  { id: "progress", label: "Progress", icon: "CcCcP-P-:WwWwCcCc:----WwWw", items: [
    { path: "difficulty", label: "Overview", icon: "RrRrRrRr:SwSwSwSw" },
    { path: "stats", label: "Stats & level", icon: "CcCcP-P-:WwWwCcCc:----WwWw" },
    { path: "operator", label: "Operator", icon: "RbRbRbRb:CrCrCrCr" },
    { path: "totals", label: "Shape totals", icon: "WyWyWyWy" },
    { path: "history", label: "History", icon: "Cw--Cw--" },
    { path: "plan", label: "Goal planner", icon: "RyP-RyP-:SwRuSwRu" },
    { path: "steam", label: "Achievements", icon: "SySySySy" },
  ] },
  { id: "shapes", label: "Shapes", icon: "SrSgSbSy", items: [
    { path: "make", label: "Generator", icon: "SrSgSbSy" },
    { path: "index", label: "Index", icon: "RuCuRuCu" },
    { path: "compare", label: "Compare", icon: "CrCr----:----CbCb" },
    { path: "recipes", label: "Recipe library", icon: "SbSbRbRb" },
  ] },
  { id: "factory", label: "Factory", icon: "CwCwCwCw:RuRuRuRu", items: [
    { path: "blueprints", label: "Blueprints", icon: "RbRbRbRb" },
    { path: "platforms", label: "Platform planner", icon: "CwCwCwCw:RuRuRuRu" },
    { path: "wires", label: "Wires helper", icon: "WgWgWgWg" },
  ] },
  { id: "friends", label: "Friends", icon: "SySySySy:CyCyCyCy", items: [
    { path: "leaderboard", label: "Leaderboard", icon: "SySySySy:CyCyCyCy" },
    { path: "profile", label: "Profile card", icon: "CmCmCmCm:RwRwRwRw" },
  ] },
  { id: "data", label: "Save & settings", icon: "P-P-P-P-:CuCuCuCu", items: [
    { path: "import", label: "Import save", icon: "P-P-P-P-:CuCuCuCu" },
    { path: "settings", label: "Settings", icon: "cwcwcwcw" },
  ] },
];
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
    default: body = <Home />;
  }
  return (
    <div className="app">
      <nav className="side">
        <a className="brand" href="#/"><ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={36} /><span>Factory&nbsp;Log<small>for shapez 2</small></span></a>
        <DifficultyPicker />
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
          <a className="icon-btn" href="#/import" aria-label="Import save">⬆</a>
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
