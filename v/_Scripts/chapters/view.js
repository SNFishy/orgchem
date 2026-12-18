// Patched by gen_field_content.py: input.cols / input.unit, c.num / c.sub, Overview column; counts only the chapters in parts.
// Chapter directory grouped into parts.  await dv.view("_Scripts/chapters", {parts: [[name, from, to], ...]})
const CP_COLS = (typeof input !== "undefined" && input && input.cols) || ["Source", "Simple", "Mechs", "Cards", "Questions", "Paper"];
const CP_PAGE = { Source: "Source Notes", Textbook: "Source Notes", Simple: "Simple Notes", Mechs: "Mechanisms", Cards: "Flashcards", Questions: "Practice Questions", Paper: "Exam Paper", Overview: "" };
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  const ad = app.vault.adapter, esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const [chapters, papers, ep] = await Promise.all([rj("_Data/chapters.json", {}), rj("_Data/papers.json", []), rj("_Data/exam-prep.json", {})]);
  const T = (ep.topics || {}).OC || {}, P = ep.papers || {};
  const num = s => { const t = String(s == null ? "" : s).trim(), f = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/); if (f) return 100 * f[1] / f[2]; const p = t.match(/^(\d+(?:\.\d+)?)\s*%?$/); return p ? Number(p[1]) : null; };
  const nn = n => String(n).padStart(2, "0");
  const ring = (v, S = 40, w = 3.5) => { const r = (S - w) / 2, C = 2 * Math.PI * r; return `<svg width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><circle cx="${S / 2}" cy="${S / 2}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="${w}"/>${v > 0 ? `<circle cx="${S / 2}" cy="${S / 2}" r="${r}" fill="none" stroke="var(--oc-accent, #f5c542)" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C * v).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${S / 2} ${S / 2})"/>` : ""}</svg>`; };
  const parts = (input && input.parts) || [["All chapters", 1, 99]];
  let filter = localStorage.getItem("oc-chf") || "All";
  const root = dv.container.createDiv({ cls: "cp" });
  const draw = () => {
    const all = Object.keys(chapters).map(Number).filter(n => parts.some(p => n >= p[1] && n <= p[2])).sort((a, b) => a - b);
    const done = n => CP_COLS.filter(c => T[`${nn(n)}|${c}`]).length;
    const tot = all.reduce((s, n) => s + done(n), 0), max = all.length * CP_COLS.length;
    let h = `<div class="cp-bar"><div class="cp-prog"><b>${Math.round(100 * tot / (max || 1))}%</b><span>of all ${input && input.unit ? 'topic' : 'chapter'} steps ticked</span><div class="cp-pb"><i style="width:${100 * tot / (max || 1)}%"></i></div></div>
      <div class="cp-f">${["All", "Not started", "In progress", "Done"].map(f => `<button class="cp-chip ${filter === f ? "is-on" : ""}" data-f="${f}">${f}</button>`).join("")}</div></div>`;
    for (const [name, a, b] of parts) {
      const ns = all.filter(n => n >= a && n <= b).filter(n => { const d = done(n); return filter === "All" || (filter === "Not started" && d === 0) || (filter === "In progress" && d > 0 && d < 6) || (filter === "Done" && d === 6); });
      if (!ns.length) continue;
      h += `<div class="cp-part"><div class="cp-ph"><span>${esc(name)}</span><em>${input && input.unit ? input.unit : `Chapters ${a}–${Math.min(b, all[all.length - 1])}`}</em></div><div class="cp-grid">`;
      for (const n of ns) {
        const c = chapters[n], d = done(n), p = papers.find(x => x.chapter === n), sc = p ? Object.values(P[p.paper] || {}).map(x => num(x && x.s)).filter(v => v != null) : [];
        const best = sc.length ? Math.round(Math.max(...sc)) : null;
        h += `<div class="cp-card ${d === 6 ? "is-done" : ""}"><div class="cp-top" data-l="${nn(n)} Simple Notes"><span class="cp-ring" title="${d} of 6 steps ticked">${ring(d / 6)}<b>${c.num || n}</b></span><div class="cp-tt"><b>${esc(c.title)}</b><em>${c.sub || `${c.mechanisms} mechanisms · ${c.cards} cards · ${c.questions} questions`}</em></div>${best != null ? `<span class="cp-best" title="Best paper score">${best}%</span>` : ""}</div>
          <div class="cp-steps">${CP_COLS.map(col => `<a class="cp-s ${T[`${nn(n)}|${col}`] ? "is-on" : ""}" data-l="${CP_PAGE[col] ? nn(n) + " " + CP_PAGE[col] : c.title}" title="${CP_PAGE[col] || "Overview"}">${T[`${nn(n)}|${col}`] ? "✓ " : ""}${col}</a>`).join("")}</div>
</div>`;
      }
      h += `</div></div>`;
    }
    root.innerHTML = h;
    root.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; localStorage.setItem("oc-chf", filter); draw(); });
    root.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); e.stopPropagation(); app.workspace.openLinkText(a.dataset.l, "", e.ctrlKey || e.metaKey); });
  };
  draw();
}
