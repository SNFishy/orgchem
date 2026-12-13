import { createRoot } from "react-dom/client";
import { App } from "./App";
import { initSync } from "./sync";
import "./styles.css";
import "./v2.css";
import "./notify";

createRoot(document.getElementById("root")!).render(<App />);
initSync();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
