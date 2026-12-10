// Molecule index: tabs by role, search, chapter filter, picture cards, 36 at a time (replaces the 1,579-row table that froze the laptop).
//   await dv.view("_Scripts/molindex")   reads _Data/molindex.json [[id, name, formula, svg, chapters, roles, ts, path], ...]
const MO_TABS = [["all", "All", null], ["reactant", "Reactants", "reactant"], ["product", "Products", "product"], ["intermediate", "Intermediates", "intermediate"],
  ["reagent", "Reagents & catalysts", ["reagent", "catalyst"]], ["transition state", "Transition states", "transition state"]];
const moEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const moSub = f => String(f).replace(/(\d+)/g, d => d.split("").map(c => "₀₁₂₃₄₅₆₇₈₉"[c]).join(""));
if (typeof dv !== "undefined") {
  try { await dv.view("_Scripts/molcard"); } catch (e) {}
  let D = []; try { D = JSON.parse(await app.vault.adapter.read("_Data/molindex.json")); } catch (e) {}
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const PAGE = 36;
  const st = Object.assign({ t: "all", c: "all" }, JSON.parse(localStorage.getItem("oc-mo") || "{}"));
  let tab = st.t, selC = st.c, q = "", shown = PAGE;
  const chs = [...new Set(D.flatMap(m => m[4]))].sort((a, b) => a - b);
  const has = (m, t) => { const T = MO_TABS.find(x => x[0] === t); if (!T || !T[2]) return true; return [].concat(T[2]).some(r => m[5].includes(r)); };
  const root = dv.container.createDiv({ cls: "mo" });
  const tabs = root.createDiv({ cls: "mi2-tabs" });
  const bar = root.createDiv({ cls: "mi2-bar" });
  const search = bar.createEl("input", { cls: "mi2-search", attr: { type: "search", placeholder: `Search ${D.length} molecules by name or formula…` } });
  const sel = bar.createEl("select", { cls: "dropdown" });
  sel.createEl("option", { text: "All chapters", value: "all" }); for (const c of chs) sel.createEl("option", { text: `Chapter ${c}`, value: String(c) });
  sel.value = selC;
  const info = root.createDiv({ cls: "mi2-count" });
  const grid = root.createDiv({ cls: "mo-grid" });
  const more = root.createDiv({ cls: "mi2-more" });
  const keep = () => localStorage.setItem("oc-mo", JSON.stringify({ t: tab, c: selC }));
  const drawTabs = () => {
    tabs.innerHTML = MO_TABS.map(([k, l]) => `<button class="mi2-tab ${tab === k ? "is-on" : ""}" data-t="${k}">${l}<small>${D.filter(m => has(m, k)).length}</small></button>`).join("");
    tabs.querySelectorAll(".mi2-tab").forEach(b => b.onclick = () => { tab = b.dataset.t; shown = PAGE; keep(); drawTabs(); apply(); });
  };
  const apply = () => {
    const qq = q.toLowerCase().replace(/\s+/g, "");
    const rows = D.filter(m => has(m, tab) && (selC === "all" || m[4].includes(Number(selC))) && (!qq || (m[1] + " " + m[2]).toLowerCase().replace(/\s+/g, "").includes(qq)));
    info.setText(`${rows.length} molecule${rows.length === 1 ? "" : "s"}${rows.length > shown ? ` · showing ${shown}` : ""}`);
    grid.innerHTML = rows.slice(0, shown).map(m => `<a class="mo-card" data-id="${moEsc(m[0])}" data-p="${moEsc(m[7])}" title="${moEsc(m[1])}">
      <div class="mo-pic"><img loading="lazy" decoding="async" src="${img(m[3])}" alt=""></div>
      <div class="mo-b"><div class="mo-name">${moEsc(m[1])}</div><div class="mo-meta"><span>${moEsc(moSub(m[2]))}</span>${m[6] ? `<em>TS</em>` : ""}<small>ch ${m[4].slice(0, 4).join(", ")}${m[4].length > 4 ? "…" : ""}</small></div></div></a>`).join("") || `<p class="ot-muted">Nothing matches.</p>`;
    grid.querySelectorAll(".mo-card").forEach(a => { a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.p, "", e.ctrlKey || e.metaKey); }; if (window.ocCard) { const cb = document.createElement("button"); cb.className = "oc-cardbtn"; cb.title = "Molecule card"; cb.setAttribute("aria-label", "Molecule card"); cb.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>'; a.appendChild(cb); cb.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); window.ocCard.mol(a.dataset.id); }; } });
    more.innerHTML = rows.length > shown ? `<button class="ot-btn is-main mi2-mb">Show ${Math.min(PAGE, rows.length - shown)} more ▾</button>` : "";
    const mb = more.querySelector(".mi2-mb"); if (mb) mb.onclick = () => { shown += PAGE; apply(); };
  };
  let tm = null;
  search.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { q = search.value.trim(); shown = PAGE; apply(); }, 180); };
  sel.onchange = () => { selC = sel.value; shown = PAGE; keep(); apply(); };
  drawTabs(); apply();
}
