import { createRoot } from "react-dom/client";
import { App } from "./App";
import { store } from "./game/store";
import { startLoop } from "./game/loop";
import { numFmt } from "./game/num";
import type { ModeId } from "./game/modes";
import { resume, startSync } from "./online/online";
import "./styles.css";

numFmt.mode = (localStorage.getItem("ss:numfmt") as "suffix" | "sci") || "suffix";
store.load((localStorage.getItem("ss:mode") as ModeId) || "normal");
startLoop();
createRoot(document.getElementById("root")!).render(<App />);
resume().then(startSync);
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("./sw.js").catch(() => {});
