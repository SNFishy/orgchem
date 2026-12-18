// Past Paper Tracker: every real OCR chemistry paper (OCR A, OCR B Salters, AS and the old F32x units) with links to the
// question paper, mark scheme and examiner's report, a score box, a rough grade and a "sit this next" pick.
// Data: _Data/pastpapers.json (built by build/gen_papers.py). Scores: _Data/pp-scores.json {id: {s, t}}.
// Activity: {k: "paper", s: fraction, c: id} in _Data/activity.json.
const PP_SC = "_Data/pp-scores.json", PP_ACT = "_Data/activity.json", PP_SPEC = "ocapp:ppspec";
const ppEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// rough A-level boundaries as a share of the marks; real ones vary by series
const PP_GRADES = [["A*", .76], ["A", .64], ["B", .52], ["C", .41], ["D", .31], ["E", .21]];
const ppGrade = f => (PP_GRADES.find(g => f >= g[1]) || ["U"])[0];

if (typeof dv !== "undefined") await (async () => {
  const ad = app.vault.adapter, root = dv.container;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, x) => ad.write(p, JSON.stringify(x));
  const D = await rj("_Data/pastpapers.json", { papers: [] }), P = D.papers || [];
  let S = await rj(PP_SC, {});
  const specs = [...new Set(P.map(p => p.spec))];
  let spec = localStorage.getItem(PP_SPEC); if (!specs.includes(spec)) spec = specs[0];
  root.innerHTML = ""; const box = root.createDiv({ cls: "pp" });

  const save = async (p, val) => {
    if (val == null) delete S[p.id]; else S[p.id] = { s: val, t: Date.now() };
    await wj(PP_SC, S);
    if (val != null) { const A = await rj(PP_ACT, []); A.push({ t: Date.now(), k: "paper", s: +(val / p.marks).toFixed(3), c: p.id }); await wj(PP_ACT, A); }
  };
  const draw = () => {
    const mine = P.filter(p => S[p.id]), list = P.filter(p => p.spec === spec);
    const avg = mine.length ? mine.reduce((a, p) => a + S[p.id].s / p.marks, 0) / mine.length : 0;
    const hrs = mine.reduce((a, p) => a + p.min, 0) / 60;
    const next = list.filter(p => !S[p.id] && p.series !== "Specimen").sort((a, b) => a.sort - b.sort)[0] || list.find(p => !S[p.id]);
    const codes = [...new Set(list.map(p => p.code))];
    box.innerHTML = `
      <div class="pp-tiles">
        <div class="pp-t c1"><b>${P.length}</b><small>real papers</small></div>
        <div class="pp-t c2"><b>${mine.length}</b><small>sat so far</small></div>
        <div class="pp-t c3"><b>${mine.length ? Math.round(avg * 100) + "%" : "–"}</b><small>average${mine.length ? ` · about ${ppGrade(avg)}` : ""}</small></div>
        <div class="pp-t c4"><b>${hrs ? (hrs < 10 ? hrs.toFixed(1) : Math.round(hrs)) : 0} h</b><small>exam time done</small></div>
      </div>
      <div class="pp-specs">${specs.map(s => `<button data-spec="${ppEsc(s)}" class="${s === spec ? "is-on" : ""}">${ppEsc(s)}</button>`).join("")}</div>
      ${next ? `<div class="pp-next"><span class="pp-next-ic">🎯</span><span class="pp-next-t"><small>Sit this one next</small><b>${ppEsc(next.code)} ${ppEsc(next.series)}</b><span>${ppEsc(next.title)} · ${next.marks} marks · ${Math.floor(next.min / 60)} h ${next.min % 60 ? (next.min % 60) + " min" : ""}</span></span>
        <span class="pp-next-go"><a class="pp-btn is-main" href="${next.qp}" target="_blank" rel="noopener">Open paper</a>${next.ms ? `<a class="pp-btn" href="${next.ms}" target="_blank" rel="noopener">Mark scheme</a>` : ""}</span></div>` : ""}
      ${codes.map(code => { const ps = list.filter(p => p.code === code), done = ps.filter(p => S[p.id]).length;
        return `<section class="pp-sec"><header><span><b>${ppEsc(code)}</b> ${ppEsc(ps[0].title)}</span><small>${ps[0].marks} marks · ${done} of ${ps.length} done</small><i style="--w:${ps.length ? done / ps.length * 100 : 0}%"></i></header>
          ${ps.map(p => { const r = S[p.id], f = r ? r.s / p.marks : 0;
            return `<div class="pp-row ${r ? "is-done" : ""}" data-id="${p.id}"><span class="pp-ser">${ppEsc(p.series)}</span>
              <span class="pp-links"><a href="${p.qp}" target="_blank" rel="noopener">Paper</a>${p.ms ? `<a href="${p.ms}" target="_blank" rel="noopener">Mark scheme</a>` : ""}${p.er ? `<a href="${p.er}" target="_blank" rel="noopener">Examiner's report</a>` : ""}${p.insert ? `<a href="${p.insert}" target="_blank" rel="noopener">Insert</a>` : ""}</span>
              <span class="pp-score"><input type="number" inputmode="numeric" min="0" max="${p.marks}" placeholder="–" value="${r ? r.s : ""}" aria-label="Your mark"><small>/ ${p.marks}</small>${r ? `<em class="pp-g g-${ppGrade(f).replace("*", "s")}">${Math.round(f * 100)}% · ${ppGrade(f)}</em>` : ""}</span></div>`; }).join("")}</section>`; }).join("")}
      <p class="pp-note">Papers, mark schemes and examiner's reports open on Physics &amp; Maths Tutor. Type your mark when you've marked a paper; grades are rough, as real boundaries change each year.</p>`;
    box.querySelectorAll("[data-spec]").forEach(b => b.onclick = () => { spec = b.dataset.spec; localStorage.setItem(PP_SPEC, spec); draw(); });
    box.querySelectorAll(".pp-row input").forEach(inp => inp.onchange = async () => {
      const p = P.find(x => x.id === inp.closest(".pp-row").dataset.id); const v = inp.value === "" ? null : Math.max(0, Math.min(p.marks, Math.round(+inp.value)));
      await save(p, v); draw(); try { new Notice(v == null ? "Mark cleared" : `Saved: ${v}/${p.marks}, about ${ppGrade(v / p.marks)}`); } catch (e) {}
    });
  };
  draw();
})();
