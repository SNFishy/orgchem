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
import { useStore, setState } from "./store";
import { playerLevel } from "./progress";
import { levelFromXp } from "./data/stats";
import { useMemo } from "react";
import { ShapeIcon } from "./shape/ShapeIcon";
import { syncStatus, onSync } from "./sync";

const NAV = [
  { path: "", label: "Home", icon: "CuCuCuCu" },
  { path: "stats", label: "Stats & progress", icon: "CcCcP-P-:WwWwCcCc:----WwWw" },
  { path: "operator", label: "Operator", icon: "RbRbRbRb:CrCrCrCr" },
  { path: "totals", label: "Totals", icon: "WyWyWyWy" },
  { path: "make", label: "Generator", icon: "SrSgSbSy" },
  { path: "index", label: "Index", icon: "RuCuRuCu" },
  { path: "daily", label: "Daily challenge", icon: "CrCgCbCy" },
  { path: "plan", label: "Goal planner", icon: "RyP-RyP-:SwRuSwRu" },
  { path: "history", label: "History", icon: "Cw--Cw--" },
  { path: "steam", label: "Achievements", icon: "SySySySy" },
];
const MORE = [
  { path: "import", label: "Import save", icon: "P-P-P-P-:CuCuCuCu" },
  { path: "settings", label: "Settings", icon: "cwcwcwcw" },
];
const TABS = ["", "stats", "make", "index", "more"];

function More() {
  return (
    <div className="page">
      <h1>More</h1>
      <div className="more-grid">
        {[...NAV, ...MORE].filter(n => !TABS.includes(n.path)).map(n => (
          <a key={n.path} href={`#/${n.path}`} className="more-item"><ShapeIcon code={n.icon} size={44} /><span>{n.label}</span></a>
        ))}
      </div>
    </div>
  );
}

export function App() {
  const [page, arg] = useRoute();
  const [sync, setSync] = useState(syncStatus());
  useEffect(() => onSync(() => setSync(syncStatus())), []);
  const cur = page === "shape" ? "index" : page;
  const st = useStore(x => x);
  const lv = useMemo(() => playerLevel(st), [st]);
  const seen = levelFromXp(st.seenXp ?? 0).level;
  const levelUp = lv.level > seen && (st.seenXp ?? 0) > 0;
  useEffect(() => { if ((st.seenXp ?? 0) === 0 && lv.xp > 0) setState(x => ({ ...x, seenXp: lv.xp }), { touch: false }); }, [lv.xp]);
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
    default: body = <Home />;
  }
  return (
    <div className="app">
      <nav className="side">
        <a className="brand" href="#/"><ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={36} /><span>Factory&nbsp;Log<small>for shapez 2</small></span></a>
        {[...NAV, ...MORE].map(n => (
          <a key={n.path} href={`#/${n.path}`} className={cur === n.path ? "on" : ""}><ShapeIcon code={n.icon} size={26} />{n.label}</a>
        ))}
        <div className="side-foot">{chip}<div className={`sync-dot s-${sync.state}`} title={sync.msg}>{sync.user ? "Synced" : "Not syncing"}</div></div>
      </nav>
      <header className="top">
        <a className="brand" href="#/"><ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={30} /><span>Factory Log</span></a>
        <div className="row gap-s center">
          {chip}
          <a className="icon-btn" href="#/import" aria-label="Import save">⬆</a>
          <a className={`icon-btn sync-${sync.state}`} href="#/settings" aria-label="Settings">⚙</a>
        </div>
      </header>
      <main>{body}</main>
      <nav className="tabbar">
        {TABS.map(p => {
          const n = p === "more" ? { path: "more", label: "More", icon: "cwcwcwcw" } : NAV.find(x => x.path === p)!;
          const on = p === "more" ? !TABS.slice(0, 4).includes(cur) : cur === p;
          return <a key={p} href={`#/${p}`} className={on ? "on" : ""}><ShapeIcon code={n.icon} size={24} /><span>{p === "make" ? "Make" : p === "stats" ? "Stats" : n.label}</span></a>;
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
