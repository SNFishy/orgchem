// Installing Crystal Forge as its own app. Chrome and Edge fire beforeinstallprompt; Safari needs Share → Add to Home Screen.
type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let deferred: BIP | null = null;
const subs = new Set<() => void>();
const tell = () => subs.forEach((f) => f());
export const installed = () => isElectron() || matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
/** true inside the Windows or Mac desktop app */
export const isElectron = () => /Electron|CrystalForgeDesktop/i.test(navigator.userAgent);
export const DESKTOP_URL = "https://github.com/SNFishy/orgchem/releases/tag/crystalforge-desktop";
export const canPrompt = () => !!deferred;
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
export const subscribeInstall = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export function listenForInstall() {
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e as BIP; tell(); });
  addEventListener("appinstalled", () => { deferred = null; tell(); });
}
export async function promptInstall(): Promise<boolean> {
  if (!deferred) return false;
  const d = deferred;
  deferred = null;
  await d.prompt();
  const r = await d.userChoice.catch(() => ({ outcome: "dismissed" }));
  tell();
  return r.outcome === "accepted";
}
