// Spreadsheet export: one CSV per table, per difficulty, in a zip (opens in Excel, Numbers or Google Sheets).
import JSZip from "jszip";
import { DIFFICULTIES, peekDifficulty, getState, shapeTotals, operatorLevel, lineDelivered, State } from "./store";
import { allStats } from "./progress";
import { collection } from "./collection";
import { SCENARIOS } from "./data/game";

const cell = (v: unknown) => { const s = v === undefined || v === null ? "" : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const csv = (head: string[], rows: unknown[][]) => "﻿" + [head, ...rows].map(r => r.map(cell).join(",")).join("\r\n");
const date = (t: number) => new Date(t).toISOString().replace("T", " ").slice(0, 16);

export function tables(s: State): Record<string, string> {
  const scn = SCENARIOS[s.scenario];
  return {
    "stats.csv": csv(["Group", "Stat", "Value", "Best", "Source", "Tiers reached", "Next tier", "Next at"], allStats(s).map(x => [x.def.group, x.def.name, x.value, x.best, x.src, `${x.reached}/${x.def.tiers.length}`, x.next?.name, x.next?.at])),
    "shape-totals.csv": csv(["Shape code", "Total", "This week", "From saves", "Logged", "To goal lines"], shapeTotals(s).map(t => [t.code, t.total, t.week, t.fromSave, t.fromLog, t.fromOperator])),
    "collection.csv": csv(["Card #", "Name", "Shape code", "Rarity", "Mastery tier", "Made", "First collected"], collection(s).sort((a, b) => a.no - b.no).map(c => [c.no, c.name, c.code, c.rarity.name, c.mastery.tier, c.count, date(c.firstSeen)])),
    "updates.csv": csv(["Date", "Source", "Save", "Operator level", "Milestone", ...scn.lines.map(l => `${l.name} level`), ...scn.lines.map(l => `${l.name} delivered`)],
      s.snapshots.map(x => [date(x.t), x.source, x.saveName, operatorLevel(x), x.milestone, ...scn.lines.map(l => x.lines[l.id]?.level ?? 0), ...scn.lines.map(l => lineDelivered(x.scenario, l.id, x.lines[l.id]))])),
    "sessions.csv": csv(["Start", "End", "Minutes", "Shapes", "Shapes per hour"], (s.sessions ?? []).map(x => [date(x.t), date(x.end), Math.round((x.end - x.t) / 6e4), x.shapes, Math.round(x.shapes / Math.max(1 / 60, (x.end - x.t) / 36e5))])),
    "log.csv": csv(["Date", "Shape code", "Amount"], s.log.map(x => [date(x.t), x.code, x.amount])),
  };
}

export async function exportSpreadsheets(all: boolean) {
  const zip = new JSZip();
  if (!all) {
    for (const [n, c] of Object.entries(tables(getState()))) zip.file(n, c);
  } else {
    for (const d of DIFFICULTIES) {
      const s = peekDifficulty(d);
      if (!s.snapshots.length && !s.log.length && !Object.keys(s.stats ?? {}).length) continue;
      const f = zip.folder(SCENARIOS[d].name)!;
      for (const [n, c] of Object.entries(tables(s))) f.file(n, c);
    }
  }
  const blob = await zip.generateAsync({ type: "blob" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `shapez2-stats-${new Date().toISOString().slice(0, 10)}.zip`;
  a.click();
}
