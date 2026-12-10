// Question bank: practise exam-style questions. Written answers are typed and auto-marked against the mark scheme (change the mark or self-mark).  await dv.view("_Scripts/qbank")
// Data: _Data/qbank.json. Results: _Data/qbank-results.json {id: {n, got, marks, last, ch, type, box}}. Activity: _Data/activity.json
const QB_RES = "_Data/qbank-results.json", QB_ACT = "_Data/activity.json";
const qbEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const QB_TYPES = { mcq: "Multiple choice", short: "Short answer", calc: "Calculation", explain: "Explain", mechanism: "Mechanism", synthesis: "Synthesis", spectroscopy: "Spectroscopy", data: "Data" };
if (typeof dv !== "undefined") {
  const ocMiss = async (src, q, a, c) => { const ad2 = app.vault.adapter; let m = []; try { if (await ad2.exists("_Data/auto-mistakes.json")) m = JSON.parse(await ad2.read("_Data/auto-mistakes.json")); } catch (e) {} if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src, q, a, c }); await ad2.write("_Data/auto-mistakes.json", JSON.stringify(m.slice(-400))); };
  const ad = app.vault.adapter;
  await dv.view("_Scripts/automark");
  const Q = JSON.parse(await ad.read("_Data/qbank.json"));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const logAct = async (k, s, c) => { const a = await rj(QB_ACT, []); a.push({ t: Date.now(), k, s, c }); await wj(QB_ACT, a.slice(-20000)); };
  const img = p => { const f = app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const rich = s => qbEsc(s).replace(/@@img:(.+?)\|(.*?)@@/g, (_, p, c) => `<figure class="qb-fig"><img src="${img(p)}">${c ? `<figcaption>${c}</figcaption>` : ""}</figure>`)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+?)\*/g, "$1<i>$2</i>").replace(/\n/g, "<br>");
  let res = await rj(QB_RES, {});
  const st = JSON.parse(localStorage.getItem("oc-qb") || "{}");
  let fC = st.c || "all", fT = st.t || "all", fL = st.l || "all", fS = st.s || "all", cur = null, shown = false, pickMcq = null, ticks = [];
  const root = dv.container.createDiv({ cls: "ot qb" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const filt = root.createDiv({ cls: "ot-panel ot-row" });
  const sel = (label, opts, v) => { const s = filt.createEl("select", { cls: "dropdown" }); for (const [k, t] of opts) s.createEl("option", { text: t, value: k }); s.value = v; return s; };
  const chs = [...new Set(Q.map(q => q.chapter))].sort((a, b) => a - b);
  filt.createSpan({ cls: "ot-k", text: "Practise" });
  const sC = sel("ch", [["all", "All chapters"], ...chs.map(c => [String(c), `Ch ${c} · ${(Q.find(q => q.chapter === c) || {}).title || ""}`])], fC);
  const sT = sel("type", [["all", "Any type"], ...Object.entries(QB_TYPES)], fT);
  const sL = sel("lvl", [["all", "Any level"], ["1", "Level 1 · recall"], ["2", "Level 2 · apply"], ["3", "Level 3 · stretch"]], fL);
  const sS = sel("st", [["all", "All questions"], ["new", "Not tried yet"], ["weak", "Dropped marks last time"]], fS);
  const nextB = filt.createEl("button", { cls: "ot-btn is-main", text: "Next question ▶" });
  const card = root.createDiv({ cls: "ot-panel qb-card" });
  const pool = () => Q.filter(q => (fC === "all" || String(q.chapter) === fC) && (fT === "all" || q.type === fT) && (fL === "all" || String(q.level) === fL)
    && (fS === "all" || (fS === "new" ? !res[q.id] : res[q.id] && res[q.id].got < res[q.id].marks)));
  const due = r => r.last + [0, 1, 3, 7, 16, 35][Math.min(r.box || 0, 5)] * 864e5;
  const pick = () => {
    const P = pool().filter(q => !cur || q.id !== cur.id || pool().length === 1); if (!P.length) return null;
    const now = Date.now(), w = P.map(q => { const r = res[q.id]; if (!r) return 3; return now >= due(r) ? (r.got < r.marks ? 4 : 2) : 0.1; });
    let t = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < P.length; i++) { t -= w[i]; if (t <= 0) return P[i]; } return P[P.length - 1];
  };
  const drawStats = () => {
    const P = pool(), seen = P.filter(q => res[q.id]), got = seen.reduce((s, q) => s + res[q.id].got, 0), mk = seen.reduce((s, q) => s + res[q.id].marks, 0);
    stats.innerHTML = `<div class="ot-stat"><b>${seen.length}<small>/${P.length}</small></b><span>questions tried</span></div><div class="ot-stat"><b>${mk ? Math.round(100 * got / mk) + "%" : "–"}</b><span>marks gained (latest go)</span></div><div class="ot-stat"><b>${seen.filter(q => res[q.id].got === res[q.id].marks).length}</b><span>full marks</span></div><div class="ot-stat"><b>${seen.filter(q => Date.now() >= due(res[q.id])).length}</b><span>due again</span></div>`;
  };
  const save = async got => {
    res = await rj(QB_RES, {}); const x = res[cur.id] = res[cur.id] || { n: 0, box: 0 };
    x.n++; x.got = got; x.marks = cur.marks; x.last = Date.now(); x.ch = cur.chapter; x.type = cur.type;
    x.box = got >= cur.marks ? (x.box || 0) + 1 : got > 0 ? Math.max(1, (x.box || 0) - 1) : 0;
    await wj(QB_RES, res); await logAct("qbank", cur.marks ? got / cur.marks : 0, cur.chapter);
    if (got < cur.marks) await ocMiss("Question Bank", cur.q.replace(/@@img:.*?@@/g, "(structure)").replace(/\s*\[\d+\]\s*$/, "") + (cur.type === "mcq" && cur.options ? " " + cur.options.map((o, i) => "ABCD"[i] + ") " + o).join("  ") : ""), (cur.type === "mcq" ? cur.answer + ". " : "") + cur.ms.join(" ").replace(/@@img:.*?@@/g, "(structure)"), cur.chapter);
  };
  const drawCard = () => {
    if (!cur) { card.innerHTML = `<p class="ot-muted">No questions match these filters.</p>`; return; }
    const q = cur, r = res[q.id], L = "ABCD";
    let h = `<div class="qb-h"><div><div class="qb-t">Chapter ${q.chapter} · ${qbEsc(q.title)}</div><div class="ot-muted">${qbEsc(q.topic || "")}</div></div>
      <div class="ot-row"><span class="ot-badge is-teal">${QB_TYPES[q.type] || q.type}</span><span class="ot-badge">Level ${q.level}</span><span class="ot-badge is-gold">${q.marks} mark${q.marks > 1 ? "s" : ""}</span></div></div>
      <div class="qb-q">${rich(q.q)}</div>`;
    if (q.type === "mcq" && q.options) {
      h += `<div class="qb-opts">${q.options.map((o, i) => { const k = L[i]; let c = ""; if (pickMcq != null) { if (k === q.answer) c = "is-right"; else if (k === pickMcq) c = "is-wrong"; } return `<button class="qb-opt ${c}" data-o="${k}" ${pickMcq != null ? "disabled" : ""}><b>${k}</b><span>${rich(o)}</span></button>`; }).join("")}</div>`;
      if (pickMcq != null) h += `<div class="qb-ms ${pickMcq === q.answer ? "is-good" : "is-bad"}"><div class="ot-k">${pickMcq === q.answer ? "✓ Correct" : `✗ The answer is ${q.answer}`}</div>${q.ms.map(m => `<div>${rich(m)}</div>`).join("")}${q.guidance ? `<div class="qb-g">${rich(q.guidance)}</div>` : ""}</div><div class="ot-row">${q.mlink ? `<a class="ot-link qb-m">open the mechanism</a>` : ""}<button class="ot-btn is-main qb-next" style="margin-left:auto">Next ▶</button></div>`;
      else h += `<div class="ot-muted">${r ? `Last time: ${r.got}/${r.marks}` : "New question"}</div>`;
    } else {
      card.innerHTML = h;
      const mlink = q.mlink ? `<a class="ot-link qb-m">open the mechanism</a>` : "";
      window.ocMark.widget(card, {
        key: "oc-qb-a-" + q.id, q: q.q, total: q.marks, rows: Math.min(10, 2 + q.marks * 2),
        points: q.ms.map(m => ({ t: m.replace(/✓/g, "").trim(), h: rich(m.replace(/\s*✓+\s*$/, "").replace(/✓/g, "")), m: Math.max(1, (m.match(/✓/g) || []).length) })),
        placeholder: q.type === "calc" ? "Show your working and give the final answer with units." : "Type your answer, then press Mark my answer (Ctrl+Enter).",
        last: r ? `Last time: ${r.got}/${r.marks}` : "New question",
        extra: (q.guidance ? `<div class="qb-g"><b>Examiner guidance.</b> ${rich(q.guidance)}</div>` : "") + mlink,
        onSave: async rr => { await save(rr.got); next(); }, onSkip: () => next(),
        after: box => { const m = box.querySelector(".qb-m"); if (m) m.onclick = () => app.workspace.openLinkText(q.mlink, "", true); }
      });
      return;
    }
    card.innerHTML = h;
    card.querySelectorAll(".qb-opt").forEach(b => b.onclick = async () => { pickMcq = b.dataset.o; await save(pickMcq === q.answer ? q.marks : 0); drawStats(); drawCard(); });
    const rv = card.querySelector(".qb-rev"); if (rv) rv.onclick = () => { shown = true; ticks = q.ms.map(() => false); drawCard(); };
    card.querySelectorAll(".qb-pt").forEach(l => l.onclick = () => { ticks[l.dataset.i] = !ticks[l.dataset.i]; drawCard(); });
    let extra = 0;
    const sc = card.querySelector(".qb-score"), base = () => Math.min(q.marks, ticks.filter(Boolean).length);
    const mi = card.querySelector(".qb-minus"), pl = card.querySelector(".qb-plus");
    if (mi) { mi.onclick = () => { extra = Math.max(-base(), extra - 1); sc.textContent = `${base() + extra} / ${q.marks}`; }; pl.onclick = () => { extra = Math.min(q.marks - base(), extra + 1); sc.textContent = `${base() + extra} / ${q.marks}`; }; }
    const sv = card.querySelector(".qb-save"); if (sv) sv.onclick = async () => { await save(base() + extra); next(); };
    const nx = card.querySelector(".qb-next"); if (nx) nx.onclick = next;
    const m = card.querySelector(".qb-m"); if (m) m.onclick = () => app.workspace.openLinkText(q.mlink, "", true);
  };
  const next = () => { cur = pick(); shown = false; pickMcq = null; ticks = []; drawStats(); drawCard(); };
  const keep = () => localStorage.setItem("oc-qb", JSON.stringify({ c: fC, t: fT, l: fL, s: fS }));
  sC.onchange = () => { fC = sC.value; keep(); next(); }; sT.onchange = () => { fT = sT.value; keep(); next(); };
  sL.onchange = () => { fL = sL.value; keep(); next(); }; sS.onchange = () => { fS = sS.value; keep(); next(); };
  nextB.onclick = next;
  next();
}
