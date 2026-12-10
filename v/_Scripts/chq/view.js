// Chapter Questions overview: every chapter's practice questions with done / auto-marked / score.  await dv.view("_Scripts/chq")
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const C = await rj("_Data/chapters.json", {}), R = await rj("_Data/chq-results.json", {}), T = await rj("_Data/questions.json", {});
  const rows = Object.entries(C).map(([n, c]) => {
    const rs = Object.entries(R).filter(([id, r]) => String(r.ch) === n || id.split("-")[0] === n).map(([, r]) => r);
    const got = rs.reduce((s, r) => s + r.got, 0), of = rs.reduce((s, r) => s + r.of, 0);
    return { n: Number(n), t: c.title, page: `${c.folder}/${String(n).padStart(2, "0")} Practice Questions`, q: c.questions || 0, done: Object.keys(T[n] || {}).length, marked: rs.length, pc: of ? Math.round(100 * got / of) : null };
  }).sort((a, b) => a.n - b.n);
  const tq = rows.reduce((s, r) => s + r.q, 0), td = rows.reduce((s, r) => s + Math.min(r.q, r.done), 0), tm = rows.reduce((s, r) => s + r.marked, 0);
  const all = Object.values(R), g = all.reduce((s, r) => s + r.got, 0), o = all.reduce((s, r) => s + r.of, 0);
  const root = dv.container.createDiv({ cls: "ot chq" });
  root.innerHTML = `<div class="ot-stats"><div class="ot-stat"><b>${td}<small>/${tq}</small></b><span>questions done</span></div><div class="ot-stat"><b>${tm}</b><span>answers marked</span></div><div class="ot-stat"><b>${o ? Math.round(100 * g / o) + "%" : "–"}</b><span>marks gained (latest)</span></div></div>
    <div class="chq-grid">${rows.map(r => `<a class="chq-c" data-l="${esc(r.page)}"><span class="chq-n">${r.n}</span><span class="chq-t"><b>${esc(r.t)}</b><em>${Math.min(r.q, r.done)}/${r.q} done · ${r.marked} marked${r.pc != null ? ` · ${r.pc}%` : ""}</em><i class="chq-bar"><u style="width:${r.q ? Math.round(100 * Math.min(r.q, r.done) / r.q) : 0}%"></u></i></span></a>`).join("")}</div>`;
  root.querySelectorAll(".chq-c").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", false); });
}
