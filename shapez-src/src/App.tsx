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
import { ShapeIcon } from "./shape/ShapeIcon";
import { syncStatus, onSync } from "./sync";

const NAV = [
  { path: "", label: "Home", icon: "CuCuCuCu" },
  { path: "operator", label: "Operator", icon: "RbRbRbRb:CrCrCrCr" },
  { path: "totals", label: "Totals", icon: "WyWyWyWy" },
  { path: "make", label: "Generator", icon: "SrSgSbSy" },
  { path: "index", label: "Index", icon: "RuCuRuCu" },
];
const MORE = [
  { path: "import", label: "Import save", icon: "P-P-P-P-:CuCuCuCu" },
  { path: "settings", label: "Settings", icon: "cwcwcwcw" },
];

export function App() {
  const [page, arg] = useRoute();
  const [sync, setSync] = useState(syncStatus());
  useEffect(() => onSync(() => setSync(syncStatus())), []);
  const cur = page === "shape" ? "index" : page;
  let body;
  switch (page) {
    case "operator": body = <Operator />; break;
    case "totals": body = <Totals />; break;
    case "make": body = <Generator initial={arg} />; break;
    case "index": body = <IndexPage />; break;
    case "shape": body = <ShapePage code={arg ?? ""} key={arg} />; break;
    case "import": body = <Import />; break;
    case "settings": body = <Settings />; break;
    default: body = <Home />;
  }
  return (
    <div className="app">
      <nav className="side">
        <a className="brand" href="#/"><ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={36} /><span>Factory&nbsp;Log<small>for shapez 2</small></span></a>
        {[...NAV, ...MORE].map(n => (
          <a key={n.path} href={`#/${n.path}`} className={cur === n.path ? "on" : ""}><ShapeIcon code={n.icon} size={26} />{n.label}</a>
        ))}
        <div className={`sync-dot s-${sync.state}`} title={sync.msg}>{sync.user ? "Synced" : "Not syncing"}</div>
      </nav>
      <header className="top">
        <a className="brand" href="#/"><ShapeIcon code="cwRwcwCw:cwcwcwcw:CcCcCcCc:CcCcCcCc" size={30} /><span>Factory Log</span></a>
        <div className="row gap-s">
          <a className="icon-btn" href="#/import" aria-label="Import save">⬆</a>
          <a className={`icon-btn sync-${sync.state}`} href="#/settings" aria-label="Settings">⚙</a>
        </div>
      </header>
      <main>{body}</main>
      <nav className="tabbar">
        {NAV.map(n => (
          <a key={n.path} href={`#/${n.path}`} className={cur === n.path ? "on" : ""}><ShapeIcon code={n.icon} size={24} /><span>{n.label}</span></a>
        ))}
      </nav>
      <Toast />
    </div>
  );
}
