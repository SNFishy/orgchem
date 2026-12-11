// First-time page tours: a short coach card at the top of a page, shown once per page.
import { useState } from "react";
import { guard, store, useGame } from "../game/store";
import { Glyph } from "./icons";

export interface TourStep { t: string; b: string }
export const TOUR_PAGES = ["codex", "workshop", "lab", "bag", "museum", "multiverse"];

export function markTour(id: string) {
  if (!guard()) return;
  const s = store.save;
  (s.tours ??= []).includes(id) || s.tours.push(id);
  store.emit();
}
export function resetTours() {
  store.save.tours = [];
  store.emit();
}

export function PageTour({ id, steps }: { id: string; steps: TourStep[] }) {
  const s = useGame();
  const [i, setI] = useState(0);
  if (store.readOnly || s.tutorial === 0 || (s.tours ?? []).includes(id)) return null;
  const st = steps[i];
  const last = i === steps.length - 1;
  return (
    <div className="tour-card" role="dialog" aria-label="Page tour">
      <div className="tour-i"><Glyph name="compass" size={20} /></div>
      <div className="grow" style={{ minWidth: 0 }}>
        <div className="tour-h"><b>{st.t}</b><span className="tour-dots">{steps.map((_, k) => <i key={k} className={k === i ? "on" : ""} />)}</span></div>
        <div className="small">{st.b}</div>
        <div className="row gap-s" style={{ marginTop: 8 }}>
          {i > 0 && <button className="btn sm ghost" onClick={() => setI(i - 1)}>Back</button>}
          <button className="btn sm primary" onClick={() => (last ? markTour(id) : setI(i + 1))}>{last ? "Got it" : "Next"}</button>
          {!last && <button className="btn sm ghost" onClick={() => markTour(id)}>Skip</button>}
        </div>
      </div>
    </div>
  );
}
