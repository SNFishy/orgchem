// Shared sorting and grouping for every collection list: the same controls in the Inventory, the Codex and the Collection.
import { useState, type ReactNode } from "react";
import { COLOURS, FAMILIES, HABITS, MINERALS, TIERS, TONES, VARIANTS, crystal } from "../gen/catalog";
import { FamilyIcon, HabitIcon, Icon } from "./icons";
import { Modal, Swatch, fmt } from "./common";
import { deleteView, saveView, useGame } from "../game/store";

export type GroupBy = "none" | "rarity" | "family" | "mineral" | "colour" | "tone" | "shape" | "variant";
export const GROUP_LABEL: Record<GroupBy, string> = {
  none: "No groups", rarity: "Rarity", family: "Family", mineral: "Mineral", colour: "Colour", tone: "Tone", shape: "Shape", variant: "Variant",
};

export interface Section { key: number; label: string; icon?: ReactNode; color?: string }
/** Which section a crystal (and variant) falls in, for a grouping. Higher rarity sorts first. */
export function sectionOf(g: GroupBy, id: number, v = 0): Section {
  const c = crystal(id);
  switch (g) {
    case "rarity": return { key: -c.tier, label: TIERS[c.tier].name, color: TIERS[c.tier].color, icon: <Swatch color={TIERS[c.tier].color} /> };
    case "family": { const f = FAMILIES[c.mineral.family]; return { key: f.id, label: f.name, color: f.color, icon: <FamilyIcon family={f.id} size={16} color={f.color} /> }; }
    case "mineral": return { key: c.mineral.id, label: c.mineral.name };
    case "colour": { const col = COLOURS[c.tint.colour]; return { key: col.id, label: col.name, icon: <Swatch color={col.hex} /> }; }
    case "tone": { const t = TONES[c.tint.tone]; return { key: t.id, label: t.name }; }
    case "shape": return { key: c.habit.id, label: c.habit.name, icon: <HabitIcon habit={c.habit.id} size={15} /> };
    case "variant": return { key: -v, label: VARIANTS[v].name, color: VARIANTS[v].color, icon: <Swatch color={VARIANTS[v].color} /> };
    default: return { key: 0, label: "" };
  }
}

/** A select for the grouping. */
export function GroupSelect({ value, onChange, options }: { value: GroupBy; onChange: (g: GroupBy) => void; options: GroupBy[] }) {
  return (
    <select className="input sm auto" value={value} onChange={(e) => onChange(e.target.value as GroupBy)} aria-label="Group by">
      {options.map((o) => <option key={o} value={o}>{o === "none" ? "No groups" : `Group: ${GROUP_LABEL[o]}`}</option>)}
    </select>
  );
}
/** A select for the sort order. */
export function SortSelect<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <select className="input sm auto" value={value} onChange={(e) => onChange(e.target.value as T)} aria-label="Sort">
      {options.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
    </select>
  );
}

/**
 * Items split into collapsible sections. Each section shows its first `limit` items, with a button for the rest.
 * `sectionFor` gives each item its section; sections come out in key order.
 */
export function Grouped<T>({ items, sectionFor, render, minCol = 150, limit = 24, extra }: {
  items: T[]; sectionFor: (t: T) => Section; render: (t: T) => ReactNode; minCol?: number; limit?: number; extra?: (items: T[]) => ReactNode;
}) {
  const [shut, setShut] = useState<Set<number>>(new Set());
  const [more, setMore] = useState<Set<number>>(new Set());
  const map = new Map<number, { sec: Section; items: T[] }>();
  for (const t of items) {
    const sec = sectionFor(t);
    (map.get(sec.key) ?? map.set(sec.key, { sec, items: [] }).get(sec.key)!).items.push(t);
  }
  const secs = [...map.values()].sort((a, b) => a.sec.key - b.sec.key);
  const flip = (set: Set<number>, k: number, fn: (s: Set<number>) => void) => { const n = new Set(set); if (n.has(k)) n.delete(k); else n.add(k); fn(n); };
  return (
    <div className="grouped">
      {secs.length > 1 && (
        <div className="row gap-s" style={{ justifyContent: "flex-end", marginBottom: 6 }}>
          <button className="btn sm ghost" onClick={() => setShut(new Set())}>Open all</button>
          <button className="btn sm ghost" onClick={() => setShut(new Set(secs.map((x) => x.sec.key)))}>Close all</button>
        </div>
      )}
      {secs.map(({ sec, items: list }) => {
        const open = !shut.has(sec.key);
        const all = more.has(sec.key);
        const shown = all ? list.slice(0, 600) : list.slice(0, limit);
        return (
          <section key={sec.key} className={`gsec ${open ? "open" : ""}`}>
            <button className="gsec-head" onClick={() => flip(shut, sec.key, setShut)} aria-expanded={open}>
              <Icon name={open ? "chev-down" : "chev-right"} size={13} />
              {sec.icon}
              <b style={sec.color ? { color: sec.color } : undefined}>{sec.label}</b>
              <span className="muted small">{fmt(list.length)}</span>
              <span className="grow" />
              {extra?.(list)}
            </button>
            {open && (
              <>
                <div className="ggrid" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${minCol}px), 1fr))` }}>{shown.map((t, i) => <div key={i}>{render(t)}</div>)}</div>
                {list.length > limit && (
                  <button className="btn sm ghost gsec-more" onClick={() => flip(more, sec.key, setMore)}>{all ? "Show fewer" : `Show all ${fmt(list.length)}`}{all && list.length > 600 ? " (first 600)" : ""}</button>
                )}
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}

export const MINERAL_NAME = (id: number) => MINERALS[id].name;
export { HABITS };

/** Saved views for a list: tap one to bring back its search, filters, sort and groups. */
export function SavedViews({ where, state, apply }: { where: string; state: Record<string, unknown>; apply: (v: Record<string, unknown>) => void }) {
  const s = useGame();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const mine = s.x.views.filter((v) => v.where === where);
  return (
    <>
      <button className="btn sm" onClick={() => setOpen(true)}>Saved views{mine.length ? ` (${mine.length})` : ""}</button>
      {open && (
        <Modal onClose={() => setOpen(false)} title="Saved views">
          <p className="small muted" style={{ marginTop: 0 }}>A saved view remembers this list's search, filters, sort and groups.</p>
          {mine.length > 0 && (
            <div className="col gap-s" style={{ marginBottom: 14 }}>
              {mine.map((v) => (
                <div key={v.id} className="row gap-s">
                  <button className="btn sm grow" style={{ justifyContent: "flex-start" }} onClick={() => { apply(v.state); setOpen(false); }}>{v.name}</button>
                  <button className="btn sm ghost" onClick={() => deleteView(v.id)} aria-label={`Delete ${v.name}`} title="Delete"><Icon name="close" size={12} /></button>
                </div>
              ))}
            </div>
          )}
          <div className="label">Save what's showing now</div>
          <div className="row gap-s">
            <input className="input sm grow" placeholder="Name, like Gold Quartz I'm missing" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { saveView(where, name, state); setName(""); } }} />
            <button className="btn sm primary" onClick={() => { saveView(where, name, state); setName(""); }}>Save</button>
          </div>
        </Modal>
      )}
    </>
  );
}

/** Saved views as quick-list chips. */
export function ViewChips({ where, apply }: { where: string; apply: (v: Record<string, unknown>) => void }) {
  const s = useGame();
  return <>{s.x.views.filter((v) => v.where === where).map((v) => <button key={v.id} className="chip saved" onClick={() => apply(v.state)}>{v.name}</button>)}</>;
}
