// What a tap or drag on a tile does, shared by the 2D and 3D views.
import { store } from "../game/store";
import { ITEM } from "../game/items";
import { setUI, uiState } from "./uiState";
import { sfx } from "./sfx";

let drag: { last: [number, number] | null; placed: number | null } = { last: null, placed: null };

export function tapTile(x: number, y: number) {
  const ui = uiState();
  const c = store.save.crate;
  store.bump("taps");
  if (c && c.x === x && c.y === y) { store.openCrate(); sfx("crate"); return; }
  if (ui.moving != null) {
    if (store.move(ui.moving, x, y)) { setUI({ moving: null }); sfx("place"); } else sfx("deny");
    return;
  }
  if (ui.tool.kind === "place") {
    const before = store.save.nextUid;
    if (store.place(ui.tool.id, x, y, ui.rot)) { drag.placed = before; sfx("place"); }
    else {
      const d = ITEM[ui.tool.id];
      if (!store.canPlace(d, x, y, ui.rot) && !store.beltsUnder(d, x, y, ui.rot)?.length) { const p = store.at(x, y); if (p && drag.last === null) setUI({ selected: p.uid }); }
      else if ((store.save.inv[d.id] ?? 0) <= 0) { store.toast(d.source === "shop" ? ((d.lifeReq ?? 0) > store.save.life ? `Unlocks at life ${d.lifeReq}` : "Not enough cash") : "You don't have any left", "warn"); sfx("deny"); }
    }
    return;
  }
  if (ui.tool.kind === "remove") { const p = store.at(x, y); if (p) { store.remove(p.uid); sfx("remove"); } return; }
  const p = store.at(x, y);
  setUI({ selected: p?.uid ?? null });
}
export function dragStart(x: number, y: number) { drag = { last: [x, y], placed: null }; tapTile(x, y); }
export function dragTo(x: number, y: number) {
  const ui = uiState();
  if (!drag.last || (drag.last[0] === x && drag.last[1] === y)) return;
  const [lx, ly] = drag.last;
  if (ui.tool.kind === "place") {
    const d = ITEM[ui.tool.id];
    if (d && (d.kind === "conveyor" || d.kind === "upgrader") && Math.abs(x - lx) + Math.abs(y - ly) === 1) {
      const rot = (x > lx ? 0 : y > ly ? 1 : x < lx ? 2 : 3) as 0 | 1 | 2 | 3;
      if (rot !== ui.rot) setUI({ rot });
      // turn the piece we just laid so the line bends the right way
      if (drag.placed != null) { const prev = store.save.placed.find((p) => p.uid === drag.placed); if (prev && prev.rot !== rot) { prev.rot = rot; store.rebuildGrid(); } }
    }
    drag.placed = null;
    tapTile(x, y);
  } else if (ui.tool.kind === "remove") tapTile(x, y);
  drag.last = [x, y];
}
export function dragEnd() { drag = { last: null, placed: null }; }
export function canDragBuild() { const t = uiState().tool; return t.kind === "place" || t.kind === "remove"; }
