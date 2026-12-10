// Live mode: while the app is open on a PC that has the savegames folder connected,
// check the newest save every minute and import it automatically when it changes.
import { savedFolder, listSaves, readSave, guessCounts, guessStats, ParsedSave } from "./save/parse";
import { getState, setState, setStats, uid, latest, currentDifficulty, switchDifficulty } from "./store";
import { STATS } from "./data/stats";
import { SCENARIOS, ScenarioId } from "./data/game";
import { fromSave } from "./pages/Import";

type LiveStatus = { on: boolean; last: number; file?: string; msg: string; checks: number };
let status: LiveStatus = { on: false, last: 0, msg: "Off", checks: 0 };
const subs = new Set<() => void>();
const set = (p: Partial<LiveStatus>) => { status = { ...status, ...p }; subs.forEach(f => f()); };
export const liveStatus = () => status;
export const onLive = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

const seenKey = "s2:live-last";
let timer: number | undefined;

export function autoImport(parsed: ParsedSave) {
  const s = getState();
  const t = (parsed.scenario ?? "").toLowerCase();
  const scn: ScenarioId = t.includes("insane") ? "insane" : t.includes("hex") ? "hexagonal" : t.includes("hard") ? "hard" : s.scenario;
  if (scn !== currentDifficulty()) switchDifficulty(scn);
  const prev = latest(getState());
  const lines = Object.fromEntries(SCENARIOS[scn].lines.map(l => [l.id, fromSave(parsed, l.shape) ?? prev?.lines[l.id] ?? { level: 0, progress: 0 }]));
  setState(st => ({
    ...st, scenario: scn,
    snapshots: [...st.snapshots, { id: uid(), t: Date.now(), source: "save", saveName: parsed.name, gameVersion: parsed.version, scenario: scn,
      operatorLevel: parsed.operatorLevel ?? prev?.operatorLevel, milestone: parsed.milestone ?? prev?.milestone, lines, shapeCounts: guessCounts(parsed) }],
  }));
  const picked = Object.fromEntries(Object.entries(guessStats(parsed, STATS)).map(([k, v]) => [k, v.value]));
  if (parsed.operatorLevel !== undefined) picked.operatorLevel = parsed.operatorLevel;
  if (parsed.milestone !== undefined) picked.milestone = parsed.milestone;
  setStats(picked, "save");
}

export async function checkNow(ask = false) {
  const dir = await savedFolder();
  if (!dir) { set({ msg: "Connect your savegames folder on the Import page first." }); return false; }
  try {
    const files = await listSaves(dir, ask);
    const main = getState().mainSave;
    const f = files.find(x => main && x.name.replace(/\.spz2$/i, "") === main.replace(/\.spz2$/i, "")) ?? files[0];
    set({ checks: status.checks + 1 });
    if (!f) { set({ msg: "No .spz2 files in that folder." }); return false; }
    const sig = `${f.name}:${f.lastModified}`;
    if (localStorage.getItem(seenKey) === sig) { set({ msg: `Up to date with ${f.name}`, file: f.name }); return false; }
    autoImport(await readSave(f));
    localStorage.setItem(seenKey, sig);
    set({ last: Date.now(), file: f.name, msg: `Imported ${f.name}` });
    return true;
  } catch (e) {
    set({ msg: (e as Error).message === "permission" ? "Click 'Check now' to let the page read the folder again." : `Couldn't read the save: ${(e as Error).message}` });
    return false;
  }
}

export function startLive() {
  if (timer) return;
  set({ on: true, msg: "Watching…" });
  checkNow();
  timer = window.setInterval(() => { if (document.visibilityState === "visible") checkNow(); }, 60_000);
}
export function stopLive() { clearInterval(timer); timer = undefined; set({ on: false, msg: "Off" }); }
