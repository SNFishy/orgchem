import { useEffect, useMemo, useRef, useState } from "react";
import { HeatGauge } from "./Multiverse";
import { overheated } from "../game/multiverse";
import { Ico, Glyph } from "./icons";
import { CODEX, STAR_BY_ID, TIERS } from "../gen/catalog";
import { getGalaxies, getPlanets, getSystems, detectPlanets, rarityOf, detectTraits, SHAPE_NAMES, type SystemDef } from "../gen/universe";
import { MapEngine, type Layer, type SystemMark, type SystemPlanetState } from "../three/engine";
import { pickQuality } from "../three/common";
import {
  CRATE_EVERY, PITY_GOLD, blipsFor, canRescan, claimContract, claimCrate, codexCount, ensureContracts, galaxyScanned, gearOf, maskTraits, nearestUnscanned, recordLocks, runScan, setGalaxy, store,
  sysKey, systemPreview, unlockCheck, unlockGalaxy, useGame, useStoreRev, worldName,
} from "../game/store";
import { ScanGame, type ScanResult } from "./ScanGame";
import { Reveal } from "./Reveal";
import { ItemIcon, Portrait, Progress, TierBadge, VariantTag, ago, countdown, fmt, pct, useNow } from "./common";
import { BOOSTS, EVENT_DEFS, ITEM_BY_ID, eventAt, luckOf, variantChances } from "../game/defs";
import { activateBoost, autopilotInterval, autopilotStep } from "../game/features";
import { detectPhenomena } from "../gen/universe";
import { PHEN_BY_ID, VARIANTS } from "../gen/catalog";
import { sfx } from "./sfx";

let lastLayer: Layer | null = null;
let lastSelected: number | null = null;

/** Lets the top bar's Back button step out of a system or galaxy. */
export const mapNav: { back: () => boolean } = { back: () => false };

export function MapScreen({ onInspect, goto, active }: { onInspect: (pid: string, v?: number) => void; goto: { g: number; s: number; n: number } | null; active: boolean }) {
  const s = useGame();
  const rev = useStoreRev();
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<MapEngine | null>(null);
  const [layer, setLayer] = useState<Layer>(lastLayer ?? { kind: "galaxy", g: s.galaxy });
  const [selected, setSelected] = useState<number | null>(lastSelected);
  const [uniSel, setUniSel] = useState<number>(s.galaxy);
  const [scanning, setScanning] = useState<{ sys: SystemDef; mode: 0 | 3 } | null>(null);
  const [hover, setHover] = useState<{ text: string; x: number; y: number } | null>(null);
  const [sheetOpen, setSheetOpen] = useState(() => !isPhone());
  const [search, setSearch] = useState("");
  const [fade, setFade] = useState(false);
  const gals = getGalaxies(s.seed);
  lastLayer = layer;
  lastSelected = selected;

  // engine lifecycle
  useEffect(() => {
    const e = new MapEngine(host.current!, s.seed, pickQuality(s.settings.quality));
    engine.current = e;
    (window as unknown as { __scEngine?: MapEngine }).__scEngine = e;
    e.setReducedMotion(s.settings.reducedMotion);
    e.setInset(400);
    return () => {
      e.dispose();
      engine.current = null;
    };
  }, [s.seed, s.settings.quality]);

  useEffect(() => engine.current?.setReducedMotion(s.settings.reducedMotion), [s.settings.reducedMotion]);
  useEffect(() => engine.current?.setActive(active), [active, engine.current]);

  // handlers (refresh each render so they see current state)
  useEffect(() => {
    const e = engine.current;
    if (!e) return;
    e.handlers = {
      onPickGalaxy: (g) => {
        if (uniSel === g && store.save.unlocked.includes(g)) enterGalaxy(g);
        else setUniSel(g);
        setSheetOpen(true);
      },
      onPickSystem: (si) => {
        setSelected(si);
        setSheetOpen(si !== null || !isPhone());
      },
      onPickPlanet: (pid) => {
        const rec = store.save.scanned[sysKey(layer.kind === "system" ? layer.g : 0, layer.kind === "system" ? layer.s : 0)];
        const p = pid.split("-").map(Number);
        if (rec && rec.seen[p[2]] !== undefined) onInspect(pid);
      },
      onHover: (text, x, y) => setHover(text ? { text, x, y } : null),
    };
  });

  const transition = (fn: () => void) => {
    if (s.settings.reducedMotion) return fn();
    setFade(true);
    setTimeout(() => {
      fn();
      setFade(false);
    }, 180);
  };

  const enterGalaxy = (g: number) => {
    setGalaxy(g);
    setSelected(null);
    transition(() => setLayer({ kind: "galaxy", g }));
  };
  const enterSystem = (g: number, si: number) => transition(() => setLayer({ kind: "system", g, s: si }));
  const toUniverse = () => {
    setUniSel(layer.kind !== "universe" ? layer.g : s.galaxy);
    transition(() => setLayer({ kind: "universe" }));
  };
  const toGalaxy = () => {
    if (layer.kind === "system") {
      setSelected(layer.s);
      transition(() => setLayer({ kind: "galaxy", g: layer.g }));
    }
  };

  // external "go to system"
  useEffect(() => {
    if (!goto) return;
    if (!s.unlocked.includes(goto.g)) return;
    setGalaxy(goto.g);
    setSelected(goto.s);
    setLayer({ kind: "galaxy", g: goto.g });
  }, [goto?.n]);

  // marks for the galaxy layer
  const gi = layer.kind === "universe" ? s.galaxy : layer.g;
  const marks = useMemo<SystemMark[]>(() => {
    const out: SystemMark[] = [];
    const pre = `${gi}-`;
    for (const k in s.scanned) if (k.startsWith(pre)) out.push({ s: Number(k.slice(pre.length)), tier: s.scanned[k].best });
    for (const l of s.leads) if (l.g === gi) out.push({ s: l.s, tier: -2, lead: true });
    if (s.up.telescope >= 3 && s.wish.length) {
      const gear = gearOf(s);
      for (const sys of getSystems(s.seed, gals[gi])) {
        if (s.scanned[sysKey(gi, sys.s)]) continue;
        if (detectPlanets(getPlanets(s.seed, sys), gear).some((p) => s.wish.includes(p.codexId) || (p.colossal && s.wish.includes(`colossal.${p.archetype}`)))) out.push({ s: sys.s, tier: -1, wish: true });
      }
    }
    if (s.up.telescope >= 4) {
      const systems = getSystems(s.seed, gals[gi]);
      const gear = gearOf(s);
      for (const sys of systems) {
        if (s.scanned[sysKey(gi, sys.s)]) continue;
        let best = -1;
        for (const p of detectPlanets(getPlanets(s.seed, sys), gear)) best = Math.max(best, rarityOf(p, detectTraits(p, gear, 0.5)));
        if (best >= 2) out.push({ s: sys.s, tier: -3, previewTier: best });
      }
    }
    return out;
  }, [gi, Object.keys(s.scanned).length, s.leads.length, s.up.telescope, s.up.scanner, s.up.deep, s.seed, s.wish.join(",")]);

  const systemStates = (g: number, si: number): SystemPlanetState[] => {
    const sys = getSystems(s.seed, gals[g])[si];
    const rec = s.scanned[sysKey(g, si)];
    const ps = getPlanets(s.seed, sys);
    const out: SystemPlanetState[] = [];
    for (const p of ps) {
      if (rec && rec.seen[p.p] !== undefined) out.push({ pid: p.id, revealed: true, tier: rarityOf(p, maskTraits(rec.seen[p.p])), name: worldName(s, p), variant: s.pv[p.id] ?? 0 });
    }
    if (s.up.telescope >= 1 || s.pending || scanning) {
      for (const p of blipsFor(s, sys)) if (!out.some((o) => o.pid === p.id)) out.push({ pid: p.id, revealed: false, tier: 0, name: "" });
    }
    return out;
  };

  const phenOf = (g: number, si: number) => s.scanned[sysKey(g, si)]?.ph ?? [];

  // drive the engine from the layer
  const layerKey = layer.kind === "universe" ? `u:${s.unlocked.join(",")}` : layer.kind === "galaxy" ? `g:${layer.g}:${s.frontier?.[layer.g] ?? 0}` : `s:${layer.g}:${layer.s}`;
  useEffect(() => {
    const e = engine.current;
    if (!e) return;
    if (layer.kind === "universe") e.showUniverse(s.unlocked, uniSel);
    else if (layer.kind === "galaxy") e.showGalaxy(layer.g, marks, selected);
    else e.showSystem(layer.g, layer.s, systemStates(layer.g, layer.s), s.settings.showOrbits, phenOf(layer.g, layer.s));
  }, [layerKey, engine.current, s.seed]);

  useEffect(() => {
    if (layer.kind === "galaxy") engine.current?.setMarks(marks);
  }, [marks]);
  useEffect(() => {
    if (layer.kind !== "galaxy") return;
    engine.current?.select(selected);
    if (selected !== null) engine.current?.focusSystem(selected);
  }, [selected]);

  // ---------- scan flow ----------
  const startScan = (sys: SystemDef, quick: boolean, rescan = false) => {
    if (store.readOnly) return store.toast({ kind: "warn", title: "Read-only", body: "Open in another tab." });
    if (overheated(s)) return store.toast({ kind: "warn", title: "Scanner overheated", body: "Wait for it to cool, or vent the heat" });
    const go = () => {
      if (quick || rescan || s.settings.scanMode === "quick") {
        runScan({ target: sys, mode: rescan ? 3 : 1 });
      } else setScanning({ sys, mode: 0 });
      sfx.scanStart();
    };
    if (layer.kind !== "system" || layer.g !== sys.g || layer.s !== sys.s) {
      transition(() => {
        setLayer({ kind: "system", g: sys.g, s: sys.s });
        setTimeout(go, s.settings.reducedMotion ? 50 : 900);
      });
    } else go();
  };
  const onScanDone = (r: ScanResult) => {
    if (!scanning) return;
    recordLocks(r.perfect, r.good, r.miss, r.seq);
    runScan({ target: scanning.sys, mode: 0, qualities: r.qualities, perfect: r.perfect, good: r.good, miss: r.miss, duration: r.duration });
    setScanning(null);
  };
  const launchProbes = (sys: SystemDef) => {
    const extra = nearestUnscanned(s, sys, s.up.probes);
    const target = s.scanned[sysKey(sys.g, sys.s)] ? extra.shift() : sys;
    if (!target) return;
    runScan({ target, mode: 2, probes: extra });
  };
  const closeReveal = (sum: { dust: number; newEntries: number }) => {
    if (layer.kind === "system") engine.current?.showSystem(layer.g, layer.s, systemStates(layer.g, layer.s), s.settings.showOrbits, phenOf(layer.g, layer.s));
    if (sum.newEntries > 0) store.toast({ kind: "good", title: `${sum.newEntries} new Codex entr${sum.newEntries === 1 ? "y" : "ies"}`, body: `+${fmt(sum.dust)} Stardust` });
  };

  // autopilot: quick-scans the next system on a timer while the map is open
  const apOn = s.settings.autopilot && s.up.autopilot > 0;
  useEffect(() => {
    if (!apOn || !active) return;
    const t = setInterval(() => {
      if (scanning || store.save.pending || document.querySelector(".modal-back") || document.hidden) return;
      const r = autopilotStep();
      if (r) {
        if (layer.kind === "galaxy") engine.current?.setMarks(marksRef.current);
        store.toast({ kind: "info", title: `Autopilot charted ${r.name}`, body: `${r.finds} planet${r.finds === 1 ? "" : "s"}${r.best >= 0 ? ` · best ${TIERS[r.best].name}` : ""} · +${fmt(r.dust)} ✦`, tier: r.best >= 0 ? r.best : undefined });
      }
    }, autopilotInterval(s.up.autopilot));
    return () => clearInterval(t);
  }, [apOn, active, s.up.autopilot, scanning, layer.kind]);
  const marksRef = useRef(marks);
  marksRef.current = marks;

  // keyboard
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (!active || (e.target as HTMLElement).tagName === "INPUT" || (e.target as HTMLElement).tagName === "TEXTAREA" || scanning || s.pending || document.querySelector(".modal-back")) return;
      if (e.key === "Escape") {
        if (layer.kind === "system") toGalaxy();
        else if (layer.kind === "galaxy") toUniverse();
      } else if (e.code === "Space" && layer.kind === "galaxy" && selected !== null) {
        e.preventDefault();
        const sys = getSystems(s.seed, gals[layer.g])[selected];
        if (!s.scanned[sysKey(sys.g, sys.s)]) startScan(sys, false);
        else enterSystem(sys.g, sys.s);
      } else if (e.code === "Space" && layer.kind === "system" && !s.scanned[sysKey(layer.g, layer.s)]) {
        e.preventDefault();
        startScan(getSystems(s.seed, gals[layer.g])[layer.s], false);
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  // the game-wide Back steps out one map layer before leaving the map
  mapNav.back = () => {
    if (scanning || s.pending) return false;
    if (layer.kind === "system") { toGalaxy(); return true; }
    if (layer.kind === "galaxy") { toUniverse(); return true; }
    return false;
  };

  // ---------- panels ----------
  const crumbs = (
    <div className="crumbs">
      {layer.kind !== "universe" && <button className="crumb-back" onClick={layer.kind === "system" ? toGalaxy : toUniverse} title="Back (Esc)">‹ Back</button>}
      <button className={layer.kind === "universe" ? "on" : ""} onClick={toUniverse}>Universe</button>
      {layer.kind !== "universe" && (
        <>
          <span className="sep">›</span>
          <button className={layer.kind === "galaxy" ? "on" : ""} onClick={toGalaxy}>{gals[layer.g].name}</button>
        </>
      )}
      {layer.kind === "system" && (
        <>
          <span className="sep">›</span>
          <button className="on">{getSystems(s.seed, gals[layer.g])[layer.s].name}</button>
        </>
      )}
    </div>
  );

  let panel: React.ReactNode = null;
  if (layer.kind === "universe") {
    const g = gals[uniSel];
    const open = s.unlocked.includes(g.index);
    const chk = unlockCheck(s, g.index);
    const charted = galaxyScanned(s, g.index);
    const entriesHere = new Set(s.log.finds.filter((f) => f[1].startsWith(`${g.index}-`)).map((f) => f[2])).size;
    panel = (
      <>
        <div className="panel-head">
          <div className="eyebrow">Tier {g.tier} · {SHAPE_NAMES[g.shape]} galaxy</div>
          <h2>{g.name}</h2>
          <p className="muted">{g.blurb}</p>
        </div>
        <div className="kv-grid three">
          <div><span>Systems</span><b>{fmt(g.systemCount)}</b></div>
          <div><span>Charted</span><b>{pct(charted, g.systemCount, 1)}</b></div>
          <div><span>Entries found</span><b>{entriesHere}</b></div>
        </div>
        {open ? (
          <>
            <Progress value={charted} max={g.systemCount} />
            <button className="btn primary block" onClick={() => enterGalaxy(g.index)}>{s.galaxy === g.index ? "Return to galaxy" : "Warp to galaxy"}</button>
          </>
        ) : g.links.some((l) => s.unlocked.includes(l)) ? (
          <div className="unlock">
            <div className="label">Open the warp route</div>
            <Req ok={chk.warp} text={`Warp drive level ${g.tier} (you have ${s.up.warp})`} />
            <Req ok={chk.chart.have >= chk.chart.need} text={`Chart ${chk.chart.need} systems in ${chk.chart.via !== null ? gals[chk.chart.via].name : "a linked galaxy"} (${chk.chart.have})`} />
            <Req ok={chk.codex.have >= chk.codex.need} text={`${chk.codex.need} Codex entries (${chk.codex.have})`} />
            <button className="btn primary block" disabled={!chk.ok} onClick={() => unlockGalaxy(g.index) && enterGalaxy(g.index)}>Open warp route</button>
          </div>
        ) : (
          <div className="unlock locked">
            <div className="label">Beyond reach</div>
            <p className="muted small">Reach it through {g.links.map((l) => gals[l].name).join(" or ")}.</p>
          </div>
        )}
        <div className="galaxy-list">
          {gals.map((x) => (
            <button key={x.index} className={`gl-item ${x.index === uniSel ? "on" : ""} ${s.unlocked.includes(x.index) ? "open" : ""}`} onClick={() => setUniSel(x.index)}>
              <span className="gl-tier">T{x.tier}</span>
              <span className="gl-name">{x.name}</span>
              <span className="gl-pct">{s.unlocked.includes(x.index) ? pct(galaxyScanned(s, x.index), x.systemCount) : unlockCheck(s, x.index).ok ? "Ready" : <Glyph name="lock" size={14} />}</span>
            </button>
          ))}
        </div>
      </>
    );
  } else if (layer.kind === "galaxy") {
    const g = gals[layer.g];
    const systems = getSystems(s.seed, g);
    const charted = galaxyScanned(s, g.index);
    const sys = selected !== null ? systems[selected] : null;
    const results = search.trim().length >= 2 ? systems.filter((x) => x.name.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 8) : [];
    panel = (
      <>
        <div className="panel-head">
          <div className="eyebrow">Tier {g.tier} · {SHAPE_NAMES[g.shape]}</div>
          <h2>{g.name}</h2>
          <div className="row between small muted"><span>{fmt(charted)} / {fmt(g.systemCount)} systems charted</span><span>{pct(charted, g.systemCount, 1)}</span></div>
          <Progress value={charted} max={g.systemCount} />
        </div>
        <div className="search">
          <input className="input" placeholder="Find a system…" value={search} onChange={(e) => setSearch(e.target.value)} />
          {results.length > 0 && (
            <div className="search-res">
              {results.map((x) => (
                <button key={x.s} onClick={() => { setSelected(x.s); setSearch(""); }}>
                  <span className="dot" style={{ background: STAR_BY_ID[x.star].color }} />{x.name}
                  {s.scanned[sysKey(x.g, x.s)] && <span className="muted small"> · charted</span>}
                </button>
              ))}
            </div>
          )}
        </div>
        {sys ? <SystemCard sys={sys} onScan={(q) => startScan(sys, q)} onRescan={() => startScan(sys, true, true)} onProbes={() => launchProbes(sys)} onEnter={() => enterSystem(sys.g, sys.s)} onInspect={onInspect} /> : (
          <div className="hint-card">
            <div className="hint-i"><Glyph name="sparkle" size={22} /></div>
            <div>
              <b>Tap a star to select it.</b>
              <div className="muted small">{isTouch() ? "Drag to spin, pinch to zoom, two-finger drag to pan." : "Drag to orbit, scroll to zoom, right-drag to pan."} Or press Scan next below. Coloured rings mark systems you've charted, in their best rarity colour.</div>
            </div>
          </div>
        )}
        {s.leads.filter((l) => l.g === g.index).length > 0 && (
          <div className="leads">
            <div className="label">Leads</div>
            {s.leads.filter((l) => l.g === g.index).map((l) => (
              <button key={`${l.g}-${l.s}`} className="lead-item" onClick={() => setSelected(l.s)}>
                <span className="lead-dot" />{systems[l.s].name}<span className="muted small"> · {l.label}</span>
              </button>
            ))}
          </div>
        )}
        {s.leads.filter((l) => l.g !== g.index).length > 0 && (
          <div className="muted small">{s.leads.filter((l) => l.g !== g.index).length} lead(s) in other galaxies.</div>
        )}
      </>
    );
  } else {
    const sys = getSystems(s.seed, gals[layer.g])[layer.s];
    panel = <SystemCard sys={sys} inSystem onScan={(q) => startScan(sys, q)} onRescan={() => startScan(sys, true, true)} onProbes={() => launchProbes(sys)} onInspect={onInspect} />;
  }

  // ---------- the scan dock: one big button that always charts the next system ----------
  let dock: { label: string; sub: string; go: () => void } | null = null;
  if (layer.kind === "universe") {
    dock = { label: `Fly to ${gals[s.galaxy].name}`, sub: "Back to charting", go: () => enterGalaxy(s.galaxy) };
  } else {
    const systems = getSystems(s.seed, gals[layer.g]);
    const here = layer.kind === "system" ? systems[layer.s] : selected !== null ? systems[selected] : null;
    let target: SystemDef | null = null;
    if (here && !s.scanned[sysKey(here.g, here.s)]) target = here;
    else {
      let from = here;
      if (!from) {
        const keys = Object.keys(s.scanned).filter((k) => k.startsWith(`${layer.g}-`));
        from = keys.length ? systems[Number(keys[keys.length - 1].split("-")[1])] : systems[0];
        if (!keys.length) target = systems[0];
      }
      target ??= nearestUnscanned(s, from, 1)[0] ?? null;
    }
    if (target) {
      const t = target;
      const same = here && here.s === t.s;
      dock = {
        label: same ? `Scan ${t.name}` : "Scan next system",
        sub: same ? "Uncharted" : `${t.name} · nearest uncharted`,
        go: () => {
          if (layer.kind === "galaxy") setSelected(t.s);
          if (isPhone()) setSheetOpen(false);
          startScan(t, false);
        },
      };
    }
  }

  return (
    <div className={`map-screen ${sheetOpen ? "sheet-open" : "sheet-closed"}`}>
      <div className={`map-host ${fade ? "fade" : ""}`} ref={host} />
      {hover && <div className="map-tip" style={{ transform: `translate(${hover.x + 14}px, ${hover.y + 10}px)` }}>{hover.text}</div>}
      <div className="map-top">
        {crumbs}
      </div>
      <MapHud gi={layer.kind === "universe" ? null : layer.g} apOn={apOn} />
      <aside className={`map-panel ${sheetOpen ? "open" : "closed"} ${layer.kind === "galaxy" && selected !== null ? "has-sel" : ""}`}>
        <button className="sheet-grip" onClick={() => setSheetOpen((o) => !o)} aria-label="Toggle panel"><span />{!sheetOpen && <small>{layer.kind === "universe" ? "Galaxies" : layer.kind === "system" ? "System details" : selected !== null ? "Star details" : "Galaxy details"} ▴</small>}</button>
        <div className="map-panel-inner">{panel}</div>
      </aside>
      {!scanning && !s.pending && <MissionDock dock={dock} />}
      {scanning && (
        <div className="overlay">
          <ScanGame
            blips={blipsFor(s, scanning.sys)}
            tierOf={(p, q) => rarityOf(p, detectTraits(p, gearOf(s), q))}
            reduced={s.settings.reducedMotion}
            onCancel={() => setScanning(null)}
            onDone={onScanDone}
          />
        </div>
      )}
      {s.pending && !scanning && (
        <div className="overlay reveal-overlay">
          <Reveal
            onReveal={(pid, tier, name, v) => engine.current?.revealPlanet(pid, tier, name, v)}
            onClose={closeReveal}
            onInspect={onInspect}
          />
        </div>
      )}
      <span hidden>{rev}</span>
    </div>
  );
}

const isPhone = () => typeof matchMedia !== "undefined" && matchMedia("(max-width: 820px)").matches;
const isTouch = () => typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;

/** Bottom of the map: today's goal, the scan crate, the Gold countdown and the big Scan button. */
function MissionDock({ dock }: { dock: { label: string; sub: string; go: () => void } | null }) {
  const s = useGame();
  ensureContracts(s);
  const goals = s.contracts.items.filter((c) => !c.claimed);
  const goal = goals.find((c) => c.done) ?? goals[0] ?? null;
  const left = s.contracts.items.filter((c) => !c.claimed).length;
  const cr = s.crate ?? { n: 0, got: 0 };
  const full = cr.n >= CRATE_EVERY;
  const deepNext = (cr.got + 1) % 4 === 0;
  const pity = Math.max(1, PITY_GOLD - (s.pity ?? 0));
  return (
    <div className="mission-dock">
      <div className="md-row">
        {goal ? (
          <div className={`md-chip md-goal ${goal.done ? "ready" : ""}`}>
            <span className="md-i"><Glyph name="target" size={16} /></span>
            <span className="md-t">
              <small>Daily goal{left > 1 ? ` · ${left} left` : ""}</small>
              <b>{goal.text}</b>
              <i className="md-bar"><em style={{ width: `${(goal.progress / goal.target) * 100}%` }} /></i>
            </span>
            {goal.done ? <button className="btn sm primary md-claim" onClick={() => claimContract(goal.id)}>+{fmt(goal.reward)} ✦</button> : <span className="md-n">{goal.progress}/{goal.target}</span>}
          </div>
        ) : (
          <div className="md-chip md-goal done"><span className="md-i"><Glyph name="check" size={16} /></span><span className="md-t"><small>Daily goals</small><b>All done. New ones tomorrow</b></span></div>
        )}
        <button className={`md-chip md-crate ${full ? "ready" : ""}`} disabled={!full} onClick={() => claimCrate()} title={`Every ${CRATE_EVERY} new systems fill a crate`}>
          <span className="md-i"><Ico i={deepNext ? "g:gift:#4ea8ff" : "g:crate:#5fd39a"} size={20} /></span>
          <span className="md-t">
            <small>{full ? "Tap to open" : deepNext ? "Deep crate" : "Scan crate"}</small>
            <span className="md-pips">{Array.from({ length: CRATE_EVERY }, (_, i) => <i key={i} className={i < cr.n ? "on" : ""} />)}</span>
          </span>
        </button>
        <div className="md-chip md-gold" title={`Every ${PITY_GOLD} new planets without a Gold, the next one is Gold for sure`}>
          <span className="md-i"><i className="md-coin" /></span>
          <span className="md-t"><small>Gold in</small><b>{pity}</b></span>
        </div>
      </div>
      {dock && (
        <button className="md-scan" onClick={dock.go}>
          <span className="md-scan-i"><Glyph name="signal" size={24} /></span>
          <span className="md-scan-t"><b>{dock.label}</b><small>{dock.sub}</small></span>
        </button>
      )}
    </div>
  );
}

function Req({ ok, text }: { ok: boolean; text: string }) {
  return <div className={`req ${ok ? "ok" : ""}`}><span>{ok ? "✓" : "○"}</span>{text}</div>;
}

function MapHud({ gi, apOn }: { gi: number | null; apOn: boolean }) {
  const s = useGame();
  const now = useNow(1000);
  const [open, setOpen] = useState(false);
  const ev = eventAt(s, now);
  const evd = EVENT_DEFS[ev.kind];
  const here = gi !== null && ev.g === gi;
  const L = luckOf(s, gi);
  const ch = variantChances(L);
  const owned = BOOSTS.filter((b) => s.items[b.id]);
  const gals = getGalaxies(s.seed);
  return (
    <div className="map-hud">
      <div className={`hud-event ${here ? "here" : ""}`} style={{ ["--c" as string]: evd.color }}>
        <span className="he-i"><Ico i={evd.icon} size={18} /></span>
        <span><b>{evd.name}</b> {here ? "here now" : `in ${gals[ev.g].name}`}<small>{evd.blurb} · {countdown(ev.end - now)} left</small></span>
      </div>
      <button className="hud-luck" onClick={() => setOpen((o) => !o)} title="Variant odds and boosts">
        <span className="hl-row">
          <i className="vm1" />1/{Math.round(1 / ch.silver)}
          <i className="vm2" />1/{Math.round(1 / ch.gold)}
          <i className="vm3" />1/{Math.round(1 / ch.rainbow)}
          <i className="shiny" />1/{Math.round(1 / ch.shiny)}
        </span>
        <small>Your variant odds{Object.keys(s.boosts).length ? ` · ${Object.keys(s.boosts).length} boost${Object.keys(s.boosts).length > 1 ? "s" : ""} on` : ""} ▾</small>
      </button>
      {open && (
        <div className="hud-pop">
          <div className="label">Luck ×{L.all.toFixed(2)} (resonator, rank, index{s.boosts.b_lucky ? ", Lucky Star" : ""})</div>
          {Object.entries(s.boosts).length > 0 && (
            <div className="hud-active">{Object.entries(s.boosts).map(([k, n]) => <span key={k} className="boost-chip" style={{ ["--c" as string]: ITEM_BY_ID[k].color }}><Ico i={ITEM_BY_ID[k].icon} size={14} /> {ITEM_BY_ID[k].name} <b>{n}</b></span>)}</div>
          )}
          <div className="label">Use a boost</div>
          {owned.length === 0 ? <div className="muted small">No boosts. Get them from caches, the trader, daily rewards and rank-ups.</div> : (
            <div className="item-row">{owned.map((b) => <ItemIcon key={b.id} id={b.id} n={s.items[b.id]} active={s.boosts[b.id]} onClick={() => activateBoost(b.id)} />)}</div>
          )}
          {s.up.autopilot > 0 && (
            <label className="ap-toggle">
              <input type="checkbox" checked={s.settings.autopilot} onChange={(e) => { s.settings.autopilot = e.target.checked; store.emit(); }} />
              <Glyph name="robot" size={16} /> Autopilot (every {autopilotInterval(s.up.autopilot) / 1000}s)
            </label>
          )}
        </div>
      )}
      <HeatGauge />
      {apOn && <div className="hud-ap"><Glyph name="robot" size={14} /> Autopilot on</div>}
    </div>
  );
}

function SystemCard({ sys, inSystem, onScan, onRescan, onProbes, onEnter, onInspect }: { sys: SystemDef; inSystem?: boolean; onScan: (quick: boolean) => void; onRescan: () => void; onProbes: () => void; onEnter?: () => void; onInspect: (pid: string, v?: number) => void }) {
  const s = useGame();
  const star = STAR_BY_ID[sys.star];
  const rec = s.scanned[sysKey(sys.g, sys.s)];
  const pv = !rec ? systemPreview(s, sys) : null;
  const lead = s.leads.find((l) => l.g === sys.g && l.s === sys.s);
  const planets = getPlanets(s.seed, sys);
  const seen = rec ? planets.filter((p) => rec.seen[p.p] !== undefined) : [];
  const rescan = canRescan(s, sys.g, sys.s);
  const starNew = !s.found[`star.${sys.star}`];
  return (
    <div className="sys-card">
      <div className="sys-head">
        <div className="star-dot" style={{ ["--c" as string]: star.color }} />
        <div>
          <div className="eyebrow">{star.name}{sys.companion ? ` + ${STAR_BY_ID[sys.companion].name.toLowerCase()}` : ""}{starNew && s.up.telescope >= 3 ? " · new star class" : ""}</div>
          <h3>{sys.name}</h3>
        </div>
        {rec && rec.best >= 0 && <TierBadge tier={rec.best} small />}
      </div>
      <p className="muted small">{star.blurb}</p>
      {lead && <div className="lead-banner"><Glyph name="compass" size={14} /> Lead: {lead.label}</div>}
      {rec ? (
        <>
          <div className="row between small muted"><span>Charted {ago(rec.t)}</span><span>{seen.length} planet{seen.length === 1 ? "" : "s"} catalogued</span></div>
          {(rec.ph ?? []).length > 0 && <div className="chips">{rec.ph!.map((ph) => <span key={ph} className="trait-chip phen" title={PHEN_BY_ID[ph].blurb}><span className="ti"><Ico i={PHEN_BY_ID[ph].icon} size={14} /></span>{PHEN_BY_ID[ph].name}</span>)}</div>}
          {seen.length > 0 && (
            <div className="mini-planets">
              {seen.map((p) => {
                const t = rarityOf(p, maskTraits(rec.seen[p.p]));
                return (
                  <button key={p.id} className="mini-planet" onClick={() => onInspect(p.id, s.pv[p.id] ?? 0)} title={worldName(s, p)} style={{ ["--c" as string]: TIERS[t].color }}>
                    <Portrait planet={p} size={52} variant={s.pv[p.id] ?? 0} />
                    <span>{worldName(s, p).replace(sys.name + " ", "")}</span>
                    {(s.pv[p.id] ?? 0) > 0 && <VariantTag v={s.pv[p.id]} small />}
                  </button>
                );
              })}
            </div>
          )}
          <div className="actions">
            {!inSystem && onEnter && <button className="btn primary" onClick={onEnter}>View system</button>}
            {rescan && <button className="btn" onClick={onRescan} title="Your gear has improved since this scan">↻ Rescan with new gear</button>}
            {s.up.probes > 0 && !inSystem && <button className="btn" onClick={onProbes}><Glyph name="rocket" size={16} /> Probe {s.up.probes} nearby</button>}
          </div>
        </>
      ) : (
        <>
          {pv && pv.count !== null && (
            <div className="preview">
              <span><Glyph name="dish" size={14} /> {pv.count} signal{pv.count === 1 ? "" : "s"}</span>
              {pv.best !== null && pv.best >= 0 && <span>Best: <TierBadge tier={pv.best} small /></span>}
              {pv.hasNew && <span className="new-tag">NEW ENTRY</span>}
              {pv.wish && <span className="new-tag wish">★ WISHLIST</span>}
            </div>
          )}
          <div className="actions">
            <button className="btn primary big" onClick={() => onScan(false)}>
              {s.settings.scanMode === "quick" ? "Scan" : "Scan system"} <kbd>Space</kbd>
            </button>
            {s.settings.scanMode !== "quick" && <button className="btn" onClick={() => onScan(true)}>Quick scan</button>}
            {s.up.probes > 0 && !inSystem && <button className="btn" onClick={onProbes}><Glyph name="rocket" size={16} /> Scan + {s.up.probes} probes</button>}
          </div>
        </>
      )}
    </div>
  );
}
