import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { loadWorldData } from "./gen/worlds";
import "./styles.css";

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

if ("serviceWorker" in navigator && location.protocol === "https:") {
  addEventListener("load", () => navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {}));
}
