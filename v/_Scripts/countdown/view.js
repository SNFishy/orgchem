// Exam countdown for the home page: days left, today's to-do list, weakest chapters.
//   await dv.view("_Scripts/countdown")
// Exam date: _Data/plan.json {exam} (the same date as the Study Plan; can be set here). Reads activity, srs, mocks, drawmech.
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o, null, 1)); };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const box = dv.container.createDiv({ cls: "ot cd" });
  try { await dv.view("_Scripts/srs", { lib: true }); } catch (e) {}
  const draw = async () => {
    const [plan, act, chapters, mocks, dm] = await Promise.all([rj("_Data/plan.json", {}), rj("_Data/activity.json", []), rj("_Data/chapters.json", {}), rj("_Data/mocks.json", []), rj("_Data/drawmech.json", {})]);
    const day0 = new Date(); day0.setHours(0, 0, 0, 0); const t0 = day0.getTime();
    const srs = window.ocSRS ? await window.ocSRS.summary() : null;
    // ---- days left
    let left = null, ex = null;
    if (plan.exam) { ex = new Date(plan.exam + "T00:00:00"); left = Math.round((ex - day0) / 864e5); }
    const first = act.length ? Math.min(...act.slice(0, 50).map(a => a.t)) : Date.now();
    const span = ex ? Math.max(1, (ex - first) / 864e5) : 1, pct = ex ? Math.max(0, Math.min(100, 100 * (1 - Math.max(0, left) / span))) : 0;
    let h = `<div class="cd-days ${left != null && left <= 14 ? "is-close" : ""}">`;
    if (left == null || left < 0) h += `<div class="cd-k">${left < 0 ? "Your exam date has passed" : "Exam countdown"}</div><div class="cd-set"><span>When is your first exam?</span><input type="date" class="cd-in"><button class="ot-btn is-main cd-save">Start the countdown</button></div>`;
    else h += `<div class="cd-k">Exam countdown</div><div class="cd-n"><b>${left === 0 ? "Today" : left}</b>${left ? `<span>day${left === 1 ? "" : "s"} to go</span>` : ""}</div><div class="cd-date">${ex.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" })} <a class="cd-edit">change</a></div><div class="cd-bar"><i style="width:${pct}%"></i></div><div class="cd-sub">${left > 7 ? `${Math.floor(left / 7)} weeks${left % 7 ? ` and ${left % 7} day${left % 7 === 1 ? "" : "s"}` : ""}` : left ? "Final week: little and often, sleep well." : "Good luck! 🍀"}</div><div class="cd-set" hidden><input type="date" class="cd-in" value="${plan.exam}"><button class="ot-btn is-main cd-save">Save</button></div>`;
    h += `</div>`;
    // ---- today
    const today = act.filter(a => a.t >= t0);
    const daily = today.some(a => a.k === "daily"), dmToday = Object.values(dm).filter(r => r.last >= t0).length;
    const lastMock = mocks.length ? mocks[mocks.length - 1] : null, mockWeek = lastMock && Date.now() - lastMock.t < 7 * 864e5;
    const srsToday = today.filter(a => a.k === "srs").length;
    const todo = [
      srs ? { ok: srs.due === 0 && srsToday > 0, l: "Spaced Review", t: srs.due ? `Spaced review: ${srs.due} due` : srsToday ? `Spaced review done (${srsToday})` : `Spaced review: ${srs.newLeft} new cards`, i: "🔁" } : null,
      { ok: daily, l: "Daily 10", t: daily ? "Daily 10 done" : "Daily 10 questions", i: "🌟" },
      { ok: dmToday >= 3, l: "Draw the Mechanism", t: `Draw 3 mechanism steps (${Math.min(3, dmToday)}/3)`, i: "✍️" },
      { ok: mockWeek, l: "Mock Exams", t: mockWeek ? `Mock this week: ${lastMock.got}/${lastMock.of} (${lastMock.grade})` : "Sit a timed mock this week", i: "⏱️" },
      left != null && left >= 0 ? { ok: false, l: "Study Plan", t: "Today's Study Plan step", i: "🗓️" } : null
    ].filter(Boolean);
    h += `<div class="cd-today"><div class="cd-k">Today</div>${todo.map(x => `<a class="cd-todo ${x.ok ? "is-ok" : ""}" data-l="${esc(x.l)}"><span class="cd-tick">${x.ok ? "✓" : x.i}</span><span>${esc(x.t)}</span><span class="cd-go">›</span></a>`).join("")}</div>`;
    // ---- weak chapters (last 60 days, at least 3 scored answers)
    const since = Date.now() - 60 * 864e5, C = {};
    for (const a of act) { if (a.t < since || a.c == null || typeof a.s !== "number") continue; const c = C[a.c] = C[a.c] || { n: 0, s: 0 }; c.n++; c.s += Math.max(0, Math.min(1, a.s)); }
    const weak = Object.entries(C).filter(([, v]) => v.n >= 3).map(([c, v]) => ({ c: Number(c), p: v.s / v.n, n: v.n })).sort((a, b) => a.p - b.p).slice(0, 3);
    h += `<div class="cd-weak"><div class="cd-k">Weakest chapters</div>${weak.length ? weak.map(w => `<a class="cd-w" data-l="${String(w.c).padStart(2, "0")} Practice Questions"><span class="cd-wn">${w.c}</span><span class="cd-wt">${esc((chapters[w.c] || {}).title || "Chapter " + w.c)}<i class="cd-wb"><i style="width:${Math.round(100 * w.p)}%;background:${w.p < 0.5 ? "#fb7185" : w.p < 0.7 ? "#f5c542" : "#2dd4bf"}"></i></i></span><b>${Math.round(100 * w.p)}%</b></a>`).join("") + `<button class="ot-btn cd-mock">Mock on these chapters ▶</button>` : `<div class="ot-muted cd-empty">Answer a few questions and your weakest chapters show up here.</div>`}</div>`;
    box.innerHTML = h;
    box.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", false); });
    const ed = box.querySelector(".cd-edit"); if (ed) ed.onclick = () => { box.querySelector(".cd-set").hidden = false; ed.hidden = true; };
    const sv = box.querySelector(".cd-save"); if (sv) sv.onclick = async () => { const v = box.querySelector(".cd-in").value; if (!v) return; const p = await rj("_Data/plan.json", {}); p.exam = v; await wj("_Data/plan.json", p); draw(); };
    const mk = box.querySelector(".cd-mock"); if (mk) mk.onclick = () => { let c = {}; try { c = JSON.parse(localStorage.getItem("oc-mock") || "{}"); } catch (e) {} c.chs = weak.map(w => w.c).sort((a, b) => a - b); c.min = c.min || 30; localStorage.setItem("oc-mock", JSON.stringify(c)); app.workspace.openLinkText("Mock Exams", "", false); };
  };
  await draw();
}
