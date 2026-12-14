import { setUI, type Tab } from "./uiState";
export const go = (tab: Tab) => setUI({ tab, selected: null });
