// Progress system.  await dv.view("_Scripts/progress", {panel: "overview"|"modules"|"numbers"|"badges"|"quests"|"heatmap"|"week"|"trainers"|"weak"|"strip"})
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const S = await PX.stats(); const mods = await PX.mods(); const A = S.A; const T = S.T;
  const DAY = 864e5; const now = Date.now();
  const wkStart = (t = now) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
  const W0 = wkStart(), W1 = W0 - 7 * DAY;
  const thisW = A.filter(e => e.t >= W0), lastW = A.filter(e => e.t >= W1 && e.t < W0);
  const todos = await PX.rj("_Data/todo.json", []);
  const Mi = await PX.rj("_Data/mistakes.json", {});
  const SPEC = await PX.rj("_Data/spec.json", []), RAG = await PX.rj("_Data/specrag.json", {});
  const specG = SPEC.filter(x => RAG[x.id] === "g").length, specR = SPEC.filter(x => RAG[x.id] === "r").length;
  const root = dv.container.createDiv({ cls: "px-prog px-p-" + (o.panel || "overview") });
  const fixedCount = A.filter(e => e.k === "redo" && e.s >= 1).length;
  const dailyN = Object.keys(T).filter(k => k.startsWith("daily:")).length;
  const speedBest = Math.max(0, ...Object.keys(T).filter(k => k.startsWith("best:speed")).map(k => Number(T[k]) || 0));
  const bestMod = Math.max(0, ...Object.values(S.mods).filter(s => s.lec).map(s => s.pct));
  const BADGES = [
    ["Definitions learnt", "🔤", S.tot.defsL, [10, 50, 150, 300, 600]], ["Equations learnt", "🧮", S.tot.eqnsL, [5, 25, 75, 150, 300]], ["Derivations mastered", "🧩", S.tot.dersL, [1, 5, 15, 30, 60]],
    ["Questions right", "❓", S.correct, [10, 50, 150, 400, 1000]], ["Study streak", "🔥", S.streak, [3, 7, 14, 30, 60]], ["Lectures read", "📖", S.tot.lecR, [3, 10, 20, 30, 40]],
    ["Sheets done", "📝", S.tot.sheetsD, [1, 5, 10, 20, 30]], ["Past papers sat", "🏛️", S.tot.papersD, [1, 3, 6, 12, 20]], ["Focus hours", "⏱️", Math.floor(S.focusMin / 60), [1, 5, 20, 50, 100]],
    ["Daily 10s", "🌟", dailyN, [1, 7, 20, 50, 100]], ["Speed round best", "⚡", speedBest, [10, 15, 20, 25, 30]], ["To-dos ticked", "✅", todos.filter(t => t.done).length, [5, 25, 100, 250, 500]],
    ["Mistakes fixed", "🔁", fixedCount, [5, 25, 75, 150, 300]], ["Total XP", "💎", S.xp, [500, 2000, 6000, 15000, 40000]], ["Best module complete %", "🏆", bestMod, [25, 50, 75, 90, 100]]
  ];
  const TIER = ["Bronze", "Silver", "Gold", "Platinum", "Diamond"], TCOL = ["#cd7f32", "#c0c7d1", "#f5c542", "#7dd3fc", "#c4b5fd"];
  const tierOf = (v, th) => th.filter(x => v >= x).length;
  // weekly quests: 3 per week chosen from the pool, the same all week
  const wid = Math.floor(W0 / DAY);
  const QPOOL = [
    ["Answer 60 questions in any trainer", 60, thisW.filter(e => e.s != null).length], ["Get 40 answers fully right", 40, thisW.filter(e => e.s >= 1).length],
    ["Study on 5 different days", 5, new Set(thisW.map(e => PX.dayKey(e.t))).size], ["Finish 3 Daily 10s", 3, Object.keys(T).filter(k => k.startsWith("daily:") && new Date(k.slice(6) + "T12:00").getTime() >= W0).length],
    ["Tick off 2 sheet redos", 2, thisW.filter(e => e.k === "sheet").length], ["Read 3 lectures' notes", 3, thisW.filter(e => e.k === "read").length],
    ["Fix 10 mistakes", 10, thisW.filter(e => e.k === "redo" && e.s >= 1).length], ["Do 2 hours of focus sessions", 120, thisW.filter(e => e.k === "focus").reduce((a, e) => a + (e.min || 0), 0)],
    ["Tick off 10 to-dos", 10, thisW.filter(e => e.k === "todo").length], ["Run 3 speed rounds", 3, thisW.filter(e => e.k === "speed").length > 0 ? Math.ceil(thisW.filter(e => e.k === "speed").length / 8) : 0],
    ["Answer 25 definition questions", 25, thisW.filter(e => ["deftest", "defrecall", "gap"].includes(e.k)).length], ["Do 15 Question Bank questions", 15, thisW.filter(e => e.k === "qbank" || e.k === "why").length],
    ["Build 5 derivations", 5, thisW.filter(e => e.k === "derivs").length], ["Sit one past paper", 1, thisW.filter(e => e.k === "paper").length]
  ];
  const rnd = n => { let x = Math.sin(wid * 9301 + n * 49297) * 233280; return x - Math.floor(x); };
  const qi = []; for (let n = 0; qi.length < 3 && n < 50; n++) { const i = Math.floor(rnd(n) * QPOOL.length); if (!qi.includes(i)) qi.push(i); }
  const quests = qi.map(i => QPOOL[i]);
  const questsDone = quests.filter(q => q[2] >= q[1]).length;
  // bank quest XP once
  for (const [i, q] of qi.entries()) { const k = `quest:${wid}:${qi[i]}`; if (QPOOL[qi[i]][2] >= QPOOL[qi[i]][1] && !T[k]) { await PX.tick(k); await PX.log({ k: "quest", s: null, xp: 100 }); T[k] = 1; } }
  const lvl = S.level;
  const render = P => {
  let h = "";
  if (P === "strip") {
    h = `<div class="px-strip"><span class="px-lv"><b>${lvl.L}</b></span><span><b>${esc(lvl.title)}</b> · ${S.xp} XP</span>${PX.bar(lvl.into, lvl.need)}<span>🔥 ${S.streak} day streak</span><span>⭐ ${S.todayXP} XP today</span><span>🗺️ ${questsDone}/3 quests</span></div>`;
  }
  if (P === "overview") {
    h = `<div class="px-ov"><div class="px-lvcard"><div class="px-lvbig"><b>${lvl.L}</b><span>LEVEL</span></div><div class="px-lvtxt"><div class="px-lvt">${esc(lvl.title)}</div><div class="ot-muted">${S.xp} XP · ${lvl.next} XP to level ${lvl.L + 1}</div>${PX.bar(lvl.into, lvl.need)}</div></div>
      <div class="px-ov-n"><div class="ot-stat"><b>🔥 ${S.streak}</b><span>day streak</span></div><div class="ot-stat"><b>${S.todayXP}</b><span>XP today</span></div><div class="ot-stat"><b>${S.todayN}</b><span>answers today</span></div><div class="ot-stat"><b>${S.answered ? Math.round(100 * S.correct / S.answered) : 0}%</b><span>all-time accuracy</span></div><div class="ot-stat"><b>${questsDone}/3</b><span>weekly quests</span></div><div class="ot-stat"><b>${Math.round(S.focusMin / 6) / 10} h</b><span>focus time</span></div></div></div>`;
  }
  if (P === "modules") {
    h = `<div class="px-modgrid">${mods.map(M => { const s = S.mods[M.id]; return `<a class="px-modcard ${s.lec ? "" : "is-wait"}" data-l="${esc(M.hub)}" style="--px-acc:${M.color}"><div class="px-mc-h">${PX.ring(s.pct, 84, M.color)}<div><div class="px-eyebrow">${esc(M.termName)}</div><b>${M.emoji} ${esc(M.name)}</b><div class="ot-muted">${s.lec ? `${s.lecR}/${s.lec} ${M.lword.toLowerCase()}s read` : "waiting for material"}</div></div></div>${s.lec ? `<div class="px-mc-rows">${[["Definitions", s.defsL, s.defs], ["Equations", s.eqnsL, s.eqns], ["Derivations", s.dersL, s.ders], ["Questions", s.qsD, s.qs], ["Flashcards", s.cardsL, s.cards], ["Sheets", s.sheetsD, s.sheets], ["Papers", s.papersD, s.papers]].filter(r => r[2]).map(([t, a, b]) => `<div class="px-mc-r"><span>${t}</span>${PX.bar(a, b)}<small>${a}/${b}</small></div>`).join("")}</div>` : ""}</a>`; }).join("")}</div>`;
  }
  if (P === "numbers") {
    const t = S.tot; const row = (k, a, b) => `<tr><td>${k}</td><td><b>${a}</b>${b != null ? ` / ${b}` : ""}</td><td>${b ? PX.bar(a, b) + ` ${PX.pct(a, b)}%` : ""}</td></tr>`;
    h = `<table class="px-numtab"><tbody>${row("Lectures / weeks read", t.lecR, t.lec)}${row("Definitions learnt", t.defsL, t.defs)}${row("Equations learnt", t.eqnsL, t.eqns)}${row("Derivations mastered", t.dersL, t.ders)}${row("Question bank questions tried", t.qsD, t.qs)}${row("…answered fully right (latest go)", t.qsF, t.qs)}${row("True/false statements learnt", t.tfL, t.tf)}${row("Flashcards learnt", t.cardsL, t.cards)}${row("Sheets done (first go)", t.sheetsD, t.sheets)}${row("Past papers sat", t.papersD, t.papers)}${row("Answers given (all trainers)", S.answered)}${row("Answers fully right", S.correct, S.answered)}${row("Mistakes waiting", Object.keys(Mi).length)}${row("Mistakes fixed", fixedCount)}${row("Daily 10s finished", dailyN)}${row("Speed round best", speedBest)}${row("Study days", S.days.size)}${row("Current streak", S.streak)}${row("Focus minutes", S.focusMin)}${row("To-dos done", todos.filter(x => x.done).length, todos.length)}${row("Total XP", S.xp)}${row("Badges earned (tiers)", BADGES.reduce((a, b) => a + tierOf(b[2], b[3]), 0), BADGES.length * 5)}</tbody></table>`;
  }
  if (P === "badges") {
    h = `<div class="px-badges">${BADGES.map(([n, ic, v, th]) => { const t = tierOf(v, th); const nx = th[t]; return `<div class="px-badge ${t ? "is-on" : ""}" style="--c:${t ? TCOL[t - 1] : "#444"}"><div class="px-bi">${ic}</div><b>${esc(n)}</b><span>${t ? TIER[t - 1] : "Locked"}</span><small>${v}${nx != null ? ` / ${nx} for ${TIER[t]}` : " · maxed"}</small>${nx != null ? PX.bar(v - (th[t - 1] || 0), nx - (th[t - 1] || 0), TCOL[t] ) : ""}</div>`; }).join("")}</div>`;
  }
  if (P === "quests") {
    h = `<div class="px-quests"><div class="px-k">This week's quests · +100 XP each · new ones every Monday</div>${quests.map(([t, n, v]) => `<div class="px-quest ${v >= n ? "is-done" : ""}"><span>${v >= n ? "✓" : "○"} ${esc(t)}</span>${PX.bar(Math.min(v, n), n)}<small>${Math.min(v, n)}/${n}</small></div>`).join("")}</div>`;
  }
  if (P === "heatmap") {
    const counts = {}; for (const e of A) { const k = PX.dayKey(e.t); counts[k] = (counts[k] || 0) + (e.xp || 1); }
    const start = wkStart(now - 25 * 7 * DAY); let cells = "";
    for (let w = 0; w < 26; w++) { cells += `<div class="px-hm-col">`; for (let d = 0; d < 7; d++) { const t = start + (w * 7 + d) * DAY; const k = PX.dayKey(t); const c = counts[k] || 0; const lv = t > now ? -1 : c === 0 ? 0 : c < 40 ? 1 : c < 120 ? 2 : c < 300 ? 3 : 4; cells += `<i class="lv${lv}" title="${k}: ${c} XP"></i>`; } cells += `</div>`; }
    h = `<div class="px-hm"><div class="px-k">Last 26 weeks · darker = more XP that day</div><div class="px-hm-grid">${cells}</div></div>`;
  }
  if (P === "week" || P === "trainers") {
    const by = (arr, k) => { const x = arr.filter(e => e.k === k && e.s != null); return [x.length, x.length ? Math.round(100 * x.reduce((a, e) => a + e.s, 0) / x.length) : null]; };
    const list = P === "week" ? thisW : A; const prev = lastW;
    h = `<div class="px-wk">${PX.TRAINERS.map(([id, name, ic]) => { const [n, acc] = by(list, id); const [n2, acc2] = by(prev, id); return `<div class="px-wkc ${n ? "" : "is-zero"}"><span class="px-emoji">${ic}</span><div><span>${esc(name)}</span><b>${n}</b>${acc != null ? ` <em>${acc}%</em>` : ""}${P === "week" && (n || n2) ? ` <small class="${n >= n2 ? "up" : "down"}">${n >= n2 ? "▲" : "▼"} ${Math.abs(n - n2)} vs last week</small>` : ""}</div></div>`; }).join("")}</div>`;
    if (P === "week") { const days = [...Array(7)].map((_, i) => { const t = W0 + i * DAY; const k = PX.dayKey(t); const x = thisW.filter(e => PX.dayKey(e.t) === k).reduce((a, e) => a + (e.xp || 0), 0); return `<div class="px-day ${x ? "is-on" : ""} ${k === PX.today() ? "is-today" : ""}"><span>${"MTWTFSS"[i]}</span><b>${x}</b></div>`; }).join(""); h = `<div class="px-days">${days}<div class="ot-stat"><b>${thisW.reduce((a, e) => a + (e.xp || 0), 0)}</b><span>XP this week (last week ${lastW.reduce((a, e) => a + (e.xp || 0), 0)})</span></div></div>` + h; }
  }
  if (P === "weak") {
    const L = []; for (const M of mods) for (const l of M.lectures) { const x = A.filter(e => e.m === M.id && e.l == l.n && e.s != null); if (x.length >= 3) L.push([M, l, Math.round(100 * x.reduce((a, e) => a + e.s, 0) / x.length), x.length]); }
    L.sort((a, b) => a[2] - b[2]);
    h = L.length ? `<div class="px-weak">${L.slice(0, 12).map(([M, l, p, n]) => `<a class="px-weakr" data-l="${esc(l.page)}" style="--px-acc:${M.color}"><span class="px-mchip" style="--c:${M.color}">${esc(M.id)}</span><span>${M.lp}${String(l.n).padStart(2, "0")} ${esc(l.title)}</span>${PX.bar(p, 100, p < 50 ? "#f87171" : p < 75 ? "#f5c542" : "#34d399")}<b>${p}%</b><small>${n} answers</small></a>`).join("")}</div>` : `<p class="ot-muted">Answer at least 3 questions in a lecture and it shows up here, weakest first.</p>`;
  }
  if (P === "modmini") {
    h = `<div class="px-mm">${mods.map(M => { const s = S.mods[M.id]; return `<a class="px-mmc ${s.lec ? "" : "is-wait"}" data-l="${esc(M.hub)}" style="--px-acc:${M.color}">${PX.ring(s.pct, 54, M.color)}<span class="px-mmt"><small>${esc(M.termName)}</small><b>${M.emoji} ${esc(M.short)}</b><em>${s.lec ? `${s.lecR}/${s.lec} ${M.lword.toLowerCase()}s · ${s.defsL}/${s.defs} defs` : "waiting for material"}</em></span></a>`; }).join("")}</div>`;
  }
  if (P === "modlist") {
    h = `<div class="px-ml">${mods.map(M => { const s = S.mods[M.id]; const rows = [["Lectures read", s.lecR, s.lec], ["Definitions", s.defsL, s.defs], ["Equations", s.eqnsL, s.eqns], ["Derivations", s.dersL, s.ders], ["Questions tried", s.qsD, s.qs], ["True/false", s.tfL, s.tf], ["Flashcards", s.cardsL, s.cards], ["Sheets", s.sheetsD, s.sheets], ["Papers", s.papersD, s.papers]].filter(r => r[2]);
      return `<details class="px-mlr ${s.lec ? "" : "is-wait"}" style="--px-acc:${M.color}"><summary><span class="px-mle">${M.emoji}</span><span class="px-mln"><b>${esc(M.name)}</b><em>${s.lec ? `${s.lecR}/${s.lec} ${M.lword.toLowerCase()}s read` : "waiting for material"}</em></span>${PX.bar(s.pct, 100, M.color)}<b class="px-mlp">${s.pct}%</b></summary>${rows.length ? `<div class="px-mlb">${rows.map(([n, a, b]) => `<div class="px-mlx"><span>${n}</span>${PX.bar(a, b, M.color)}<small>${a}/${b}</small></div>`).join("")}<a class="px-tall" data-l="${esc(M.hub)}">Open ${esc(M.short)} ›</a></div>` : ""}</details>`; }).join("")}</div>`;
  }
  if (P === "xp") {
    h = `<div class="px-xpt">${[["Right answer", 10], ["Half right", 5], ["Wrong answer (you still tried)", 2], ["Notes read", 20], ["Sheet redo ticked", 40], ["Past paper go", 100], ["Daily 10 finished", "50 + 5 per right"], ["To-do ticked", 15], ["Focus minute", 2], ["Weekly quest", 100]].map(([a, x]) => `<div><span>${a}</span><b>${x}</b></div>`).join("")}</div><p class="ot-muted px-note">Levels go from Photon to Universe. Everything is worked out from your saved progress, so a rebuild never loses it.</p>`;
  }
  if (P === "alltime") h = allTime();
  if (P === "report") h = report();
  return h; };
  // ---------- shared numbers for All Numbers and This Week
  const pcS = v => v == null ? "–" : Math.round(100 * v) + "%";
  const colA = v => v == null ? "var(--text-faint)" : v >= .75 ? "#2dd4bf" : v >= .5 ? "#f5c542" : "#fb7185";
  const scored = xs => { const y = xs.filter(e => e.s != null); return y.length ? y.reduce((a, e) => a + e.s, 0) / y.length : null; };
  const fmtD = t => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  const dayT = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const perDay = {}; for (const e of A) perDay[dayT(e.t)] = (perDay[dayT(e.t)] || 0) + 1;
  const dayList = Object.keys(perDay).map(Number).sort((a, b) => a - b);
  let longest = 0, run = 0; dayList.forEach((d, i) => { run = i && Math.round((d - dayList[i - 1]) / DAY) === 1 ? run + 1 : 1; longest = Math.max(longest, run); });
  const tierOfB = b => b[3].filter(x => b[2] >= x).length;
  const allTime = () => {
    const t = S.tot, acc = scored(A), badgesOn = BADGES.filter(b => tierOfB(b) > 0).length;
    let h = `<div class="at-hero"><div class="at-lv"><b>${lvl.L}</b><span>level</span></div><div class="at-ht"><div class="at-title">${esc(lvl.title)}</div><div class="at-sub">${S.xp.toLocaleString()} XP${dayList.length ? ` · studying since ${fmtD(dayList[0])}` : " · nothing logged yet"}</div></div>
      <div class="at-big">${[[dayList.length, "days studied"], [Math.round(S.focusMin / 6) / 10, "focus hours"], [A.length.toLocaleString(), "things done"], [pcS(acc), "accuracy"], [longest, `best streak${S.streak ? ` · now ${S.streak}` : ""}`]].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div></div>`;
    const ms = [["🔤", "Definitions learnt", t.defsL, t.defs], ["🧮", "Equations learnt", t.eqnsL, t.eqns], ["🧩", "Derivations mastered", t.dersL, t.ders], ["❓", "Questions tried", t.qsD, t.qs, `${t.qsF} fully right`], ["⚖️", "True/false learnt", t.tfL, t.tf], ["🃏", "Flashcards learnt", t.cardsL, t.cards], ["📖", "Lectures read", t.lecR, t.lec], ["📝", "Sheets done", t.sheetsD, t.sheets], ["🏛️", "Past papers sat", t.papersD, t.papers], ["🚦", "Spec topics green", specG, SPEC.length, `${specR} red`], ["🏅", "Badges earned", badgesOn, BADGES.length]];
    h += `<div class="at-ms">${ms.map(([i, n, a, b, x]) => `<div class="at-m"><span class="at-i">${i}</span><div><div class="at-mt">${n}</div><div class="at-mv"><b>${a.toLocaleString()}</b><small>of ${b.toLocaleString()}${x ? " · " + x : ""}</small></div><div class="at-bar"><i style="width:${PX.pct(a, b)}%"></i></div></div></div>`).join("")}</div>`;
    return h;
  };
  const atModules = () => {
    return `<div class="at-chs">${mods.map(M => { const s = S.mods[M.id]; const live = M.lectures.filter(l => l.status !== "waiting");
      const rows = live.map(l => { const x = A.filter(e => e.m === M.id && e.l == l.n && e.s != null), v = scored(x); return `<a class="at-ch ${x.length ? "" : "is-off"}" data-l="${esc(l.page)}"><span>${M.lp}${String(l.n).padStart(2, "0")}</span><em>${esc(l.title)}</em><div class="at-bar"><i style="width:${v == null ? 0 : Math.round(100 * v)}%;background:${colA(v)}"></i></div><b>${pcS(v)}</b><small>${x.length || ""}</small></a>`; }).join("");
      const mx = A.filter(e => e.m === M.id && e.s != null), mv = scored(mx), prac = live.filter(l => A.some(e => e.m === M.id && e.l == l.n && e.s != null)).length;
      return `<details class="at-mod" style="--px-acc:${M.color}"><summary><span class="at-mi">${M.emoji}</span><span class="at-mn"><b>${esc(M.name)}</b><em>${live.length ? `${prac}/${live.length} ${M.lword.toLowerCase()}s practised · ${mx.length} answers` : "waiting for material"}</em></span><b class="at-ma" style="color:${colA(mv)}">${pcS(mv)}</b></summary>${rows ? `<div class="at-mrows">${rows}</div>` : ""}</details>`; }).join("")}</div><p class="ot-muted px-note">Accuracy from every answer you've given in that ${"lecture"}. Tap a module to see each one; tap a row to open its notes.</p>`;
  };
  const atTrainers = () => `<div class="at-grid">${PX.TRAINERS.map(([id, name, ic]) => { const x = A.filter(e => e.k === id && e.s != null), v = scored(x); return `<div class="at-t ${x.length ? "" : "is-off"}"><span class="at-i">${ic}</span><div><div class="at-tt">${esc(name)}</div><div class="at-tn"><b>${x.length.toLocaleString()}</b>${v != null ? `<em style="color:${colA(v)}">${pcS(v)}</em>` : ""}</div></div></div>`; }).join("")}</div>
    <div class="at-grid at-extra">${[["🔁", "Mistakes fixed", fixedCount], ["⏳", "Mistakes waiting", Object.keys(Mi).length], ["🌟", "Daily 10s finished", dailyN], ["⚡", "Speed round best", speedBest], ["✅", "To-dos ticked", todos.filter(x => x.done).length], ["⏱️", "Focus minutes", S.focusMin]].map(([i, n, v]) => `<div class="at-t ${v ? "" : "is-off"}"><span class="at-i">${i}</span><div><div class="at-tt">${n}</div><div class="at-tn"><b>${v}</b></div></div></div>`).join("")}</div>`;
  const atCalendar = () => {
    const D0 = new Date(); D0.setHours(0, 0, 0, 0); const today = D0.getTime();
    const mon = {}; for (const e of A) { const d = new Date(e.t), k = `${d.getFullYear()}-${d.getMonth()}`; mon[k] = (mon[k] || 0) + 1; }
    const months = Array.from({ length: 12 }, (_, i) => { const d = new Date(D0.getFullYear(), D0.getMonth() - 11 + i, 1); return [`${d.getFullYear()}-${d.getMonth()}`, d.toLocaleDateString(undefined, { month: "short" })]; });
    const mmax = Math.max(1, ...months.map(([k]) => mon[k] || 0));
    const xpDay = {}; for (const e of A) xpDay[dayT(e.t)] = (xpDay[dayT(e.t)] || 0) + (e.xp || 0);
    const bestDay = Object.entries(perDay).sort((a, b) => b[1] - a[1])[0], bestXP = Object.entries(xpDay).sort((a, b) => b[1] - a[1])[0];
    const perfect = Object.entries(T).filter(([k, v]) => k.startsWith("daily:") && v && v.n && v.s >= v.n).length;
    const pbs = [["📅", "Busiest day", bestDay ? `${bestDay[1]} things` : "–", bestDay ? fmtD(Number(bestDay[0])) : ""], ["💎", "Best XP day", bestXP ? `${bestXP[1]} XP` : "–", bestXP ? fmtD(Number(bestXP[0])) : ""], ["🔥", "Longest streak", `${longest} days`, S.streak ? `now ${S.streak}` : ""], ["⚡", "Speed round best", speedBest || "–", ""], ["💯", "Perfect Daily 10s", perfect, ""], ["🗺️", "Quests this week", `${questsDone}/3`, ""]];
    const startW = today - (52 * 7 + ((D0.getDay() + 6) % 7)) * DAY, mx = Math.max(1, ...Object.values(perDay)), cells = Math.round((today - startW) / DAY) + 1;
    return `<div class="ot-panel at-p"><div class="px-k">Personal bests</div><div class="at-pbs">${pbs.map(([i, n, v, s]) => `<div class="at-pb"><span>${i}</span><div><small>${n}</small><b>${v}</b>${s ? `<em>${s}</em>` : ""}</div></div>`).join("")}</div></div>
      <div class="ot-panel at-p"><div class="px-k">Last 12 months</div><div class="at-months">${months.map(([k, l]) => `<div title="${mon[k] || 0}"><i style="height:${Math.round(100 * (mon[k] || 0) / mmax)}%"></i><span>${l[0]}</span></div>`).join("")}</div></div>
      <div class="ot-panel at-p"><div class="px-k">Every day this year</div><div class="at-cal">${Array.from({ length: cells }, (_, i) => { const d = startW + i * DAY, n = perDay[d] || 0; return `<i title="${new Date(d).toLocaleDateString()}: ${n}" style="background:${n ? `rgba(45,212,191,${0.25 + 0.75 * n / mx})` : "rgba(255,255,255,.06)"}"></i>`; }).join("")}</div></div>`;
  };
  const report = () => {
    const daysOn = new Set(thisW.map(e => PX.dayKey(e.t))).size, daysLast = new Set(lastW.map(e => PX.dayKey(e.t))).size;
    const wEnd = new Date(W0 + 6 * DAY), wS = new Date(W0), f = d => d.toLocaleDateString(undefined, { day: "numeric", month: "short" });
    const dayBox = [...Array(7)].map((_, i) => { const k = PX.dayKey(W0 + i * DAY); const n = thisW.filter(e => PX.dayKey(e.t) === k).length; return `<div class="rp-d ${n ? "is-on" : ""} ${k === PX.today() ? "is-today" : ""}"><span>${"MTWTFSS"[i]}</span><b>${n}</b></div>`; }).join("");
    const xpW = thisW.reduce((a, e) => a + (e.xp || 0), 0), xpL = lastW.reduce((a, e) => a + (e.xp || 0), 0), accW = scored(thisW);
    let h = `<div class="rp-top"><div class="rp-a"><div class="px-k">Week of ${f(wS)} – ${f(wEnd)}</div><div class="rp-big"><b>${daysOn}</b><span>/7 days active</span></div><div class="ot-muted">${daysLast} last week · streak ${S.streak} day${S.streak === 1 ? "" : "s"} 🔥</div></div><div class="rp-days">${dayBox}</div>
      <div class="rp-n"><div><b>${xpW}</b><span>XP (last week ${xpL})</span></div><div><b>${thisW.filter(e => e.s != null).length}</b><span>answers</span></div><div><b>${pcS(accW)}</b><span>accuracy</span></div></div></div>`;
    const cmp = PX.TRAINERS.map(([id, name, ic]) => { const a = thisW.filter(e => e.k === id && e.s != null), b = lastW.filter(e => e.k === id && e.s != null); return [id, name, ic, a.length, b.length, scored(a), scored(b)]; });
    h += `<div class="ot-panel rp-p"><div class="px-k">This week vs last week</div><div class="rp-grid">${cmp.map(([id, name, ic, n, n2, v, v2]) => { const d = n - n2; return `<div class="rp-t ${n || n2 ? "" : "is-off"}"><span class="at-i">${ic}</span><div><div class="at-tt">${esc(name)}</div><div class="rp-tn"><b>${n}</b>${d ? `<i class="${d > 0 ? "up" : "down"}">${d > 0 ? "▲" : "▼"} ${Math.abs(d)}</i>` : n ? `<i>=</i>` : ""}${v != null ? `<em style="color:${colA(v)}">${pcS(v)}</em>` : ""}${v2 != null ? `<small>(was ${pcS(v2)})</small>` : ""}</div></div></div>`; }).join("")}</div></div>`;
    const L = []; for (const M of mods) for (const l of M.lectures) { const x = thisW.filter(e => e.m === M.id && e.l == l.n && e.s != null); if (x.length >= 3) L.push([M, l, scored(x), x.length]); }
    L.sort((a, b) => a[2] - b[2]);
    const untouched = mods.filter(M => S.mods[M.id].lec && !thisW.some(e => e.m === M.id));
    const tips = [];
    if (L.length && L[0][2] < .75) tips.push(`Revisit <b>${esc(L[0][0].id)} ${L[0][0].lp}${String(L[0][1].n).padStart(2, "0")}</b> (${pcS(L[0][2])} this week): redo its questions and definitions.`);
    if (specR) tips.push(`Turn your <b>${specR}</b> red specification topics yellow: reread the notes, then test yourself.`);
    if (Object.keys(Mi).length) tips.push(`Clear your <b>${Object.keys(Mi).length}</b> waiting mistakes in Redo Mistakes.`);
    if (untouched.length) tips.push(`Not touched this week: ${untouched.map(M => `${M.emoji} ${esc(M.short)}`).join(", ")}.`);
    if (!thisW.some(e => e.k === "paper")) tips.push("Sit one past paper (first go open book is fine).");
    if (questsDone < 3) tips.push(`Finish your weekly quests (${questsDone}/3 done).`);
    if (!tips.length) tips.push("Great week. Keep the streak going with a Daily 10 each day.");
    h += `<div class="rp-two"><div class="ot-panel rp-p"><div class="px-k">Lectures this week (3+ answers)</div>${L.length ? `<div class="at-chs">${L.slice(0, 6).map(([M, l, v, n]) => `<a class="at-ch" data-l="${esc(l.page)}"><span style="color:${M.color}">${esc(M.id)}</span><em>${M.lp}${String(l.n).padStart(2, "0")} ${esc(l.title)}</em><div class="at-bar"><i style="width:${Math.round(100 * v)}%;background:${colA(v)}"></i></div><b>${pcS(v)}</b><small>${n}</small></a>`).join("")}</div>` : `<div class="ot-muted">Answer 3+ questions in a lecture and it shows here, weakest first.</div>`}</div>
      <div class="ot-panel rp-p"><div class="px-k">For next week</div><ul class="rp-tips">${tips.map(x => `<li>${x}</li>`).join("")}</ul></div></div>`;
    const start = W0 - 11 * 7 * DAY; let cells = "";
    for (let w = 0; w < 12; w++) { cells += `<div class="px-hm-col">`; for (let d = 0; d < 7; d++) { const tt = start + (w * 7 + d) * DAY; const n = perDay[dayT(tt)] || 0; const lv = tt > now ? -1 : n === 0 ? 0 : n < 10 ? 1 : n < 30 ? 2 : n < 60 ? 3 : 4; cells += `<i class="lv${lv}" title="${PX.dayKey(tt)}: ${n}"></i>`; } cells += `</div>`; }
    h += `<div class="ot-panel rp-p"><div class="px-k">Last 12 weeks</div><div class="px-hm-grid">${cells}</div></div>`;
    return h;
  };
  const P0 = o.panel || "overview";
  const TABS = { alltime: [["overview", "Overview", () => allTime()], ["modules", "Modules", atModules], ["trainers", "Trainers", atTrainers], ["calendar", "Calendar", atCalendar]],
    hub: [["modlist", "Modules", () => render("modlist")], ["quests", "Quests", () => render("quests")], ["weak", "Weakest", () => render("weak")], ["heatmap", "Calendar", () => render("heatmap")], ["xp", "How XP works", () => render("xp")]] };
  if (TABS[P0]) {
    const set = TABS[P0], key = "px-tab-" + P0; let cur = localStorage.getItem(key); if (!set.some(x => x[0] === cur)) cur = set[0][0];
    root.innerHTML = `<div class="at-tabs">${set.map(([k, l]) => `<button class="at-tab ${k === cur ? "is-on" : ""}" data-t="${k}">${l}</button>`).join("")}</div><div class="at-pane"></div>`;
    const pane = root.querySelector(".at-pane");
    const show = k => { localStorage.setItem(key, k); root.querySelectorAll(".at-tab").forEach(b => b.classList.toggle("is-on", b.dataset.t === k)); pane.innerHTML = set.find(x => x[0] === k)[2](); PX.link(pane); pane.querySelectorAll(".at-cal, .px-hm-grid").forEach(e => e.scrollLeft = e.scrollWidth); };
    root.querySelectorAll(".at-tab").forEach(b => b.onclick = () => show(b.dataset.t)); show(cur);
  } else { root.innerHTML = render(P0); PX.link(root); root.querySelectorAll(".at-cal, .px-hm-grid").forEach(e => e.scrollLeft = e.scrollWidth); }
}
