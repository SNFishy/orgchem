// Mechanism index: family tabs, filter chips, chapter + search, picture cards, 24 at a time (fast on a laptop).
//   await dv.view("_Scripts/mechindex")   reads _Data/mechanisms.json and _Data/mech-thumbs.json (written by the builder)
const MI_FAM = [
  ["all", "All", "◎", null],
  ["sub", "Substitution", "⇄", ["SN1", "SN2", "radical substitution", "nucleophilic aromatic substitution"]],
  ["elim", "Elimination", "⇡", ["E1", "E2", "E1cB", "elimination (other)"]],
  ["add", "Addition", "⊕", ["electrophilic addition", "radical addition", "conjugate addition", "addition (other)"]],
  ["carb", "Carbonyl", "C=O", ["nucleophilic addition", "nucleophilic acyl substitution (addition–elimination)", "alpha substitution", "condensation", "hydrolysis"]],
  ["arom", "Aromatic", "⌬", ["electrophilic aromatic substitution", "nucleophilic aromatic substitution"]],
  ["redox", "Redox & metals", "⚡", ["oxidation", "reduction", "organometallic"]],
  ["peri", "Pericyclic & rearrangement", "↻", ["pericyclic", "rearrangement", "tautomerism"]],
  ["acid", "Acid–base", "H⁺", ["acid–base"]],
  ["poly", "Polymers", "⛓", ["radical polymerisation", "polymerisation (step-growth)"]],
  ["bio", "Biological", "🧬", ["biological / enzymatic"]]
];
const miEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { return JSON.parse(await ad.read(p)); } catch (e) { return d; } };
  const M = await rj("_Data/mechanisms.json", []), TH = await rj("_Data/mech-thumbs.json", {});
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const chs = [...new Set(M.map(m => m.chapter))].sort((a, b) => a - b);
  const st = Object.assign({ f: "all", t: [], c: "all" }, JSON.parse(localStorage.getItem("oc-mi2") || "{}"));
  let fam = st.f, selT = new Set(st.t), selC = st.c, q = "", shown = 24;
  const PAGE = 24;
  const inFam = (m, f) => { const F = MI_FAM.find(x => x[0] === f); return !F || !F[3] || m.type.some(t => F[3].includes(t)); };
  const root = dv.container.createDiv({ cls: "mi2" });
  const tabs = root.createDiv({ cls: "mi2-tabs" });
  const bar = root.createDiv({ cls: "mi2-bar" });
  const search = bar.createEl("input", { cls: "mi2-search", attr: { type: "search", placeholder: `Search ${M.length} mechanisms, reagents, conditions…` } });
  const sel = bar.createEl("select", { cls: "dropdown" });
  sel.createEl("option", { text: "All chapters", value: "all" }); for (const c of chs) sel.createEl("option", { text: `Chapter ${c}`, value: String(c) });
  sel.value = selC;
  const chips = root.createDiv({ cls: "mi2-chips" });
  const info = root.createDiv({ cls: "mi2-count" });
  const list = root.createDiv({ cls: "mi2-grid" });
  const more = root.createDiv({ cls: "mi2-more" });
  const keep = () => localStorage.setItem("oc-mi2", JSON.stringify({ f: fam, t: [...selT], c: selC }));
  const drawTabs = () => {
    tabs.innerHTML = MI_FAM.map(([k, l, i]) => { const n = M.filter(m => inFam(m, k)).length; return n ? `<button class="mi2-tab ${fam === k ? "is-on" : ""}" data-f="${k}"><span class="mi2-ti">${i}</span>${l}<small>${n}</small></button>` : ""; }).join("");
    tabs.querySelectorAll(".mi2-tab").forEach(b => b.onclick = () => { fam = b.dataset.f; selT.clear(); shown = PAGE; keep(); drawTabs(); drawChips(); apply(); });
  };
  const drawChips = () => {
    const base = M.filter(m => inFam(m, fam)), cnt = {};
    const F = MI_FAM.find(x => x[0] === fam);
    for (const m of base) for (const t of m.type) if (!F[3] || F[3].includes(t)) cnt[t] = (cnt[t] || 0) + 1;
    const ts = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]);
    chips.innerHTML = ts.length > 1 ? ts.map(t => `<button class="mi2-chip ${selT.has(t) ? "is-on" : ""}" data-t="${miEsc(t)}">${miEsc(t)}<span>${cnt[t]}</span></button>`).join("") + (selT.size ? `<button class="mi2-chip mi2-clear">✕ clear</button>` : "") : "";
    chips.querySelectorAll(".mi2-chip[data-t]").forEach(b => b.onclick = () => { const t = b.dataset.t; selT.has(t) ? selT.delete(t) : selT.add(t); shown = PAGE; keep(); drawChips(); apply(); });
    const c = chips.querySelector(".mi2-clear"); if (c) c.onclick = () => { selT.clear(); shown = PAGE; keep(); drawChips(); apply(); };
  };
  const card = m => {
    const th = TH[m.id];
    return `<a class="mi2-card" data-link="${miEsc(m.page)}#${miEsc(m.name.replace(/[#^|\[\]]/g, " "))}">
      <div class="mi2-pic">${th ? `<img loading="lazy" decoding="async" src="${img(th)}" alt="">` : `<span>${m.steps} step${m.steps === 1 ? "" : "s"}</span>`}</div>
      <div class="mi2-body"><div class="mi2-h"><span class="mi2-n">Ch ${m.chapter}</span><span class="mi2-steps">${m.steps} step${m.steps === 1 ? "" : "s"} · §${miEsc(m.section)}</span></div>
      <div class="mi2-name">${miEsc(m.name)}</div>
      <div class="mi2-types">${m.type.map(t => `<span>${miEsc(t)}</span>`).join("")}</div>
      <div class="mi2-rc"><b>Reagents</b> ${miEsc((m.reagents || []).join(", ") || "–")}${m.conditions ? ` · ${miEsc(m.conditions)}` : ""}</div></div></a>`;
  };
  let rows = [];
  const apply = () => {
    const qq = q.toLowerCase();
    rows = M.filter(m => inFam(m, fam) && (selC === "all" || String(m.chapter) === selC) && (!selT.size || m.type.some(t => selT.has(t))) &&
      (!qq || [m.name, m.overall, m.conditions, (m.reagents || []).join(" "), m.type.join(" ")].join(" ").toLowerCase().includes(qq)));
    info.setText(`${rows.length} mechanism${rows.length === 1 ? "" : "s"}${rows.length > shown ? ` · showing ${shown}` : ""}`);
    list.innerHTML = rows.slice(0, shown).map(card).join("") || `<p class="ot-muted">Nothing matches. Clear the filters or the search.</p>`;
    list.querySelectorAll("[data-link]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.link, "", e.ctrlKey || e.metaKey); });
    more.innerHTML = rows.length > shown ? `<button class="ot-btn is-main mi2-mb">Show ${Math.min(PAGE, rows.length - shown)} more ▾</button>` : "";
    const mb = more.querySelector(".mi2-mb"); if (mb) mb.onclick = () => { shown += PAGE; apply(); };
  };
  let tm = null;
  search.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { q = search.value.trim(); shown = PAGE; apply(); }, 180); };
  sel.onchange = () => { selC = sel.value; shown = PAGE; keep(); apply(); };
  drawTabs(); drawChips(); apply();
}
