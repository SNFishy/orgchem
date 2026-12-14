// Personal bests. Checked after every change; beating one shows a "New record!" toast and logs it.
import type { SaveData } from "./types";
import { dayKey, store, weekKey } from "./store";

export interface RecordDef { key: string; name: string; unit: string; get: (s: SaveData) => number; fmt?: (v: number) => string; blurb: string; period?: (s: SaveData) => string }
const today = (_s: SaveData) => dayKey();
const session = (s: SaveData) => `s${s.sessions.length}`;
const maxDay = (s: SaveData, i: number) => { let m = 0; for (const k in s.agg.days) m = Math.max(m, s.agg.days[k][i] ?? 0); return m; };
const maxSession = (s: SaveData, f: (x: SaveData["sessions"][number]) => number) => s.sessions.reduce((a, x) => Math.max(a, f(x)), 0);
export const RECORDS: RecordDef[] = [
  { key: "carats", name: "Biggest crystal", unit: "ct", get: (s) => s.agg.bestCarats / 100, fmt: (v) => v.toFixed(2), blurb: "The heaviest single crystal you've grown." },
  { key: "clarity", name: "Clearest crystal", unit: "clarity", get: (s) => s.agg.bestClarity, blurb: "The highest clarity you've grown." },
  { key: "dayCrystals", name: "Most crystals in a day", unit: "crystals", get: (s) => maxDay(s, 1), blurb: "Your busiest day at the forge.", period: today },
  { key: "dayNew", name: "Most new entries in a day", unit: "new", get: (s) => maxDay(s, 2), blurb: "The most Codex entries found in one day.", period: today },
  { key: "dayShards", name: "Most shards in a day", unit: "shards", get: (s) => maxDay(s, 3), blurb: "Your best day for earning shards.", period: today },
  { key: "dayVariants", name: "Most variants in a day", unit: "variants", get: (s) => maxDay(s, 4), blurb: "Silver, Gold, Rainbow or Shiny finds in one day.", period: today },
  { key: "sessionNew", name: "Best session", unit: "new", get: (s) => maxSession(s, (x) => x.newEntries), blurb: "The most new entries in one sitting.", period: session },
  { key: "sessionCrystals", name: "Biggest session", unit: "crystals", get: (s) => maxSession(s, (x) => x.crystals), blurb: "The most crystals grown in one sitting.", period: session },
  { key: "perfect", name: "Perfect temper streak", unit: "in a row", get: (s) => s.counters.bestPerfectStreak, blurb: "Perfect tempers in a row.", period: (s) => `p${s.counters.forges - s.counters.perfectStreak}` },
  { key: "bossWeek", name: "Most boss damage in a week", unit: "damage", get: (s) => s.x.boss?.dmg ?? 0, blurb: "The most damage you've dealt to a mine boss in one week.", period: () => weekKey() },
  { key: "drySilver", name: "Longest Silver drought", unit: "crystals", get: (s) => s.agg.dry[0] ?? 0, blurb: "The most crystals between two Silver-or-better finds.", period: (s) => `d${s.counters.crystals - (s.agg.since[0] ?? 0)}` },
  { key: "dryGold", name: "Longest Gold drought", unit: "crystals", get: (s) => s.agg.dry[1] ?? 0, blurb: "The most crystals between two Gold-or-better finds.", period: (s) => `d${s.counters.crystals - (s.agg.since[1] ?? 0)}` },
  { key: "dryShiny", name: "Longest Shiny drought", unit: "crystals", get: (s) => s.agg.dry[3] ?? 0, blurb: "The most crystals between two Shiny finds.", period: (s) => `d${s.counters.crystals - (s.agg.since[3] ?? 0)}` },
];
export const RECORD_BY_KEY = Object.fromEntries(RECORDS.map((r) => [r.key, r])) as Record<string, RecordDef>;
export const recFmt = (r: RecordDef, v: number) => (r.fmt ? r.fmt(v) : Math.round(v).toLocaleString());

/** Store new bests; toast the ones that beat an earlier record (not first-ever values). */
export function checkRecords(s: SaveData, toast = true) {
  const rec = s.x.records ?? (s.x.records = {});
  const log = s.x.recordLog ?? (s.x.recordLog = []);
  const now = Date.now();
  const beaten: string[] = [];
  for (const r of RECORDS) {
    const v = r.get(s);
    const old = rec[r.key];
    if (!old) { if (v > 0) rec[r.key] = [v, now]; continue; }
    if (v > old[0] + 1e-9) {
      // a running record (today's crystals, this week's boss damage...) keeps climbing all period:
      // log and cheer it once, when it first passes the old best, then just keep the number up to date
      const per = r.period?.(s);
      const run = (s.x.recordRun ??= {});
      if (per && run[r.key] === per) {
        rec[r.key] = [v, now];
        const last = [...log].reverse().find((e) => e[1] === r.key);
        if (last) last[2] = v;
        continue;
      }
      if (per) run[r.key] = per;
      log.push([now, r.key, v, old[0]]);
      rec[r.key] = [v, now];
      // droughts are records too, but not worth a cheer
      if (!r.key.startsWith("dry")) beaten.push(r.key);
    }
  }
  if (log.length > 300) log.splice(0, log.length - 300);
  if (toast && beaten.length) {
    const r = RECORD_BY_KEY[beaten[0]];
    store.toast({ kind: "good", title: "New record!", body: `${r.name}: ${recFmt(r, rec[r.key][0])} ${r.unit}${beaten.length > 1 ? ` (+${beaten.length - 1} more)` : ""}`, group: "record", groupTitle: "{n} new records!" });
  }
}
