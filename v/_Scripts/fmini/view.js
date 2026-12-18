// Mini papers for one field (generated from _Scripts/mini by gen_field_content.py).
// 30-minute mixed mini-papers from the Question Bank: 30 marks drawn across chapters, timed, then auto-marked against the mark scheme (you can change any mark).
// Results: _Data/mini-results.json {seed: {t, got, of, secs}}. Each finished paper also logs {k:"mini", s} to _Data/activity.json.
const MP_RES = "_Data/mini-results-" + input.field + ".json", MP_KEY = "oc-mini-" + input.field;
const mpEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  await dv.view("_Scripts/automark");
  const msPts = q => (q.ms || []).map(m => ({ t: m.replace(/✓/g, "").trim(), m: Math.max(1, (m.match(/✓/g) || []).length) }));
  const autoMark = q => { const P = msPts(q), r = window.ocMark.mark(st.ans[q.id] || "", P, { q: q.q }); return { ticks: r.map(x => x.ok), got: Math.min(q.marks, P.reduce((t, p, i) => t + (r[i].ok ? p.m : 0), 0)) }; };
  const Q = (await rj(input.bank, [])).filter(q => !q.mech && q.marks <= 4);
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const build = seed => { // ~6 one-mark MCQs first, then written questions; max 2 per chapter; 30 marks
    const r = rng(seed * 7919), pool = Q.slice().sort(() => r() - .5), per = {}, out = []; let m = 0;
    const take = q => { per[q.chapter] = (per[q.chapter] || 0) + 1; out.push(q); m += q.marks; };
    for (const q of pool) { if (out.length >= 6) break; if (q.type === "mcq" && (per[q.chapter] || 0) < 1) take(q); }
    for (const q of pool) { if (m >= 30) break; if (out.includes(q) || q.type === "mcq" || (per[q.chapter] || 0) >= 2 || m + q.marks > 30) continue; take(q); }
    for (const q of pool) { if (m >= 30) break; if (!out.includes(q) && m + q.marks <= 30) take(q); }
    return out;
  };
  const box = dv.container.createDiv({ cls: "ot mp" });
  let st = Object.assign({ seed: 0, start: 0, ans: {}, marks: {}, done: false }, JSON.parse(localStorage.getItem(MP_KEY) || "{}"));
  const save = () => localStorage.setItem(MP_KEY, JSON.stringify(st));
  let tick = null;
  const md = (txt, el) => dv.el("div", txt, { container: el, cls: "mp-md" });
  const draw = async () => {
    const R = await rj(MP_RES, {}); box.empty(); if (tick) { clearInterval(tick); tick = null; }
    if (!st.seed) { // lobby
      const hist = Object.entries(R).sort((a, b) => b[1].t - a[1].t);
      const lob = box.createDiv({ cls: "mp-lobby" });
      lob.innerHTML = `<div class="mp-hero"><div class="mp-clock">30<small>min</small></div><div><b>Mixed ${input.label} mini-paper</b><span>30 marks from across all ${input.n} ${input.label} topics: a short multiple-choice section, then written answers. Timed, then auto-marked against the mark scheme; you can change any mark.</span></div></div>`;
      const go = lob.createDiv({ cls: "mp-go" });
      const nb = go.createEl("button", { cls: "mp-main", text: "▶ Start a new mini-paper" });
      nb.onclick = () => { let s = 1; while (R[s]) s++; st = { seed: s, start: Date.now(), ans: {}, marks: {}, done: false }; save(); draw(); };
      if (hist.length) {
        const best = Math.max(...hist.map(([, x]) => x.got / x.of)), avg = hist.reduce((t, [, x]) => t + x.got / x.of, 0) / hist.length;
        const hs = lob.createDiv({ cls: "ot-panel mp-hist" });
        hs.innerHTML = `<div class="ot-k">Your mini-papers · ${hist.length} sat · average ${Math.round(100 * avg)}% · best ${Math.round(100 * best)}%</div>` + hist.slice(0, 12).map(([s, x]) => `<div class="mp-h"><span>Paper ${s}</span><div class="mp-bar"><i style="width:${Math.round(100 * x.got / x.of)}%"></i></div><b>${x.got}/${x.of}</b><em>${new Date(x.t).toLocaleDateString(undefined, { day: "numeric", month: "short" })} · ${Math.round(x.secs / 60)} min</em><button data-s="${s}">Redo</button></div>`).join("");
        hs.querySelectorAll("button[data-s]").forEach(b => b.onclick = () => { st = { seed: Number(b.dataset.s), start: Date.now(), ans: {}, marks: {}, done: false }; save(); draw(); });
      }
      return;
    }
    const P = build(st.seed), total = P.reduce((t, q) => t + q.marks, 0);
    const head = box.createDiv({ cls: "mp-head" });
    const left = () => Math.max(0, 30 * 60 - Math.floor((Date.now() - st.start) / 1000));
    const clock = head.createDiv({ cls: "mp-timer" });
    const upd = () => { const s = st.done ? (st.secs || 0) : left(); clock.setText(st.done ? `Finished in ${Math.round(s / 60)} min` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} left`); clock.toggleClass("is-low", !st.done && s < 300); };
    upd(); if (!st.done) tick = setInterval(() => { if (!box.isConnected) { clearInterval(tick); return; } upd(); }, 1000);
    head.createDiv({ cls: "mp-title", text: `Mini-paper ${st.seed} · ${P.length} questions · ${total} marks` });
    const quit = head.createEl("button", { text: st.done ? "Back to papers" : "Abandon" }); quit.onclick = () => { st = { seed: 0 }; save(); draw(); };
    P.forEach((q, i) => {
      const card = box.createDiv({ cls: "mp-q" });
      const top = card.createDiv({ cls: "mp-qh" }); top.createEl("b", { text: String(i + 1) }); top.createSpan({ cls: "mp-ch", text: q.title }); top.createEl("em", { text: `[${q.marks}]` });
      md(q.q.replace(/\s*\[\d+\]\s*$/, ""), card);
      if (q.options) {
        const opts = card.createDiv({ cls: "mp-opts" });
        q.options.forEach((o, j) => { const L = "ABCD"[j], b = opts.createEl("button", { cls: "mp-o" + (st.ans[q.id] === L ? " is-on" : "") + (st.done && q.answer === L ? " is-right" : "") + (st.done && st.ans[q.id] === L && q.answer !== L ? " is-wrong" : "") });
          b.createEl("b", { text: L }); b.createSpan({ text: o }); b.disabled = st.done; b.onclick = () => { st.ans[q.id] = L; save(); draw(); }; });
      } else {
        const ta = card.createEl("textarea", { cls: "mp-ta" }); ta.rows = Math.max(2, q.marks * 2); ta.value = st.ans[q.id] || ""; ta.placeholder = "Write your answer…"; ta.disabled = st.done;
        ta.oninput = () => { st.ans[q.id] = ta.value; save(); };
      }
      if (st.done) {
        const ms = card.createDiv({ cls: "mp-ms" }); ms.createDiv({ cls: "ot-k", text: "Mark scheme" });
        if (q.options) md(`**Answer: ${q.answer}**\n` + (q.ms || []).map(x => "- " + x).join("\n") + (q.guidance ? `\n\n*${q.guidance}*` : ""), ms);
        else {
          const am = (st.am || {})[q.id] || [];
          (q.ms || []).forEach((x, j) => { const row = ms.createDiv({ cls: "mp-pt " + (am[j] ? "is-on" : "") }); row.createSpan({ cls: "mp-pbox", text: am[j] ? "✓" : "✗" }); md(x.replace(/✓/g, "").trim() + ` [${Math.max(1, (x.match(/✓/g) || []).length)}]`, row); });
          if (q.guidance) md(`*${q.guidance}*`, ms);
        }
        if (!q.options) {
          const mk = card.createDiv({ cls: "mp-mk" }); mk.createSpan({ text: (st.auto || {})[q.id] != null ? `Auto-marked ${(st.auto || {})[q.id]}/${q.marks}. Your mark:` : "Your mark:" });
          for (let v = 0; v <= q.marks; v++) { const b = mk.createEl("button", { text: String(v), cls: st.marks[q.id] === v ? "is-on" : "" }); b.onclick = () => { st.marks[q.id] = v; save(); draw(); }; }
        }
      }
    });
    const foot = box.createDiv({ cls: "mp-foot" });
    if (!st.done) {
      const fin = foot.createEl("button", { cls: "mp-main", text: "Finish and mark" });
      fin.onclick = () => { st.done = true; st.secs = Math.round((Date.now() - st.start) / 1000); st.am = {}; st.auto = {}; for (const q of P) { if (q.options) st.marks[q.id] = st.ans[q.id] === q.answer ? 1 : 0; else { const a = autoMark(q); st.am[q.id] = a.ticks; st.auto[q.id] = a.got; st.marks[q.id] = a.got; } } save(); draw(); };
    } else {
      const got = P.reduce((t, q) => t + (st.marks[q.id] || 0), 0), unmarked = P.filter(q => st.marks[q.id] == null).length;
      foot.createDiv({ cls: "mp-score", text: unmarked ? `${got}/${total} so far · mark ${unmarked} more answer${unmarked > 1 ? "s" : ""}` : `${got}/${total} · ${Math.round(100 * got / total)}%` });
      if (!unmarked) {
        const sv = foot.createEl("button", { cls: "mp-main", text: R[st.seed] && R[st.seed].t >= st.start ? "Saved ✓" : "Save result" });
        sv.onclick = async () => {
          const R2 = await rj(MP_RES, {}); R2[st.seed] = { t: Date.now(), got, of: total, secs: st.secs }; await wj(MP_RES, R2);
          const A = await rj("_Data/activity.json", []); for (const q of P) A.push({ t: Date.now(), k: "mini", s: (st.marks[q.id] || 0) / q.marks, c: 0, f: input.field }); await wj("_Data/activity.json", A.slice(-20000));
          new Notice(`Mini-paper ${st.seed} saved: ${got}/${total}`); st = { seed: 0 }; save(); draw();
        };
      }
    }
  };
  await draw();
}
