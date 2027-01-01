// Timed mock exams built from the question bank: pick chapters and a length, sit it against the clock, then it is auto-marked.
// Every mark can be changed (tap a mark point, or − / +), or self-marked. Grade estimate from typical A-level boundaries.
//   await dv.view("_Scripts/mock")
// Data: _Data/qbank.json. Results: _Data/mocks.json [{t, min, used, chs, got, of, grade, qs: [{id, ch, got, of, auto}]}]
// Also updates _Data/qbank-results.json, _Data/auto-mistakes.json and _Data/activity.json ({k: "mock", s, min} + one {k: "qbank", s, c} per question)
// A mock in progress is kept in localStorage "oc-mock-run" so leaving the page does not lose it. Settings: "oc-mock".
const MK_FILE = "_Data/mocks.json";
const mkEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MK_GRADES = [[80, "A*"], [70, "A"], [60, "B"], [50, "C"], [40, "D"], [30, "E"], [0, "U"]];
const mkGrade = pc => MK_GRADES.find(g => pc >= g[0])[1];
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  await dv.view("_Scripts/automark");
  const Q = await rj("_Data/qbank.json", []), QI = {}; for (const q of Q) QI[q.id] = q;
  const img = p => { const f = app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const rich = s => mkEsc(s).replace(/@@img:(.+?)\|(.*?)@@/g, (_, p, c) => `<figure class="mke-fig"><img src="${img(p)}">${c ? `<figcaption>${c}</figcaption>` : ""}</figure>`)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+?)\*/g, "$1<i>$2</i>").replace(/\n/g, "<br>");
  const points = q => q.ms.map(m => ({ t: m.replace(/✓/g, "").trim(), h: rich(m.replace(/\s*✓+\s*$/, "").replace(/✓/g, "")), m: Math.max(1, (m.match(/✓/g) || []).length) }));
  const chTitle = {}; for (const q of Q) chTitle[q.chapter] = q.title;
  const chs = Object.keys(chTitle).map(Number).sort((a, b) => a - b);
  let cfg = {}; try { cfg = JSON.parse(localStorage.getItem("oc-mock") || "{}"); } catch (e) {}
  cfg = Object.assign({ chs: [], min: 30, fresh: true }, cfg);
  cfg.chs = (cfg.chs || []).filter(c => chTitle[c]);
  const saveCfg = () => localStorage.setItem("oc-mock", JSON.stringify(cfg));
  const getRun = () => { try { const r = JSON.parse(localStorage.getItem("oc-mock-run") || "null"); return r && r.qs.every(id => QI[id]) ? r : null; } catch (e) { return null; } };
  const setRun = r => r ? localStorage.setItem("oc-mock-run", JSON.stringify(r)) : localStorage.removeItem("oc-mock-run");
  const root = dv.container.createDiv({ cls: "ot mk" });
  let tick = null;
  const stopTick = () => { if (tick) clearInterval(tick); tick = null; };
  const fmt = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, "0")}`; };

  // ------------------------------------------------------------------ build a paper
  const build = async () => {
    const res = await rj("_Data/qbank-results.json", {});
    const pool = Q.filter(q => !cfg.chs.length || cfg.chs.includes(q.chapter));
    const w = q => { const r = res[q.id]; if (!cfg.fresh) return 1; if (!r) return 3; return r.got < r.marks ? 4 : 0.6; };
    const draw = list => { const L = list.slice(), out = []; while (L.length) { const ws = L.map(w); let t = Math.random() * ws.reduce((a, b) => a + b, 0), i = 0; for (; i < L.length - 1; i++) { t -= ws[i]; if (t <= 0) break; } out.push(L.splice(i, 1)[0]); } return out; };
    const target = cfg.min; // about a mark a minute, like the real papers
    const mcq = draw(pool.filter(q => q.type === "mcq")), wr = draw(pool.filter(q => q.type !== "mcq"));
    const pick = [], spread = new Map(); let marks = 0;
    const take = (list, upto) => { for (const q of list) { if (marks >= upto) break; if (pick.includes(q) || marks + q.marks > target + 1) continue; const n = spread.get(q.chapter) || 0; if (cfg.chs.length !== 1 && n >= Math.max(2, Math.ceil(target / 10))) continue; pick.push(q); spread.set(q.chapter, n + 1); marks += q.marks; } };
    take(mcq, Math.round(target * 0.25)); take(wr, target); take(mcq, target); take(wr.concat(mcq), target);
    if (!pick.length) return null;
    const order = pick.filter(q => q.type === "mcq").concat(pick.filter(q => q.type !== "mcq"));
    return { id: Date.now(), start: Date.now(), min: cfg.min, chs: cfg.chs.slice(), qs: order.map(q => q.id), ans: {}, stage: "sit" };
  };

  // ------------------------------------------------------------------ setup screen
  const setup = async () => {
    stopTick();
    const M = await rj(MK_FILE, []);
    const run = getRun();
    let h = "";
    if (run && run.stage) h += `<div class="ot-panel mke-resume"><b>You have a mock in progress</b> <span class="ot-muted">(${run.qs.length} questions, started ${new Date(run.start).toLocaleString(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" })})</span><button class="ot-btn is-main mke-cont">Carry on ▶</button><button class="ot-btn mke-drop">Discard it</button></div>`;
    h += `<div class="ot-panel mke-set"><div class="mke-row"><span class="ot-k">Chapters</span><div class="mke-chips"><button class="ot-chip mke-all ${cfg.chs.length ? "" : "is-on"}">All chapters</button>${chs.map(c => `<button class="ot-chip mke-c ${cfg.chs.includes(c) ? "is-on" : ""}" data-c="${c}" title="${mkEsc(chTitle[c])}">${c}</button>`).join("")}</div></div>
      <div class="mke-row"><span class="ot-k">Length</span><div class="mke-chips">${[15, 30, 45, 60, 90].map(m => `<button class="ot-chip mke-m ${cfg.min === m ? "is-on" : ""}" data-m="${m}">${m} min · ~${m} marks</button>`).join("")}</div></div>
      <div class="mke-row"><span class="ot-k">Questions</span><div class="mke-chips"><button class="ot-chip mke-f ${cfg.fresh ? "is-on" : ""}" data-f="1">New and dropped-mark questions first</button><button class="ot-chip mke-f ${cfg.fresh ? "" : "is-on"}" data-f="0">Any</button></div></div>
      <div class="mke-row mke-go"><div class="ot-muted">${cfg.chs.length ? cfg.chs.length === 1 ? `Chapter ${cfg.chs[0]}: ${mkEsc(chTitle[cfg.chs[0]])}` : `${cfg.chs.length} chapters` : "All chapters"} · multiple choice first, then written answers. Type your answers; they are auto-marked when you finish and you can change any mark.</div><button class="ot-btn is-main mke-start">Start the ${cfg.min} minute mock ▶</button></div></div>`;
    if (M.length) {
      const last = M.slice(-12), best = Math.max(...M.map(m => Math.round(100 * m.got / m.of)));
      h += `<div class="ot-stats"><div class="ot-stat"><b>${M.length}</b><span>mocks taken</span></div><div class="ot-stat"><b>${Math.round(100 * M[M.length - 1].got / M[M.length - 1].of)}%</b><span>last mock (${M[M.length - 1].grade})</span></div><div class="ot-stat"><b>${best}%</b><span>best (${mkGrade(best)})</span></div><div class="ot-stat"><b>${Math.round(M.reduce((s, m) => s + (m.used || m.min), 0))}</b><span>minutes under exam conditions</span></div></div>
        <div class="ot-panel"><div class="ot-k">Recent mocks</div><div class="mke-trend">${last.map(m => { const pc = Math.round(100 * m.got / m.of); return `<div class="mke-bar" title="${new Date(m.t).toLocaleDateString()} · ${m.got}/${m.of}"><i style="height:${Math.max(4, pc)}%" class="g-${m.grade.replace("*", "s")}"></i><span>${m.grade}</span></div>`; }).join("")}</div>
        <table class="mke-tab"><thead><tr><th>Date</th><th>Chapters</th><th>Time</th><th>Score</th><th>Grade*</th></tr></thead><tbody>${M.slice().reverse().slice(0, 10).map(m => `<tr><td>${new Date(m.t).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</td><td>${m.chs.length ? m.chs.join(", ") : "All"}</td><td>${Math.round(m.used || m.min)}/${m.min} min</td><td>${m.got}/${m.of} (${Math.round(100 * m.got / m.of)}%)</td><td><b>${m.grade}</b></td></tr>`).join("")}</tbody></table>
        <div class="ot-muted mke-note">*Estimated from typical A-level boundaries (A* 80%, A 70%, B 60%, C 50%, D 40%, E 30%). Real boundaries change every year.</div></div>`;
    }
    root.innerHTML = h;
    const on = (c, f) => root.querySelectorAll(c).forEach(b => b.onclick = () => f(b));
    on(".mke-all", () => { cfg.chs = []; saveCfg(); setup(); });
    on(".mke-c", b => { const c = Number(b.dataset.c); cfg.chs = cfg.chs.includes(c) ? cfg.chs.filter(x => x !== c) : cfg.chs.concat(c).sort((a, b) => a - b); saveCfg(); setup(); });
    on(".mke-m", b => { cfg.min = Number(b.dataset.m); saveCfg(); setup(); });
    on(".mke-f", b => { cfg.fresh = b.dataset.f === "1"; saveCfg(); setup(); });
    on(".mke-start", async () => { const r = await build(); if (!r) { new Notice("No questions for those chapters."); return; } setRun(r); sit(); });
    on(".mke-cont", () => { const r = getRun(); r.stage === "mark" ? mark() : sit(); });
    on(".mke-drop", () => { setRun(null); setup(); });
  };

  // ------------------------------------------------------------------ sitting the paper
  const sit = () => {
    const run = getRun(); if (!run) return setup();
    const qs = run.qs.map(id => QI[id]).filter(Boolean), total = qs.reduce((s, q) => s + q.marks, 0), L = "ABCD";
    let h = `<div class="mke-bar-top"><div class="mke-clock"><b class="mke-time">--:--</b><span class="mke-tl">left</span></div><div class="mke-prog"><div class="mke-pb"><i></i></div><span class="mke-pt"></span></div><button class="ot-btn is-main mke-finish">Finish and mark ▶</button></div>
      <div class="mke-paper"><div class="mke-cover"><b>Mock exam · ${run.min} minutes · ${total} marks</b><div class="ot-muted">${run.chs.length ? "Chapters " + run.chs.join(", ") : "All chapters"}. Answer every question. Your answers save as you type.</div></div>`;
    let secB = false;
    qs.forEach((q, i) => {
      if (q.type !== "mcq" && !secB) { secB = true; h += `<div class="mke-sec">Section B · written answers</div>`; }
      if (i === 0 && q.type === "mcq") h += `<div class="mke-sec">Section A · multiple choice</div>`;
      const a = run.ans[q.id];
      h += `<div class="mke-q" data-id="${q.id}"><div class="mke-qh"><span class="mke-n">${i + 1}</span><span class="ot-muted">Ch ${q.chapter} · ${mkEsc(q.topic || "")}</span><span class="mke-mm">[${q.marks}]</span></div><div class="mke-qt">${rich(q.q.replace(/\s*\[\d+\]\s*$/, ""))}</div>`;
      if (q.type === "mcq" && q.options) h += `<div class="mke-opts">${q.options.map((o, j) => `<button class="mke-opt ${a === L[j] ? "is-on" : ""}" data-o="${L[j]}"><b>${L[j]}</b><span>${rich(o)}</span></button>`).join("")}</div>`;
      else h += `<textarea class="mke-ta" rows="${Math.min(12, 2 + q.marks * 2)}" placeholder="${q.type === "calc" ? "Show your working and give the final answer with units." : "Your answer…"}">${mkEsc(a || "")}</textarea>`;
      h += `</div>`;
    });
    h += `<div class="mke-end"><button class="ot-btn is-main mke-finish">Finish and mark ▶</button></div></div>`;
    root.innerHTML = h;
    const prog = () => { const n = qs.filter(q => run.ans[q.id] && String(run.ans[q.id]).trim()).length; root.querySelector(".mke-pt").textContent = `${n}/${qs.length} answered`; root.querySelector(".mke-pb i").style.width = (100 * n / qs.length) + "%"; };
    let saveT = null; const persist = () => { clearTimeout(saveT); saveT = setTimeout(() => setRun(run), 300); };
    root.querySelectorAll(".mke-q").forEach(el => {
      const id = el.dataset.id;
      el.querySelectorAll(".mke-opt").forEach(b => b.onclick = () => { run.ans[id] = run.ans[id] === b.dataset.o ? "" : b.dataset.o; el.querySelectorAll(".mke-opt").forEach(x => x.classList.toggle("is-on", x.dataset.o === run.ans[id])); setRun(run); prog(); });
      const ta = el.querySelector(".mke-ta"); if (ta) ta.oninput = () => { run.ans[id] = ta.value; persist(); prog(); };
    });
    let warned = false;
    const t = () => {
      if (!root.isConnected) return stopTick();
      const left = run.start / 1000 + run.min * 60 - Date.now() / 1000, el = root.querySelector(".mke-time"), tl = root.querySelector(".mke-tl");
      el.textContent = fmt(Math.abs(left)); tl.textContent = left >= 0 ? "left" : "over time";
      root.querySelector(".mke-clock").classList.toggle("is-low", left < 300 && left >= 0); root.querySelector(".mke-clock").classList.toggle("is-over", left < 0);
      if (left < 0 && !warned && !run.over) { warned = true; run.over = true; setRun(run); new Notice("⏰ Time's up. Finish and mark now, or keep going (the overtime is recorded)."); }
    };
    stopTick(); t(); tick = setInterval(t, 1000); prog();
    root.querySelectorAll(".mke-finish").forEach(b => b.onclick = () => {
      const n = qs.filter(q => !(run.ans[q.id] && String(run.ans[q.id]).trim())).length;
      if (n && b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = `${n} unanswered: press again to finish`; return; }
      setRun(Object.assign(getRun() || run, { ans: run.ans, stage: "mark", end: Date.now() })); mark();
    });
  };

  // ------------------------------------------------------------------ marking
  const mark = () => {
    stopTick();
    const run = getRun(); if (!run) return setup();
    const qs = run.qs.map(id => QI[id]).filter(Boolean), L = "ABCD";
    // auto-mark once, keep any changes the student made in run.m
    run.m = run.m || {};
    for (const q of qs) if (!run.m[q.id]) {
      const a = run.ans[q.id] || "";
      if (q.type === "mcq") { const ok = a === q.answer; run.m[q.id] = { auto: ok ? q.marks : 0, ticks: [ok], adj: 0, mode: "auto" }; }
      else { const P = points(q), r = a.trim() ? window.ocMark.mark(a, P, { q: q.q }) : P.map(() => ({ ok: false })); const ticks = r.map(x => !!x.ok); const got = Math.min(q.marks, P.reduce((s, p, i) => s + (ticks[i] ? p.m : 0), 0)); run.m[q.id] = { auto: got, ticks, adj: 0, mode: "auto", res: r.map(x => ({ found: (x.found || []).slice(0, 5), miss: (x.miss || []).slice(0, 5), none: x.none })) }; }
    }
    setRun(run);
    const score = q => { const m = run.m[q.id]; if (q.type === "mcq") return Math.max(0, Math.min(q.marks, (m.ticks[0] ? q.marks : 0) + m.adj)); const P = points(q); return Math.max(0, Math.min(q.marks, P.reduce((s, p, i) => s + (m.ticks[i] ? p.m : 0), 0) + m.adj)); };
    const draw = () => {
      const got = qs.reduce((s, q) => s + score(q), 0), of = qs.reduce((s, q) => s + q.marks, 0), pc = of ? Math.round(100 * got / of) : 0, auto = qs.reduce((s, q) => s + run.m[q.id].auto, 0);
      const used = Math.round(((run.end || Date.now()) - run.start) / 60000);
      let h = `<div class="ot-panel mke-sum"><div class="mke-score"><b>${got}</b><span>/ ${of}</span></div><div class="mke-pc"><b>${pc}%</b><span>Estimated grade <b class="mke-g g-${mkGrade(pc).replace("*", "s")}">${mkGrade(pc)}</b></span></div>
        <div class="mke-say"><b>Auto-marked${auto !== got ? ` (was ${auto}, you changed it)` : ""}.</b> Check each answer below: tap a mark point to tick or untick it, or use − / + if the mark scheme missed something. ${used} of ${run.min} minutes used${used > run.min ? " (over time)" : ""}.</div>
        <div class="mke-acts"><button class="ot-btn is-main mke-save">Save results ✓</button><button class="ot-btn mke-back">Back to the paper</button></div><div class="ot-muted mke-note">Grade estimated from typical A-level boundaries; real boundaries change every year.</div></div>`;
      qs.forEach((q, i) => {
        const m = run.m[q.id], s = score(q), a = run.ans[q.id] || "", cls = s >= q.marks ? "s2" : s > 0 ? "s1" : "s0";
        h += `<div class="mke-q mke-mq ${cls}" data-id="${q.id}"><div class="mke-qh"><span class="mke-n">${i + 1}</span><span class="ot-muted">Ch ${q.chapter} · ${mkEsc(q.topic || "")}</span><span class="mke-sc"><b>${s}</b>/${q.marks}${s !== m.auto ? ` <small>(auto ${m.auto})</small>` : ""}</span></div><div class="mke-qt">${rich(q.q.replace(/\s*\[\d+\]\s*$/, ""))}</div>`;
        if (q.type === "mcq") {
          h += `<div class="mke-opts is-short">${q.options.map((o, j) => L[j] !== q.answer && L[j] !== a ? "" : `<div class="mke-opt is-static ${L[j] === q.answer ? "is-right" : L[j] === a ? "is-wrong" : ""}"><b>${L[j]}</b><span>${rich(o)}</span></div>`).join("")}</div><div class="mke-ms">${a ? (a === q.answer ? "✓ Correct." : `✗ You chose ${a}. The answer is ${q.answer}.`) : `No answer. The answer is ${q.answer}.`} ${q.ms.map(rich).join(" ")}</div>`;
        } else {
          const P = points(q);
          h += `<div class="mke-your"><div class="ot-k">Your answer</div>${a.trim() ? mkEsc(a).replace(/\n/g, "<br>") : "<i class='ot-muted'>No answer</i>"}</div><div class="mke-pts">${P.map((p, j) => { const r = (m.res || [])[j] || {}; const tip = m.mode === "auto" ? (m.ticks[j] ? (r.found && r.found.length ? "found: " + r.found.join(", ") : "") : (r.miss && r.miss.length ? "looked for: " + r.miss.join(", ") : "")) : ""; return `<div class="am-pt mke-p ${m.ticks[j] ? "is-on" : ""}" data-j="${j}"><span class="am-box">${m.ticks[j] ? "✓" : ""}</span><div><div class="am-pt-t">${p.h}${p.m > 1 ? ` <small class="am-m">[${p.m}]</small>` : ""}</div>${tip ? `<div class="am-tip">${mkEsc(tip)}</div>` : ""}</div></div>`; }).join("")}</div>${q.guidance ? `<div class="mke-guide"><b>Examiner guidance.</b> ${rich(q.guidance)}</div>` : ""}`;
        }
        h += `<div class="mke-adj"><span class="ot-k">Mark</span><button class="ot-btn mke-minus">−</button><b>${s} / ${q.marks}</b><button class="ot-btn mke-plus">+</button>${q.type !== "mcq" ? (m.mode === "auto" ? `<button class="ot-btn mke-self">Self-mark instead</button>` : `<button class="ot-btn mke-auto">Back to the auto-mark</button>`) : ""}</div></div>`;
      });
      h += `<div class="mke-end"><button class="ot-btn is-main mke-save">Save results ✓</button></div>`;
      root.innerHTML = h;
      root.querySelectorAll(".mke-mq").forEach(el => {
        const q = QI[el.dataset.id], m = run.m[q.id];
        const upd = () => { setRun(run); const y = el.getBoundingClientRect().top; draw(); const n = root.querySelector(`.mke-mq[data-id="${q.id}"]`); if (n) window.scrollBy(0, n.getBoundingClientRect().top - y); };
        el.querySelectorAll(".mke-p").forEach(p => p.onclick = () => { m.ticks[Number(p.dataset.j)] = !m.ticks[Number(p.dataset.j)]; upd(); });
        el.querySelector(".mke-minus").onclick = () => { if (score(q) > 0) m.adj--; upd(); };
        el.querySelector(".mke-plus").onclick = () => { if (score(q) < q.marks) m.adj++; upd(); };
        const sf = el.querySelector(".mke-self"); if (sf) sf.onclick = () => { m.mode = "self"; m.ticks = m.ticks.map(() => false); m.adj = 0; upd(); };
        const au = el.querySelector(".mke-auto"); if (au) au.onclick = () => { delete run.m[q.id]; setRun(run); mark(); };
      });
      root.querySelectorAll(".mke-back").forEach(b => b.onclick = () => { run.stage = "sit"; delete run.end; setRun(run); sit(); });
      root.querySelectorAll(".mke-save").forEach(b => b.onclick = () => save(run, qs, score));
    };
    draw();
  };

  const save = async (run, qs, score) => {
    const now = Date.now(), got = qs.reduce((s, q) => s + score(q), 0), of = qs.reduce((s, q) => s + q.marks, 0), pc = of ? 100 * got / of : 0;
    const used = Math.round(((run.end || now) - run.start) / 600) / 100;
    const entry = { t: now, min: run.min, used, chs: run.chs, got, of, grade: mkGrade(pc), qs: qs.map(q => ({ id: q.id, ch: q.chapter, got: score(q), of: q.marks, auto: run.m[q.id].auto })) };
    const M = await rj(MK_FILE, []); M.push(entry); await wj(MK_FILE, M);
    const res = await rj("_Data/qbank-results.json", {});
    const act = await rj("_Data/activity.json", []);
    let miss = await rj("_Data/auto-mistakes.json", []);
    for (const q of qs) {
      const s = score(q), x = res[q.id] = res[q.id] || { n: 0, box: 0 };
      x.n++; x.got = s; x.marks = q.marks; x.last = now; x.ch = q.chapter; x.type = q.type; x.box = s >= q.marks ? (x.box || 0) + 1 : s > 0 ? Math.max(1, (x.box || 0) - 1) : 0;
      act.push({ t: now, k: "qbank", s: q.marks ? s / q.marks : 0, c: q.chapter, mock: 1 });
      if (s < q.marks) { const qt = q.q.replace(/@@img:.*?@@/g, "(structure)").replace(/\s*\[\d+\]\s*$/, "") + (q.type === "mcq" && q.options ? " " + q.options.map((o, i) => "ABCD"[i] + ") " + o).join("  ") : ""); if (!miss.some(m => m.q === qt)) miss.push({ t: now, src: "Mock exam", q: qt, a: (q.type === "mcq" ? q.answer + ". " : "") + q.ms.join(" ").replace(/@@img:.*?@@/g, "(structure)"), c: q.chapter }); }
    }
    act.push({ t: now, k: "mock", s: Math.round(pc) / 100, min: Math.round(used), n: qs.length });
    await wj("_Data/qbank-results.json", res); await wj("_Data/activity.json", act.slice(-20000)); await wj("_Data/auto-mistakes.json", miss.slice(-400));
    setRun(null);
    // results screen
    const byCh = {}; for (const r of entry.qs) { const b = byCh[r.ch] = byCh[r.ch] || { got: 0, of: 0 }; b.got += r.got; b.of += r.of; }
    const lost = entry.qs.filter(r => r.got < r.of).length;
    root.innerHTML = `<div class="ot-panel mke-sum mke-done"><div class="mke-score"><b>${got}</b><span>/ ${of}</span></div><div class="mke-pc"><b>${Math.round(pc)}%</b><span>Estimated grade <b class="mke-g g-${entry.grade.replace("*", "s")}">${entry.grade}</b></span></div>
      <div class="mke-say"><b>Saved.</b> ${lost ? `${lost} question${lost === 1 ? "" : "s"} where you dropped marks now come back in Spaced Review and Redo Mistakes.` : "Full marks on every question!"}</div>
      <div class="mke-chs">${Object.entries(byCh).sort((a, b) => a[1].got / a[1].of - b[1].got / b[1].of).map(([c, b]) => `<div class="mke-chrow"><span>Ch ${c} · ${mkEsc(chTitle[c] || "")}</span><div class="mke-pb"><i style="width:${100 * b.got / b.of}%"></i></div><b>${b.got}/${b.of}</b></div>`).join("")}</div>
      <div class="mke-acts"><button class="ot-btn is-main mke-again">Another mock ▶</button><a class="ot-link" data-l="Spaced Review">Spaced Review ›</a><a class="ot-link" data-l="Progress">Progress ›</a></div><div class="ot-muted mke-note">Grade estimated from typical A-level boundaries; real boundaries change every year.</div></div>`;
    root.querySelector(".mke-again").onclick = setup;
    root.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", false); });
    new Notice(`Mock saved: ${got}/${of} (${entry.grade})`);
  };

  const run = getRun();
  if (run && run.stage === "sit") sit(); else if (run && run.stage === "mark") mark(); else setup();
}
