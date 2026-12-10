// Browser notifications while the app is open (or installed and in the background on desktop).
import { getState } from "./store";

export const notifySupported = () => typeof Notification !== "undefined";

export async function enableNotify() {
  if (!notifySupported()) return false;
  const p = Notification.permission === "default" ? await Notification.requestPermission() : Notification.permission;
  return p === "granted";
}

export function notify(title: string, body: string, tag?: string) {
  if (!getState().notify || !notifySupported() || Notification.permission !== "granted") return;
  try {
    navigator.serviceWorker?.getRegistration().then(r => {
      if (r) r.showNotification(title, { body, tag, icon: "icon-192.png", badge: "icon-192.png" });
      else new Notification(title, { body, tag, icon: "icon-192.png" });
    });
  } catch { /* some browsers only allow notifications from a service worker */ }
}

/** Once a day after 6pm: remind about a streak that's about to break. */
export function streakReminder(streakDays: number, playedToday: boolean) {
  const key = "s2:notified-streak";
  const today = new Date().toLocaleDateString("en-CA");
  if (new Date().getHours() < 18 || playedToday || streakDays < 2 || localStorage.getItem(key) === today) return;
  localStorage.setItem(key, today);
  notify("Keep your streak alive", `${streakDays} days in a row. Import a save or log some shapes today to keep it going.`, "streak");
}

// Install-as-app prompt (Chrome/Edge/Android). iOS uses Share → Add to Home Screen.
type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let deferred: BIP | null = null;
const subs = new Set<() => void>();
addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e as BIP; subs.forEach(f => f()); });
addEventListener("appinstalled", () => { deferred = null; subs.forEach(f => f()); });
export const canInstall = () => !!deferred;
export const onInstallChange = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export async function install() { if (!deferred) return; await deferred.prompt(); await deferred.userChoice; deferred = null; subs.forEach(f => f()); }
export const isInstalled = () => matchMedia("(display-mode: standalone)").matches;
