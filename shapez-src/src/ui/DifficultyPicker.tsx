import { useEffect, useRef, useState } from "react";
import { useStore, DIFFICULTIES, peekDifficulty, switchDifficulty, operatorLevel } from "../store";
import { SCENARIOS } from "../data/game";
import { ShapeIcon } from "../shape/ShapeIcon";
import { ICON } from "../pages/Difficulty";
import { toast } from "./common";

/** The difficulty menu at the top left. Each difficulty is its own separate tracker. */
export function DifficultyPicker({ compact }: { compact?: boolean }) {
  const cur = useStore(s => s.scenario);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const f = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("mousedown", f); addEventListener("keydown", k);
    return () => { removeEventListener("mousedown", f); removeEventListener("keydown", k); };
  }, [open]);
  const pick = (d: typeof cur) => { setOpen(false); if (d !== cur) { switchDifficulty(d); toast(`Now tracking ${SCENARIOS[d].name}`); } };
  return (
    <div className={`dpick d-${cur} ${compact ? "compact" : ""}`} ref={ref}>
      <button className="dpick-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
        <ShapeIcon code={ICON[cur]} size={compact ? 22 : 28} />
        <span className="dpick-l">{!compact && <small>Difficulty</small>}<b>{SCENARIOS[cur].name}</b></span>
        <span className="dpick-c">▾</span>
      </button>
      {open && (
        <div className="dpick-menu" role="listbox">
          {DIFFICULTIES.map(d => {
            const st = peekDifficulty(d);
            const snap = st.snapshots.at(-1);
            return (
              <button key={d} role="option" aria-selected={d === cur} className={`dpick-opt d-${d} ${d === cur ? "on" : ""}`} onClick={() => pick(d)}>
                <ShapeIcon code={ICON[d]} size={34} />
                <span className="grow"><b>{SCENARIOS[d].name}</b><small>{snap ? `Operator ${operatorLevel(snap)} · ${st.snapshots.length} updates` : "Not started yet"}</small></span>
                {d === cur && <span className="tick">✓</span>}
              </button>
            );
          })}
          <a className="dpick-all" href="#/difficulty" onClick={() => setOpen(false)}>Compare all difficulties →</a>
        </div>
      )}
    </div>
  );
}
