import { useMemo, useState } from "react";
import { MODES, modeOf } from "../game/modes";
import { AWARDS } from "../game/achievements";
import { fmt, fmtTime, int, money, numFmt, pct } from "../game/num";
import { ECON } from "../game/econ";
import { ALL_ITEMS, RARITY, SOURCE_NAME, kindLabel, type Kind, type Source } from "../game/items";
import type { SaveData } from "../game/types";
import { useGame } from "./hooks";
import { Bar, Card, Chips, Kv, PageHead, Seg, Stat, Thumb, Toggle } from "./common";
import { Icon, KIND_ICON } from "./icons";
import { setSound, sound } from "./sfx";
import { setUI } from "./uiState";

export function ModesPage() {
  const g = useGame();
  const saves = useMemo(() => g.allSaves(), [g.save.mode]); // eslint-disable-line
  const cur = modeOf(g.save.mode);
  const played = Object.keys(saves).length;
  return (
    <>
      <PageHead icon="modes" color={cur.color} label="Difficulty" title={`Playing ${cur.name}`} sub="Each difficulty has its own save. Switch whenever you like: the one you leave keeps its progress, and only the mode you played last earns offline." />
      <div className="stats-row">
        <Stat c={cur.color} label="Current mode" value={cur.name} sub={cur.factor === 1 ? "baseline pace" : `×${cur.factor} the time of Normal`} />
        <Stat c="var(--accent)" label="Modes started" value={`${played} / ${MODES.length}`} />
        <Stat c="var(--gold)" label="Prestiges, all modes" value={int(Object.values(saves).reduce((a, s) => a + (s as SaveData).c.all.prestiges, 0))} />
        <Stat c="var(--good)" label="Time, all modes" value={fmtTime(Object.values(saves).reduce((a, s) => a + (s as SaveData).c.all.playMs, 0))} />
      </div>
      <div className="mode-grid">
        {MODES.map((m) => {
          const s = saves[m.id] as SaveData | undefined;
          const on = m.id === g.save.mode;
          const facts: [string, string][] = [["Shop prices", `×${m.price}`], ["Rebirth prices", `×${m.rebirth}`], ["Base size", `${m.grid}×${m.grid}`], ["Crafting cost", `×${m.craft}`], ["Loot luck", `×${m.luck}`], ["Prestige Points", `×${m.pp}`]];
          return (
            <section key={m.id} className={"card mode-card" + (on ? " on" : "")} style={{ ["--mc" as string]: m.color }}>
              <div className="row gap">
                <span className="emblem sm"><Icon name="modes" size={20} /></span>
                <div className="grow"><h3 style={{ margin: 0, color: m.color }}>{m.name}</h3><div className="small muted">{m.factor === 1 ? "Baseline pace" : `×${m.factor} the time`}</div></div>
                {on && <span className="pill" style={{ color: m.color }}>Playing</span>}
              </div>
              <p className="small muted">{m.blurb}</p>
              <div className="mode-facts">{facts.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
              {s ? <>
                <Bar value={s.life / ECON.prestigeLives} color={m.color} label={`Life ${s.life.toLocaleString()}`} right={`${int(s.c.all.prestiges)} prestiges`} />
                <div className="small faint">{int(s.c.all.ascensions)} ascensions · {fmtTime(s.c.all.playMs)} played · {Object.keys(s.ach).length} awards</div>
              </> : <div className="small faint">Not started yet</div>}
              <button className={"btn block" + (on ? "" : " primary")} disabled={on} onClick={() => g.switchMode(m.id)}>{on ? "Playing now" : s ? "Switch to " + m.name : "Start " + m.name}</button>
            </section>
          );
        })}
      </div>
    </>
  );
}

export function AwardsPage() {
  const g = useGame();
  const groups = [...new Set(AWARDS.map((a) => a.group))];
  const got = Object.keys(g.save.ach).length;
  const [show, setShow] = useState<"all" | "got" | "todo">("all");
  const recent = Object.entries(g.save.ach).sort((a, b) => b[1] - a[1]).slice(0, 1)[0];
  return (
    <>
      <PageHead icon="trophy" color="#f2c55a" label={`Awards · ${modeOf(g.save.mode).name}`} title={`${got} of ${AWARDS.length} earned`} sub="Each award adds 2% income on this mode, stacking.">
        <Seg value={show} options={[["all", "All"], ["got", "Earned"], ["todo", "To do"]]} onChange={setShow} />
      </PageHead>
      <div className="stats-row">
        <Stat c="var(--gold)" label="Income from awards" value={`×${Math.pow(1.02, got).toFixed(2)}`} sub={`+2% each`} />
        <Stat c="var(--good)" label="Completion" value={pct(got / AWARDS.length, 0)} sub={`${AWARDS.length - got} left`} />
        <Stat c="var(--accent)" label="Latest" value={recent ? AWARDS.find((a) => a.id === recent[0])?.name ?? "—" : "—"} sub={recent ? new Date(recent[1]).toLocaleDateString() : "none yet"} />
      </div>
      {groups.map((gr) => {
        const list = AWARDS.filter((a) => a.group === gr).filter((a) => show === "all" || (show === "got") === !!g.save.ach[a.id]);
        if (!list.length) return null;
        const n = AWARDS.filter((a) => a.group === gr && g.save.ach[a.id]).length;
        return (
          <Card key={gr} title={gr} right={<span className="pill">{n} / {AWARDS.filter((a) => a.group === gr).length}</span>}>
            <div className="award-grid">
              {list.map((a) => {
                const at = g.save.ach[a.id];
                return (
                  <div key={a.id} className={"award" + (at ? " got" : "")}>
                    <span className="aw-ic"><Icon name={at ? "trophy" : "lock"} size={16} /></span>
                    <div className="grow"><b>{a.name}</b><div className="small muted">{a.desc}</div>{at && <div className="tiny faint">{new Date(at).toLocaleDateString()}</div>}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}
    </>
  );
}

type CSrc = "all" | Source;
export function CollectionPage() {
  const g = useGame();
  const [src, setSrc] = useState<CSrc>("all");
  const [kind, setKind] = useState<"all" | Kind>("all");
  const [own, setOwn] = useState<"all" | "found" | "missing">("all");
  const disc = g.save.discovered;
  const sources: Source[] = ["shop", "reborn", "evolved", "crate", "craft", "prestige", "ascend", "reinc"];
  const list = ALL_ITEMS.filter((d) => (src === "all" || d.source === src) && (kind === "all" || d.kind === kind) && (own === "all" || (own === "found") === !!disc[d.id]));
  const have = ALL_ITEMS.filter((d) => disc[d.id]).length;
  return (
    <>
      <PageHead icon="book" color="#7cc6ff" label="Collection" title={`${have} of ${ALL_ITEMS.length} machines found`} sub="Every machine in the game. Tap one you've found for its 3D model and full stats.">
        <Seg value={own} options={[["all", "All"], ["found", "Found"], ["missing", "Missing"]]} onChange={setOwn} />
      </PageHead>
      <div className="stats-row">
        {sources.map((s) => { const l = ALL_ITEMS.filter((d) => d.source === s); const n = l.filter((d) => disc[d.id]).length; return <Stat key={s} c={n === l.length ? "var(--good)" : "var(--accent)"} label={SOURCE_NAME[s]} value={`${n} / ${l.length}`} onClick={() => setSrc(src === s ? "all" : s)} />; })}
      </div>
      <div className="row gap wrap" style={{ marginBottom: 14 }}>
        <Chips value={src} options={[["all", "Every source"], ...sources.map((s) => [s, SOURCE_NAME[s]] as [CSrc, string])]} onChange={setSrc} />
        <Chips value={kind} options={[["all", "Every kind"], ...(["dropper", "upgrader", "furnace", "conveyor"] as Kind[]).map((k) => [k, kindLabel[k] + "s"] as ["all" | Kind, string])]} onChange={setKind} />
      </div>
      <div className="cgrid">
        {list.map((d) => {
          const f = !!disc[d.id];
          return (
            <button key={d.id} className={"ccard" + (f ? "" : " unowned")} style={{ ["--c" as string]: RARITY[d.rarity].color }} onClick={() => f && setUI({ previewId: d.id })}>
              {g.owned(d.id) > 0 && <span className="cc-count">×{g.owned(d.id)}</span>}
              <span className="cc-corner"><Icon name={KIND_ICON[d.kind]} size={12} /></span>
              <Thumb id={d.id} size={72} dim={!f} />
              <div className="cc-name">{f ? d.name : "Unknown"}</div>
              <div className="cc-meta"><span className="rar" style={{ color: RARITY[d.rarity].color }}>{RARITY[d.rarity].name}</span></div>
              <div className="tiny faint">{f ? SOURCE_NAME[d.source] : `${SOURCE_NAME[d.source]}${d.lifeReq ? ` · life ${d.lifeReq}` : ""}`}</div>
            </button>
          );
        })}
      </div>
    </>
  );
}

export function SettingsPage() {
  const g = useGame();
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [, force] = useState(0);
  const [wipeAsk, setWipeAsk] = useState(false);
  const m = modeOf(g.save.mode);
  return (
    <>
      <PageHead icon="gear" color="#8b92a3" label="Settings" title="Settings" sub={`Saves are kept per difficulty. You're on ${m.name}.`} />
      <div className="grid2">
        <Card title="Display and sound">
          <Toggle label="Sound effects" checked={sound.on} onChange={(v) => { setSound(v); force((x) => x + 1); }} />
          <Toggle label="Scientific numbers" sub="1.2e45 instead of 1.2Qd" checked={numFmt.mode === "sci"} onChange={(v) => { numFmt.mode = v ? "sci" : "suffix"; localStorage.setItem("ss:numfmt", numFmt.mode); g.emit(); }} />
          <Toggle label="Start in 3D" sub="Switch any time with V or the toolbar" checked={localStorage.getItem("ss:view") === "3d"} onChange={(v) => { setUI({ view: v ? "3d" : "2d" }); force((x) => x + 1); }} />
          <div className="row gap-s" style={{ marginTop: 12 }}><button className="btn sm" onClick={() => { localStorage.removeItem("ss:tips"); g.toast("Tips will show on a fresh life", "info"); }}>Show tips again</button></div>
        </Card>
        <Card title="Keyboard">
          <Kv rows={([["R", "Rotate"], ["Q", "Pick the hovered machine"], ["X", "Pick-up tool"], ["B", "Build menu"], ["V", "2D / 3D"], ["Space", "Rebirth"], ["Esc", "Cancel"], ["1 – 0", "Pages"]] as [string, string][]).map(([k, v]) => [v, <span className="kbd">{k}</span>])} />
        </Card>
      </div>
      <Card title="Backup" sub="Copy this text somewhere safe to back up the current mode, or paste one in to load it.">
        <div className="row gap-s" style={{ marginBottom: 10 }}>
          <button className="btn sm" onClick={() => { const t = g.exportText(); setText(t); navigator.clipboard?.writeText(t).then(() => setMsg("Copied to the clipboard"), () => setMsg("Select the text and copy it")); }}><Icon name="download" size={13} />Export</button>
          <button className="btn sm ghost" onClick={() => { try { g.importText(text); setMsg("Loaded"); } catch (e) { setMsg((e as Error).message); } }}>Import</button>
          {msg && <span className="small muted">{msg}</span>}
        </div>
        <textarea className="input" value={text} onChange={(e) => setText(e.target.value)} rows={4} placeholder="Save text" />
      </Card>
      <div className="grid2">
        <Card title="Danger zone">
          <p className="small muted">Wiping deletes this difficulty's save on this device. Other modes are untouched.</p>
          <button className="btn danger" onClick={() => { if (wipeAsk) { g.wipeMode(g.save.mode); setWipeAsk(false); } else setWipeAsk(true); }}>{wipeAsk ? `Really wipe ${m.name}? Tap again` : `Wipe the ${m.name} save`}</button>
        </Card>
        <Card title="About">
          <p className="small muted">Smeltspire is an ore-factory tycoon with {ALL_ITEMS.length} machines, four reset layers and six difficulties. Cash earned on this mode: {money(g.earned.all)}. Upgrade levels: {fmt(Object.values(g.save.lv).reduce((a, b) => a + b, 0))}.</p>
        </Card>
      </div>
    </>
  );
}
