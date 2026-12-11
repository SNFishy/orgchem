// Collection views shared by crystals and seeds: every variant × mutation form, shown compactly.
import { useState } from "react";
import { VARIANTS } from "../gen/catalog";
import { MUTATIONS } from "../game/extras-data";
import { FORMS_PER } from "../game/extras";
import { Icon, MutIcon } from "./icons";
import { Progress } from "./common";

/** has(mut, v): mut −1 = no mutation. */
export function FormsMap({ has, title = "Forms", note }: { has: (mut: number, v: number) => boolean; title?: string; note?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const per = (mut: number) => VARIANTS.reduce((n, x) => n + (has(mut, x.id) ? 1 : 0), 0);
  const plain = per(-1);
  const counts = MUTATIONS.map((m) => per(m.id));
  const total = plain + counts.reduce((a, b) => a + b, 0);
  const mutsSeen = counts.filter(Boolean).length;
  return (
    <div className="forms">
      <div className="forms-head">
        <b>{title}</b>
        <span className="small muted">{total} / {FORMS_PER}</span>
      </div>
      <Progress value={total} max={FORMS_PER} />
      {note && <div className="small faint" style={{ marginTop: 4 }}>{note}</div>}
      <div className="forms-label small muted">Plain · {plain} / 8</div>
      <VariantStrip has={(v) => has(-1, v)} />
      <div className="forms-label small muted">Mutations · {mutsSeen} / {MUTATIONS.length} seen. Tap one for its 8 variants.</div>
      <div className="mut-tiles">
        {MUTATIONS.map((m) => (
          <button key={m.id} className={`mut-tile ${counts[m.id] ? "seen" : ""} ${open === m.id ? "on" : ""}`} style={{ ["--c" as string]: m.color }} onClick={() => setOpen(open === m.id ? null : m.id)} title={`${m.name}: ${counts[m.id]} / 8`}>
            {counts[m.id] ? <MutIcon mut={m.id} size={14} /> : <Icon name="lock" size={10} />}
            <i className="mt-fill" style={{ height: `${(counts[m.id] / 8) * 100}%` }} />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="mut-open">
          <div className="row gap-s"><MutIcon mut={open} size={14} /><b>{MUTATIONS[open].name}</b><span className="small muted">{counts[open]} / 8</span></div>
          <div className="small muted">{MUTATIONS[open].blurb}</div>
          <VariantStrip has={(v) => has(open, v)} />
        </div>
      )}
    </div>
  );
}

export function VariantStrip({ has }: { has: (v: number) => boolean }) {
  return (
    <div className="vstrip">
      {VARIANTS.map((x) => (
        <span key={x.id} className={`vs-cell vm${x.id & 3} ${x.id >= 4 ? "shiny" : ""} ${has(x.id) ? "on" : ""}`} title={`${x.name}${has(x.id) ? "" : " · not found yet"}`}>
          {x.id >= 4 && <Icon name="shiny" size={9} />}
          <span>{x.name.replace("Shiny ", "")}</span>
        </span>
      ))}
    </div>
  );
}
