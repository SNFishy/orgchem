// One game loop for every view. Keeps simulating (slowly) while the tab is hidden; long absences use offline earnings.
import { store } from "./store";
let started = false;
export function startLoop() {
  if (started) return;
  started = true;
  let last = performance.now();
  const step = () => { const now = performance.now(); store.tick((now - last) / 1000); last = now; };
  const raf = () => { step(); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  setInterval(() => { if (document.hidden) step(); }, 1000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) store.persist();
    else { store.offlineCatchUp(); last = performance.now(); }
  });
  window.addEventListener("pagehide", () => store.persist());
}
