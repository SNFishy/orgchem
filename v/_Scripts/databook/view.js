// Data Book home: search every table, element and compound; filter tables by section.
//   await dv.view("_Scripts/databook")      reads _Data/databook.json (written by the builder)
const dbEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  let D = { tables: [], elements: [], compounds: [] }; try { D = JSON.parse(await app.vault.adapter.read("_Data/databook.json")); } catch (e) {}
  const secs = [...new Set(D.tables.map(t => t.section))];
  let sel = localStorage.getItem("oc-db") || "all", q = "";
  const root = dv.container.createDiv({ cls: "db" });
  const s = root.createEl("input", { cls: "db-search", attr: { type: "search", placeholder: `Search ${D.tables.length} tables, ${D.elements.length} elements, ${D.compounds.length} compounds and ions…` } });
  const chips = root.createDiv({ cls: "db-chips" });
  const mk = (id, label, n) => { const b = chips.createEl("button", { cls: "db-chip", text: label }); b.createEl("span", { text: String(n) }); b.dataset.id = id; b.onclick = () => { sel = id; localStorage.setItem("oc-db", sel); draw(); }; };
  mk("all", "All", D.tables.length); secs.forEach((x, i) => mk(String(i), x, D.tables.filter(t => t.section === x).length));
  const out = root.createDiv();
  const open = l => app.workspace.openLinkText(l, "", false);
  const draw = () => {
    chips.querySelectorAll(".db-chip").forEach(b => b.toggleClass("is-on", b.dataset.id === sel));
    const qq = q.toLowerCase();
    const T = D.tables.filter(t => (sel === "all" || t.section === secs[Number(sel)]) && (!qq || [t.name, t.description, t.units, (t.columns || []).join(" ")].join(" ").toLowerCase().includes(qq)));
    let h = `<div class="db-grid">${T.map(t => `<div class="db-card st-${t.status}" data-link="${dbEsc(t.name)}"><div class="db-id">${dbEsc(t.id)}<em>${t.status === "scan" ? "page scan" : ""}</em></div><div class="db-name">${dbEsc(t.name.replace(/^T[\d.]+\s*/, ""))}</div><div class="db-desc">${dbEsc(t.description || "")}</div><div class="db-meta">${t.rows ? t.rows + " rows · " : ""}p. ${t.page || "?"}</div></div>`).join("")}</div>`;
    if (qq) {
      const E = D.elements.filter(e => (e.name + " " + e.symbol).toLowerCase().includes(qq) || e.symbol.toLowerCase() === qq).slice(0, 40);
      const C = D.compounds.filter(c => (c.name + " " + c.formula).toLowerCase().includes(qq)).slice(0, 80);
      if (E.length) h += `<h4>Elements</h4><div class="db-pills">${E.map(e => `<a data-link="${dbEsc(e.note)}"><b>${dbEsc(e.symbol)}</b> ${dbEsc(e.name)} <span>${e.n}</span></a>`).join("")}</div>`;
      if (C.length) h += `<h4>Compounds and ions</h4><div class="db-pills">${C.map(c => `<a data-link="${dbEsc(c.note)}">${dbEsc(c.name)} <span>${dbEsc(c.formula)} · ${c.n}</span></a>`).join("")}</div>`;
      if (!T.length && !E.length && !C.length) h += `<div class="db-none">Nothing matches “${dbEsc(q)}”.</div>`;
    }
    out.innerHTML = h;
    out.querySelectorAll("[data-link]").forEach(a => a.onclick = e => { e.preventDefault(); open(a.dataset.link); });
  };
  s.oninput = () => { q = s.value.trim(); draw(); };
  draw();
}
