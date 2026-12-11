// A modal for picking one copy or mutated specimen from the Inventory. Shared by the Lab and the pet.
import { useMemo, useState } from "react";
import { crystal } from "../gen/catalog";
import { MUTATIONS } from "../game/extras-data";
import { isLocked, isSpecLocked, store, useGame } from "../game/store";
import type { MutSpec } from "../game/types";
import { Empty, Modal, Thumb, TierBadge } from "./common";
import { CardTags } from "./xcommon";


export type Pick = { id: number; v: number; spec?: MutSpec };
export function CopyPicker({ title, onClose, onPick, filter, mutated = true, exclude = [] }: { title: string; onClose: () => void; onPick: (p: Pick) => void; filter?: (id: number, v: number) => boolean; mutated?: boolean; exclude?: number[] }) {
  const s = useGame();
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const ql = q.trim().toLowerCase();
    const out: (Pick & { n: number })[] = [];
    if (mutated) for (const sp of [...s.x.mutSpecs].reverse()) if (!exclude.includes(sp[1]) && !isSpecLocked(s, sp) && (!ql || crystal(sp[1]).name.toLowerCase().includes(ql) || MUTATIONS[sp[3]].name.toLowerCase().includes(ql))) out.push({ id: sp[1], v: sp[2], spec: sp, n: 1 });
    for (const k in s.inv) {
      const id = +k;
      if (exclude.includes(id)) continue;
      if (ql && !crystal(id).name.toLowerCase().includes(ql)) continue;
      s.inv[k].forEach((n, v) => { if (n > 0 && !isLocked(s, id, v) && (!filter || filter(id, v))) out.push({ id, v, n }); });
    }
    out.sort((a, b) => (b.spec ? 1 : 0) - (a.spec ? 1 : 0) || crystal(b.id).points - crystal(a.id).points || (b.v & 3) - (a.v & 3));
    return out.slice(0, 120);
  }, [q, store.rev]);
  return (
    <Modal onClose={onClose} title={title} wide>
      <input className="input" placeholder="Search crystals or mutations" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
      <div className="pick-grid" style={{ marginTop: 12 }}>
        {rows.map((r, i) => (
          <button key={i} className="pick" onClick={() => onPick(r)}>
            <Thumb id={r.id} variant={r.v} mut={r.spec ? r.spec[3] : -1} salt={r.spec ? r.spec[6] : s.best[r.id]?.[2] ?? 1} size={72} />
            <span className="small pick-name">{crystal(r.id).name}</span>
            <span className="pick-meta"><TierBadge tier={crystal(r.id).tier} />{!r.spec && <span className="small muted">×{r.n}</span>}</span>
            <CardTags id={r.id} v={r.v} mut={r.spec ? r.spec[3] : -1} />
          </button>
        ))}
        {!rows.length && <Empty title="Nothing here" body="Grow some crystals first." />}
      </div>
    </Modal>
  );
}
