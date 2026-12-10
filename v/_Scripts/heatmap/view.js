// Weak-spot heatmap.  await dv.view("_Scripts/heatmap")
const HM2_GC = n => n <= 8 ? "#f5c542" : n <= 14 ? "#f5c542" : n <= 20 ? "#f5c542" : n <= 24 ? "#f5c542" : n <= 29 ? "#4ade80" : "#f5c542";
const hxEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hxNum = s => { if (s == null || s === "") return null; const t = String(s).trim(), f = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); if (f) return (100 * Number(f[1])) / Number(f[2]); const p = t.match(/^(\d+(?:\.\d+)?)\s*%?$/); return p ? Number(p[1]) : null; };
const hxH = v => Math.round(Math.max(0, Math.min(100, v)) * 1.25);
const hxCol = v => v == null ? "transparent" : `hsla(${hxH(v)}, 75%, 50%, .26)`;
const hxTxt = v => v == null ? "var(--text-faint)" : `hsl(${hxH(v)}, 85%, 68%)`;
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const [chapters, papers, ep, rc, dr, qs, mk, sp] = await Promise.all([rj("_Data/chapters.json", {}), rj("_Data/papers.json", []), rj("_Data/exam-prep.json", {}), rj("_Data/recall.json", {}), rj("_Data/drill-results.json", {}), rj("_Data/questions.json", {}), rj("_Data/mistakes.json", []), rj("_Data/spectro-results.json", {})]);
  const qbr = await rj("_Data/qbank-results.json", {});
  const P = ep.papers || {};
  const chs = Object.keys(chapters).map(Number).sort((a, b) => a - b);
  const rows = chs.map(n => {
    const p = papers.find(x => x.chapter === n); const sc = p ? Object.values(P[p.paper] || {}).map(x => hxNum(x.s)).filter(v => v != null) : [];
    const paper = sc.length ? Math.max(...sc) : null;
    const rv = Object.values(rc[n] || {}).flatMap(d => Object.values(d)); const recall = rv.length ? 100 * rv.filter(Boolean).length / rv.length : null;
    const dv2 = Object.values(dr).filter(r => r.chapter === n), dn = dv2.reduce((s, r) => s + r.n, 0); const drill = dn ? 100 * dv2.reduce((s, r) => s + r.ok + 0.5 * r.part, 0) / dn : null;
    const qd = Object.keys(qs[n] || {}).length, qt = chapters[n].questions || 0; const ques = qd ? 100 * qd / qt : null;
    const qv = Object.values(qbr).filter(r => r.ch === n), qm = qv.reduce((s, r) => s + r.marks, 0); const qbank = qm ? 100 * qv.reduce((s, r) => s + r.got, 0) / qm : null;
    const mist = mk.filter(m => Number(m.chapter) === n).length;
    const parts = [paper, recall, drill, qbank].filter(v => v != null); let overall = parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : null;
    if (overall != null && mist) overall = Math.max(0, overall - 4 * mist);
    return { n, title: chapters[n].title, paper, recall, drill, qbank, ques, mist, overall };
  });
  const types = {};
  for (const r of Object.values(dr)) for (const t of r.type || []) { const x = types[t] = types[t] || { n: 0, ok: 0 }; x.n += r.n; x.ok += r.ok + 0.5 * r.part; }
  const tech = [["ms", "Mass spec"], ["ir", "IR"], ["h1", "¹H NMR"], ["c13", "¹³C NMR"], ["structure", "Structure"]].map(([k, t]) => { const a = Object.values(sp).filter(r => r.got && k in r.got); return [t, a.length ? 100 * a.filter(r => r.got[k]).length / a.length : null, a.length]; });
  const focus = rows.filter(r => r.overall != null).sort((a, b) => a.overall - b.overall).slice(0, 5);
  const untested = rows.filter(r => r.overall == null && (r.ques || 0) === 0).slice(0, 5);
  const cell = (v, suf = "%") => `<td class="hx-c" style="background:${hxCol(v)};color:${hxTxt(v)}">${v == null ? "·" : Math.round(v) + suf}</td>`;
  let h = `<div class="hx-top"><div class="ot-panel"><div class="ot-k">Focus next</div>${focus.length ? focus.map(r => `<a class="hx-f" data-l="${String(r.n).padStart(2, "0")} Simple Notes"><span style="--c:${HM2_GC(r.n)}">${r.n}</span><em>${hxEsc(r.title)}</em><b style="color:${hxTxt(r.overall)}">${Math.round(r.overall)}%</b></a>`).join("") : `<div class="ot-muted">No scores yet. Do a recall check, some drills or a paper and this fills in.</div>`}
    ${untested.length ? `<div class="ot-k" style="margin-top:8px">Not tested yet</div><div class="ot-row">${untested.map(r => `<a class="ot-chip" data-l="${String(r.n).padStart(2, "0")} Simple Notes">ch ${r.n}</a>`).join("")}</div>` : ""}</div>
    <div class="ot-panel"><div class="ot-k">Spectroscopy (trainer)</div>${tech.map(([t, v, n]) => `<div class="hx-bar"><span>${t}</span><div class="ot-bar"><i style="width:${v || 0}%;background:${hxTxt(v)}"></i></div><b>${v == null ? "–" : Math.round(v) + "%"}</b></div>`).join("")}</div></div>`;
  h += `<div class="ot-panel"><div class="ot-k">By chapter</div><table class="hx-t"><thead><tr><th>Chapter</th><th>Paper best</th><th>Recall</th><th>Drills</th><th>Q bank</th><th>Questions done</th><th>Mistakes</th><th>Overall</th></tr></thead><tbody>
    ${rows.map(r => `<tr><td><a class="hx-ch" data-l="${String(r.n).padStart(2, "0")} Simple Notes"><span style="--c:${HM2_GC(r.n)}">${r.n}</span>${hxEsc(r.title)}</a></td>${cell(r.paper)}${cell(r.recall)}${cell(r.drill)}${cell(r.qbank)}${cell(r.ques)}<td class="hx-c" style="background:${r.mist ? `rgba(251,113,133,${Math.min(0.85, 0.2 + r.mist * 0.12)})` : "transparent"}">${r.mist || "·"}</td>${cell(r.overall)}</tr>`).join("")}</tbody></table></div>`;
  const tk = Object.keys(types).sort((a, b) => types[a].ok / types[a].n - types[b].ok / types[b].n);
  h += `<div class="ot-panel"><div class="ot-k">By mechanism type (from drills)</div>${tk.length ? `<div class="hx-types">${tk.map(t => { const v = 100 * types[t].ok / types[t].n; return `<div class="hx-ty" style="background:${hxCol(v)};color:${hxTxt(v)}"><b>${Math.round(v)}%</b><span>${hxEsc(t)}</span><em>${types[t].n} tries</em></div>`; }).join("")}</div>` : `<div class="ot-muted">Do some [[Mechanism Drills]] to fill this in.</div>`}</div>`;
  const box = dv.container.createDiv({ cls: "ot hx" }); box.innerHTML = h;
  box.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", false); });
}
