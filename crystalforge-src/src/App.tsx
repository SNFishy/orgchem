import { Suspense, createContext, lazy, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { CODEX_SIZE, MINERALS, HABITS, TINTS, TIERS, VARIANTS, crystal } from "./gen/catalog";
import { boot, takeOver } from "./game/persist";
import {
  ALL_FORMS, claimDaily, codexCount, mutatedCount, dailyState, derived, drillActive, kilnTick, store, tickMine, useGame, useStoreRev,
} from "./game/store";
import { DAILY, ITEM_BY_ID, TITLES, rankOf } from "./game/defs";
import { Modal, RankRing, dur, fmt, Thumb } from "./ui/common";
import { sfx, wireToastSounds } from "./ui/sfx";
import { Forge } from "./ui/Forge";
import * as actions from "./game/store";
import * as extras from "./game/extras";
import { PetFloater } from "./ui/Pet";
import { syncMusic } from "./ui/music";
import { extrasTick, lookColor } from "./game/extras";
import { sweepTick } from "./game/sweep";
import { Shard, Icon } from "./ui/icons";
import { MineSwitch } from "./ui/MineSwitch";
import { voyageEnds } from "./game/realms";
import { onlineConfigured } from "./online/config";
import { reloadToUpdate, useUpdateReady } from "./update";
import { canPrompt, installed, isElectron, isIOS, promptInstall, subscribeInstall } from "./install";

// Pages load on demand, so the Forge opens without waiting for every other screen
const Mine = lazy(() => import("./ui/Mine").then((m) => ({ default: m.Mine })));
const Codex = lazy(() => import("./ui/Codex").then((m) => ({ default: m.Codex })));
const Vault = lazy(() => import("./ui/Vault").then((m) => ({ default: m.Vault })));
const Market = lazy(() => import("./ui/Market").then((m) => ({ default: m.Market })));
const Gallery = lazy(() => import("./ui/Gallery").then((m) => ({ default: m.Gallery })));
const Goals = lazy(() => import("./ui/Goals").then((m) => ({ default: m.Goals })));
const Workshop = lazy(() => import("./ui/Workshop").then((m) => ({ default: m.Workshop })));
const Profile = lazy(() => import("./ui/Profile").then((m) => ({ default: m.Profile })));
const CloudPrompt = lazy(() => import("./ui/Cloud").then((m) => ({ default: m.CloudPrompt })));
const Friends = lazy(() => import("./ui/Friends").then((m) => ({ default: m.Friends })));
const Stats = lazy(() => import("./ui/Stats").then((m) => ({ default: m.Stats })));
const Settings = lazy(() => import("./ui/Settings").then((m) => ({ default: m.Settings })));
const Lab = lazy(() => import("./ui/Lab").then((m) => ({ default: m.Lab })));
const Worlds = lazy(() => import("./ui/Worlds").then((m) => ({ default: m.Worlds })));
const Museum = lazy(() => import("./ui/Museum").then((m) => ({ default: m.Museum })));
const Inspector = lazy(() => import("./ui/Inspector").then((m) => ({ default: m.Inspector })));

export type Tab = "forge" | "mine" | "worlds" | "codex" | "lab" | "museum" | "vault" | "gallery" | "market" | "goals" | "workshop" | "profile" | "friends" | "stats" | "settings";
const ICONS: Record<Tab, string> = {
  forge: "M12 2c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1.5.6-2.6 1.4-3.5C9.6 8 10 9 11 9.5 10.6 6.7 11 4 12 2ZM5 14h14l-1.5 8h-11L5 14Z",
  mine: "M14.7 3.3 20.7 9.3l-1.4 1.4-1.6-1.6-9.9 9.9-2.8-2.8 9.9-9.9-1.6-1.6 1.4-1.4ZM4 19l1.5-1.5 1 1L5 20H4v-1Z",
  worlds: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3a15 15 0 0 0-1.4-4A8 8 0 0 1 18.9 8ZM12 4c.8 1.1 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.9 1.9-4ZM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4H4.3Zm.8 2h3c.3 1.5.8 2.8 1.4 4A8 8 0 0 1 5.1 16Zm3-8h-3a8 8 0 0 1 4.4-4c-.6 1.2-1.1 2.5-1.4 4ZM12 20c-.8-1.1-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.9-1.9 4Zm2.3-6H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4Zm.2 5.9c.6-1.2 1.1-2.5 1.4-3.9h3a8 8 0 0 1-4.4 3.9Zm1.8-5.9a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4h-3.4Z",
  codex: "M5 3h11a3 3 0 0 1 3 3v15H7a2 2 0 0 1-2-2V3Zm2 2v12h10V6a1 1 0 0 0-1-1H7Zm5 1.5 3 3-3 4.5-3-4.5 3-3Z",
  lab: "M9 2h6v2h-1v5.2l5.6 9.4A2 2 0 0 1 17.9 22H6.1a2 2 0 0 1-1.7-3.4L10 9.2V4H9V2Zm3 9.3-2.6 4.7h5.2L12 11.3Z",
  museum: "M12 2 2 7v2h20V7L12 2Zm0 2.3L17.6 7H6.4L12 4.3ZM4 10h3v8H4v-8Zm6.5 0h3v8h-3v-8ZM17 10h3v8h-3v-8ZM2 19h20v3H2v-3Z",
  vault: "M4 5h16v14H4V5Zm2 2v10h12V7H6Zm6 1.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
  gallery: "M12 2 3 7v2h18V7l-9-5ZM5 11h2v7H5v-7Zm4 0h2v7H9v-7Zm4 0h2v7h-2v-7Zm4 0h2v7h-2v-7ZM3 20h18v2H3v-2Z",
  market: "M4 4h16l-1.5 6H5.5L4 4Zm1.8 8h12.4L17 20H7l-1.2-8ZM9 14v4h2v-4H9Zm4 0v4h2v-4h-2Z",
  goals: "M7 3h10v3h4v3a5 5 0 0 1-5 5h-.3A5 5 0 0 1 13 16.9V19h4v2H7v-2h4v-2.1A5 5 0 0 1 8.3 14H8a5 5 0 0 1-5-5V6h4V3Zm0 5H5v1a3 3 0 0 0 2 2.8V8Zm12 0h-2v3.8A3 3 0 0 0 19 9V8Z",
  workshop: "M21.7 18.6 13.4 10.3c.8-2.1.4-4.6-1.3-6.3-1.8-1.8-4.4-2.2-6.6-1.2l3.9 3.9-2.7 2.7-3.9-3.9C1.8 7.7 2.2 10.3 4 12.1c1.7 1.7 4.2 2.1 6.3 1.3l8.3 8.3c.4.4.9.4 1.3 0l1.8-1.8c.4-.4.4-1 0-1.3Z",
  profile: "M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 11c4.4 0 8 2.2 8 5v2H4v-2c0-2.8 3.6-5 8-5Z",
  friends: "M8.5 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm7.5 1a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM8.5 13c3.6 0 6.5 1.8 6.5 4.2V20H2v-2.8C2 14.8 4.9 13 8.5 13Zm7.5.4c3.1.2 6 1.6 6 3.8V20h-5v-2.8c0-1.4-.4-2.7-1-3.8Z",
  stats: "M4 20V10h3v10H4Zm6.5 0V4h3v16h-3ZM17 20v-7h3v7h-3Z",
  settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8.9 2.6-2-.4a7 7 0 0 0-.7-1.6l1.2-1.7-1.9-1.9-1.7 1.2a7 7 0 0 0-1.6-.7l-.4-2h-2.6l-.4 2a7 7 0 0 0-1.6.7L5.5 5l-1.9 1.9 1.2 1.7a7 7 0 0 0-.7 1.6l-2 .4v2.8l2 .4c.2.6.4 1.1.7 1.6l-1.2 1.7L5.5 19l1.7-1.2c.5.3 1 .5 1.6.7l.4 2h2.6l.4-2c.6-.2 1.1-.4 1.6-.7l1.7 1.2 1.9-1.9-1.2-1.7c.3-.5.5-1 .7-1.6l2-.4v-2.8Z",
};
const LABEL: Record<Tab, string> = { forge: "Forge", mine: "Mine", worlds: "Worlds", codex: "Codex", lab: "Lab", museum: "Collection", vault: "Inventory", gallery: "Gallery", market: "Market", goals: "Goals", workshop: "Workshop", profile: "Profile", friends: "Friends", stats: "Stats", settings: "Settings" };
const DESK: Tab[] = ["forge", "mine", "worlds", "codex", "lab", "museum", "vault", "gallery", "market", "goals", "workshop", "profile", "friends", "stats", "settings"];
const PHONE: Tab[] = ["forge", "mine", "worlds", "codex", "goals"];
const MORE: Tab[] = ["museum", "lab", "vault", "gallery", "market", "workshop", "profile", "friends", "stats", "settings"];

(window as unknown as { __cf?: unknown }).__cf = { store, actions, extras };

export interface UI {
  nav: (t: Tab, sub?: string) => void;
  back: () => void;
  inspect: (id: number, v?: number) => void;
  /** in-page state that lives in the browser history (tabs, opened panels), so Back steps through it */
  ps: Record<string, unknown>;
  setPs: (key: string, v: unknown, init: unknown) => void;
}
const UICtx = createContext<UI>({ nav: () => {}, back: () => {}, inspect: () => {}, ps: {}, setPs: () => {} });
export const useUI = () => useContext(UICtx);
/** Like useState, but each change is a step in the history: Back (or the phone's back gesture) undoes it. */
export function useHist<T>(key: string, init: T): [T, (v: T) => void] {
  const ui = useUI();
  const v = (key in ui.ps ? ui.ps[key] : init) as T;
  return [v, (nv: T) => ui.setPs(key, nv, init)];
}

/** An open crystal popup; `at` is the history depth where the first popup in this run was opened. */
type Insp = { id: number; v?: number; at?: number };

export function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    wireToastSounds();
    boot().then(() => setReady(true));
  }, []);
  if (!ready) return <Splash />;
  return <Game />;
}

export function Logo({ className = "logo" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 2 25 11 16 30 7 11Z" fill="#a99bff" />
      <path d="M16 2 20.5 11H11.5Z" fill="#d8d0ff" />
      <path d="M7 11h18L16 30Z" fill="#7e6cf0" opacity=".9" />
      <path d="M11.5 11 16 30 20.5 11Z" fill="#c4b8ff" opacity=".7" />
    </svg>
  );
}

function Splash() {
  return (
    <div className="splash">
      <Logo />
      <div className="splash-t">Crystal Forge</div>
      <div className="muted">Lighting the furnace…</div>
    </div>
  );
}

function Game() {
  const s = useGame();
  const invite = /^#friend=([A-Za-z0-9]{4,12})$/.exec(location.hash)?.[1];
  const hashTab = location.hash.slice(1) as Tab; // app shortcuts open a tab, e.g. #codex
  const [tab, setTab] = useState<Tab>(invite ? "friends" : DESK.includes(hashTab) ? hashTab : "forge");
  const [sub, setSub] = useState<string | undefined>(invite ? `add:${invite}` : undefined);
  const [inspect, setInspect] = useState<Insp | null>(null);
  useEffect(() => {
    if (invite) history.replaceState(history.state, "", location.pathname + location.search);
    if (localStorage.getItem("cf:online") === "1") void import("./online/online").then((m) => m.startOnlineSync());
    if (localStorage.getItem("sb-orgchem-auth")) { void import("./online/cloud").then((m) => m.startCloud()); }
  }, []);
  const [dailyOpen, setDailyOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [away, setAway] = useState(store.away);
  const daily = dailyState(s);
  const d = derived(s);
  const comReady = s.commissions.items.filter((c) => c.done && !c.claimed).length + (s.commissions.weekly?.done && !s.commissions.weekly.claimed ? 1 : 0);
  const dots: Partial<Record<Tab, boolean>> = {
    goals: comReady > 0 || d.setsClaimable > 0 || daily.claimable,
    vault: Object.keys(s.items).some((k) => k.startsWith("g_")),
    lab: s.x.chambers.some((c, i) => c && (extras.chamberState(s, i)?.ready ?? false)),
    market: marketReady(s),
    mine: s.x.exps.some((e) => e && Date.now() >= extras.expEnds(e)),
    worlds: (s.realm?.ships ?? []).some((sh) => sh && Date.now() >= voyageEnds(sh)),
  };

  // Every screen change, opened panel and in-page tab goes into the browser history,
  // so the phone's back gesture and the Back button step back through them.
  const [depth, setDepth] = useState(0);
  const [ps, setPsState] = useState<Record<string, unknown>>({});
  const cur = useRef({ tab, sub });
  cur.current = { tab, sub };
  const show = (t: Tab, sb?: string) => {
    if (t === cur.current.tab && sb === cur.current.sub) return;
    setTab(t);
    setSub(sb);
    setMore(false);
    document.querySelector(".main")?.scrollTo(0, 0);
  };
  type HS = { cf: 1; tab: Tab; sub?: string; d: number; insp?: Insp; ps?: Record<string, unknown>; by?: string; prev?: unknown };
  const nav = (t: Tab, sb?: string) => {
    if (t === tab && sb === sub) { if (inspect) closeInspect(); setMore(false); return; }
    if (t !== tab) sfx.tab();
    const st: HS = { cf: 1, tab: t, sub: sb, d: depth + 1 };
    if (history.state?.insp) {
      // leaving the inspector for another screen: that screen takes the inspector's place in history
      history.replaceState({ ...st, d: depth }, "");
      setInspect(null);
    } else {
      history.pushState(st, "");
      setDepth(depth + 1);
    }
    setPsState({});
    show(t, sb);
  };
  const back = () => history.back();
  const setPs = (key: string, v: unknown, init: unknown) => {
    const h = history.state as HS | null;
    const now = key in ps ? ps[key] : init;
    if (v === now) return;
    if (h?.by === key && h.prev === v && depth > 0) { history.back(); return; }
    const next = { ...ps, [key]: v };
    history.pushState({ cf: 1, tab, sub, d: depth + 1, insp: inspect ?? undefined, ps: next, by: key, prev: now } satisfies HS, "");
    setDepth(depth + 1);
    setPsState(next);
  };
  const openInspect = (id: number, v?: number) => {
    if (inspect && inspect.id === id) { const n = { ...inspect, v }; history.replaceState({ ...history.state, insp: n }, ""); setInspect(n); return; }
    const keep = Object.fromEntries(Object.entries(ps).filter(([k]) => !k.startsWith("insp.")));
    // remember the history depth where the popup first opened, so X can leave it in one go
    const n: Insp = { id, v, at: inspect?.at ?? depth + 1 };
    history.pushState({ cf: 1, tab, sub, d: depth + 1, insp: n, ps: keep } satisfies HS, "");
    setDepth(depth + 1);
    setPsState(keep);
    setInspect(n);
  };
  /** X closes the crystal popup entirely, skipping any tabs or crystals opened inside it (the back arrow steps back one). */
  const closeInspect = () => {
    const st = history.state as HS | null;
    if (!st?.insp) { setInspect(null); return; }
    const steps = Math.max(1, depth - (st.insp.at ?? depth) + 1);
    history.go(-steps);
  };
  useEffect(() => {
    if (!history.state?.cf) history.replaceState({ cf: 1, tab: "forge", d: 0 }, "");
    const onPop = (e: PopStateEvent) => {
      const st = e.state as HS | null;
      setInspect(st?.insp ?? null);
      setDailyOpen(false);
      setMore(false);
      show(st?.tab ?? "forge", st?.sub);
      setPsState(st?.ps ?? {});
      setDepth(st?.d ?? 0);
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);
  const ui: UI = { nav, back, inspect: openInspect, ps, setPs };

  // game loop: drills and the auto-kiln
  useEffect(() => {
    let last = Date.now();
    let n = 0;
    const t = setInterval(() => {
      if (store.readOnly) return;
      const now = Date.now();
      tickMine(store.save, now, false);
      kilnTick(now - last);
      extrasTick(store.save, now - last);
      sweepTick(store.save, now);
      last = now;
      // re-render for timers, but don't mark the save dirty: background ticks are saved every 15s and on close,
      // so we no longer serialise the whole save every couple of seconds while idle
      if (++n % 2 === 0 || drillActive(store.save, now)) store.emit(false);
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (s.tutorial >= 1 && daily.claimable && !store.readOnly && !away) {
      const t = setTimeout(() => setDailyOpen(true), 900);
      return () => clearTimeout(t);
    }
  }, [s.tutorial, away]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector(".modal-back")) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 9) nav(DESK[n - 1]);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  return (
    <UICtx.Provider value={ui}>
      <div className={`app tab-${tab} ${s.settings.reducedMotion ? "reduced" : ""}`} style={{ ["--accent" as string]: lookColor(s, "accent") }} onPointerDown={() => s.settings.music && syncMusic()}>
        <TopBar onNav={nav} onDaily={() => setDailyOpen(true)} onBack={depth > 0 ? back : undefined} />
        {store.readOnly && (
          <div className="banner sticky">
            Crystal Forge is open in another tab, so this one is read-only.
            <button className="btn sm" onClick={() => takeOver()}>Play here instead</button>
          </div>
        )}
        <nav className="nav">
          {DESK.map((t, i) => (
            <button key={t} className={`nav-b desk ${tab === t ? "on" : ""} ${t === "stats" ? "sec sec-first" : t === "settings" ? "sec" : ""}`} onClick={() => nav(t)} title={`${LABEL[t]}${i < 9 ? ` (${i + 1})` : ""}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[t]} /></svg>
              <span>{LABEL[t]}</span>
              {dots[t] && <i className="dot" />}
            </button>
          ))}
          {PHONE.map((t) => (
            <button key={`p-${t}`} className={`nav-b phone ${tab === t ? "on" : ""}`} onClick={() => nav(t)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[t]} /></svg>
              <span>{LABEL[t]}</span>
              {dots[t] && <i className="dot" />}
            </button>
          ))}
          <button className={`nav-b phone ${MORE.includes(tab) ? "on" : ""}`} onClick={() => setMore(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" /></svg>
            <span>{MORE.includes(tab) ? LABEL[tab] : "More"}</span>
            {MORE.some((t) => dots[t]) && <i className="dot" />}
          </button>
        </nav>
        <main className="main">
          <Suspense fallback={<div className="page-loading" />}>
          {tab === "forge" && <Forge key={sub ?? ""} initial={sub} />}
          {tab === "mine" && <Mine />}
          {tab === "worlds" && <Worlds key={sub ?? ""} initial={sub} />}
          {tab === "codex" && <Codex key={sub ?? ""} initial={sub} />}
          {tab === "vault" && <Vault key={sub ?? ""} initial={sub} />}
          {tab === "gallery" && <Gallery />}
          {tab === "market" && <Market key={sub ?? ""} initial={sub} />}
          {tab === "lab" && <Lab key={sub ?? ""} initial={sub} />}
          {tab === "museum" && <Museum key={sub ?? ""} initial={sub} />}
          {tab === "goals" && <Goals initial={sub} onDaily={() => setDailyOpen(true)} />}
          {tab === "workshop" && <Workshop />}
          {tab === "profile" && <Profile />}
          {tab === "friends" && <Friends key={sub ?? ""} initial={sub} />}
          {tab === "stats" && <Stats />}
          {tab === "settings" && <Settings />}
          </Suspense>
        </main>
        <Suspense fallback={null}><CloudPrompt /></Suspense>
        {inspect && <Suspense fallback={null}><Inspector id={inspect.id} variant={inspect.v} onClose={closeInspect} /></Suspense>}
        {more && (
          <Modal onClose={() => setMore(false)} title="More">
            <div className="more-sheet">
              {MORE.map((t) => (
                <button key={t} onClick={() => nav(t)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[t]} /></svg>
                  {LABEL[t]}
                  {dots[t] && <i className="dot" />}
                </button>
              ))}
            </div>
          </Modal>
        )}
        <Toasts />
        <UpdateBanner />
        {s.tutorial === 0 && <Welcome />}
        {s.tutorial >= 1 && away && <AwayModal onClose={() => { store.away = null; setAway(null); }} />}
        {dailyOpen && <DailyModal onClose={() => setDailyOpen(false)} />}
      </div>
    </UICtx.Provider>
  );
}

function TopBar({ onNav, onDaily, onBack }: { onNav: (t: Tab) => void; onDaily: () => void; onBack?: () => void }) {
  const s = useGame();
  const r = rankOf(s.xp);
  const title = TITLES.find((t) => t.id === s.title)?.name ?? "Apprentice";
  const daily = dailyState(s);
  return (
    <header className="topbar">
      <div className="row gap" style={{ minWidth: 0 }}>
      {onBack && <button className="top-back" onClick={onBack} aria-label="Back" title="Back"><Icon name="arrow-left" size={18} /></button>}
      <button className="brand" onClick={() => onNav("profile")} title="Your profile" style={{ ["--frame" as string]: lookColor(s, "frame") }}>
        <RankRing rank={r.rank} frac={r.need ? r.into / r.need : 1} />
        <div style={{ minWidth: 0 }}>
          <div className="brand-t">{s.name}</div>
          <div className="brand-s">Rank {r.rank} · {title}</div>
        </div>
      </button>
      <MineSwitch onWorlds={() => onNav("worlds")} />
      </div>
      <PetFloater />
      <div className="top-stats">
        {daily.claimable && <button className="gift" onClick={onDaily} title="Daily reward ready">Daily</button>}
        <Counter title="Crystals collected" label="Codex" value={codexCount(s) + mutatedCount(s)} onClick={() => onNav("codex")} suffix={<small> / {fmt(ALL_FORMS)}</small>} />
        <Counter title="Shards" label="Shards" value={s.shards} onClick={() => onNav("workshop")} icon={<Shard size={13} />} />
        <InstallBtn />
        <FullscreenBtn />
        <SaveDot />
      </div>
    </header>
  );
}

/** Whether any customer order can be served. Scanning the whole inventory per order is slow, so it's cached
 *  until the inventory or the orders change (or 5 seconds pass, for orders that unlock over time). */
let mrKey = "", mrVal = false;
function marketReady(s: ReturnType<typeof useGame>): boolean {
  const key = `${s.counters.crystals}|${s.x.served}|${s.x.orders.map((o) => o.id).join(",")}|${s.counters.fused}|${Math.floor(Date.now() / 5000)}`;
  if (key !== mrKey) { mrKey = key; mrVal = s.x.orders.some((o) => extras.canServe(s, o)); }
  return mrVal;
}

/** A top-bar number that pops and shows "+N" when it goes up. */
function Counter({ title, label, value, onClick, suffix, icon }: { title: string; label: string; value: number; onClick: () => void; suffix?: ReactNode; icon?: ReactNode }) {
  const prev = useRef(value);
  const [gain, setGain] = useState<{ n: number; k: number } | null>(null);
  useEffect(() => {
    const d = value - prev.current;
    prev.current = value;
    if (d <= 0) return;
    setGain((g) => ({ n: d, k: (g?.k ?? 0) + 1 }));
    const t = setTimeout(() => setGain(null), 1000);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <button className={`ts ${gain ? "bump" : ""}`} key={gain?.k} title={title} onClick={onClick}>
      <i>{label}</i><b>{icon}{icon ? " " : ""}{fmt(value)}{suffix}</b>
      {gain && <span className="gain">+{fmt(gain.n)}</span>}
    </button>
  );
}

/** "Install app" when the browser offers it, so Crystal Forge gets its own icon and window. */
function InstallBtn() {
  const can = useSyncExternalStore(subscribeInstall, canPrompt);
  const [ios, setIos] = useState(false);
  if (installed() || isElectron()) return null;
  if (!can && isIOS()) return (
    <>
      <button className="gift install-b" onClick={() => setIos(true)} title="Put Crystal Forge on your home screen"><Icon name="download" size={13} /><span className="ib-t"> Get the app</span></button>
      {ios && <IosInstall onClose={() => setIos(false)} />}
    </>
  );
  if (!can) return null;
  return <button className="gift install-b" onClick={() => void promptInstall()} title="Install Crystal Forge as its own app"><Icon name="download" size={13} /> Install</button>;
}

/** iPhone and iPad can't install from a button, so show the three taps it takes in Safari. */
export function IosInstall({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Put Crystal Forge on your home screen" onClose={onClose}>
      <p className="muted" style={{ marginTop: 0 }}>It then opens full screen like any other app, with its own icon and splash screen, and works offline.</p>
      <ol className="ios-steps">
        <li>In <b>Safari</b>, tap the <b>Share</b> button <svg viewBox="0 0 24 24" width="18" height="18" style={{ verticalAlign: "-3px" }} aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg> (at the bottom, or the top on iPad).</li>
        <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
        <li>Tap <b>Add</b>. Crystal Forge appears on your home screen.</li>
      </ol>
      <p className="small faint">Your save stays the same. If you use cloud saves, sign in once inside the app.</p>
    </Modal>
  );
}

/** Fullscreen on and off (also the F key). */
export function toggleFullscreen() {
  if (document.fullscreenElement) void document.exitFullscreen?.();
  else void document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
}
function FullscreenBtn() {
  const [on, setOn] = useState(!!document.fullscreenElement);
  useEffect(() => {
    const f = () => setOn(!!document.fullscreenElement);
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey && !(t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable))) toggleFullscreen();
    };
    document.addEventListener("fullscreenchange", f);
    addEventListener("keydown", k);
    return () => { document.removeEventListener("fullscreenchange", f); removeEventListener("keydown", k); };
  }, []);
  if (!document.fullscreenEnabled) return null;
  return <button className="top-icon" onClick={toggleFullscreen} title={on ? "Leave fullscreen (F)" : "Fullscreen (F)"} aria-label="Fullscreen"><Icon name={on ? "shrink" : "expand"} size={16} /></button>;
}

function SaveDot() {
  useStoreRev();
  useSyncExternalStore(store.subscribeSaved, () => store.savedAt);
  const saving = store.dirty && !store.readOnly;
  return <span className={`save-dot ${saving ? "saving" : ""}`} title={store.savedAt ? `Saved ${new Date(store.savedAt).toLocaleTimeString()}` : "Saving"} />;
}

function Toasts() {
  useSyncExternalStore(store.subscribeToasts, () => store.toastRev);
  return (
    <div className="toasts" aria-live="polite">
      {store.toasts.map((t) => {
        const c = t.variant !== undefined ? VARIANTS[t.variant].color : t.tier !== undefined ? TIERS[t.tier].color : undefined;
        return (
          <div key={t.id} className={`toast ${t.kind}`} style={c ? { ["--c" as string]: c } : undefined} onClick={() => store.dismiss(t.id)}>
            <b>{t.title}{(t.n ?? 1) > 1 && <em className="toast-n">×{t.n}</em>}</b>
            {t.body && <span>{(t.n ?? 1) > 1 ? `Latest: ${t.body}` : t.body}</span>}
          </div>
        );
      })}
    </div>
  );
}

function DailyModal({ onClose }: { onClose: () => void }) {
  const s = useGame();
  const st = dailyState(s);
  const [claimed, setClaimed] = useState(false);
  const claim = () => {
    if (claimDaily()) {
      sfx.crack(2);
      setClaimed(true);
    }
  };
  return (
    <Modal onClose={onClose} title="Daily reward">
      <p className="muted" style={{ marginTop: 0 }}>Come back every day to keep your streak going. Miss a day and it starts again from day one.</p>
      <div className="daily-track">
        {DAILY.map((d, i) => {
          const done = claimed ? i <= st.idx : i < st.idx;
          return (
            <div key={i} className={`daily-day ${done ? "done" : ""} ${i === st.idx ? "today" : ""}`}>
              <b>Day {i + 1}</b>
              {d.label}
              {done && <div className="muted"><Icon name="check" size={14} /></div>}
            </div>
          );
        })}
      </div>
      <div className="row between wrap gap">
        <span className="muted small">Streak: <b>{st.streak}</b> day{st.streak === 1 ? "" : "s"} · {s.daily.total} claimed in total</span>
        {st.claimable && !claimed ? <button className="btn primary" onClick={claim}>Claim day {st.idx + 1}</button> : <button className="btn" onClick={onClose}>{claimed ? "Done" : "Come back tomorrow"}</button>}
      </div>
    </Modal>
  );
}

function AwayModal({ onClose }: { onClose: () => void }) {
  const a = store.away;
  if (!a) return null;
  const ore = a.ores.reduce((x, y) => x + y, 0);
  return (
    <Modal onClose={onClose} title="While you were away">
      <p className="muted" style={{ marginTop: 0 }}>You were gone for {dur(a.ms)}. Your drills kept running{a.forges ? " and the Auto-Kiln kept forging" : ""}.</p>
      <div className="away-grid">
        <div className="stat"><div className="stat-l">Ore mined</div><div className="stat-v">{fmt(ore)}</div></div>
        {a.forges > 0 && <div className="stat"><div className="stat-l">Crystals grown</div><div className="stat-v">{fmt(a.crystals)}</div></div>}
        {a.forges > 0 && <div className="stat"><div className="stat-l">New to Codex</div><div className="stat-v">{fmt(a.newEntries)}</div></div>}
        {a.shards > 0 && <div className="stat"><div className="stat-l">Shards</div><div className="stat-v">{fmt(a.shards)}</div></div>}
      </div>
      {a.best && (
        <div className="row gap" style={{ marginBottom: 14 }}>
          <Thumb id={a.best.id} variant={a.best.v} size={64} />
          <div className="small"><div className="muted">Best find</div><b>{a.best.v ? VARIANTS[a.best.v].name + " " : ""}{crystal(a.best.id).name}</b></div>
        </div>
      )}
      <button className="btn primary block" onClick={onClose}>Back to the forge</button>
    </Modal>
  );
}

const CloudSignIn = lazy(() => import("./ui/Cloud"));
function Welcome() {
  const [step, setStep] = useState<"ask" | "new" | "back">(onlineConfigured() ? "ask" : "new");
  const close = () => {
    store.save.tutorial = 1;
    store.emit();
  };
  if (step === "ask") return (
    <Modal onClose={() => setStep("new")} title="Welcome to Crystal Forge" className="welcome">
      <div className="col gap">
        <p style={{ margin: 0 }}>Have you played Crystal Forge before, on this or another device?</p>
        <div className="welcome-pick">
          <button className="cloud-opt" onClick={() => setStep("new")}>
            <span className="label">New here</span>
            <b>Start a new forge</b>
            <span className="small muted">A quick tour, then straight into forging.</span>
          </button>
          <button className="cloud-opt" onClick={() => setStep("back")}>
            <span className="label">Played before</span>
            <b>Load my save</b>
            <span className="small muted">Sign in to bring your progress here.</span>
          </button>
        </div>
      </div>
    </Modal>
  );
  if (step === "back") return (
    <Modal onClose={() => setStep("ask")} title="Load your save" className="welcome">
      <div className="col gap">
        <p className="small muted" style={{ margin: 0 }}>Sign in with the account you used for Cloud save. Your save loads here straight away and keeps syncing as you play.</p>
        <p className="small muted" style={{ margin: 0 }}>Never turned on Cloud save? Open the game where you played, sign in under Settings → Cloud save, then come back here and sign in.</p>
        <Suspense fallback={<p className="small muted">Loading…</p>}><CloudSignIn create={false} onDone={() => { if (store.save.tutorial === 0) close(); }} /></Suspense>
        <button className="btn ghost sm" onClick={() => setStep("ask")}>Back</button>
      </div>
    </Modal>
  );
  return (
    <Modal onClose={close} title="Welcome to Crystal Forge">
      <div className="col gap">
        <p style={{ margin: 0 }}>There are {CODEX_SIZE.toLocaleString()} crystals to collect: {MINERALS.length} minerals, each in {HABITS.length} shapes and {TINTS.length} colours. Each can also carry one of 50 mutations, for {ALL_FORMS.toLocaleString()} forms in all, and turn up Silver, Gold, Rainbow or Shiny.</p>
        <ol style={{ margin: 0, paddingLeft: 20 }} className="col gap-s">
          <li><b>Forge</b>: pick two ores and a trace element, then tap as the needle crosses the bright zone. The ores decide the mineral, the trace decides the colour.</li>
          <li><b>Mine</b>: tap the rock for ore. Drills keep digging, even while you're away.</li>
          <li><b>Codex</b>: every crystal you grow fills a slot. Try new ore pairs to discover new minerals.</li>
          <li><b>Inventory</b>: fuse five copies into Silver, Silver into Gold, Gold into Rainbow.</li>
          <li><b>Gallery</b>: show off your best crystals on pedestals in a 3D hall.</li>
        </ol>
        <p className="muted small" style={{ margin: 0 }}>Your progress saves automatically on this device. Sign in under Settings to keep it on all your devices. A {ITEM_BY_ID.g_rough.name} and a {ITEM_BY_ID.b_lucky.name} are waiting in your Inventory.</p>
        <button className="btn primary big block" onClick={close}>Light the forge</button>
      </div>
    </Modal>
  );
}

/** A newer version of the game is out: offer to reload into it (the game saves first). */
function UpdateBanner() {
  const ready = useUpdateReady();
  const [hide, setHide] = useState(false);
  if (!ready || hide) return null;
  return (
    <div className="update-b" role="status">
      <span>A new version of Crystal Forge is ready.</span>
      <button className="btn sm primary" onClick={() => void reloadToUpdate()}>Update now</button>
      <button className="icon-btn" aria-label="Later" onClick={() => setHide(true)}><Icon name="close" size={12} /></button>
    </div>
  );
}
