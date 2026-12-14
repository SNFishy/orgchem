// Screen state shared by the 2D and 3D views and the panels.
export type Tool = { kind: "select" } | { kind: "place"; id: string } | { kind: "remove" };
export type Tab = "factory" | "rebirth" | "upgrades" | "foundry" | "collection" | "stats" | "modes" | "awards" | "online" | "settings";
interface UI { tool: Tool; rot: 0 | 1 | 2 | 3; selected: number | null; tab: Tab; dock: boolean; view: "2d" | "3d"; hover: { x: number; y: number } | null; moving: number | null; previewId: string | null }
let ui: UI = { tool: { kind: "select" }, rot: 0, selected: null, tab: "factory", dock: typeof window === "undefined" || window.innerWidth > 820, view: (localStorage.getItem("ss:view") as "2d" | "3d") || "2d", hover: null, moving: null, previewId: null };
const subs = new Set<() => void>();
let ver = 0;
export const uiState = () => ui;
export const uiVersion = () => ver;
export const subscribeUI = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const setUI = (p: Partial<UI>) => { ui = { ...ui, ...p }; ver++; if (p.view) localStorage.setItem("ss:view", p.view); subs.forEach((f) => f()); };
export const rotateTool = () => setUI({ rot: ((ui.rot + 1) % 4) as 0 | 1 | 2 | 3 });
