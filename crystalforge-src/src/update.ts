// Updates: the build bakes its id into index.html (meta cf-build) and publishes version.json next to it.
// Now and then (and whenever the game comes back to the front) we ask for version.json; if the id differs,
// a newer game is out and a small banner offers to reload into it. Works for the website, the iPhone
// home-screen app (which can stay open for days) and the desktop app.
import { useSyncExternalStore } from "react";
import { saveNow } from "./game/persist";

const mine = document.querySelector<HTMLMetaElement>('meta[name="cf-build"]')?.content ?? "";
let latest = "";
const subs = new Set<() => void>();
const CHECK_MS = 10 * 60_000;
let lastCheck = 0;

async function check() {
  if (!mine || Date.now() - lastCheck < 30_000) return;
  lastCheck = Date.now();
  try {
    const r = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" });
    if (!r.ok) return;
    const j = (await r.json()) as { build?: string };
    if (j.build && j.build !== mine && j.build !== latest) { latest = j.build; subs.forEach((f) => f()); }
  } catch { /* offline: try again later */ }
}

export function watchForUpdates() {
  if (!mine) return; // dev server
  setTimeout(check, 15_000);
  setInterval(check, CHECK_MS);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") void check(); });
  addEventListener("focus", () => void check());
}
export const useUpdateReady = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => latest !== "");
export async function reloadToUpdate() {
  try { await saveNow(); } catch { /* still reload */ }
  const reg = await navigator.serviceWorker?.getRegistration?.().catch(() => undefined);
  await reg?.update().catch(() => {});
  location.reload();
}
