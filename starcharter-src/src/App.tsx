import { Fragment, Suspense, lazy, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { RealmPicker } from "./ui/Multiverse";
import { mvClaimable } from "./game/multiverse";
import { REALM_META } from "./gen/realms";
import { Ico, Glyph } from "./ui/icons";
import { CODEX, TIERS, VARIANTS } from "./gen/catalog";
import { boot, takeOver } from "./game/persist";
import { codexCount, store, useGame, useStoreRev } from "./game/store";
import { DAILY, EVENT_DEFS, ITEM_BY_ID, THEMES, TITLES, eventAt, rankOf } from "./game/defs";
import { claimDaily, claimableCounts, dailyState } from "./game/features";
import { MapScreen, mapNav } from "./ui/MapScreen";
import { DetailHost } from "./ui/Detail";
import { ActiveEffects } from "./ui/Bag";
import { Modal, RankRing, countdown, fmt, useNow } from "./ui/common";
import { ACHIEVEMENTS } from "./game/economy";
import { sfx, wireToastSounds } from "./ui/sfx";
import * as actions from "./game/store";
import * as features from "./game/features";
import * as collect from "./game/collect";
import * as universe from "./gen/universe";
import { backupDue, downloadSave, snoozeBackup } from "./game/persist";
import { labRequests } from "./game/potions";
import { dayKey } from "./game/economy";
import * as ops from "./game/ops";
import { cloudSafe, initOnline, netStatus, onNet } from "./net/online";

// Pages load on demand, so the first visit only downloads the map.
const Atlas = lazy(() => import("./ui/Atlas").then((m) => ({ default: m.Atlas })));
const EntryModal = lazy(() => import("./ui/Atlas").then((m) => ({ default: m.EntryModal })));
const Settings = lazy(() => import("./ui/Screens").then((m) => ({ default: m.Settings })));
const Shipyard = lazy(() => import("./ui/Screens").then((m) => ({ default: m.Shipyard })));
const Goals = lazy(() => import("./ui/Screens").then((m) => ({ default: m.Goals })));
const Market = lazy(() => import("./ui/Market").then((m) => ({ default: m.Market })));
const Vault = lazy(() => import("./ui/Vault").then((m) => ({ default: m.Vault })));
const Profile = lazy(() => import("./ui/Profile").then((m) => ({ default: m.Profile })));
const Stats = lazy(() => import("./ui/Stats").then((m) => ({ default: m.Stats })));
const Inspector = lazy(() => import("./ui/Inspector").then((m) => ({ default: m.Inspector })));
const Workshop = lazy(() => import("./ui/Workshop").then((m) => ({ default: m.Workshop })));
const Bag = lazy(() => import("./ui/Bag").then((m) => ({ default: m.Bag })));
const Garden = lazy(() => import("./ui/Garden").then((m) => ({ default: m.Garden })));
const Multiverse = lazy(() => import("./ui/Multiverse").then((m) => ({ default: m.Multiverse })));
const Online = lazy(() => import("./ui/Online").then((m) => ({ default: m.Online })));
const Frontier = lazy(() => import("./ui/Frontier").then((m) => ({ default: m.Frontier })));
const Museum = lazy(() => import("./ui/Museum").then((m) => ({ default: m.Museum })));
const PageLoading = () => <div className="page page-loading"><div className="logo-mark" /><span className="muted small">Loading…</span></div>;

type Tab = "online" | "frontier" | "multiverse" | "map" | "atlas" | "workshop" | "bag" | "garden" | "museum" | "vault" | "market" | "shipyard" | "goals" | "stats" | "profile" | "settings";
const NAV: { id: Tab; label: string; icon: string }[] = [
  { id: "map", label: "Map", icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3a7 7 0 0 1 6.9 6H15a3 3 0 0 0-6 0H5.1A7 7 0 0 1 12 5Zm0 14a7 7 0 0 1-6.9-6H9a3 3 0 0 0 6 0h3.9A7 7 0 0 1 12 19Z" },
  { id: "atlas", label: "Codex", icon: "M5 3h11a3 3 0 0 1 3 3v15H7a2 2 0 0 1-2-2V3Zm2 2v12h10V6a1 1 0 0 0-1-1H7Zm2 2h6v2H9V7Zm0 4h6v2H9v-2Z" },
  { id: "garden", label: "Garden", icon: "M12 22v-8.2C9.6 13.4 7 11.6 7 8V6c3.3 0 5 1.6 5 4.5C12 6.6 14.3 4 18 4v2.5c0 3.6-2.5 5.6-5 6.1V22h-1Zm-8 0h16v-2H4v2Z" },
  { id: "museum", label: "Museum", icon: "M12 2 2 7v2h20V7L12 2Zm-7 9v7h2v-7H5Zm4 0v7h2v-7H9Zm4 0v7h2v-7h-2Zm4 0v7h2v-7h-2ZM3 20v2h18v-2H3Z" },
  { id: "vault", label: "Vault", icon: "M4 5h16v14H4V5Zm2 2v10h12V7H6Zm6 1.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" },
  { id: "bag", label: "Bag", icon: "M9 4a3 3 0 0 1 6 0v1h3.5a1.5 1.5 0 0 1 1.5 1.4l1 13A1.5 1.5 0 0 1 19.5 21h-15A1.5 1.5 0 0 1 3 19.4l1-13A1.5 1.5 0 0 1 5.5 5H9V4Zm2 1h2V4a1 1 0 0 0-2 0v1ZM8 9a4 4 0 0 0 8 0h-2a2 2 0 0 1-4 0H8Z" },
  { id: "workshop", label: "Workshop", icon: "M21.7 18.6 13.4 10.3c.8-2.1.4-4.6-1.3-6.3-1.8-1.8-4.4-2.2-6.6-1.2l3.9 3.9-2.7 2.7-3.9-3.9C1.8 7.7 2.2 10.3 4 12.1c1.7 1.7 4.2 2.1 6.3 1.3l8.3 8.3c.4.4.9.4 1.3 0l1.8-1.8c.4-.4.4-1 0-1.3Z" },
  { id: "market", label: "Market", icon: "M4 4h16l-1.5 6H5.5L4 4Zm1.8 8h12.4L17 20H7l-1.2-8ZM9 14v4h2v-4H9Zm4 0v4h2v-4h-2Z" },
  { id: "shipyard", label: "Ship", icon: "M12 2 4 14h5l-1 8 8-12h-5l1-8Z" },
  { id: "frontier", label: "Frontier", icon: "M5 3h2v18H5V3Zm3 1h11l-2.5 4.5L19 13H8V4Z" },
  { id: "goals", label: "Goals", icon: "M7 3h10v3h4v3a5 5 0 0 1-5 5h-.3A5 5 0 0 1 13 16.9V19h4v2H7v-2h4v-2.1A5 5 0 0 1 8.3 14H8a5 5 0 0 1-5-5V6h4V3Zm0 5H5v1a3 3 0 0 0 2 2.8V8Zm12 0h-2v3.8A3 3 0 0 0 19 9V8Z" },
  { id: "multiverse", label: "Multiverse", icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2c1.7 0 3.3.5 4.6 1.4C15 6.5 13.6 8 12 8s-3-1.5-4.6-2.6A8 8 0 0 1 12 4Zm-6.1 2.9C7.3 8.3 9.5 10 12 10s4.7-1.7 6.1-3.1A8 8 0 0 1 20 12c0 .9-.2 1.8-.5 2.6-1.6-1-3.6-1.6-5.5-1.6h-4c-1.9 0-3.9.6-5.5 1.6A8 8 0 0 1 4 12c0-1.9.7-3.7 1.9-5.1ZM10 15h4c1.6 0 3.2.5 4.5 1.4A8 8 0 0 1 12 20a8 8 0 0 1-6.5-3.6C6.8 15.5 8.4 15 10 15Z" },
  { id: "online", label: "Online", icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3a15 15 0 0 0-1.3-4 8 8 0 0 1 4.3 4ZM12 4c.8 1.1 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.9 1.9-4ZM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4H4.3Zm.8 2h3a15 15 0 0 0 1.3 4 8 8 0 0 1-4.3-4Zm3-8h-3a8 8 0 0 1 4.3-4A15 15 0 0 0 8.1 8ZM12 20c-.8-1.1-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.9-1.9 4Zm2.3-6H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4Zm.3 5.9a15 15 0 0 0 1.3-3.9h3a8 8 0 0 1-4.3 3.9ZM16.3 14a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4h-3.4Z" },
  { id: "profile", label: "Profile", icon: "M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 11c4.4 0 8 2.2 8 5v2H4v-2c0-2.8 3.6-5 8-5Z" },
  { id: "stats", label: "Stats", icon: "M4 20V10h3v10H4Zm6.5 0V4h3v16h-3ZM17 20v-7h3v7h-3Z" },
  { id: "settings", label: "Settings", icon: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8.9 2.6-2-.4a7 7 0 0 0-.7-1.6l1.2-1.7-1.9-1.9-1.7 1.2a7 7 0 0 0-1.6-.7l-.4-2h-2.6l-.4 2a7 7 0 0 0-1.6.7L5.5 5l-1.9 1.9 1.2 1.7a7 7 0 0 0-.7 1.6l-2 .4v2.8l2 .4c.2.6.4 1.1.7 1.6l-1.2 1.7L5.5 19l1.7-1.2c.5.3 1 .5 1.6.7l.4 2h2.6l.4-2c.6-.2 1.1-.4 1.6-.7l1.7 1.2 1.9-1.9-1.2-1.7c.3-.5.5-1 .7-1.6l2-.4v-2.8Z" },
];

/** The four tabs a phone keeps in its bottom bar; everything else lives under More. */
const PHONE_TABS: Tab[] = ["map", "atlas", "market", "goals"];

const NAV_GROUP: Partial<Record<Tab, string>> = { map: "Explore", garden: "Collect", workshop: "Make", shipyard: "Ship and beyond", online: "Players", profile: "You" };

(window as unknown as { __sc?: unknown }).__sc = { store, actions, features, universe, collect, ops };

export function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    wireToastSounds();
    boot().then(() => { setReady(true); void initOnline(); });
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

export type Nav = (tab: Tab, sub?: string) => void;

function Game() {
  const s = useGame();
  useStoreRev();
  const [tab, setTab] = useState<Tab>("map");
  const [sub, setSub] = useState<string | undefined>();
  const [inspect, setInspect] = useState<{ pid: string; v?: number; sp?: number } | null>(null);
  const [goto, setGoto] = useState<{ g: number; s: number; n: number } | null>(null);
  const [huntFor, setHuntFor] = useState<string | null>(null);
  const [dailyOpen, setDailyOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const cc = claimableCounts(s);
  const contractsDone = s.contracts.items.filter((c) => c.done && !c.claimed).length + (s.contracts.bounty?.done && !s.contracts.bounty.claimed ? 1 : 0);
  const daily = dailyState(s);
  const goalsBadge = contractsDone + cc.sets + (daily.claimable ? 1 : 0);
  const labReady = labRequests(s, dayKey()).items.filter((r) => r.progress >= r.target && !r.claimed).length;
  const theme = THEMES.find((t) => t.id === s.theme) ?? THEMES[0];

  const badgeOf = (id: Tab) => id === "garden" ? s.col.plots.filter((p) => p && Date.now() >= p.end).length : id === "goals" ? goalsBadge : id === "vault" ? cc.index : id === "workshop" ? labReady : id === "multiverse" ? mvClaimable(s) : id === "market" ? (s.items.c_basic ?? 0) + (s.items.c_deep ?? 0) + (s.items.c_void ?? 0) : 0;
  const moreBadge = NAV.filter((n) => !PHONE_TABS.includes(n.id)).reduce((a, n) => a + badgeOf(n.id), 0);

  const hist = useRef<{ tab: Tab; sub?: string }[]>([]);
  const nav: Nav = (t, sb) => {
    if (t !== tab) sfx.tab();
    if (t !== tab || sb !== sub) {
      hist.current.push({ tab, sub });
      if (hist.current.length > 50) hist.current.shift();
    }
    setTab(t);
    setSub(sb);
  };
  /** One step back: close the top overlay, then step out of the map, then return to the last screen. */
  const goBack = () => {
    if (moreOpen) { setMoreOpen(false); return; }
    if (document.querySelector(".modal-back, .overlay .modal")) { dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })); return; }
    if (inspect) { setInspect(null); return; }
    if (tab === "map" && mapNav.back()) return;
    const prev = hist.current.pop();
    if (prev) { sfx.tab(); setTab(prev.tab); setSub(prev.sub); }
    else if (tab !== "map") { sfx.tab(); setTab("map"); setSub(undefined); }
  };
  const backRef = useRef(goBack);
  backRef.current = goBack;
  // the browser / phone Back button steps back inside the game instead of leaving it
  useEffect(() => {
    history.pushState({ sc: 1 }, "");
    const pop = () => { backRef.current(); history.pushState({ sc: 1 }, ""); };
    addEventListener("popstate", pop);
    return () => removeEventListener("popstate", pop);
  }, []);
  const gotoSystem = (g: number, si: number) => {
    setInspect(null);
    setTab("map");
    setGoto({ g, s: si, n: Date.now() });
  };
  const onInspect = (pid: string, v?: number, sp?: number) => setInspect({ pid, v, sp });

  // results waiting (e.g. an expedition came home): show them on the map
  useEffect(() => {
    if (s.pending && tab !== "map") {
      setInspect(null);
      setTab("map");
    }
  }, [s.pending?.id]);

  useEffect(() => {
    // pops up by itself once a day at most; after that the glowing gift button waits
    const today = dayKey();
    if (s.tutorial >= 1 && daily.claimable && !store.readOnly && localStorage.getItem("sc-daily-pop") !== today) {
      localStorage.setItem("sc-daily-pop", today);
      const t = setTimeout(() => setDailyOpen(true), 900);
      return () => clearTimeout(t);
    }
  }, [s.tutorial]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "f" || e.key === "F") { if (canFullscreen()) toggleFullscreen(); return; }
      if (e.key === "Backspace") { e.preventDefault(); goBack(); return; }
      if (s.pending || document.querySelector(".modal-back") || document.querySelector(".scan-game")) return;
      const n = Number(e.key);
      if (n >= 1 && n <= NAV.length) nav(NAV[n - 1].id);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  return (
    <div className={`app tab-${tab} ${s.settings.reducedMotion ? "reduced" : ""}`} style={{ ["--accent" as string]: theme.a, ["--accent-b" as string]: theme.b }} data-theme={theme.id} data-realm={REALM_META.key}>
      <TopBar onNav={nav} onDaily={() => setDailyOpen(true)} onBack={goBack} canBack={tab !== "map" || hist.current.length > 0} />
      {store.readOnly && (
        <div className="banner warn sticky">
          Star Charter is open in another tab, so this one is read-only.
          <button className="btn sm" onClick={() => takeOver()}>Play here instead</button>
        </div>
      )}
      <nav className="nav">
        {NAV.map((n, i) => {
          const secondary = n.id === "stats" || n.id === "settings";
          const phoneHide = !PHONE_TABS.includes(n.id);
          const badge = badgeOf(n.id);
          const head = NAV_GROUP[n.id];
          return (
            <Fragment key={n.id}>
            {head && <div className="nav-h">{head}</div>}
            <button className={`nav-b ${tab === n.id ? "on" : ""} ${secondary ? "sec" : ""} ${phoneHide ? "ph-hide" : ""} ${n.id === "stats" ? "sec-first" : ""}`} onClick={() => nav(n.id)} title={`${n.label} (${i + 1})`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={n.icon} /></svg>
              <span data-short={n.id === "workshop" ? "Craft" : n.label}>{n.label}</span>
              {badge > 0 && <em className="badge">{badge}</em>}
            </button>
            </Fragment>
          );
        })}
        <button className={`nav-b ph-only ${moreOpen || !PHONE_TABS.includes(tab) ? "on" : ""}`} onClick={() => setMoreOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h7v6H4V5Zm9 0h7v6h-7V5ZM4 13h7v6H4v-6Zm9 0h7v6h-7v-6Z" /></svg>
          <span>More</span>
          {moreBadge > 0 && <em className="badge">{moreBadge}</em>}
        </button>
        <NavFoot onNav={() => nav("online")} />
      </nav>
      <main className="main">
        <div className={`screen ${tab === "map" ? "" : "hidden"}`}>
          <MapScreen active={tab === "map" && !inspect} onInspect={onInspect} goto={goto} />
        </div>
        <Suspense fallback={tab === "map" ? null : <PageLoading />}>
        {tab === "atlas" && <Atlas key={sub ?? ""} initial={sub} onGoto={gotoSystem} onInspect={onInspect} onHunt={(id) => { setHuntFor(id); nav("market", "leads"); }} />}
        {tab === "workshop" && <Workshop key={sub ?? ""} initial={sub} />}
        {tab === "bag" && <Bag key={sub ?? ""} initial={sub} onGo={(t, sb) => nav(t as Tab, sb)} />}
        {tab === "garden" && <Garden initial={sub} />}
        {tab === "museum" && <Museum key={sub ?? ""} initial={sub} onGoto={gotoSystem} onNav={(t, sb) => nav(t as Tab, sb)} />}
        {tab === "vault" && <Vault onInspect={onInspect} initial={sub} />}
        {tab === "market" && <Market huntFor={huntFor} onGoto={gotoSystem} initial={sub} />}
        {tab === "online" && <Online key={sub ?? ""} initial={sub} />}
        {tab === "frontier" && <Frontier key={sub ?? ""} initial={sub} onGoto={gotoSystem} />}
        {tab === "shipyard" && <Shipyard key={sub ?? ""} initial={sub} onGoto={gotoSystem} />}
        {tab === "goals" && <Goals initial={sub} onDaily={() => setDailyOpen(true)} />}
        {tab === "stats" && <Stats onInspect={onInspect} onNav={(t, sb) => nav(t as Tab, sb)} />}
        {tab === "profile" && <Profile key={sub ?? ""} initial={sub} onInspect={onInspect} onNav={(x) => nav(x)} />}
        {tab === "settings" && <Settings />}
        {tab === "multiverse" && <Multiverse key={sub ?? ""} initial={sub} />}
        </Suspense>
      </main>
      <Suspense fallback={null}>
      {inspect && <Inspector pid={inspect.pid} variant={inspect.v} special={inspect.sp} onClose={() => setInspect(null)} onGoto={gotoSystem} />}
      <DetailHost renderCodex={(cid, close) => <EntryModal id={cid} onClose={close} onInspect={(pid, v) => { close(); onInspect(pid, v); }} onHunt={(id) => { close(); setHuntFor(id); nav("market", "leads"); }} />} />
      </Suspense>
      {backupDue(s) && !cloudSafe() && (
        <div className="backup-nudge" role="status">
          <Glyph name="shield" size={18} />
          <span className="grow small">{netStatus().user ? "Back up your universe. Cloud sync hasn't finished lately, so a download keeps it safe." : "Sign in on the Online page and your universe saves to every device by itself. Or download a backup."}</span>
          {!netStatus().user && <button className="btn sm primary" onClick={() => nav("online", "account")}>Sign in</button>}
          <button className={`btn sm ${netStatus().user ? "primary" : ""}`} onClick={() => downloadSave()}>Download</button>
          <button className="btn sm ghost" onClick={() => snoozeBackup()}>Later</button>
        </div>
      )}
      <Toasts />
      {s.tutorial === 0 && <Welcome />}
      {moreOpen && (
        <div className="more-back" onClick={() => setMoreOpen(false)}>
          <div className="more-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="more-grip" />
            <div className="more-grid">
              {NAV.filter((n) => !PHONE_TABS.includes(n.id)).map((n) => {
                const b = badgeOf(n.id);
                return (
                  <button key={n.id} className={`more-b ${tab === n.id ? "on" : ""}`} onClick={() => { setMoreOpen(false); nav(n.id); }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={n.icon} /></svg>
                    <span>{n.label}</span>
                    {b > 0 && <em className="badge">{b}</em>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {dailyOpen && <DailyModal onClose={() => setDailyOpen(false)} />}
    </div>
  );
}

function TopBar({ onNav, onDaily, onBack, canBack }: { onNav: Nav; onDaily: () => void; onBack: () => void; canBack: boolean }) {
  const s = useGame();
  const r = rankOf(s.xp);
  const title = TITLES.filter((t) => t.id === s.title)[0]?.name ?? "Survey Cadet";
  const daily = dailyState(s);
  return (
    <header className="topbar">
      <button className={`top-back ${canBack ? "" : "dim"}`} onClick={onBack} title="Back" aria-label="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" /></svg></button>
      <button className="brand" onClick={() => onNav("profile")} title="Your profile">
        <RankRing rank={r.rank} frac={r.need ? r.into / r.need : 1} />
        <div className="brand-txt">
          <div className="brand-t">{s.name}</div>
          <div className="brand-s">Rank {r.rank} · {title}</div>
        </div>
      </button>
      <RealmPicker onGo={(t, sb) => onNav(t as Tab, sb)} />
      <div className="top-stats">
        <ActiveEffects compact onGo={() => onNav("bag")} />
        <FeedBell />
        {daily.claimable && <button className="gift-btn" onClick={onDaily} title="Daily reward ready"><Glyph name="gift" size={18} /><i /></button>}
        <button className="ts" title="Codex entries" onClick={() => onNav("atlas")}><b>{codexCount(s)}<small> / {CODEX.length}</small></b><i>Codex</i></button>
        <button className="ts dust" title="Spend Stardust in the tech tree" onClick={() => onNav("shipyard", "tech")}><b>✦ {fmt(s.stardust)}</b><i>Stardust</i></button>
        <InstallBtn />
        <FullscreenBtn />
        <SaveDot />
      </div>
    </header>
  );
}

const fsEl = () => document.fullscreenElement ?? (document as unknown as { webkitFullscreenElement?: Element }).webkitFullscreenElement ?? null;
export function toggleFullscreen() {
  const d = document as unknown as { webkitExitFullscreen?: () => void };
  const el = document.documentElement as unknown as { requestFullscreen?: () => Promise<void>; webkitRequestFullscreen?: () => void };
  if (fsEl()) (document.exitFullscreen ? document.exitFullscreen() : d.webkitExitFullscreen?.());
  else if (el.requestFullscreen) el.requestFullscreen().catch(() => store.toast({ kind: "warn", title: "Fullscreen isn't allowed here" }));
  else el.webkitRequestFullscreen?.();
}
export const canFullscreen = () => !!(document.fullscreenEnabled || (document as unknown as { webkitFullscreenEnabled?: boolean }).webkitFullscreenEnabled);
function FullscreenBtn() {
  const [on, setOn] = useState(!!fsEl());
  useEffect(() => {
    const f = () => setOn(!!fsEl());
    document.addEventListener("fullscreenchange", f);
    document.addEventListener("webkitfullscreenchange", f);
    return () => { document.removeEventListener("fullscreenchange", f); document.removeEventListener("webkitfullscreenchange", f); };
  }, []);
  if (!canFullscreen()) return null;
  return (
    <button className={`fs-btn ${on ? "on" : ""}`} onClick={toggleFullscreen} title={on ? "Exit fullscreen (F)" : "Fullscreen (F)"} aria-label="Toggle fullscreen">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={on ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} /></svg>
    </button>
  );
}

// "Install app": Star Charter installs as its own app, separate from the OrgChem site.
type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let bip: BIP | null = null;
const bipSubs = new Set<() => void>();
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); bip = e as BIP; bipSubs.forEach((f) => f()); });
addEventListener("appinstalled", () => { bip = null; bipSubs.forEach((f) => f()); store.toast({ kind: "good", title: "Star Charter installed", body: "Open it from your apps any time" }); });
function InstallBtn() {
  const [, set] = useState(0);
  useEffect(() => { const f = () => set((x) => x + 1); bipSubs.add(f); return () => { bipSubs.delete(f); }; }, []);
  if (!bip || matchMedia("(display-mode: standalone)").matches) return null;
  return (
    <button className="install-btn" title="Install Star Charter as its own app" onClick={async () => { const p = bip; if (!p) return; await p.prompt(); await p.userChoice.catch(() => null); bip = null; set((x) => x + 1); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg><span>Install app</span>
    </button>
  );
}

function FeedBell() {
  useStoreRev();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="bell-btn" onClick={() => setOpen(true)} title="Recent discoveries"><Glyph name="bell" size={18} />{store.unread > 0 && <em>{store.unread > 99 ? "99+" : store.unread}</em>}</button>
      {open && <Feed onClose={() => setOpen(false)} />}
    </>
  );
}

function SaveDot() {
  useStoreRev();
  const saving = store.dirty && !store.readOnly;
  return (
    <span className={`save-dot ${saving ? "saving" : "saved"}`} title={store.savedAt ? `Saved ${new Date(store.savedAt).toLocaleTimeString()}` : "Saving"}>
      <i />
    </span>
  );
}

function Toasts() {
  useStoreRev();
  return (
    <div className="toasts" aria-live="polite">
      {store.toasts.map((t) => {
        const c = t.variant !== undefined ? VARIANTS[t.variant].color : t.tier !== undefined ? TIERS[t.tier].color : undefined;
        return (
          <div key={t.id} className={`toast ${t.kind} ${t.variant !== undefined ? `vm${t.variant & 3} ${t.variant >= 4 ? "shiny" : ""}` : ""}`} style={c ? { ["--c" as string]: c } : undefined} onClick={() => store.dismiss(t.id)}>
            <span className="toast-i"><Ico i={t.icon ?? TOAST_ICON[t.kind]} size={26} /></span>
            <span className="toast-t"><b>{t.title}</b>{t.body && <span>{t.body}</span>}</span>
          </div>
        );
      })}
    </div>
  );
}

const TOAST_ICON: Record<string, string> = { info: "g:info", good: "g:sparkle:#5fd39a", ach: "g:trophy:#ffcf4a", warn: "g:alert:#ffb347", mastery: "g:medal:#ffcf4a", rank: "g:badge:#ffcf4a", variant: "g:sparkle:#fff3a0" };

function Feed({ onClose }: { onClose: () => void }) {
  useStoreRev();
  useEffect(() => { store.readFeed(); }, []);
  return (
    <Modal onClose={onClose} title="Recent discoveries" className="feed-modal">
      {!store.feed.length ? <p className="muted">Nothing yet. Scan a star system and your finds will show up here.</p> : (
        <div className="feed">
          {store.feed.map((t) => (
            <div key={t.id} className={`feed-row ${t.kind}`}>
              <span className="feed-i"><Ico i={t.icon ?? TOAST_ICON[t.kind]} size={30} /></span>
              <span className="feed-t"><b>{t.title}</b>{t.body && <small>{t.body}</small>}</span>
              <span className="feed-at muted small">{t.at ? new Date(t.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}</span>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}

function DailyModal({ onClose }: { onClose: () => void }) {
  const s = useGame();
  const st = dailyState(s);
  const [claimed, setClaimed] = useState(false);
  const claim = () => {
    if (claimDaily()) {
      sfx.crateOpen(2);
      setClaimed(true);
    }
  };
  return (
    <Modal onClose={onClose} title="Daily reward" className="daily-modal">
      <p className="muted">Come back every day to keep your streak. Miss a day and it starts again from day one.</p>
      <div className="daily-track">
        {DAILY.map((d, i) => {
          const done = claimed ? i <= st.idx : i < st.idx;
          const today = i === st.idx;
          return (
            <div key={i} className={`daily-day ${done ? "done" : ""} ${today ? "today" : ""}`}>
              <div className="dd-n">Day {i + 1}</div>
              <div className="dd-i"><Ico i={d.items ? ITEM_BY_ID[Object.keys(d.items)[0]].icon : "g:dust:#ffd28a"} size={26} /></div>
              <div className="dd-l">{d.label}</div>
              {done && <div className="dd-check">✓</div>}
            </div>
          );
        })}
      </div>
      <div className="row between wrap gap">
        <span className="muted small">Streak: <b>{st.streak}</b> day{st.streak === 1 ? "" : "s"} · {s.daily.total} claimed in total</span>
        {st.claimable && !claimed ? <button className="btn primary big" onClick={claim}>Claim day {st.idx + 1}</button> : <button className="btn" onClick={onClose}>{claimed ? "Nice!" : "Come back tomorrow"}</button>}
      </div>
    </Modal>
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
        <p>Your ship has arrived in a home galaxy of four hundred stars. Beyond it lie eleven more galaxies holding {CODEX.length} kinds of world, star and phenomenon, and every planet can turn up in Silver, Gold, Rainbow or Shiny.</p>
        <ol>
          <li><b>Tap a star</b> on the map, then <b>Scan</b>. Tap as the radar sweep crosses each signal for a better grade.</li>
          <li>New kinds of planet fill your <b>Codex</b>. Every copy goes to your <b>Vault</b>, where the <b>Forge</b> turns five copies into a Silver, Silver into Gold, and Gold into Rainbow.</li>
          <li>Spend Stardust in the <b>Ship</b> tab. Better scanners find rarer worlds, the resonator finds more variants, and the warp drive opens new galaxies.</li>
          <li>Open caches in the <b>Market</b>, claim your daily reward, and level up your <b>Charter Rank</b> for more.</li>
        </ol>
        <p className="muted small">Your progress saves automatically on this device. There are {ACHIEVEMENTS.length} achievements, 78 collection sets and a very detailed Stats page. A Signal Cache and a Lucky Star are waiting in your Market.</p>
        <button className="btn primary block big" onClick={close}>Start charting</button>
      </div>
    </Modal>
  );
}

/** Bottom of the laptop sidebar, like the tracker: rank progress and online status. */
function NavFoot({ onNav }: { onNav: () => void }) {
  const s = useGame();
  const net = useSyncExternalStore(onNet, netStatus);
  const r = rankOf(s.xp);
  return (
    <div className="nav-foot">
      <div className="nav-lv"><b>Rank {r.rank}</b><span><i style={{ width: `${r.need ? (r.into / r.need) * 100 : 100}%` }} /></span></div>
      <button className={`nav-sync s-${net.user ? net.state : "off"}`} onClick={onNav}>{net.user ? (net.me ? net.me.name : "Signed in") : "Not syncing"}</button>
    </div>
  );
}
