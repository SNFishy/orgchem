// Game layer: XP, levels, badges (with prestige), weekly quests, personal bests, seasonal challenges.
//   await dv.view("_Scripts/game", {silent: true})     -> just defines window.ocGame
//   await dv.view("_Scripts/game", {strip: true})      -> one-line level + quests strip
//   await dv.view("_Scripts/game", {panel: "overview" | "quests"})
// Reads progress files only. Writes _Data/badges.json (unlock history + prestige) and daily PBs are derived.
const GM_TIERS = [["Bronze", "#cd7f32", "#8a5523"], ["Silver", "#d9dde3", "#8e96a3"], ["Gold", "#f5c542", "#b8860b"], ["Platinum", "#a5f3fc", "#5aa9b8"], ["Diamond", "#f5c542", "#7c3aed"]];
const GM_TITLES = [[0, "Apprentice"], [5, "Lab Technician"], [10, "Synthetic Chemist"], [15, "Mechanism Master"], [20, "Professor"], [30, "Nobel Laureate"]];
const GM_PRESTIGE = new Set(["time", "focus", "days", "qbank", "drills", "errors", "stereo", "predict", "synth", "recall", "papers", "daily", "perfect", "quests", "srs", "drawmech", "mocks"]);
const GM_QUESTS = [
  ["qb30", "❓", "Answer 30 Question Bank questions", w => w.cnt("qbank"), 30], ["dy5", "🌟", "Finish 5 Daily 10s", w => w.daily, 5], ["dr40", "🎯", "Drill 40 mechanism steps", w => w.cnt("drills"), 40],
  ["fo180", "⏱️", "Focus for 3 hours", w => w.focus, 180], ["pa1", "📝", "Sit a timed paper", w => w.cnt("paper"), 1], ["sx25", "🪞", "Get 25 stereo answers right", w => w.ok("stereo"), 25],
  ["sy10", "🧩", "Solve 10 synthesis puzzles", w => w.ok("synth"), 10], ["pp15", "🔮", "Predict 15 products correctly", w => w.ok("predict"), 15], ["gl20", "🔤", "Get 20 glossary terms right", w => w.ok("glossary"), 20],
  ["er20", "🔍", "Judge 20 arrow-error steps correctly", w => w.ok("errors"), 20], ["d5", "📆", "Study on 5 different days", w => w.days, 5], ["sp20", "✅", "Rate 20 spec points", w => w.spec, 20],
  ["ct8", "🧫", "Identify 8 unknowns from tests", w => w.ok("tests"), 8], ["rc15", "🧠", "Answer 15 recall checks", w => w.cnt("recall"), 15],
  ["sr30", "🔁", "Review 30 spaced-review cards", w => w.cnt("srs"), 30], ["dm15", "✍️", "Draw 15 mechanism steps", w => w.cnt("drawmech"), 15], ["mk1", "⏱️", "Sit a mock exam", w => w.cnt("mock"), 1]];
const gmEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const gmNum = s => { const t = String(s == null ? "" : s).trim(), f = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/); if (f) return 100 * f[1] / f[2]; const p = t.match(/^(\d+(?:\.\d+)?)\s*%?$/); return p ? Number(p[1]) : null; };
const gmYMD = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const gmMonday = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
const gmRng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gmLevel = xp => { const L = Math.floor((-1 + Math.sqrt(1 + xp / 12.5)) / 2); const lo = 50 * L * (L + 1), hi = 50 * (L + 1) * (L + 2); return { L, lo, hi, pct: (xp - lo) / (hi - lo), title: GM_TITLES.filter(t => L >= t[0]).pop()[1] }; };
const gmQuestsFor = monday => { const r = gmRng(Math.floor(monday / 864e5)); const pool = GM_QUESTS.slice(); const out = []; while (out.length < 3) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]); return out; };

async function gmCompute() {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const names = ["activity", "focus", "daily", "drill-results", "spectro-results", "recall", "exam-prep", "glossary-results", "tests-results", "errors-results", "spec-ratings", "teachback", "questions", "chapters", "papers", "spec", "badges", "plan"];
  const V = {}; (await Promise.all(names.map(n => rj(`_Data/${n}.json`, ["activity", "focus", "papers"].includes(n) ? [] : {})))).forEach((v, i) => V[names[i]] = v);
  let cards = []; if (window.ocDecks) { try { cards = await window.ocDecks.all(); } catch (e) {} }
  const act = V.activity, vals = o => Object.values(o || {}), H = V.badges || {}, PR = H.__prestige || {};
  const focusMin = V.focus.reduce((a, x) => a + (x.min || 0), 0);
  const paperEntries = Object.entries(V["exam-prep"].papers || {}).flatMap(([p, t]) => vals(t).filter(x => x && x.t).map(x => ({ p, ...x })));
  const paperMin = paperEntries.reduce((a, x) => a + (x.time || 0), 0);
  const answers = act.filter(a => !["focus", "paper"].includes(a.k));
  const hours = (focusMin + paperMin + 0.75 * answers.length) / 60;
  const dayset = new Set([...act.map(a => gmYMD(a.t)), ...V.focus.map(f => gmYMD(f.t)), ...Object.keys(V.daily).filter(k => V.daily[k].done)]);
  let best = 0, run = 0, prev = null; for (const d of [...dayset].sort()) { const t = new Date(d + "T12:00:00").getTime(); run = prev && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = t; }
  let cur = 0; { const d = new Date(); if (!dayset.has(gmYMD(d))) d.setDate(d.getDate() - 1); while (dayset.has(gmYMD(d))) { cur++; d.setDate(d.getDate() - 1); } }
  const cnt = k => act.filter(a => a.k === k).length, okc = k => act.filter(a => a.k === k && a.s === 1).length;
  const learned = cards.filter(c => c.sr || c.known).length;
  const papersBest = Math.max(0, ...paperEntries.map(x => gmNum(x.s)).filter(v => v != null));
  const dailyDone = Object.entries(V.daily).filter(([, d]) => d.done), perfect = dailyDone.filter(([, d]) => d.score === d.n).length;
  const specAll = (V.spec.modules || []).reduce((a, m) => a + m.points.length, 0) || 153, specGreen = vals(V["spec-ratings"]).filter(r => r.r === 3).length;
  const recallN = vals(V.recall).flatMap(d => vals(d).flatMap(x => vals(x))).length + cnt("recall") * 0;
  // weekly quests (history: every week since the first activity)
  const weekStats = mon => { const end = mon + 7 * 864e5, A = act.filter(a => a.t >= mon && a.t < end);
    return { cnt: k => A.filter(a => a.k === k).length, ok: k => A.filter(a => a.k === k && a.s != null && a.s >= 1).length, focus: V.focus.filter(f => f.t >= mon && f.t < end).reduce((s, f) => s + f.min, 0),
      daily: Object.keys(V.daily).filter(k => V.daily[k].done && new Date(k + "T12:00:00").getTime() >= mon && new Date(k + "T12:00:00").getTime() < end).length,
      days: new Set([...A.map(a => gmYMD(a.t)), ...V.focus.filter(f => f.t >= mon && f.t < end).map(f => gmYMD(f.t))]).size,
      spec: vals(V["spec-ratings"]).filter(r => r.t >= mon && r.t < end).length }; };
  const thisMon = gmMonday(Date.now());
  const quests = gmQuestsFor(thisMon).map(([id, icon, text, f, goal]) => { const v = f(weekStats(thisMon)); return { id, icon, text, v: Math.min(v, goal), goal, done: v >= goal }; });
  const first = Math.min(Date.now(), ...act.map(a => a.t), ...V.focus.map(f => f.t));
  let questWeeks = 0, questsDone = 0; for (let m = gmMonday(first); m <= thisMon; m += 7 * 864e5) { const ws = weekStats(m), q = gmQuestsFor(m).map(([, , , f, g]) => f(ws) >= g); questsDone += q.filter(Boolean).length; if (q.every(Boolean)) questWeeks++; }
  // seasonal: monthly challenge + exam sprint
  const now = new Date(), y = now.getFullYear(), mo = now.getMonth(), monthDays = Object.keys(V.daily).filter(k => V.daily[k].done && k.startsWith(`${y}-${String(mo + 1).padStart(2, "0")}`));
  const season = mo === 11 ? { id: `advent-${y}`, icon: "🎄", name: "Advent of Organic", text: "Finish the Daily 10 on 20 of the days from 1 to 24 December.", v: monthDays.filter(k => Number(k.slice(8)) <= 24).length, goal: 20, ends: `24 December` }
    : { id: `month-${y}-${mo + 1}`, icon: "📅", name: `${now.toLocaleString(undefined, { month: "long" })} challenge`, text: "Finish 20 Daily 10s this month.", v: monthDays.length, goal: 20, ends: "the end of the month" };
  season.done = season.v >= season.goal;
  const seasonsWon = (H.__seasons || []).length + (season.done && !(H.__seasons || []).includes(season.id) ? 1 : 0);
  const exam = V.plan.exam ? new Date(V.plan.exam + "T09:00:00").getTime() : null, toExam = exam ? Math.ceil((exam - Date.now()) / 864e5) : null;
  let sprint = null;
  if (exam && toExam >= 0 && toExam <= 28) {
    const start = exam - 28 * 864e5, days = [];
    for (let t = gmMonday(start) > start ? start : start; t < Math.min(Date.now() + 864e5, exam); t += 864e5) { const k = gmYMD(t), f = V.focus.filter(x => gmYMD(x.t) === k).reduce((s, x) => s + x.min, 0); days.push({ k, ok: !!(V.daily[k] || {}).done && f >= 45 }); }
    sprint = { toExam, days, hit: days.filter(d => d.ok).length, goal: 20 };
  }
  // chapters
  const chs = Object.keys(V.chapters).map(Number).sort((a, b) => a - b);
  const CH = chs.map(n => {
    const p = V.papers.find(x => x.chapter === n), sc = p ? vals((V["exam-prep"].papers || {})[p.paper]).map(x => gmNum(x.s)).filter(v => v != null) : [];
    const cc = cards.filter(c => c.chapter === n), rc = vals(V.recall[n]).flatMap(x => vals(x)), qd = Object.keys(V.questions[n] || {}).length, qt = (V.chapters[n] || {}).questions || 1, ev = act.filter(a => a.c === n && a.s != null);
    const crit = [["Paper best ≥ 60%", sc.length ? Math.max(...sc) >= 60 : false, sc.length ? `best ${Math.round(Math.max(...sc))}%` : "no score yet"],
      ["Flashcards ≥ 60% learned", cc.length ? cc.filter(c => c.sr || c.known).length / cc.length >= 0.6 : false, `${cc.filter(c => c.sr || c.known).length}/${cc.length}`],
      ["Recall ≥ 70% (5+ answers)", rc.length >= 5 && rc.filter(Boolean).length / rc.length >= 0.7, `${rc.filter(Boolean).length}/${rc.length}`],
      ["Practice questions ≥ 50% done", qd / qt >= 0.5, `${qd}/${qt}`],
      ["Trainers ≥ 70% (8+ answers)", ev.length >= 8 && ev.reduce((s, a) => s + a.s, 0) / ev.length >= 0.7, ev.length ? `${Math.round(100 * ev.reduce((s, a) => s + a.s, 0) / ev.length)}% of ${ev.length}` : "none yet"]];
    return { n, title: V.chapters[n].title, crit, met: crit.filter(c => c[1]).length };
  });
  // tiered badges (value minus prestige base)
  const raw = [["time", "⏳", "Time studied", hours, [1, 5, 15, 40, 100], "h", "Time"], ["focus", "⏱️", "Focus sessions", V.focus.length, [1, 10, 30, 75, 150], "", "Time"],
    ["streak", "🔥", "Best study streak", best, [3, 7, 14, 30, 60], " days", "Time"], ["days", "📆", "Days studied", dayset.size, [5, 20, 50, 100, 200], " days", "Time"],
    ["mastery", "👑", "Chapters at gold or better", CH.filter(c => c.met >= 3).length, [1, 5, 10, 20, 31], "", "Chapters"],
    ["qbank", "❓", "Question Bank answers", cnt("qbank"), [25, 75, 150, 250, 400], "", "Skills"], ["drills", "🎯", "Mechanism steps drilled", Math.max(cnt("drills"), vals(V["drill-results"]).reduce((s, r) => s + (r.n || 0), 0)), [25, 100, 300, 600, 1000], "", "Skills"],
    ["errors", "🔍", "Arrow errors judged right", okc("errors"), [10, 50, 150, 400, 800], "", "Skills"], ["stereo", "🪞", "Stereo answers right", okc("stereo"), [10, 50, 150, 300, 600], "", "Skills"],
    ["spectro", "📈", "Spectroscopy unknowns tried", Object.keys(V["spectro-results"]).length, [3, 10, 25, 50, 73], "", "Skills"], ["tests", "🧫", "Chemical tests solved", vals(V["tests-results"]).filter(r => r.ok).length, [3, 10, 25, 40, 49], "", "Skills"],
    ["glossary", "🔤", "Glossary terms known", vals(V["glossary-results"]).filter(r => r.last_s === 1).length, [25, 100, 300, 600, 1000], "", "Skills"],
    ["predict", "🔮", "Products predicted", okc("predict"), [5, 25, 75, 150, 300], "", "Skills"], ["synth", "🧩", "Synthesis routes solved", okc("synth"), [5, 20, 50, 100, 200], "", "Skills"],
    ["cards", "🃏", "Flashcards learned", learned, [50, 250, 750, 1500, 3000], "", "Skills"], ["recall", "🧠", "Recall checks answered", recallN, [10, 50, 150, 300, 600], "", "Skills"],
    ["srs", "🔁", "Spaced reviews done", cnt("srs"), [25, 100, 300, 700, 1500], "", "Skills"], ["drawmech", "✍️", "Mechanism steps drawn", cnt("drawmech"), [10, 50, 150, 400, 800], "", "Skills"],
    ["mocks", "⏱️", "Mock exams sat", cnt("mock"), [1, 3, 8, 15, 30], "", "Exams"], ["papers", "📝", "Papers sat", paperEntries.length, [1, 3, 8, 15, 25], "", "Exams"], ["paperbest", "🏆", "Best paper score", papersBest, [40, 55, 70, 80, 90], "%", "Exams"],
    ["daily", "🌟", "Daily 10s completed", dailyDone.length, [1, 7, 20, 50, 100], "", "Exams"], ["perfect", "💯", "Perfect Daily 10s", perfect, [1, 3, 10, 25, 50], "", "Exams"],
    ["spec", "✅", "Spec points rated green", specGreen, [10, 40, 80, 120, specAll], "", "Exams"], ["teach", "🗣️", "Teach-backs written", Object.keys(V.teachback).length, [1, 5, 10, 20, 31], "", "Exams"],
    ["quests", "🗺️", "Quest weeks completed", questWeeks, [1, 4, 10, 20, 40], "", "Quests"], ["seasons", "🎄", "Seasonal challenges won", seasonsWon, [1, 3, 6, 9, 12], "", "Quests"]];
  const B = raw.map(([key, icon, name, v0, th, unit, group]) => { const pr = PR[key] || { n: 0, base: 0 }; const v = Math.max(0, v0 - pr.base); const tier = th.filter(x => v >= x).length;
    return { key, icon, name, v, total: v0, th, unit, group, tier, next: th[tier], stars: pr.n, canPrestige: GM_PRESTIGE.has(key) && tier === 5 }; });
  for (const c of CH) B.push({ key: "ch" + c.n, icon: String(c.n), name: c.title, v: c.met, th: [1, 2, 3, 4, 5], unit: "/5", group: "Chapters", tier: c.met, next: c.met < 5 ? c.met + 1 : null, chapter: c, stars: 0 });
  // achievements
  const hrs = [...act, ...V.focus].map(a => new Date(a.t).getHours()), byDayF = {}; for (const f of V.focus) byDayF[gmYMD(f.t)] = (byDayF[gmYMD(f.t)] || 0) + f.min;
  const sorted = [...dayset].sort(), gaps = sorted.slice(1).map((d, i) => (new Date(d) - new Date(sorted[i])) / 864e5);
  const toolsWeek = new Set(act.filter(a => a.t > Date.now() - 7 * 864e5).map(a => a.k)).size;
  const wkends = [...dayset].some(d => { const x = new Date(d + "T12:00:00"); return x.getDay() === 6 && dayset.has(gmYMD(x.getTime() + 864e5)); });
  const A = [["early", "🌅", "Early bird", "Study before 7 am", hrs.some(h => h < 7 && h >= 4)], ["owl", "🦉", "Night owl", "Study after 11 pm", hrs.some(h => h >= 23 || h < 2)],
    ["weekend", "🏖️", "Weekend warrior", "Study on a Saturday and the Sunday after", wkends], ["comeback", "🔁", "Comeback", "Return after 7+ days off", gaps.some(g => g >= 7)],
    ["marathon", "🏃", "Marathon", "3 hours of focus in one day", Object.values(byDayF).some(m => m >= 180)], ["allround", "🎨", "All-rounder", "Use 8 different trainers in one week", toolsWeek >= 8],
    ["first", "📝", "First paper", "Sit your first timed paper", paperEntries.length > 0], ["ace", "🎯", "Ace", "Score 90%+ on a paper", papersBest >= 90],
    ["synoptic", "🧬", "Synoptic", "Score a synoptic paper", paperEntries.some(x => /Synoptic/.test(x.p))], ["perfect1", "💎", "Flawless", "A perfect Daily 10", perfect > 0],
    ["specall", "📋", "Spec surveyor", "Rate every spec point", Object.keys(V["spec-ratings"]).length >= specAll], ["allch", "🌍", "Full circle", "Every chapter at bronze or better", CH.every(c => c.met >= 1)],
    ["questwk", "🗺️", "Questing", "Complete all three weekly quests", questWeeks > 0], ["sprint", "🏁", "Sprinter", "Hit 20 days of an exam sprint", !!(sprint && sprint.hit >= 20)]]
    .map(([k, i, n, d, ok]) => ({ k, icon: i, name: n, desc: d, ok }));
  // XP
  let xp = 0; const xpDay = {};
  const addXP = (t, v) => { xp += v; const k = gmYMD(t); xpDay[k] = (xpDay[k] || 0) + v; };
  for (const a of act) { if (a.k === "focus") continue; if (a.k === "paper") addXP(a.t, 100 + Math.round(100 * (a.s || 0))); else if (a.k === "mock") addXP(a.t, 50 + Math.round(50 * (a.s || 0))); else addXP(a.t, a.s == null ? 5 : a.s >= 1 ? 10 : a.s > 0 ? 6 : 3); }
  for (const f of V.focus) addXP(f.t, 2 * f.min);
  for (const [k, d] of dailyDone) addXP(new Date(k + "T18:00:00").getTime(), d.score === d.n ? 100 : 50);
  for (const r of vals(V["spec-ratings"])) addXP(r.t || Date.now(), 5);
  xp += questsDone * 60 + questWeeks * 200 + seasonsWon * 500;
  xp += B.reduce((s, b) => s + 25 * b.tier + 250 * (b.stars || 0), 0) + A.filter(a => a.ok).length * 100;
  // personal bests
  const perDay = {}; for (const a of answers) { const k = gmYMD(a.t); perDay[k] = (perDay[k] || 0) + 1; }
  const fastest = dailyDone.map(([k, d]) => d.t0 && d.t1 ? [k, (d.t1 - d.t0) / 1000] : null).filter(Boolean).sort((a, b) => a[1] - b[1])[0];
  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
  const pbs = [["🏆", "Best paper score", papersBest ? `${Math.round(papersBest)}%` : "–", ""], ["🔥", "Longest streak", best ? `${best} days` : "–", cur ? `current: ${cur}` : ""],
    ["⚡", "Most XP in a day", top(xpDay) ? `${top(xpDay)[1]} XP` : "–", top(xpDay) ? top(xpDay)[0] : ""], ["⏱️", "Longest focus day", top(byDayF) ? `${Math.round(top(byDayF)[1])} min` : "–", top(byDayF) ? top(byDayF)[0] : ""],
    ["✍️", "Most answers in a day", top(perDay) ? `${top(perDay)[1]}` : "–", top(perDay) ? top(perDay)[0] : ""], ["🌟", "Fastest Daily 10", fastest ? `${Math.floor(fastest[1] / 60)}:${String(Math.round(fastest[1] % 60)).padStart(2, "0")}` : "–", fastest ? fastest[0] : ""],
    ["💯", "Perfect Daily 10s", String(perfect), ""], ["🗺️", "Quest weeks", String(questWeeks), `${questsDone} quests done`]];
  // unlock history + notices
  const fresh = [];
  for (const b of B) if (b.tier > ((H[b.key] || {}).tier || 0) || (b.stars || 0) > ((H[b.key] || {}).stars || 0)) { H[b.key] = { tier: b.tier, stars: b.stars || 0, t: Date.now() }; if (b.tier) fresh.push(b.name); }
  for (const a of A) if (a.ok && !H["a-" + a.k]) { H["a-" + a.k] = { tier: 1, t: Date.now() }; fresh.push(a.name); }
  if (season.done && !(H.__seasons || []).includes(season.id)) { H.__seasons = [...(H.__seasons || []), season.id]; fresh.push(season.name); }
  if (fresh.length) { await ad.write("_Data/badges.json", JSON.stringify(H)); if (!window.__gmToasted) { window.__gmToasted = 1; try { new Notice(`🏅 New: ${fresh.slice(0, 3).join(", ")}${fresh.length > 3 ? " …" : ""}`); } catch (e) {} } }
  const lv = gmLevel(xp);
  const trophies = B.filter(b => b.tier).sort((a, c) => (c.tier + 5 * (c.stars || 0)) - (a.tier + 5 * (a.stars || 0)) || (a.chapter ? 1 : 0) - (c.chapter ? 1 : 0)).slice(0, 5);
  return { xp, lv, B, A, CH, H, quests, questWeeks, questsDone, season, sprint, toExam, pbs, trophies, cur, hours };
}

async function gmPrestige(key) {
  const ad = app.vault.adapter; let H = {}; try { if (await ad.exists("_Data/badges.json")) H = JSON.parse(await ad.read("_Data/badges.json")); } catch (e) {}
  const G = await gmCompute(), b = G.B.find(x => x.key === key); if (!b || !b.canPrestige) return false;
  H.__prestige = H.__prestige || {}; const p = H.__prestige[key] || { n: 0, base: 0 }; H.__prestige[key] = { n: p.n + 1, base: b.total, t: Date.now() };
  await ad.write("_Data/badges.json", JSON.stringify(H)); return true;
}

const gmMedal = (b, big) => { const t = b.tier ? GM_TIERS[b.tier - 1] : null; const lo = b.th[b.tier - 1] || 0, pct = b.next == null ? 100 : Math.min(100, 100 * (b.v - lo) / (b.next - lo));
  return `<div class="gm-b ${t || b.stars ? "" : "is-locked"} ${big ? "is-big" : ""}" data-key="${b.key}"><div class="gm-m" style="${t ? `--a:${t[1]};--b:${t[2]}` : ""}"><span>${b.icon}</span>${b.tier === 5 ? '<i class="gm-sp">✦</i>' : ""}</div>
    <div class="gm-bt"><div class="gm-bn"><b>${gmEsc(b.name)}</b>${b.stars ? `<em class="gm-stars">${"★".repeat(Math.min(b.stars, 5))}${b.stars > 5 ? "×" + b.stars : ""}</em>` : ""}</div><span>${t ? t[0] : b.stars ? "Prestiged, climbing again" : "Locked"} · ${b.unit === "h" ? b.v.toFixed(1) : Math.round(b.v)}${b.unit}${b.next != null ? ` · next ${b.next}${b.unit}` : " · max"}</span>
    <div class="gm-pb"><i style="width:${pct}%;background:${GM_TIERS[Math.min(b.tier, 4)][1]}"></i></div>${b.canPrestige ? `<button class="gm-pr" data-p="${b.key}">✦ Prestige: reset for a star</button>` : ""}</div></div>`; };

window.ocGame = { compute: gmCompute, prestige: gmPrestige, medal: gmMedal, tiers: GM_TIERS, esc: gmEsc };

if (typeof dv !== "undefined") {
  const o = input || {};
  if (!o.silent) {
    const root = dv.container.createDiv({ cls: "gm" });
    const G = await gmCompute();
    const lvl = `<div class="gm-lv"><div class="gm-lvn"><b>${G.lv.L}</b><span>level</span></div><div class="gm-lvt"><div><b>${G.lv.title}</b><span>${G.xp.toLocaleString()} XP · ${(G.lv.hi - G.xp).toLocaleString()} to level ${G.lv.L + 1}</span></div><div class="gm-xpb"><i style="width:${Math.round(100 * G.lv.pct)}%"></i></div></div></div>`;
    const GM_QL = {qb30:"Question Bank",dy5:"Daily 10",dr40:"Mechanism Drills",fo180:"Focus Timer",pa1:"Exam Prep",sx25:"Stereo Trainer",sy10:"Synthesis Puzzles",pp15:"Predict the Product",gl20:"Glossary Quiz",er20:"Arrow Error Spotter",d5:"Study Plan",sp20:"Spec Checklist",ct8:"Chemical Tests",rc15:"Chapters",sr30:"Spaced Review",dm15:"Draw the Mechanism",mk1:"Mock Exams"}; const qrow = q => `<div class="gm-q ${q.done ? "is-done" : ""}" role="link" tabindex="0" title="Open ${gmEsc(GM_QL[q.id] || "Trainers")}" data-l="${gmEsc(GM_QL[q.id] || "Trainers")}"><span class="gm-qi">${q.done ? "✓" : q.icon}</span><div><b>${gmEsc(q.text)}</b><div class="gm-pb"><i style="width:${100 * q.v / q.goal}%"></i></div></div><em>${Math.round(q.v)}/${q.goal}</em></div>`;
    const daysLeft = 7 - ((new Date().getDay() + 6) % 7);
    if (o.strip) {
      root.innerHTML = `<div class="gm-strip">${lvl}<div class="gm-sq">${G.quests.map(q => `<span class="gm-chip ${q.done ? "is-done" : ""}" title="${gmEsc(q.text)}" role="link" data-l="${gmEsc({qb30:"Question Bank",dy5:"Daily 10",dr40:"Mechanism Drills",fo180:"Focus Timer",pa1:"Exam Prep",sx25:"Stereo Trainer",sy10:"Synthesis Puzzles",pp15:"Predict the Product",gl20:"Glossary Quiz",er20:"Arrow Error Spotter",d5:"Study Plan",sp20:"Spec Checklist",ct8:"Chemical Tests",rc15:"Chapters",sr30:"Spaced Review",dm15:"Draw the Mechanism",mk1:"Mock Exams"}[q.id] || "Trainers")}">${q.done ? "✓" : q.icon} ${Math.round(q.v)}/${q.goal}</span>`).join("")}<a class="gm-link" data-l="Quests and Records">quests ›</a></div></div>`;
    } else if (o.panel === "overview") {
      root.innerHTML = `<div class="gm-grid2"><div class="gm-card">${lvl}<div class="gm-k">Trophy shelf</div><div class="gm-shelf">${G.trophies.length ? G.trophies.map(b => { const t = GM_TIERS[b.tier - 1]; return `<div class="gm-tr" title="${gmEsc(b.name)} · ${t[0]}"><div class="gm-m" style="--a:${t[1]};--b:${t[2]}"><span>${b.icon}</span></div><small>${gmEsc(b.name)}</small></div>`; }).join("") : '<span class="gm-muted">Earn your first badge to fill the shelf.</span>'}</div></div>
        <div class="gm-card"><div class="gm-k">This week's quests · ${daysLeft} day${daysLeft === 1 ? "" : "s"} left</div>${G.quests.map(qrow).join("")}<a class="gm-link" data-l="Quests and Records">all quests and records ›</a></div></div>`;
    } else if (o.panel === "quests") {
      const s = G.season, sp = G.sprint;
      root.innerHTML = `<div class="gm-card">${lvl}</div>
        <div class="gm-grid2"><div class="gm-card"><div class="gm-k">This week's quests · ${daysLeft} day${daysLeft === 1 ? "" : "s"} left</div>${G.quests.map(qrow).join("")}<div class="gm-muted">New quests every Monday. Finish all three for +200 XP and progress on the Quest badge (${G.questWeeks} full week${G.questWeeks === 1 ? "" : "s"} so far).</div></div>
        <div class="gm-card gm-season"><div class="gm-k">Seasonal challenge</div><div class="gm-sh"><span>${s.icon}</span><div><b>${gmEsc(s.name)}</b><div class="gm-muted">${gmEsc(s.text)} Ends ${s.ends}.</div></div></div><div class="gm-pb is-big"><i style="width:${Math.min(100, 100 * s.v / s.goal)}%"></i></div><div class="gm-muted">${s.v}/${s.goal}${s.done ? " · ✓ won (+500 XP)" : ""}</div>
          <div class="gm-k" style="margin-top:10px">Exam sprint</div>${sp ? `<div class="gm-muted">${sp.toExam} day${sp.toExam === 1 ? "" : "s"} to your exam. Each day: finish the Daily 10 and focus for 45 minutes. Hit 20 days to earn Sprinter.</div><div class="gm-sprint">${sp.days.map(d => `<i class="${d.ok ? "is-ok" : ""}" title="${d.k}"></i>`).join("")}</div><div class="gm-muted">${sp.hit}/20 days hit</div>`
            : `<div class="gm-muted">${G.toExam == null ? "Set your exam date in [[Study Plan]] and the sprint unlocks 4 weeks before it." : G.toExam > 28 ? `Unlocks 4 weeks before your exam (in ${G.toExam - 28} days).` : "Your exam date has passed. Set a new one in Study Plan."}</div><a class="gm-link" data-l="Study Plan">open Study Plan ›</a>`}</div></div>
        <div class="gm-card"><div class="gm-k">Personal bests</div><div class="gm-pbs">${G.pbs.map(([i, n, v, sub]) => `<div class="gm-pbx"><span>${i}</span><b>${gmEsc(v)}</b><em>${gmEsc(n)}</em>${sub ? `<small>${gmEsc(sub)}</small>` : ""}</div>`).join("")}</div></div>`;
    }
    root.querySelectorAll("[data-l]").forEach(a => a.onclick = () => app.workspace.openLinkText(a.dataset.l, "", false));
  }
}
