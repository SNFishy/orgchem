import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { loadWorldData } from "./gen/worlds";
import "./styles.css";
import { listenForInstall } from "./install";
import { watchForUpdates } from "./update";

// Each mine's catalogue is built at load time, so its data has to arrive before the app's modules do.
(async () => {
  await loadWorldData();
  const { App } = await import("./App");
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
})();

listenForInstall();
watchForUpdates();
if ("serviceWorker" in navigator && location.protocol === "https:") {
  addEventListener("load", () => navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {}));
}

// iPhone home-screen app: some iOS versions draw the page under the status bar but report
// env(safe-area-inset-top) as 0, so the top bar sits under the clock. Measure the missing
// strip (screen height minus the page height) and hand it to CSS as --sat-fix.
function fixSafeTop() {
  if ((navigator as Navigator & { standalone?: boolean }).standalone !== true) return;
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;top:0;left:0;width:1px;height:env(safe-area-inset-top);visibility:hidden;pointer-events:none";
  document.body.appendChild(probe);
  const env = probe.getBoundingClientRect().height;
  probe.remove();
  const portrait = innerHeight > innerWidth;
  const gap = Math.max(screen.height, screen.width) - innerHeight;
  const fix = env < 1 && portrait && gap >= 20 && gap <= 80 ? gap : 0;
  document.documentElement.style.setProperty("--sat-fix", `${fix}px`);
}
fixSafeTop();
addEventListener("resize", fixSafeTop);
addEventListener("orientationchange", () => setTimeout(fixSafeTop, 300));
