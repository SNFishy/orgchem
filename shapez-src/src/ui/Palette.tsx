import { useEffect, useMemo, useRef, useState } from "react";
import { ALL_PAGES, groupOf } from "../nav";
import { useStore, setState, switchDifficulty, DIFFICULTIES } from "../store";
import { SCENARIOS } from "../data/game";
import { collection } from "../collection";
import { parse, toCode, trim } from "../shape/code";
import { ShapeIcon } from "../shape/ShapeIcon";
import { THEMES } from "../pages/Settings";
import { go, toast } from "./common";

interface Cmd { id: string; label: string; hint: string; icon?: string; run: () => void; keys: string }

export const openPalette = () => dispatchEvent(new Event("s2palette"));

/** Ctrl+K / Cmd+K / "/" : jump to any page, shape or card, or run an action. */
export function Palette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const s = useStore(x => x);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName ?? "");
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) { e.preventDefault(); setOpen(o => !o); }
      else if (e.key === "Escape") setOpen(false);
    };
    const o = () => setOpen(true);
    addEventListener("keydown", k); addEventListener("s2palette", o);
    return () => { removeEventListener("keydown", k); removeEventListener("s2palette", o); };
  }, []);
  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => input.current?.focus(), 10); } }, [open]);

  const cards = useMemo(() => (open ? collection(s) : []), [open, s]);
  const cmds = useMemo<Cmd[]>(() => {
    const out: Cmd[] = [];
    const p = parse(q.trim());
    if (q.trim() && p.ok && p.shape) { const code = toCode(trim(p.shape)); out.push({ id: "shape", label: `Open shape ${code}`, hint: "Shape", icon: code, run: () => go(`shape/${encodeURIComponent(code)}`), keys: q }); }
    for (const it of ALL_PAGES) { const g = groupOf(it.path); out.push({ id: "p:" + it.path, label: it.label, hint: g.label, icon: it.icon, run: () => go(it.path), keys: `${it.label} ${g.label} ${it.path}` }); }
    for (const d of DIFFICULTIES) out.push({ id: "d:" + d, label: `Switch to ${SCENARIOS[d].name}`, hint: d === s.scenario ? "Current difficulty" : "Difficulty", run: () => { switchDifficulty(d); toast(`Now tracking ${SCENARIOS[d].name}`); }, keys: `difficulty switch ${d} ${SCENARIOS[d].name}` });
    out.push({ id: "a:session", label: s.session ? "Go to the running session" : "Start a play session", hint: "Action", icon: "CgCgCgCg", run: () => { if (!s.session) setState(x => ({ ...x, session: { start: Date.now(), base: collection(x).reduce((a, c) => a + c.count, 0) } })); go("session"); }, keys: "session timer start play" });
    for (const t of THEMES) out.push({ id: "t:" + t.id, label: `Theme: ${t.name}`, hint: "Theme", run: () => setState(x => ({ ...x, theme: t.id })), keys: `theme colour ${t.name}` });
    for (const c of cards) out.push({ id: "c:" + c.code, label: c.name, hint: `${c.rarity.name} card`, icon: c.code, run: () => go(`shape/${encodeURIComponent(c.code)}`), keys: `${c.name} ${c.code} card` });
    return out;
  }, [q, cards, s.scenario, s.session]);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = (words.length ? cmds.filter(c => c.id === "shape" || words.every(w => c.keys.toLowerCase().includes(w))) : cmds.filter(c => !c.id.startsWith("c:"))).slice(0, 40);
  const run = (c?: Cmd) => { if (!c) return; setOpen(false); c.run(); };
  if (!open) return null;
  return (
    <div className="palette-bg" onMouseDown={e => e.target === e.currentTarget && setOpen(false)}>
      <div className="palette" role="dialog" aria-label="Search">
        <input ref={input} value={q} placeholder="Search pages, cards, shape codes, actions…" onChange={e => { setQ(e.target.value); setI(0); }}
          onKeyDown={e => {
            if (e.key === "ArrowDown") { e.preventDefault(); setI(x => Math.min(shown.length - 1, x + 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setI(x => Math.max(0, x - 1)); }
            else if (e.key === "Enter") run(shown[i]);
          }} />
        <div className="pal-list">
          {shown.map((c, k) => (
            <button key={c.id} className={k === i ? "on" : ""} onMouseEnter={() => setI(k)} onClick={() => run(c)}>
              {c.icon ? <ShapeIcon code={c.icon} size={26} /> : <span className="pal-dot" />}
              <span className="grow">{c.label}</span><small>{c.hint}</small>
            </button>
          ))}
          {shown.length === 0 && <p className="muted small" style={{ padding: "1rem" }}>Nothing matches.</p>}
        </div>
        <div className="pal-foot small muted">↑↓ to move · Enter to open · Esc to close · Ctrl+K anywhere</div>
      </div>
    </div>
  );
}
