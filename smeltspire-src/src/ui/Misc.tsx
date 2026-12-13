import { useMemo, useState } from "react";
import { MODES, modeOf } from "../game/modes";
import { AWARDS } from "../game/achievements";
import { fmtTime, money, numFmt } from "../game/num";
import { ECON } from "../game/econ";
import { ALL_ITEMS } from "../game/items";
import type { SaveData } from "../game/types";
import { useGame } from "./hooks";
import { Section, Bar } from "./common";
import { setSound, sound } from "./sfx";

export function ModesPanel() {
  const g = useGame();
  const saves = useMemo(() => g.allSaves(), [g.save.mode]); // eslint-disable-line
  return (
    <div className="panel-body">
      <p className="muted">Each difficulty has its own save. Switch whenever you like: the mode you leave keeps its progress (it only earns offline while it's the one you played last).</p>
      <div className="modes">
        {MODES.map((m) => {
          const s = saves[m.id] as SaveData | undefined;
          const cur = m.id === g.save.mode;
          return (
            <div key={m.id} className={"mode-card" + (cur ? " current" : "")} style={{ borderColor: m.color + (cur ? "" : "55") }}>
              <div className="row"><h3 style={{ color: m.color }}>{m.name}</h3><span className="muted small grow right">{m.factor === 1 ? "baseline" : `×${m.factor} time`}</span></div>
              <p className="small">{m.blurb}</p>
              <ul className="small mode-facts">
                <li>Shop prices ×{m.price}</li>
                <li>Rebirth prices ×{m.rebirth}</li>
                <li>Base {m.grid}×{m.grid}</li>
                <li>Crafting ×{m.craft}</li>
                <li>Loot luck ×{m.luck}</li>
                <li>Prestige Points ×{m.pp}</li>
              </ul>
              {s ? <div className="small muted">Life {s.life.toLocaleString()} · {s.c.all.prestiges} prestiges · {s.c.all.ascensions} asc. · {fmtTime(s.c.all.playMs)}</div> : <div className="small muted">Not started</div>}
              {s && <Bar value={s.life / ECON.prestigeLives} color={m.color} />}
              <button disabled={cur} onClick={() => g.switchMode(m.id)}>{cur ? "Playing" : s ? "Switch" : "Start"}</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AwardsPanel() {
  const g = useGame();
  const groups = [...new Set(AWARDS.map((a) => a.group))];
  const got = Object.keys(g.save.ach).length;
  return (
    <div className="panel-body">
      <p>{got} / {AWARDS.length} awards on {modeOf(g.save.mode).name}: <b>×{Math.pow(1.02, got).toFixed(2)}</b> income.</p>
      <Bar value={got / AWARDS.length} color="var(--gold)" />
      {groups.map((gr) => (
        <Section key={gr} title={gr}>
          <div className="awards">
            {AWARDS.filter((a) => a.group === gr).map((a) => (
              <div key={a.id} className={"award" + (g.save.ach[a.id] ? " got" : "")} title={g.save.ach[a.id] ? new Date(g.save.ach[a.id]).toLocaleString() : ""}>
                <div className="name">{a.name}</div><div className="desc">{a.desc}</div>
              </div>
            ))}
          </div>
        </Section>
      ))}
    </div>
  );
}

export function SettingsPanel() {
  const g = useGame();
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [, force] = useState(0);
  const [wipeAsk, setWipeAsk] = useState(false);
  return (
    <div className="panel-body">
      <Section title="Display and sound">
        <label className="toggle"><input type="checkbox" checked={sound.on} onChange={(e) => { setSound(e.target.checked); force((x) => x + 1); }} /> Sound effects</label>
        <label className="toggle"><input type="checkbox" checked={numFmt.mode === "sci"} onChange={(e) => { numFmt.mode = e.target.checked ? "sci" : "suffix"; localStorage.setItem("ss:numfmt", numFmt.mode); g.emit(); }} /> Scientific numbers (1.2e45 instead of 1.2Qd)</label>
        <button className="ghost" onClick={() => window.dispatchEvent(new Event("ss:fit"))}>Recentre the camera</button>
      </Section>
      <Section title="Backup">
        <p className="muted small">Copy this text somewhere safe to back up the current mode, or paste one in to load it.</p>
        <div className="row gap">
          <button onClick={() => { const t = g.exportText(); setText(t); navigator.clipboard?.writeText(t).then(() => setMsg("Copied to the clipboard"), () => setMsg("Select the text and copy it")); }}>Export</button>
          <button className="ghost" onClick={() => { try { g.importText(text); setMsg("Loaded"); } catch (e) { setMsg((e as Error).message); } }}>Import</button>
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} placeholder="Save text" />
        {msg && <p className="small">{msg}</p>}
      </Section>
      <Section title="Danger zone">
        <button className="danger" onClick={() => { if (wipeAsk) { g.wipeMode(g.save.mode); setWipeAsk(false); } else setWipeAsk(true); }}>{wipeAsk ? `Really wipe ${modeOf(g.save.mode).name}? Tap again` : `Wipe the ${modeOf(g.save.mode).name} save`}</button>
      </Section>
      <Section title="About">
        <p className="small muted">Smeltspire: an ore-factory tycoon. {ALL_ITEMS.length} machines, four reset layers and six difficulties. Cash this mode: {money(g.earned.all)}.</p>
        <p className="small muted">Keys: R rotate · Q pick the hovered machine · X remove tool · Esc cancel · Space rebirth · 1-9 tabs · V switch 2D/3D.</p>
      </Section>
    </div>
  );
}
