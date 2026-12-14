// Mock exam builder.  await dv.view("_Scripts/mock")
// Picks questions from the question bank to a marks target, runs a countdown, then you mark yourself against the
// model answers. Results go to _My Data/mocks.json and feed the normal progress, mistakes and XP.
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, KEY = "px-mock", FILE = "_Data/mocks.json";
  const mods = (await PX.mods()), QB = await PX.data("qbank"), SPEC = await PX.data("spec");
  const live = mods.filter(m => QB.some(q => q.m === m.id));
  const root = dv.container.createDiv({ cls: "ot px-mk" });
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } };
  const put = s => s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY);
  const fmt = ms => { const x = Math.max(0, Math.round(ms / 1000)), h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60); return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x % 60).padStart(2, "0"); };
  const grade = p => p >= 70 ? ["First", "#34d399"] : p >= 60 ? ["2:1", "#60a5fa"] : p >= 50 ? ["2:2", "#f5c542"] : p >= 40 ? ["Third", "#fb923c"] : ["Fail", "#fb7185"];
  const lecName = q => { const M = mods.find(m => m.id === q.m), L = M && M.lectures.find(l => l.n === q.l); return M ? `${M.id} ${(M.lp || "L")}${String(q.l).padStart(2, "0")}${L ? " " + L.title : ""}` : ""; };
  let cfg = Object.assign({ mod: live[0] ? live[0].id : "", marks: 40, pace: 1.5, past: false, weak: true, fresh: false }, JSON.parse(localStorage.getItem("px-mock-cfg") || "{}"));

  const build = async () => {
    const R = await PX.results(), RG = await PX.rj("_Data/specrag.json", {});
    const wl = {}; for (const s of SPEC) { const k = s.m + ":" + s.l; wl[k] = wl[k] || [0, 0]; wl[k][0] += RG[s.id] === "r" ? 3 : RG[s.id] === "y" ? 2 : RG[s.id] === "g" ? 0.4 : 1.2; wl[k][1]++; }
    let pool = QB.filter(q => (cfg.mod === "mix" || q.m === cfg.mod) && q.marks <= Math.max(10, cfg.marks / 2));
    if (cfg.past) { const p = pool.filter(q => /Exam|ICA|Paper/i.test(q.src || "")); if (p.length >= 4) pool = p; }
    if (cfg.fresh) { const p = pool.filter(q => !(R["q:" + q.id] && R["q:" + q.id].s >= 1)); if (p.length >= 4) pool = p; }
    const w = q => { const a = wl[q.m + ":" + q.l]; return (cfg.weak && a ? Math.pow(a[0] / a[1], 1.6) : 1) * (0.4 + Math.random()); };
    pool = pool.map(q => [q, w(q)]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    const pick = []; let sum = 0; for (const q of pool) { if (sum + q.marks <= cfg.marks) { pick.push(q); sum += q.marks; } if (sum >= cfg.marks) break; }
    if (sum < cfg.marks - 2) for (const q of pool) { if (!pick.includes(q) && sum + q.marks <= cfg.marks + 3) { pick.push(q); sum += q.marks; if (sum >= cfg.marks - 2) break; } }
    pick.sort((a, b) => a.marks - b.marks);
    return { phase: "run", ids: pick.map(q => q.id), t0: Date.now(), dur: cfg.pace ? Math.round(sum * cfg.pace) * 60000 : 0, ans: {}, got: {}, mod: cfg.mod, total: sum };
  };

  let iv = null;
  const draw = async () => {
    clearInterval(iv); const s = get();
    // ------------------------------------------------ setup
    if (!s) {
      const H = await PX.rj(FILE, []), chips = (k, opts) => opts.map(([v, l]) => `<button class="ot-chip ${String(cfg[k]) === String(v) ? "is-on" : ""}" data-k="${k}" data-v="${v}">${l}</button>`).join("");
      const tog = (k, l, hint) => `<label class="px-fo-tog ${cfg[k] ? "is-on" : ""}" title="${hint}"><input type="checkbox" data-k="${k}" ${cfg[k] ? "checked" : ""}><i></i><span>${l}</span></label>`;
      const n = QB.filter(q => cfg.mod === "mix" || q.m === cfg.mod).length;
      root.innerHTML = `<div class="px-mk-cols"><section class="px-w2-card"><header><b>🧪 Build a mock exam</b><i></i><small>${n} questions available</small></header>
          <div class="px-fo-f"><label>Module</label><div class="px-fo-mods">${chips("mod", live.map(m => [m.id, m.emoji + " " + m.id]).concat([["mix", "🎲 Mixed"]]))}</div></div>
          <div class="px-fo-f"><label>Length</label><div class="px-fo-mods">${chips("marks", [[20, "20 marks"], [40, "40 marks"], [60, "60 marks"], [100, "100 marks (full paper)"]])}</div></div>
          <div class="px-fo-f"><label>Time allowed</label><div class="px-fo-mods">${chips("pace", [[1.5, "Exam pace (1.5 min a mark)"], [1, "Fast (1 min a mark)"], [2, "Relaxed (2 min a mark)"], [0, "Untimed"]])}</div></div>
          <div class="px-fo-togs">${tog("weak", "Lean towards my red and yellow topics", "Uses your specification ratings")}${tog("past", "Past paper questions only", "Only questions taken from real exams and ICAs")}${tog("fresh", "Skip questions I already got right", "")}</div>
          <button class="ot-btn is-main px-mk-go">▶ Start ${cfg.marks}-mark mock${cfg.pace ? ` · ${Math.round(cfg.marks * cfg.pace)} min` : ""}</button>
          <p class="ot-muted px-mk-tip">Write your answers on paper as you would in the exam (or type them). When you finish you mark each question against the model answer. Anything you drop marks on goes into Redo Mistakes.</p></section>
        <section class="px-w2-card"><header><b>📈 Past mocks</b><i></i><small>${H.length ? "best " + Math.max(...H.map(x => x.pc)) + "%" : ""}</small></header>
          ${H.length ? `<div class="px-mk-hist">${H.slice(-12).reverse().map(x => { const g = grade(x.pc); return `<div><span>${new Date(x.t).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</span><b>${esc(x.mod === "mix" ? "Mixed" : x.mod)}</b><em>${x.got}/${x.total}</em>${PX.bar(x.got, x.total, g[1])}<i style="color:${g[1]}">${x.pc}% · ${g[0]}</i></div>`; }).join("")}</div>` : `<p class="ot-muted">No mocks yet. Your scores and grade bands will build up here.</p>`}</section></div>`;
      root.querySelectorAll("button[data-k]").forEach(b => b.onclick = () => { const v = b.dataset.v; cfg[b.dataset.k] = isNaN(Number(v)) ? v : Number(v); localStorage.setItem("px-mock-cfg", JSON.stringify(cfg)); draw(); });
      root.querySelectorAll("input[data-k]").forEach(c => c.onchange = () => { cfg[c.dataset.k] = c.checked; localStorage.setItem("px-mock-cfg", JSON.stringify(cfg)); draw(); });
      root.querySelector(".px-mk-go").onclick = async () => { const st = await build(); if (!st.ids.length) return new Notice("No questions match those settings."); put(st); draw(); window.scrollTo && window.scrollTo(0, 0); };
      return;
    }
    const qs = s.ids.map(id => QB.find(q => q.id === id)).filter(Boolean);
    // ------------------------------------------------ sitting the paper
    if (s.phase === "run") {
      root.innerHTML = `<div class="px-mk-bar"><b class="px-mk-clock">${s.dur ? fmt(s.t0 + s.dur - Date.now()) : "untimed"}</b><span>${qs.length} questions · ${s.total} marks</span><i></i><button class="ot-btn px-sm is-good px-mk-fin">Finish and mark</button><button class="ot-btn px-sm px-mk-quit">Abandon</button></div>
        <div class="px-mk-qs">${qs.map((q, i) => `<div class="px-mk-q"><header><b>${i + 1}</b><span>[${q.marks} mark${q.marks === 1 ? "" : "s"}]</span></header><div class="px-mk-text">${esc(q.q)}</div><textarea data-id="${q.id}" placeholder="Answer here, or write it on paper">${esc(s.ans[q.id] || "")}</textarea></div>`).join("")}</div>
        <div class="px-mk-end"><button class="ot-btn is-main px-mk-fin">Finish and mark</button></div>`;
      PX.renderMath(root);
      root.querySelectorAll("textarea").forEach(t => t.oninput = () => { const st = get(); if (!st) return; st.ans[t.dataset.id] = t.value; put(st); });
      root.querySelectorAll(".px-mk-fin").forEach(b => b.onclick = () => { const st = get(); st.phase = "mark"; st.used = Date.now() - st.t0; put(st); draw(); });
      const qb = root.querySelector(".px-mk-quit"); qb.onclick = () => { if (!qb.classList.contains("is-sure")) { qb.classList.add("is-sure"); qb.textContent = "Really abandon?"; return; } put(null); draw(); };
      if (s.dur) iv = setInterval(() => { if (!root.isConnected) return clearInterval(iv); const c = root.querySelector(".px-mk-clock"); if (!c) return; const left = s.t0 + s.dur - Date.now(); c.textContent = left > 0 ? fmt(left) : "time's up"; c.classList.toggle("is-low", left < 300000); if (left <= 0 && !c.dataset.done) { c.dataset.done = 1; new Notice("⏱ Time is up. Finish the sentence you are on, then mark it.", 8000); } }, 1000);
      return;
    }
    // ------------------------------------------------ marking
    if (s.phase === "mark") {
      const tot = () => qs.reduce((a, q) => a + (Number(s.got[q.id]) || 0), 0), all = () => qs.every(q => s.got[q.id] != null);
      root.innerHTML = `<div class="px-mk-bar"><b class="px-mk-sum">${tot()}/${s.total}</b><span>Mark each answer honestly against the scheme</span><i></i><button class="ot-btn px-sm is-main px-mk-save">Save result</button></div>
        <div class="px-mk-qs">${qs.map((q, i) => `<div class="px-mk-q" data-id="${q.id}"><header><b>${i + 1}</b><span>[${q.marks}]</span><em>${esc(lecName(q))}${q.src ? " · " + esc(q.src) : ""}</em></header><div class="px-mk-text">${esc(q.q)}</div>${s.ans[q.id] ? `<div class="px-mk-mine"><small>Your answer</small>${esc(s.ans[q.id])}</div>` : ""}<div class="px-mk-ans"><small>Model answer</small>${esc(q.a)}${q.numtxt ? `<div><b>${esc(q.numtxt)}</b></div>` : ""}</div>
          <div class="px-mk-give"><span>Marks</span>${q.marks <= 8 ? Array.from({ length: q.marks + 1 }, (_, k) => `<button class="${s.got[q.id] === k ? "is-on" : ""}" data-g="${k}">${k}</button>`).join("") : `<input type="number" min="0" max="${q.marks}" value="${s.got[q.id] == null ? "" : s.got[q.id]}" placeholder="0 to ${q.marks}"><button data-g="${q.marks}">full</button><button data-g="0">zero</button>`}</div></div>`).join("")}</div>
        <div class="px-mk-end"><button class="ot-btn is-main px-mk-save">Save result</button></div>`;
      PX.renderMath(root);
      const setG = (id, v, el) => { const st = get(); const q = qs.find(x => x.id === id); v = Math.max(0, Math.min(q.marks, Number(v))); if (isNaN(v)) return; st.got[id] = v; s.got[id] = v; put(st); root.querySelector(".px-mk-sum").textContent = `${tot()}/${s.total}`; const box = el.closest(".px-mk-q"); box.querySelectorAll("[data-g]").forEach(b => b.classList.toggle("is-on", Number(b.dataset.g) === v && q.marks <= 8)); box.classList.add("is-marked"); const inp = box.querySelector("input"); if (inp && el !== inp) inp.value = v; };
      root.querySelectorAll("[data-g]").forEach(b => b.onclick = () => setG(b.closest(".px-mk-q").dataset.id, b.dataset.g, b));
      root.querySelectorAll(".px-mk-give input").forEach(i => i.onchange = () => setG(i.closest(".px-mk-q").dataset.id, i.value, i));
      root.querySelectorAll(".px-mk-save").forEach(b => b.onclick = async () => {
        if (!all()) { const first = [...root.querySelectorAll(".px-mk-q")].find(x => s.got[x.dataset.id] == null); if (first) first.scrollIntoView({ behavior: "smooth", block: "center" }); return new Notice("Give every question a mark first."); }
        b.disabled = true; const got = tot(), pc = Math.round(100 * got / s.total); const H = await PX.rj(FILE, []);
        H.push({ id: s.t0, t: Date.now(), mod: s.mod, total: s.total, got, pc, min: Math.round((s.used || 0) / 60000), qs: qs.map(q => ({ id: q.id, m: q.m, l: q.l, got: s.got[q.id], max: q.marks })) }); await PX.wj(FILE, H);
        for (const q of qs) { const f = s.got[q.id] / q.marks; await PX.record("q:" + q.id, f >= 0.99 ? 1 : f >= 0.5 ? 0.5 : 0, { m: q.m, l: q.l, q: q.q, a: q.a, tr: "qbank" }); }
        const xp = Math.round(got * 4 + 30); await PX.log({ k: "mock", m: s.mod === "mix" ? undefined : s.mod, s: got / s.total, xp }); PX.toastXP(xp);
        const st = get(); st.phase = "done"; st.pc = pc; put(st); draw(); });
      return;
    }
    // ------------------------------------------------ result
    const got = qs.reduce((a, q) => a + (Number(s.got[q.id]) || 0), 0), pc = Math.round(100 * got / s.total), g = grade(pc), by = {};
    for (const q of qs) { const k = lecName(q); by[k] = by[k] || [0, 0, q]; by[k][0] += s.got[q.id] || 0; by[k][1] += q.marks; }
    const weak = Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
    root.innerHTML = `<div class="px-mk-res"><div class="px-mk-ring">${PX.ring(pc, 170, g[1])}<div><span style="color:${g[1]}">${g[0]}</span></div></div>
        <div class="px-mk-rt"><h3>${got} / ${s.total} marks${s.used ? ` in ${Math.round(s.used / 60000)} min` : ""}</h3><p class="ot-muted">${pc >= 70 ? "First-class standard. Try a longer or harder one next." : pc >= 50 ? "Solid. The topics below are where the marks went." : "The topics below are the ones to go back to before the next mock."}</p>
          <div class="px-fo-bymod">${weak.slice(0, 6).map(([k, v]) => `<div><span title="${esc(k)}">${esc(k.split(" ").slice(0, 2).join(" "))}</span>${PX.bar(v[0], v[1], v[0] / v[1] >= 0.7 ? "#34d399" : v[0] / v[1] >= 0.5 ? "#f5c542" : "#fb7185")}<b>${v[0]}/${v[1]}</b></div>`).join("")}</div>
          <div class="ot-row"><button class="ot-btn is-main px-mk-new">New mock</button><a class="ot-btn" data-l="Redo Mistakes">🔁 Redo what I got wrong</a><a class="ot-btn" data-l="Revision Plan">🗓 Revision plan</a></div></div></div>`;
    PX.link(root); root.querySelector(".px-mk-new").onclick = () => { put(null); draw(); };
  };
  await draw();
}
