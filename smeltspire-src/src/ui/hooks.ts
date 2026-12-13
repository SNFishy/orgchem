import { useSyncExternalStore } from "react";
import { store } from "../game/store";
import { subscribeUI, uiState, uiVersion } from "./uiState";
export const useGame = () => { useSyncExternalStore(store.subscribe, store.getVersion); return store; };
export const useUI = () => { useSyncExternalStore(subscribeUI, uiVersion); return uiState(); };
