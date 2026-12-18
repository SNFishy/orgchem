// Patched by gen_field_content.py: field topic questions show 'Question N' and 'Mark scheme'.
// Practice questions one at a time: type an answer, it is auto-marked against the book answer (change the mark or self-mark).  await dv.view("_Scripts/qflip", {chapter: 8})
// Questions: _Data/q/NN.json [{id, k: in|end, g, md}]. Ticks: _Data/questions.json {chapter: {id: time}} (same file Home counts).
const QF_FILE = "_Data/questions.json";
if (typeof dv !== "undefined") {
  const ch = String(input && input.chapter || ""), ad = app.vault.adapter, KEY = "oc-qf-" + ch, RES = "_Data/chq-results.json";
  await dv.view("_Scripts/automark");
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  let RS = await rj(RES, {});
  const Q = JSON.parse(await ad.read(`_Data/q/${ch.padStart(2, "0")}.json`));
  const load = async () => { try { if (await ad.exists(QF_FILE)) return JSON.parse(await ad.read(QF_FILE)); } catch (e) {} return {}; };
  let T = (await load())[ch] || {}, st = Object.assign({ i: 0, f: "all" }, JSON.parse(localStorage.getItem(KEY) || "{}"));
  const root = dv.container.createDiv({ cls: "ot qf" });
  const top = root.createDiv({ cls: "qf-top" });
  const grid = root.createDiv({ cls: "qf-grid" });
  const card = root.createDiv({ cls: "qf-card" });
  const list = () => Q.filter(q => st.f === "all" || (st.f === "todo" ? !T[q.id] : q.k === st.f));
  const keep = () => localStorage.setItem(KEY, JSON.stringify(st));
  const draw = () => {
    const L = list(); if (st.i >= L.length) st.i = 0; const q = L[st.i], done = Q.filter(x => T[x.id]).length;
    top.innerHTML = `<div class="qf-prog"><b>${done}/${Q.length}</b><span>done</span><div class="ot-bar"><i style="width:${100 * done / Q.length}%"></i></div></div>`;
    const f = top.createDiv({ cls: "qf-f" });
    for (const [k, t] of [["all", "All"], ["todo", "Not done"], ["in", "In-text"], ["end", "End of chapter"]]) { const b = f.createEl("button", { cls: "ot-chip" + (st.f === k ? " is-on" : ""), text: t }); b.onclick = () => { st.f = k; st.i = 0; keep(); draw(); }; }
    grid.empty();
    L.forEach((x, i) => { const b = grid.createEl("button", { cls: "qf-n" + (T[x.id] ? (RS[x.id] ? (RS[x.id].got >= RS[x.id].of ? " is-done" : " is-part") : " is-done") : "") + (i === st.i ? " is-cur" : "") + (x.k === "end" ? " is-end" : ""), text: x.id.split("-").pop() }); b.title = `Problem ${x.id}${x.g ? " · " + x.g : ""}`; b.onclick = () => { st.i = i; keep(); draw(); }; });
    card.empty();
    if (!q) { card.createDiv({ cls: "ot-muted", text: "Nothing left in this filter. 🎉" }); return; }
    const h = card.createDiv({ cls: "qf-h" });
    h.createEl("b", { text: q.lab ? `Question ${q.id.split("-").pop()}` : `Problem ${q.id}` }); if (q.g) h.createSpan({ cls: "ot-muted", text: q.g });
    h.createSpan({ cls: "ot-badge", text: q.lab ? (q.k === "in" ? "core" : "stretch") : q.k === "in" ? "in-text" : "end of chapter" });
    const body = card.createDiv({ cls: "qf-body" });
    const R = window.ocMark.refPoints(q.md);
    const el = dv.el("div", R ? R.question : q.md, { cls: "qf-md" }); body.appendChild(el);
    if (R) {
      const last = RS[q.id];
      const OC = window.ocMark;
      OC.widget(body, {
        key: "oc-qf-a-" + q.id, q: R.question, rows: 5,
        placeholder: R.points.length > 1 && R.points[0].part ? "Answer each part on its own line: (a) … (b) … — then press Mark my answer." : "Type your answer, then press Mark my answer (Ctrl+Enter).",
        points: R.points.map(p => ({ t: p.t, part: p.part, h: p.h || (OC.md(p.t.replace(/!\[\[.*?\]\]/g, "").trim()) + (/!\[\[/.test(p.t) ? ` <i class="ot-muted">(includes a drawing: see below)</i>` : "")) })),
        model: inner => { const m = dv.el("div", R.ref, { cls: "qf-md" }); inner.appendChild(m); },
        modelLabel: q.lab ? q.lab : R.kind === "book" ? "Book answer" : "Worked solution (the book gives no answer)",
        extra: `<p class="ot-muted">Answers that are drawings or structures can't be read by the marker: tap those points yourself.</p>`,
        last: last ? `Last time: ${last.got}/${last.of}` : "",
        onSave: async r => {
          RS = await rj(RES, {}); const p = RS[q.id] || { n: 0 };
          RS[q.id] = { n: p.n + 1, got: r.got, of: r.of, t: Date.now(), ch: Number(ch), auto: r.auto, mode: r.mode };
          await wj(RES, RS);
          const A = await rj("_Data/activity.json", []); A.push({ t: Date.now(), k: "chq", s: r.of ? r.got / r.of : 0, c: Number(ch) }); await wj("_Data/activity.json", A.slice(-20000));
          if (r.got < r.of) { const M2 = await rj("_Data/auto-mistakes.json", []); const qq = `Problem ${q.id}: ${R.question.replace(/!\[\[.*?\]\]/g, "(structure)").replace(/\s+/g, " ").slice(0, 300)}`; if (!M2.some(x => x.q === qq)) M2.push({ t: Date.now(), src: "Chapter questions", q: qq, a: R.ref.replace(/!\[\[.*?\]\]/g, "(structure)").replace(/\*\*/g, "").slice(0, 600), c: Number(ch) }); await wj("_Data/auto-mistakes.json", M2.slice(-400)); }
          const d = await load(), t = (d[ch] = d[ch] || {}); if (!t[q.id]) { t[q.id] = Date.now(); await ad.write(QF_FILE, JSON.stringify(d, null, 1)); } T = t;
          if (st.f !== "todo" && st.i < L.length - 1) st.i++; keep(); draw();
        }
      });
    }
    const nav = card.createDiv({ cls: "qf-nav" });
    const pv = nav.createEl("button", { cls: "ot-btn", text: "◀ Previous" }); pv.disabled = st.i === 0; pv.onclick = () => { st.i--; keep(); draw(); };
    const tk = nav.createEl("button", { cls: "ot-btn " + (T[q.id] ? "is-good" : ""), text: T[q.id] ? "✓ Done" : "Mark done" });
    tk.onclick = async () => { const d = await load(), t = (d[ch] = d[ch] || {}); if (t[q.id]) delete t[q.id]; else t[q.id] = Date.now(); if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(QF_FILE, JSON.stringify(d, null, 1)); T = t; if (t[q.id] && st.f !== "todo" && st.i < L.length - 1) st.i++; keep(); draw(); };
    const nx = nav.createEl("button", { cls: "ot-btn is-main", text: "Next ▶" }); nx.disabled = st.i >= L.length - 1; nx.onclick = () => { st.i++; keep(); draw(); };
    nav.createSpan({ cls: "ot-muted qf-pos", text: `${st.i + 1} of ${L.length}` });
  };
  draw();
}
