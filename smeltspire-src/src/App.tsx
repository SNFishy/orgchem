import { useEffect, useRef, useState } from "react";
import { store } from "./game/store";
import { ITEM } from "./game/items";
import { fmt, fmtTime, lg, money, pow10 } from "./game/num";
import { modeOf } from "./game/modes";
import { ECON } from "./game/econ";
import { Factory2D } from "./render/Factory2D";
import { Factory3D } from "./render/Factory3D";
import { useGame, useUI } from "./ui/hooks";
import { rotateTool, setUI, uiState, type Tab } from "./ui/uiState";
import { BuildPanel, ItemInfo } from "./ui/Build";
import { FoundryPanel, RebirthPanel, UpgradesPanel } from "./ui/Layers";
import { StatsPanel } from "./ui/Stats";
import { AwardsPanel, ModesPanel, SettingsPanel } from "./ui/Misc";
import { OnlinePanel } from "./ui/Online";
import { ItemIcon, ItemMeta, Bar } from "./ui/common";
import { sfx } from "./ui/sfx";

const TABS: [Tab, string, string][] = [
  ["build", "Build", "▦"], ["rebirth", "Rebirth", "↻"], ["upgrades", "Upgrades", "★"], ["foundry", "Foundry", "⚒"], ["stats", "Stats", "📊"],
  ["modes", "Modes", "◈"], ["awards", "Awards", "🏅"], ["online", "Online", "☁"], ["settings", "Settings", "⚙"],
];

export function App() {
  const g = useGame();
  const ui = useUI();
  useKeys();
  return (
    <div className={"app" + (ui.panel ? " with-panel" : "")} style={{ ["--mode" as string]: modeOf(g.save.mode).color }}>
      <Hud />
      <main className="stage">
        {ui.view === "2d" ? <Factory2D /> : <Factory3D />}
        <ToolBar />
        <Selected />
        <Toasts />
        <Tips />
      </main>
      <aside className={"panel" + (ui.panel ? " open" : "")}>
        <nav className="tabs">
          {TABS.map(([k, label, icon]) => (
            <button key={k} className={ui.tab === k ? "on" : ""} onClick={() => setUI({ tab: k, panel: ui.tab === k ? !ui.panel : true })} title={label}>
              <span className="ti">{icon}</span><span className="tl">{label}</span>{k === "rebirth" && g.livesNow() > 0 ? <span className="dot" /> : null}
            </button>
          ))}
        </nav>
        {ui.panel && (
          <div className="panel-scroll">
            {ui.tab === "build" && <BuildPanel />}
            {ui.tab === "rebirth" && <RebirthPanel />}
            {ui.tab === "upgrades" && <UpgradesPanel />}
            {ui.tab === "foundry" && <FoundryPanel />}
            {ui.tab === "stats" && <StatsPanel />}
            {ui.tab === "modes" && <ModesPanel />}
            {ui.tab === "awards" && <AwardsPanel />}
            {ui.tab === "online" && <OnlinePanel />}
            {ui.tab === "settings" && <SettingsPanel />}
          </div>
        )}
      </aside>
      {ui.previewId && <ItemInfo id={ui.previewId} />}
      <Offline />
    </div>
  );
}

function Hud() {
  const g = useGame();
  const ui = useUI();
  const s = g.save;
  const cashRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const f = () => { raf = requestAnimationFrame(f); if (cashRef.current) cashRef.current.textContent = money(store.cash); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, []);
  const m = modeOf(s.mode);
  const lives = g.livesNow();
  const prog = Math.max(0, Math.min(1, lg(g.cash) / g.priceLog()));
  return (
    <header className="hud">
      <div className="brand"><span className="logo">▲</span><span className="bt">Smeltspire</span></div>
      <div className="cash"><span ref={cashRef} className="cash-num">{money(g.cash)}</span><span className="rate">{g.rateLog > -999 ? `${money(pow10(g.rateLog))}/s` : "—/s"}</span></div>
      <button className={"life" + (lives > 0 ? " ready" : "")} onClick={() => setUI({ tab: "rebirth", panel: true })} title="Rebirth">
        <span>Life {s.life.toLocaleString()}</span>
        <Bar value={prog} color={lives > 0 ? "var(--good)" : undefined} />
        <span className="small">{lives > 0 ? `Rebirth ready +${lives}` : `next ${money(g.price())}`}</span>
      </button>
      <div className="layers">
        {(s.prestiges > 0 || s.life >= ECON.prestigeLives * 0.5) && <span title="Prestiges" className="gold-t">♛ {fmt(s.prestiges)}</span>}
        {(s.ascensions > 0 || s.prestiges >= ECON.ascPrestiges * 0.5) && <span title="Ascensions" className="cyan-t">✧ {fmt(s.ascensions)}</span>}
        {s.reincarnations > 0 && <span title="Reincarnations" className="pink-t">☯ {fmt(s.reincarnations)}</span>}
        {s.boost.until > Date.now() && <span className="boost" title="Pod boost">×{fmt(pow10(s.boost.log))} {fmtTime(s.boost.until - Date.now())}</span>}
      </div>
      <div className="hud-right">
        <button className="mode-chip" onClick={() => setUI({ tab: "modes", panel: true })} style={{ color: m.color, borderColor: m.color + "88" }}>{m.name}</button>
        <button className="ghost small" onClick={() => setUI({ view: ui.view === "2d" ? "3d" : "2d" })} title="Switch view (V)">{ui.view === "2d" ? "3D" : "2D"}</button>
        <button className="ghost small hide-phone" onClick={() => setUI({ panel: !ui.panel })} title="Toggle the side panel">{ui.panel ? "⇥" : "⇤"}</button>
      </div>
    </header>
  );
}

function ToolBar() {
  const ui = useUI();
  const g = useGame();
  const t = ui.tool;
  const d = t.kind === "place" ? ITEM[t.id] : null;
  return (
    <div className="toolbar">
      <button className={t.kind === "select" && ui.moving == null ? "on" : ""} onClick={() => setUI({ tool: { kind: "select" }, moving: null })} title="Select (Esc)">☝</button>
      <button className={t.kind === "remove" ? "on danger-t" : ""} onClick={() => setUI({ tool: t.kind === "remove" ? { kind: "select" } : { kind: "remove" }, selected: null })} title="Pick up machines (X)">✕</button>
      <button onClick={rotateTool} title="Rotate (R)" style={{ transform: `rotate(${ui.rot * 90}deg)` }}>➜</button>
      {d && (
        <div className="placing">
          <ItemIcon id={d.id} size={28} />
          <div><div className="name">{d.name}</div><div className="small muted">{(g.save.inv[d.id] ?? 0) > 0 ? `${g.save.inv[d.id]} in storage` : d.source === "shop" ? (d.cost ? money(g.shopCost(d)) + " each" : "free") : "none left"}</div></div>
          <button className="ghost small" onClick={() => setUI({ tool: { kind: "select" } })}>Done</button>
        </div>
      )}
      {ui.moving != null && <div className="placing"><div className="name">Tap where it should go</div><button className="ghost small" onClick={() => setUI({ moving: null })}>Cancel</button></div>}
    </div>
  );
}

function Selected() {
  const ui = useUI();
  const g = useGame();
  if (ui.selected == null) return null;
  const p = g.save.placed.find((q) => q.uid === ui.selected);
  if (!p) return null;
  const d = ITEM[p.id];
  const st = g.save.items[p.id];
  return (
    <div className="selected-card">
      <div className="row gap">
        <ItemIcon id={d.id} size={44} />
        <div className="grow"><div className="name">{d.name}</div><ItemMeta d={d} /><div className="desc">{d.desc}</div>
          {st && <div className="small muted">{d.kind === "dropper" ? `${st.dropped.toLocaleString()} ore dropped` : d.kind === "upgrader" ? `${st.ups.toLocaleString()} ore upgraded` : d.kind === "furnace" ? `${st.sold.toLocaleString()} ore sold` : ""}</div>}
        </div>
        <button className="close" onClick={() => setUI({ selected: null })}>×</button>
      </div>
      <div className="row gap wrap">
        <button onClick={() => { g.rotate(p.uid); sfx("click"); }}>Rotate</button>
        <button onClick={() => setUI({ moving: p.uid, selected: null })}>Move</button>
        <button onClick={() => { g.remove(p.uid); setUI({ selected: null }); sfx("remove"); }}>Pick up</button>
        <button className="ghost" onClick={() => setUI({ tool: { kind: "place", id: p.id }, rot: p.rot, selected: null })}>Place more</button>
        <button className="ghost" onClick={() => setUI({ previewId: p.id })}>3D / info</button>
      </div>
    </div>
  );
}

function Tips() {
  const g = useGame();
  const [hide, setHide] = useState(localStorage.getItem("ss:tips") === "1");
  if (hide || g.save.c.all.rebirths > 0) return null;
  const close = () => { localStorage.setItem("ss:tips", "1"); setHide(true); };
  return (
    <div className="tips">
      <div className="row"><b className="grow">How to play</b><button className="close" onClick={close}>×</button></div>
      <ol>
        <li><b>Droppers</b> drop ore onto <b>belts</b>. Belts carry it into a <b>furnace</b>, which sells it.</li>
        <li><b>Upgraders</b> multiply ore that passes through. Drop one straight onto a belt to swap it in. Each type works once per ore.</li>
        <li>Pick something in <b>Build</b>, then tap or drag on the floor. Drag belts to lay a line. R rotates.</li>
        <li>When the bar fills, <b>Rebirth</b>: shop machines go, you get a reward that stays. Extra cash skips lives.</li>
        <li>Life 1,000 unlocks <b>Prestige</b>. 1,000 prestiges unlock <b>Ascension</b>.</li>
      </ol>
      <button className="small" onClick={close}>Got it</button>
    </div>
  );
}

function Toasts() {
  const g = useGame();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(i); }, []);
  return <div className="toasts">{g.toasts.filter((t) => now - t.t < 4500).map((t) => <div key={t.id} className={"toast " + t.kind}>{t.text}</div>)}</div>;
}

function Offline() {
  const g = useGame();
  const o = g.lastOffline;
  if (!o) return null;
  return (
    <div className="modal-back" onClick={() => { g.lastOffline = null; g.emit(); }}>
      <div className="modal small-modal">
        <h2>Welcome back</h2>
        <p>You were away for {fmtTime(o.ms)}. Your night shift earned <b>{money(o.cash)}</b>.</p>
        <button className="primary" onClick={() => { g.lastOffline = null; g.emit(); }}>Collect</button>
      </div>
    </div>
  );
}

function useKeys() {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT" || (e.target as HTMLElement)?.tagName === "TEXTAREA") return;
      const ui = uiState();
      if (e.key === "r" || e.key === "R") {
        if (ui.selected != null && ui.tool.kind === "select") store.rotate(ui.selected); else rotateTool();
      } else if (e.key === "Escape") setUI({ tool: { kind: "select" }, selected: null, moving: null, previewId: null });
      else if (e.key === "x" || e.key === "X") setUI({ tool: ui.tool.kind === "remove" ? { kind: "select" } : { kind: "remove" } });
      else if (e.key === "q" || e.key === "Q") { const h = ui.hover; const p = h ? store.at(h.x, h.y) : null; if (p) setUI({ tool: { kind: "place", id: p.id }, rot: p.rot }); }
      else if (e.key === "v" || e.key === "V") setUI({ view: ui.view === "2d" ? "3d" : "2d" });
      else if (e.key === " ") { e.preventDefault(); if (store.rebirth()) sfx("rebirth"); }
      else if ((e.key === "Delete" || e.key === "Backspace") && ui.selected != null) { store.remove(ui.selected); setUI({ selected: null }); }
      else if (/^[1-9]$/.test(e.key)) setUI({ tab: TABS[+e.key - 1][0], panel: true });
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
}
