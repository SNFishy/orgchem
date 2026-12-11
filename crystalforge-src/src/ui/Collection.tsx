// Collection views shared by crystals and seeds: every variant × mutation form, shown compactly.
import { useState } from "react";
import { VARIANTS } from "../gen/catalog";
import { MUTATIONS } from "../game/extras-data";
import { FORMS_PER } from "../game/extras";
import { Icon, MutIcon } from "./icons";
import { Progress } from "./common";
import { MASTERY } from "../game/museum";

/** has(mut, v): mut −1 = no mutation. */
export function FormsMap({ has, count, title = "Forms", note }: { has: (mut: number, v: number) => boolean; count?: (mut: number, v: number) => number; title?: string; note?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const per = (mut: number) => VARIANTS.reduce((n, x) => n + (has(mut, x.id) ? 1 : 0), 0);
  const plain = per(-1);
  const counts = MUTATIONS.map((m) => per(m.id));
  const total = plain + counts.reduce((a, b) => a + b, 0);
  const mutsSeen = counts.filter(Boolean).length;
  const tally = (mut: number) => (count ? VARIANTS.reduce((n, x) => n + count(mut, x.id), 0) : 0);
  const plainN = tally(-1);
  const mutN = count ? MUTATIONS.reduce((n, m) => n + tally(m.id), 0) : 0;
  return (
    <div className="forms">
      <div className="forms-head">
        <b>{title}</b>
        <span className="small muted">{total} / {FORMS_PER}</span>
      </div>
      <Progress value={total} max={FORMS_PER} />
      {count && <div className="forms-total"><b>{(plainN + mutN).toLocaleString()}</b> found in total · {plainN.toLocaleString()} plain · {mutN.toLocaleString()} mutated</div>}
      {note && <div className="small faint" style={{ marginTop: 4 }}>{note}</div>}
      <div className="forms-label small muted">Plain · {plain} / 8</div>
      <VariantStrip has={(v) => has(-1, v)} count={count && ((v) => count(-1, v))} />
      <div className="forms-label small muted">Mutations · {mutsSeen} / {MUTATIONS.length} seen. Tap one for its 8 variants.</div>
      <div className="mut-tiles">
        {MUTATIONS.map((m) => (
          <button key={m.id} className={`mut-tile ${counts[m.id] ? "seen" : ""} ${open === m.id ? "on" : ""}`} style={{ ["--c" as string]: m.color }} onClick={() => setOpen(open === m.id ? null : m.id)} title={`${m.name}: ${counts[m.id]} / 8${count ? ` · found ${tally(m.id)}×` : ""}`}>
            {counts[m.id] ? <MutIcon mut={m.id} size={14} /> : <Icon name="lock" size={10} />}
            <i className="mt-fill" style={{ height: `${(counts[m.id] / 8) * 100}%` }} />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="mut-open">
          <div className="row gap-s"><MutIcon mut={open} size={14} /><b>{MUTATIONS[open].name}</b><span className="small muted">{counts[open]} / 8{count ? ` · found ${tally(open)}×` : ""}</span></div>
          <div className="small muted">{MUTATIONS[open].blurb}</div>
          <VariantStrip has={(v) => has(open, v)} count={count && ((v) => count(open, v))} />
        </div>
      )}
    </div>
  );
}

export function VariantStrip({ has, count }: { has: (v: number) => boolean; count?: (v: number) => number }) {
  return (
    <div className="vstrip">
      {VARIANTS.map((x) => (
        <span key={x.id} className={`vs-cell vm${x.id & 3} ${x.id >= 4 ? "shiny" : ""} ${has(x.id) ? "on" : ""}`} title={`${x.name}${has(x.id) ? "" : " · not found yet"}`}>
          {x.id >= 4 && <Icon name="shiny" size={9} />}
          <span>{x.name.replace("Shiny ", "")}</span>
          {count && count(x.id) > 0 && <em className="vs-n">×{count(x.id).toLocaleString()}</em>}
        </span>
      ))}
    </div>
  );
}

/** A tier badge: a small faceted gem in the tier's colour. */
export function TierGem({ tier, size = 14 }: { tier: number; size?: number }) {
  const c = tier >= 0 ? MASTERY[tier].color : "#3a3f4a";
  return (
    <svg className={`tier-gem ${tier === 9 ? "prism" : ""}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 21 9 12 22 3 9Z" fill={c} />
      <path d="M12 2 15 9H9ZM3 9h18L12 22Z" fill="rgba(255,255,255,.18)" />
    </svg>
  );
}
export function TierLabel({ tier }: { tier: number }) {
  return <span className="tier-label" style={{ ["--c" as string]: tier >= 0 ? MASTERY[tier].color : "#6a6f7a" }}><TierGem tier={tier} size={11} />{tier >= 0 ? MASTERY[tier].name : "None"}</span>;
}

