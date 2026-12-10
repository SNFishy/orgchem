import { useEffect, useState } from "react";
import { CODEX, TIERS } from "./gen/catalog";
import { boot, takeOver } from "./game/persist";
import { codexCount, store, useGame, useStoreRev } from "./game/store";
import { MapScreen } from "./ui/MapScreen";
import { Atlas } from "./ui/Atlas";
import { Exchange, Goals, Settings, Shipyard } from "./ui/Screens";
import { Stats } from "./ui/Stats";
import { Inspector } from "./ui/Inspector";
import { Modal, fmt } from "./ui/common";
import { ACHIEVEMENTS } from "./game/economy";
import * as actions from "./game/store";
import * as universe from "./gen/universe";

type Tab = "map" | "atlas" | "exchange" | "shipyard" | "goals" | "stats" | "settings";
const NAV: { id: Tab; label: string; icon: string }[] = [
  { id: "map", label: "Map", icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3a7 7 0 0 1 6.9 6H15a3 3 0 0 0-6 0H5.1A7 7 0 0 1 12 5Zm0 14a7 7 0 0 1-6.9-6H9a3 3 0 0 0 6 0h3.9A7 7 0 0 1 12 19Z" },
  { id: "atlas", label: "Atlas", icon: "M5 3h11a3 3 0 0 1 3 3v15H7a2 2 0 0 1-2-2V3Zm2 2v12h10V6a1 1 0 0 0-1-1H7Zm2 2h6v2H9V7Zm0 4h6v2H9v-2Z" },
  { id: "exchange", label: "Exchange", icon: "M7 7h11l-3-3 1.4-1.4L21.8 8l-5.4 5.4L15 12l3-3H7V7Zm10 10H6l3 3-1.4 1.4L2.2 16l5.4-5.4L9 12l-3 3h11v2Z" },
  { id: "shipyard", label: "Shipyard", icon: "M12 2 4 14h5l-1 8 8-12h-5l1-8Z" },
  { id: "goals", label: "Goals", icon: "M7 3h10v3h4v3a5 5 0 0 1-5 5h-.3A5 5 0 0 1 13 16.9V19h4v2H7v-2h4v-2.1A5 5 0 0 1 8.3 14H8a5 5 0 0 1-5-5V6h4V3Zm0 5H5v1a3 3 0 0 0 2 2.8V8Zm12 0h-2v3.8A3 3 0 0 0 19 9V8Z" },
  { id: "stats", label: "Stats", icon: "M4 20V10h3v10H4Zm6.5 0V4h3v16h-3ZM17 20v-7h3v7h-3Z" },
  { id: "settings", label: "Settings", icon: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8.9 2.6-2-.4a7 7 0 0 0-.7-1.6l1.2-1.7-1.9-1.9-1.7 1.2a7 7 0 0 0-1.6-.7l-.4-2h-2.6l-.4 2a7 7 0 0 0-1.6.7L5.5 5l-1.9 1.9 1.2 1.7a7 7 0 0 0-.7 1.6l-2 .4v2.8l2 .4c.2.6.4 1.1.7 1.6l-1.2 1.7L5.5 19l1.7-1.2c.5.3 1 .5 1.6.7l.4 2h2.6l.4-2c.6-.2 1.1-.4 1.6-.7l1.7 1.2 1.9-1.9-1.2-1.7c.3-.5.5-1 .7-1.6l2-.4v-2.8Z" },
];

(window as unknown as { __sc?: unknown }).__sc = { store, actions, universe };

export function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    boot().then(() => setReady(true));
  }, []);
  if (!ready) return <Splash />;
  return <Game />;
}

function Splash() {
  return (
    <div className="splash">
      <div className="logo-mark big" />
      <div className="splash-t">Star Charter</div>
      <div className="muted">Spinning up the universe…</div>
    </div>
  );
}

function Game() {
  const s = useGame();
  useStoreRev();
  const [tab, setTab] = useState<Tab>("map");
  const [inspect, setInspect] = useState<string | null>(null);
  const [goto, setGoto] = useState<{ g: number; s: number; n: number } | null>(null);
  const [huntFor, setHuntFor] = useState<string | null>(null);
  const done = s.contracts.items.filter((c) => c.done && !c.claimed).length + (s.contracts.bounty?.done && !s.contracts.bounty.claimed ? 1 : 0);

  const gotoSystem = (g: number, si: number) => {
    setInspect(null);
    setTab("map");
    setGoto({ g, s: si, n: Date.now() });
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (s.pending || document.querySelector(".modal-back") || document.querySelector(".scan-game")) return;
      const n = Number(e.key);
      if (n >= 1 && n <= NAV.length) setTab(NAV[n - 1].id);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  return (
    <div className={`app tab-${tab} ${s.settings.reducedMotion ? "reduced" : ""}`}>
      <header className="topbar">
        <div className="brand">
          <div className="logo-mark" />
          <div>
            <div className="brand-t">Star Charter</div>
            <div className="brand-s">{s.name}</div>
          </div>
        </div>
        <div className="top-stats">
          <span className="ts" title="Codex entries"><b>{codexCount(s)}</b><small>/{CODEX.length}</small><i>Codex</i></span>
          <span className="ts dust" title="Stardust"><b>✦ {fmt(s.stardust)}</b><i>Stardust</i></span>
          <SaveDot />
        </div>
      </header>
      {store.readOnly && (
        <div className="banner warn sticky">
          Star Charter is open in another tab, so this one is read-only.
          <button className="btn sm" onClick={() => takeOver()}>Play here instead</button>
        </div>
      )}
      <nav className="nav">
        {NAV.map((n, i) => (
          <button key={n.id} className={`nav-b ${tab === n.id ? "on" : ""}`} onClick={() => setTab(n.id)} title={`${n.label} (${i + 1})`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={n.icon} /></svg>
            <span>{n.label}</span>
            {n.id === "goals" && done > 0 && <em className="badge">{done}</em>}
          </button>
        ))}
      </nav>
      <main className="main">
        <div className={`screen ${tab === "map" ? "" : "hidden"}`}>
          <MapScreen active={tab === "map" && !inspect} onInspect={setInspect} goto={goto} />
        </div>
        {tab === "atlas" && <Atlas onInspect={setInspect} onHunt={(id) => { setHuntFor(id); setTab("exchange"); }} />}
        {tab === "exchange" && <Exchange huntFor={huntFor} onGoto={gotoSystem} />}
        {tab === "shipyard" && <Shipyard />}
        {tab === "goals" && <Goals />}
        {tab === "stats" && <Stats onInspect={setInspect} />}
        {tab === "settings" && <Settings />}
      </main>
      {inspect && <Inspector pid={inspect} onClose={() => setInspect(null)} onGoto={gotoSystem} />}
      <Toasts />
      {s.tutorial === 0 && <Welcome />}
    </div>
  );
}

function SaveDot() {
  useStoreRev();
  const saving = store.dirty && !store.readOnly;
  return (
    <span className={`save-dot ${saving ? "saving" : "saved"}`} title={store.savedAt ? `Saved ${new Date(store.savedAt).toLocaleTimeString()}` : "Saving"}>
      <i />{saving ? "Saving" : "Saved"}
    </span>
  );
}

function Toasts() {
  useStoreRev();
  return (
    <div className="toasts" aria-live="polite">
      {store.toasts.map((t) => (
        <div key={t.id} className={`toast ${t.kind}`} style={t.tier !== undefined ? { ["--c" as string]: TIERS[t.tier].color } : undefined} onClick={() => store.dismiss(t.id)}>
          <b>{t.title}</b>
          {t.body && <span>{t.body}</span>}
        </div>
      ))}
    </div>
  );
}

function Welcome() {
  const close = () => {
    store.save.tutorial = 1;
    store.emit();
  };
  return (
    <Modal onClose={close} title="Welcome aboard, surveyor">
      <div className="welcome">
        <p>Your ship has arrived in a home galaxy of four hundred stars. Beyond it lie eleven more galaxies, and somewhere out there are planets nobody has ever charted.</p>
        <ol>
          <li><b>Tap a star</b> on the map to select it, then <b>Scan</b>. Tap as the radar sweep crosses each signal for a better specimen grade.</li>
          <li>New planet types fill your <b>Codex</b>. Repeats are duplicates: keep the better one, or convert it into <b>Stardust</b>.</li>
          <li>Spend Stardust in the <b>Shipyard</b>. Better scanners find rarer worlds, and the warp drive opens new galaxies.</li>
        </ol>
        <p className="muted small">Your progress saves automatically on this device. There are {ACHIEVEMENTS.length} achievements, daily contracts, and a very detailed Stats page to track everything.</p>
        <button className="btn primary block" onClick={close}>Start charting</button>
      </div>
    </Modal>
  );
}
