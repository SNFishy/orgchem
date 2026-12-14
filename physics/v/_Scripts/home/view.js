// Home hero.  await dv.view("_Scripts/home")
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc;
  const S = await PX.stats(); const mods = await PX.mods(); const set = await PX.settings();
  const hr = new Date().getHours(); const greet = hr < 5 ? "Burning the midnight oil." : hr < 12 ? "Good morning." : hr < 18 ? "Good afternoon." : "Good evening.";
  const T = S.T; const todos = await PX.rj("_Data/todo.json", []); const today = PX.today();
  const dueT = todos.filter(t => !t.done && t.due && t.due <= today).length;
  const Mi = Object.keys(await PX.rj("_Data/mistakes.json", {})).length;
  const dailyDone = !!T[`daily:${today}`];
  const exs = mods.filter(m => set.exams[m.id]).map(m => [m, Math.ceil((new Date(set.exams[m.id]) - new Date()) / 864e5)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]);
  const live = mods.filter(m => S.mods[m.id].lec);
  const overall = live.length ? Math.round(live.reduce((a, m) => a + S.mods[m.id].pct, 0) / live.length) : 0;
  const target = set.daily || 40;
  // continue: last trainer / lecture you used
  const last = [...S.A].reverse().find(e => e.m && e.l != null);
  let cont = "";
  if (last) { const M = mods.find(m => m.id === last.m); const L = M && M.lectures.find(l => l.n == last.l); if (L) cont = `<a class="ot-btn" data-l="${esc(L.page)}">↩ Back to ${M.id} ${M.lp}${String(L.n).padStart(2, "0")} ${esc(L.title)}</a>`; }
  const sub = [dailyDone ? "Daily 10 done ✓" : "Today's Daily 10 is waiting", dueT ? `${dueT} to-do${dueT > 1 ? "s" : ""} for today` : "no to-dos due", Mi ? `${Mi} mistake${Mi > 1 ? "s" : ""} to redo` : null, exs.length ? `${exs[0][0].id} exam in ${exs[0][1]} days` : null].filter(Boolean).join(" · ");
  const lvl = S.level;
  const root = dv.container.createDiv({ cls: "px-home" });
  root.innerHTML = `<div class="px-hero px-hero-home"><div class="px-hero-l"><div class="px-eyebrow">UCL Physics · Year 2 revision</div><h1 class="px-h1">${greet}</h1><div class="px-sub">${esc(sub)}.</div>
    <div class="px-actions"><a class="ot-btn is-main" data-l="Daily 10">⭐ ${dailyDone ? "Another Daily 10" : "Start Daily 10"}</a><a class="ot-btn" data-l="To-Do">✅ To-Do</a><a class="ot-btn" data-l="Modules">📚 Modules</a><a class="ot-btn" data-l="Search">🔎 Search</a><a class="ot-btn" data-l="Focus Timer">⏱ Focus</a>${cont}</div></div>
    <div class="px-lvcard"><div class="px-lvbig"><b>${lvl.L}</b><span>LEVEL</span></div><div class="px-lvtxt"><div class="px-lvt">${esc(lvl.title)}</div><div class="ot-muted">${S.xp} XP · ${lvl.next} to next · 🔥 ${S.streak}</div>${PX.bar(lvl.into, lvl.need)}</div></div></div>
  <div class="px-today"><div class="px-today-ring">${PX.ring(overall, 128, "#f5c542", "complete")}</div><div class="px-today-n">
    <a class="ot-stat" data-l="Daily 10"><b>${S.todayN}<small>/${target}</small></b><span>answers today</span></a>
    <a class="ot-stat" data-l="To-Do"><b>${dueT}</b><span>to-dos due</span></a>
    <a class="ot-stat" data-l="Redo Mistakes"><b>${Mi}</b><span>mistakes to redo</span></a>
    <a class="ot-stat" data-l="Definition Test"><b>${S.tot.defsL}<small>/${S.tot.defs}</small></b><span>definitions learnt</span></a>
    <a class="ot-stat" data-l="Equation Recall"><b>${S.tot.eqnsL}<small>/${S.tot.eqns}</small></b><span>equations learnt</span></a>
    <a class="ot-stat" data-l="Question Bank"><b>${S.tot.qsD}<small>/${S.tot.qs}</small></b><span>questions tried</span></a>
    <a class="ot-stat" data-l="Modules"><b>${S.tot.lecR}<small>/${S.tot.lec}</small></b><span>lectures read</span></a>
    <a class="ot-stat" data-l="Exams"><b>${exs.length ? exs[0][1] : "–"}</b><span>${exs.length ? `days to ${esc(exs[0][0].id)} exam` : "set exam dates"}</span></a>
  </div></div>`;
  PX.link(root);
}
