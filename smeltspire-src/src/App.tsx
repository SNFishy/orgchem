import { useEffect, useRef, useState } from "react";
import { store } from "./game/store";
import { ITEM } from "./game/items";
import { fmt, fmtTime, int, lg, money, pow10 } from "./game/num";
import { modeOf } from "./game/modes";
import { ECON } from "./game/econ";
import { Factory2D } from "./render/Factory2D";
import { Factory3D } from "./render/Factory3D";
import { useGame, useUI } from "./ui/hooks";
import { rotateTool, setUI, uiState, type Tab } from "./ui/uiState";
import { BuildPanel, ItemInfo } from "./ui/Build";
import { FoundryPage, RebirthPage, UpgradesPage } from "./ui/Layers";
import { StatsPage } from "./ui/Stats";
import { AwardsPage, CollectionPage, ModesPage, SettingsPage } from "./ui/Misc";
import { OnlinePage } from "./ui/Online";
import { ItemMeta, Thumb } from "./ui/common";
import { Icon } from "./ui/icons";
import { sfx } from "./ui/sfx";
import { go } from "./ui/nav";

type NavItem = [Tab, string, string];
const NAV: NavItem[] = [
  ["factory", "Factory", "factory"], ["rebirth", "Rebirth", "rebirth"], ["upgrades", "Upgrades", "star"], ["foundry", "Foundry", "anvil"],
  ["collection", "Collection", "book"], ["modes", "Modes", "modes"], ["awards", "Awards", "trophy"], ["online", "Online", "cloud"],
];
const NAV_SEC: NavItem[] = [["stats", "Stats", "chart"], ["settings", "Settings", "gear"]];
const ALL_TABS = [...NAV, ...NAV_SEC].map((n) => n[0]);

export function App() {
  const g = useGame();
  const ui = useUI();
  useKeys();
  const m = modeOf(g.save.mode);
  return (
    <div className="app" style={{ ["--mode" as string]: m.color }}>
      <TopBar />
      <Nav />
      <main className="main">
        {ui.tab === "factory" ? <FactoryPage /> : (
          <div className="page" key={ui.tab}>
            <div className="page-in">
              {ui.tab === "rebirth" && <RebirthPage />}
              {ui.tab === "upgrades" && <UpgradesPage />}
              {ui.tab === "foundry" && <FoundryPage />}
              {ui.tab === "collection" && <CollectionPage />}
              {ui.tab === "stats" && <StatsPage />}
              {ui.tab === "modes" && <ModesPage />}
              {ui.tab === "awards" && <AwardsPage />}
              {ui.tab === "online" && <OnlinePage />}
              {ui.tab === "settings" && <SettingsPage />}
            </div>
          </div>
        )}
      </main>
      {ui.previewId && <ItemInfo id={ui.previewId} />}
      <Toasts />
      <Offline />
    </div>
  );
}

/** Cash that updates every frame without re-rendering React. */
function LiveCash() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    const f = () => { raf = requestAnimationFrame(f); if (ref.current) ref.current.textContent = money(store.cash); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <b ref={ref}>{money(store.cash)}</b>;
}

function TopBar() {
  const g = useGame();
  const s = g.save;
  const m = modeOf(s.mode);
  const lives = g.livesNow();
  const prog = Math.max(0, Math.min(1, lg(g.cash) / g.priceLog()));
  const [full, setFull] = useState(!!document.fullscreenElement);
  useEffect(() => { const f = () => setFull(!!document.fullscreenElement); document.addEventListener("fullscreenchange", f); return () => document.removeEventListener("fullscreenchange", f); }, []);
  const R = 15, C = 2 * Math.PI * R;
  const boost = s.boost.until > Date.now();
  return (
    <header className="topbar">
      <div className="row gap tb-left">
        <button className="brand" onClick={() => go("rebirth")} title="Rebirth">
          <span className="rank-ring" style={{ width: 36, height: 36 }}>
            <svg viewBox="0 0 36 36" width="36" height="36"><circle cx="18" cy="18" r={R} className="rr-bg" /><circle cx="18" cy="18" r={R} className="rr-fg" style={{ stroke: lives > 0 ? "var(--good)" : "var(--mode)" }} strokeDasharray={C} strokeDashoffset={C * (1 - prog)} /></svg>
            <b>{s.life > 999 ? fmt(s.life) : s.life}</b>
          </span>
          <span className="col brand-txt">
            <span className="brand-t">Smeltspire</span>
            <span className="brand-s">Life {s.life.toLocaleString()} · {lives > 0 ? <span className="good">rebirth ready</span> : `${Math.floor(prog * 100)}% to rebirth`}</span>
          </span>
        </button>
        <button className="mode-pick" onClick={() => go("modes")} style={{ ["--mc" as string]: m.color }} title="Difficulty">
          <span className="mp-dot" /><b>{m.name}</b><Icon name="chev-down" size={14} />
        </button>
      </div>
      <div className="top-stats">
        {lives > 0 && <button className="gift good-b" onClick={() => { if (g.rebirth()) sfx("rebirth"); }} title="Rebirth now (Space)"><Icon name="rebirth" size={13} /> Rebirth +{int(lives)}</button>}
        {boost && <span className="ts-box opt" title="Supply pod boost"><Icon name="bolt" size={13} color="var(--good)" /><b>×{fmt(pow10(s.boost.log))}</b><small>{fmtTime(s.boost.until - Date.now())}</small></span>}
        <button className="ts-box" onClick={() => go("stats")} title="Cash"><i>Cash</i><LiveCash /><small className="ts-rate">{g.rateLog > -999 ? `${money(pow10(g.rateLog))}/s` : "—/s"}</small></button>
        {(s.prestiges > 0 || s.pp > 0) && <button className="ts-box opt" onClick={() => go("upgrades")} title="Prestiges and Prestige Points"><Icon name="prestige" size={13} color="var(--gold)" /><b>{fmt(s.prestiges)}</b><small>{fmt(s.pp)} PP</small></button>}
        {(s.ascensions > 0 || s.shards > 0) && <button className="ts-box opt" onClick={() => go("upgrades")} title="Ascensions and Shards"><Icon name="ascend" size={13} color="var(--cyan)" /><b>{fmt(s.ascensions)}</b><small>{fmt(s.shards)} sh</small></button>}
        {(s.reincarnations > 0 || s.karma > 0) && <button className="ts-box opt" onClick={() => go("upgrades")} title="Reincarnations and Karma"><Icon name="reinc" size={13} color="var(--pink)" /><b>{fmt(s.reincarnations)}</b><small>{fmt(s.karma)} k</small></button>}
        <button className="icon-btn desk" onClick={() => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); }} title="Full screen"><Icon name={full ? "shrink" : "expand"} size={16} /></button>
        <span className="save-dot" title="Saved on this device" />
      </div>
    </header>
  );
}

function Nav() {
  const ui = useUI();
  const g = useGame();
  const dot = (k: Tab) => (k === "rebirth" && g.livesNow() > 0) || (k === "foundry" && g.anyCraftable()) || (k === "upgrades" && g.anyUpgradeAffordable());
  const b = ([k, label, icon]: NavItem, cls = "") => (
    <button key={k} className={"nav-b " + cls + (ui.tab === k ? " on" : "")} onClick={() => go(k)} title={label}>
      <Icon name={icon} size={21} /><span>{label}</span>{dot(k) && <i className="dot" />}
    </button>
  );
  return (
    <nav className="nav">
      {NAV.map((n) => b(n))}
      {NAV_SEC.map((n, i) => b(n, "sec" + (i === 0 ? " sec-first" : "")))}
    </nav>
  );
}

function FactoryPage() {
  const ui = useUI();
  return (
    <div className={"factory" + (ui.dock ? " docked" : "")}>
      <div className="stage">
        {ui.view === "2d" ? <Factory2D /> : <Factory3D />}
        <LifeCard />
        <ToolBar />
        <Placing />
        <Selected />
        <Tips />
      </div>
      <aside className={"dock" + (ui.dock ? " open" : "")}>
        <div className="dock-grip" onClick={() => setUI({ dock: false })}><span /></div>
        <BuildPanel />
      </aside>
    </div>
  );
}

function LifeCard() {
  const g = useGame();
  const s = g.save;
  const lives = g.livesNow();
  const prog = Math.max(0, Math.min(1, lg(g.cash) / g.priceLog()));
  return (
    <div className="life-card">
      <div className="row gap">
        <div className="grow">
          <div className="label">Life {s.life.toLocaleString()} · {modeOf(s.mode).name}</div>
          <div className="lc-cash"><LiveCash /><small>{g.rateLog > -999 ? `${money(pow10(g.rateLog))}/s` : "—/s"}</small></div>
        </div>
        <button className={"btn sm" + (lives > 0 ? " good-btn" : "")} disabled={lives <= 0} onClick={() => { if (g.rebirth()) sfx("rebirth"); }}>
          <Icon name="rebirth" size={13} />{lives > 0 ? `+${int(lives)}` : "Rebirth"}
        </button>
      </div>
      <div className="progress" style={{ ["--c" as string]: lives > 0 ? "var(--good)" : "var(--mode)" }}><span style={{ width: `${prog * 100}%` }} /></div>
      <div className="lc-sub"><span>{lives > 0 ? "Ready to rebirth" : `Next life at ${money(g.price())}`}</span><span>{s.life < ECON.prestigeLives ? `${int(ECON.prestigeLives - s.life)} to prestige` : "Prestige ready"}</span></div>
    </div>
  );
}

function ToolBar() {
  const ui = useUI();
  const t = ui.tool;
  return (
    <div className="toolbar">
      <div className="tb-group">
        <button className={"tb" + (t.kind === "select" && ui.moving == null ? " on" : "")} onClick={() => setUI({ tool: { kind: "select" }, moving: null })} title="Select (Esc)"><Icon name="hand" size={18} /></button>
        <button className={"tb" + (t.kind === "remove" ? " on danger" : "")} onClick={() => setUI({ tool: t.kind === "remove" ? { kind: "select" } : { kind: "remove" }, selected: null })} title="Pick up machines (X)"><Icon name="trash" size={18} /></button>
        <button className="tb" onClick={rotateTool} title="Rotate (R)"><Icon name="rotate" size={18} style={{ transform: `rotate(${ui.rot * 90}deg)`, transition: "transform .15s" }} /></button>
      </div>
      <div className="tb-group">
        <button className="tb txt" onClick={() => setUI({ view: ui.view === "2d" ? "3d" : "2d" })} title="Switch view (V)">{ui.view === "2d" ? "3D" : "2D"}</button>
        <button className="tb" onClick={() => window.dispatchEvent(new Event("ss:fit"))} title="Recentre"><Icon name="target" size={18} /></button>
        <button className={"tb" + (ui.dock ? " on" : "")} onClick={() => setUI({ dock: !ui.dock })} title="Build menu (B)"><Icon name="shop" size={18} /><span className="tb-l">Build</span></button>
      </div>
    </div>
  );
}

function Placing() {
  const ui = useUI();
  const g = useGame();
  const t = ui.tool;
  const d = t.kind === "place" ? ITEM[t.id] : null;
  if (!d && ui.moving == null) return null;
  return (
    <div className="placing">
      {d ? <>
        <Thumb id={d.id} size={34} />
        <div className="grow"><div className="pl-name">{d.name}</div><div className="small muted">{(g.save.inv[d.id] ?? 0) > 0 ? `${g.save.inv[d.id]} in storage` : d.source === "shop" ? (d.cost ? money(g.shopCost(d)) + " each" : "free") : "none left"} · tap or drag to place</div></div>
      </> : <div className="grow pl-name">Tap where it should go</div>}
      <button className="btn sm" onClick={() => setUI({ tool: { kind: "select" }, moving: null })}>Done</button>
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
      <div className="row gap" style={{ alignItems: "flex-start" }}>
        <Thumb id={d.id} size={52} />
        <div className="grow"><div className="sc-name">{d.name}</div><ItemMeta d={d} /><div className="small muted">{d.desc}</div>
          {st && <div className="small faint">{d.kind === "dropper" ? `${int(st.dropped)} ore dropped` : d.kind === "upgrader" ? `${int(st.ups)} ore upgraded` : d.kind === "furnace" ? `${int(st.sold)} ore sold` : ""}</div>}
        </div>
        <button className="icon-btn" aria-label="Close" onClick={() => setUI({ selected: null })}><Icon name="close" size={16} /></button>
      </div>
      <div className="row gap-s wrap">
        <button className="btn sm" onClick={() => { g.rotate(p.uid); sfx("click"); }}><Icon name="rotate" size={13} />Rotate</button>
        <button className="btn sm" onClick={() => setUI({ moving: p.uid, selected: null })}><Icon name="move" size={13} />Move</button>
        <button className="btn sm" onClick={() => { g.remove(p.uid); setUI({ selected: null }); sfx("remove"); }}><Icon name="trash" size={13} />Pick up</button>
        <button className="btn sm ghost" onClick={() => setUI({ tool: { kind: "place", id: p.id }, rot: p.rot, selected: null })}>Place more</button>
        <button className="btn sm ghost" onClick={() => setUI({ previewId: p.id })}><Icon name="cube" size={13} />Details</button>
      </div>
    </div>
  );
}

function Tips() {
  const g = useGame();
  const [hide, setHide] = useState(localStorage.getItem("ss:tips") === "1");
  if (hide || g.save.c.all.rebirths > 0) return null;
  const close = () => { localStorage.setItem("ss:tips", "1"); setHide(true); };
  const steps: [string, string, string][] = [
    ["dropper", "Droppers", "drop ore onto belts. Belts carry it into a furnace, which sells it."],
    ["upgrader", "Upgraders", "multiply ore passing through. Drop one onto a belt to swap it in. Each type works once per ore."],
    ["shop", "Build:", "pick a machine, then tap or drag on the floor. Drag belts to lay a line. R rotates."],
    ["rebirth", "Rebirth", "when the ring fills. Shop machines go, a reward stays. Extra cash skips lives."],
    ["prestige", "Prestige", "unlocks at life 1,000, Ascension at 1,000 prestiges."],
  ];
  return (
    <div className="tips">
      <div className="row"><b className="grow">How to play</b><button className="icon-btn" aria-label="Close" onClick={close}><Icon name="close" size={14} /></button></div>
      {steps.map(([ic, b, t]) => <div key={b} className="tip-row"><span className="tip-ic"><Icon name={ic} size={16} /></span><span><b>{b}</b> {t}</span></div>)}
      <button className="btn sm primary" onClick={close}>Got it</button>
    </div>
  );
}

function Toasts() {
  const g = useGame();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(i); }, []);
  const c: Record<string, string> = { good: "var(--good)", info: "var(--accent)", bad: "var(--danger)", warn: "var(--gold)" };
  return <div className="toasts">{g.toasts.filter((t) => now - t.t < 4500).map((t) => <div key={t.id} className="toast" style={{ ["--c" as string]: c[t.kind] ?? "var(--hair-2)" }}>{t.text}</div>)}</div>;
}

function Offline() {
  const g = useGame();
  const o = g.lastOffline;
  if (!o) return null;
  const close = () => { g.lastOffline = null; g.emit(); };
  return (
    <div className="modal-back" onClick={close}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><span className="modal-title">Welcome back</span><button className="icon-btn" aria-label="Close" onClick={close}><Icon name="close" size={16} /></button></div>
        <div className="modal-body">
          <div className="stats-row">
            <div className="stat" style={{ ["--c" as string]: "var(--accent)" }}><div className="stat-l">Away for</div><div className="stat-v">{fmtTime(o.ms)}</div></div>
            <div className="stat" style={{ ["--c" as string]: "var(--good)" }}><div className="stat-l">Night shift earned</div><div className="stat-v">{money(o.cash)}</div></div>
          </div>
          <button className="btn primary block" onClick={close}>Collect</button>
        </div>
      </div>
    </div>
  );
}

function useKeys() {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const ui = uiState();
      if (e.key === "r" || e.key === "R") {
        if (ui.selected != null && ui.tool.kind === "select") store.rotate(ui.selected); else rotateTool();
      } else if (e.key === "Escape") setUI({ tool: { kind: "select" }, selected: null, moving: null, previewId: null });
      else if (e.key === "x" || e.key === "X") setUI({ tool: ui.tool.kind === "remove" ? { kind: "select" } : { kind: "remove" } });
      else if (e.key === "q" || e.key === "Q") { const h = ui.hover; const p = h ? store.at(h.x, h.y) : null; if (p) setUI({ tool: { kind: "place", id: p.id }, rot: p.rot }); }
      else if (e.key === "v" || e.key === "V") setUI({ view: ui.view === "2d" ? "3d" : "2d" });
      else if (e.key === "b" || e.key === "B") setUI({ dock: !ui.dock, tab: "factory" });
      else if (e.key === " ") { e.preventDefault(); if (store.rebirth()) sfx("rebirth"); }
      else if ((e.key === "Delete" || e.key === "Backspace") && ui.selected != null) { store.remove(ui.selected); setUI({ selected: null }); }
      else if (/^[0-9]$/.test(e.key)) { const i = e.key === "0" ? 9 : +e.key - 1; if (ALL_TABS[i]) go(ALL_TABS[i]); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
}
