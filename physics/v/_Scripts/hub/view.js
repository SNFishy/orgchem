// Module hub.  await dv.view("_Scripts/hub", {mod: "EM", part: "top"|"lectures"|"trainers"})
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const M = await PX.mod(o.mod); if (!M) { dv.paragraph("Module not found: " + o.mod); }
  else {
    const S = await PX.stats(); const s = S.mods[M.id]; const set = await PX.settings();
    const root = dv.container.createDiv({ cls: "px-hub", attr: { style: `--px-acc:${M.color}` } });
    const part = o.part || "top";
    const lp = n => `${M.lp}${String(n).padStart(2, "0")}`;
    if (part === "top") {
      const ex = set.exams[M.id]; let exTxt = `<a class="px-setexam">📅 Set exam date</a>`;
      if (ex) { const d = Math.ceil((new Date(ex) - new Date()) / 864e5); exTxt = `<span class="px-count"><b>${d >= 0 ? d : "–"}</b> days to exam</span> <a class="px-setexam ot-muted">change</a>`; }
      const nextL = M.lectures.find(l => l.status !== "waiting" && !S.T[`read:${M.id}:${l.n}`]);
      const num = (a, b, t, link) => `<a class="px-num" ${link ? `data-l="${esc(link)}"` : ""}><b>${a}<small>/${b}</small></b><span>${t}</span>${PX.bar(a, b)}</a>`;
      root.innerHTML = `<div class="px-hero"><div class="px-hero-l"><div class="px-eyebrow">${esc(M.code || "")} · ${esc(M.termName)}<span class="px-hpct"> · ${s.pct}% complete</span></div><h1 class="px-h1">${M.emoji} ${esc(M.name)}</h1><div class="px-sub">${exTxt}</div>
        <div class="px-actions">${nextL ? `<a class="ot-btn is-main" data-l="${esc(nextL.page)}">▶ ${nextL.n === M.lectures[0].n && !s.lecR ? "Start" : "Continue"}: ${lp(nextL.n)} ${esc(nextL.title)}</a>` : (s.lec ? `<span class="ot-btn">✓ All ${s.lec} ${M.lword.toLowerCase()}s read</span>` : `<span class="ot-btn">⏳ Waiting for material</span>`)}<a class="ot-btn" data-l="${M.id} Daily 10">🌟 Daily 10</a><a class="ot-btn" data-l="${M.id} Definition Test">🔤 Definitions</a><a class="ot-btn" data-l="${M.id} Question Bank">❓ Questions</a></div></div>
        <div class="px-hero-r">${PX.ring(s.pct, 132, M.color, "complete")}</div></div>
        <div class="px-nums">${num(s.lecR, s.lec, M.lword + "s read")}${num(s.defsL, s.defs, "definitions learnt", M.id + " Definition Test")}${num(s.eqnsL, s.eqns, "equations learnt", M.id + " Equation Recall")}${num(s.dersL, s.ders, "derivations learnt", M.id + " Derivation Builder")}${num(s.qsD, s.qs, "questions tried", M.id + " Question Bank")}${num(s.cardsL, s.cards, "flashcards learnt", M.id + " Flashcards")}${num(s.sheetsD, s.sheets, "sheets done", M.id + " Sheets")}${num(s.papersD, s.papers, "past papers done", M.id + " Past Papers")}</div>`;
      PX.link(root);
      root.querySelectorAll(".px-setexam").forEach(a => a.onclick = () => { const sub = root.querySelector(".px-sub"); sub.innerHTML = `<input type="date" class="px-date" value="${esc(ex || "")}"> <button class="ot-btn px-sm px-dsave">Save</button> <button class="ot-btn px-sm px-dclr">Clear</button>`; const inp = sub.querySelector("input"); const put = async v => { const st = await PX.settings(); if (v) st.exams[M.id] = v; else delete st.exams[M.id]; await PX.saveSettings(st); const d = v ? Math.ceil((new Date(v) - new Date()) / 864e5) : null; sub.innerHTML = v ? `<span class="px-count"><b>${d}</b> days to exam</span> <span class="ot-muted">saved</span>` : `<span class="ot-muted">cleared</span>`; }; sub.querySelector(".px-dsave").onclick = () => put(inp.value); sub.querySelector(".px-dclr").onclick = () => put(""); });
    }
    if (part === "lectures") {
      const rows = M.lectures.map(l => {
        const L = s.lecs[l.n] || {}; const read = !!S.T[`read:${M.id}:${l.n}`];
        if (l.status === "waiting") return `<div class="px-lrow is-wait"><span class="px-ln">${lp(l.n)}</span><span class="px-lt">${esc(l.title)}<em>⏳ not added yet · drop the slides in <code>${esc(M.folder)}/Files/Slides</code> and ask for the notes</em></span><span></span><span class="px-lchips"><a class="px-chip" data-l="${esc(l.page)}">Open slot</a></span></div>`;
        const tot = (L.defs || 0) + (L.eqns || 0) + (L.ders || 0) + (L.qs || 0) + (L.cards || 0) + 1, done = (L.defsL || 0) + (L.eqnsL || 0) + (L.dersL || 0) + (L.qsD || 0) + (L.cardsL || 0) + (read ? 1 : 0);
        const ch = (t, n, a, b) => `<a class="px-chip" data-l="${esc(n)}">${t}${b != null ? ` <small>${a}/${b}</small>` : ""}</a>`;
        return `<div class="px-lrow ${read ? "is-read" : ""}"><button class="px-tick ${read ? "is-on" : ""}" data-n="${l.n}" title="Mark notes as read">${read ? "✓" : ""}</button><span class="px-ln">${lp(l.n)}</span><a class="px-lt" data-l="${esc(l.page)}">${esc(l.title)}${l.status === "partial" ? `<em>some material still to come</em>` : ""}</a><span class="px-lbar">${PX.bar(done, tot)}<small>${PX.pct(done, tot)}%</small></span><button class="px-lmore" title="Show defs, eqns, cards, questions">▾</button><span class="px-lchips">${ch("Notes", l.page)}${ch("Defs", l.defs, L.defsL || 0, L.defs || 0)}${ch("Eqns", l.eqns, L.eqnsL || 0, L.eqns || 0)}${ch("Derivs", l.ders, L.dersL || 0, L.ders || 0)}${ch("Cards", l.cards, L.cardsL || 0, L.cards || 0)}${ch("Qs", l.qs, L.qsD || 0, L.qs || 0)}</span></div>`;
      }).join("");
      root.innerHTML = `<div class="px-lgrid">${rows}</div>`;
      PX.link(root);
      root.querySelectorAll(".px-lmore").forEach(b => b.onclick = () => b.closest(".px-lrow").classList.toggle("is-open"));
      root.querySelectorAll(".px-tick").forEach(b => b.onclick = async () => { const k = `read:${M.id}:${b.dataset.n}`; const T = await PX.ticks(); if (T[k]) { await PX.tick(k, null); b.classList.remove("is-on"); b.textContent = ""; } else { await PX.tick(k); await PX.log({ k: "read", m: M.id, l: Number(b.dataset.n), s: null, xp: PX.XP.read }); PX.toastXP(PX.XP.read); b.classList.add("is-on"); b.textContent = "✓"; } });
    }
    if (part === "trainers") {
      const A = S.A.filter(e => e.m === M.id && e.s != null), Mi = Object.values(await PX.rj("_Data/mistakes.json", {})).filter(x => x.m === M.id).length;
      const acc = xs => xs.length ? Math.round(100 * xs.reduce((a, e) => a + e.s, 0) / xs.length) : null;
      const count = k => ({ def: [s.defsL, s.defs, "learnt"], eqn: [s.eqnsL, s.eqns, "learnt"], der: [s.dersL, s.ders, "mastered"], card: [s.cardsL, s.cards, "learnt"], q: [s.qsD, s.qs, "tried"], tf: [s.tfL, s.tf, "learnt"], gap: [s.defsL, s.defs, "learnt"] }[k] || [null, null]);
      const GROUPS = [["Learn the words", "#60a5fa", ["deftest", "defrecall", "gap", "cards"]], ["Equations and derivations", "#a78bfa", ["eqnrecall", "eqnmatch", "symbols", "derivs"]], ["Exam practice", "#f5c542", ["qbank", "why", "tf", "mcq"]], ["Quick sessions", "#34d399", ["daily", "speed", "redo"]]];
      const today = S.T["daily:" + PX.today()];
      const tile = (id, col) => { const [, name, ic, desc, k] = PX.TRAINERS.find(t => t[0] === id); const [a, b, w] = count(k); const xs = A.filter(e => e.k === id); const ac = acc(xs);
        const extra = id === "redo" ? (Mi ? `${Mi} waiting` : "nothing to redo") : id === "daily" ? (today ? "done today ✓" : "ready") : id === "speed" ? "60 seconds" : id === "symbols" ? `${s.eqns} equations` : "";
        return `<a class="px-tt ${xs.length ? "" : "is-new"}" data-l="${esc(PX.trainerPage(M.id, id))}" style="--c:${col}"><span class="px-tt-top"><span class="px-tt-ic">${ic}</span>${ac != null ? `<span class="px-tt-acc" style="color:${ac >= 75 ? "#34d399" : ac >= 50 ? "#f5c542" : "#f87171"}">${ac}%</span>` : `<span class="px-tt-new">new</span>`}</span><b>${esc(name)}</b><em>${esc(desc)}</em><span class="px-tt-foot">${b ? `${PX.bar(a, b, col)}<small>${a}/${b}</small>` : `<small class="px-tt-x">${esc(extra)}</small>`}</span></a>`; };
      if (o.compact) {
        root.innerHTML = `<div class="px-tstrip">${GROUPS.flatMap(([, col, ids]) => ids.map(id => tile(id, col))).join("")}</div><a class="px-tall" data-l="${M.id} Trainers">All 15 trainers, grouped ›</a>`;
      } else {
        const tried = A.length, ac = acc(A);
        const weakest = [["deftest", s.defsL, s.defs], ["eqnrecall", s.eqnsL, s.eqns], ["derivs", s.dersL, s.ders], ["qbank", s.qsD, s.qs], ["cards", s.cardsL, s.cards]].filter(r => r[2]).sort((x, y) => x[1] / x[2] - y[1] / y[2])[0];
        const rec = today ? (Mi >= 5 ? "redo" : weakest ? weakest[0] : "qbank") : "daily";
        const recT = PX.TRAINERS.find(t => t[0] === rec);
        root.innerHTML = `<div class="px-th"><div class="px-th-l"><div class="px-eyebrow">${M.emoji} ${esc(M.short)} · 15 trainers</div><div class="px-th-rec"><span>Best next step</span><a class="ot-btn is-main" data-l="${esc(PX.trainerPage(M.id, rec))}">${recT[2]} ${esc(recT[1])} ›</a></div></div>
          <div class="px-th-n"><div><b>${tried}</b><span>answers</span></div><div><b>${ac == null ? "–" : ac + "%"}</b><span>accuracy</span></div><div><b>${s.defsL}<small>/${s.defs}</small></b><span>defs learnt</span></div><div><b>${Mi}</b><span>to redo</span></div></div></div>`
          + GROUPS.map(([g, col, ids]) => `<div class="px-tg"><div class="px-tg-h" style="--c:${col}">${esc(g)}</div><div class="px-tgrid2">${ids.map(id => tile(id, col)).join("")}</div></div>`).join("");
      }
      PX.link(root);
    }
  }
}
