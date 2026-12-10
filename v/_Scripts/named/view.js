// Named reactions index: search, filter, expand.  await dv.view("_Scripts/named")
const NR_KIND = { reaction: ["Reaction", "#f5c542"], "synthesis method": ["Synthesis", "#4ade80"], rearrangement: ["Rearrangement", "#f5c542"], rule: ["Rule", "#f5c542"], test: ["Test", "#f5c542"] };
const nrEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const N = JSON.parse(await ad.read("_Data/named.json"));
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  let q = "", kind = "all", lvl = "all", open = null;
  const root = dv.container.createDiv({ cls: "ot nr" });
  const bar = root.createDiv({ cls: "ot-panel ot-row" });
  const inp = bar.createEl("input", { type: "search", cls: "nr-search", attr: { placeholder: "Search names, reagents, products… (e.g. Grignard, LiAlH4, enolate)" } });
  const kinds = bar.createDiv({ cls: "ot-row" });
  const lv = bar.createDiv({ cls: "ot-row" });
  const count = root.createDiv({ cls: "ot-muted nr-count" });
  const list = root.createDiv({ cls: "nr-list" });
  const chip = (box, label, on, fn) => { const c = box.createEl("button", { cls: "ot-chip" + (on ? " is-on" : ""), text: label }); c.onclick = fn; return c; };
  const drawChips = () => {
    kinds.empty(); chip(kinds, "All", kind === "all", () => { kind = "all"; drawChips(); draw(); });
    for (const [k, [t]] of Object.entries(NR_KIND)) chip(kinds, `${t} (${N.filter(r => r.kind === k).length})`, kind === k, () => { kind = k; drawChips(); draw(); });
    lv.empty(); for (const [k, t] of [["all", "Any level"], ["A-level", "A-level"], ["degree", "Degree"]]) chip(lv, t, lvl === k, () => { lvl = k; drawChips(); draw(); });
  };
  const hay = r => [r.name, r.what, r.reagents, r.example, (r.key_points || []).join(" "), r.kind].join(" ").toLowerCase();
  const draw = () => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const R = N.filter(r => (kind === "all" || r.kind === kind) && (lvl === "all" || r.level === lvl) && words.every(w => hay(r).includes(w)));
    count.setText(`${R.length} of ${N.length}`);
    let h = "", letter = "";
    for (const r of R) {
      const L = r.name.replace(/^[^A-Za-z]+/, "")[0].toUpperCase();
      if (L !== letter && !q) { letter = L; h += `<div class="nr-letter">${L}</div>`; }
      const [kt, kc] = NR_KIND[r.kind] || [r.kind, "#94a3b8"], isO = open === r.id;
      h += `<div class="nr-card ${isO ? "is-open" : ""}" style="--k:${kc}" data-id="${nrEsc(r.id)}"><div class="nr-top"><div class="nr-name">${nrEsc(r.name)}</div><div class="ot-row"><span class="ot-badge" style="color:${kc}">${kt}</span>${r.level === "A-level" ? `<span class="ot-badge is-gold">A-level</span>` : ""}<span class="ot-muted nr-ch">ch ${(r.sections || []).map(nrEsc).join(", ")}</span></div></div><div class="nr-what">${nrEsc(r.what)}</div>`;
      if (isO) {
        h += `<div class="nr-body"><div class="nr-row"><span class="ot-k">Reagents</span><div>${nrEsc(r.reagents)}</div></div><div class="nr-row"><span class="ot-k">Example</span><div>${nrEsc(r.example)}</div></div>
          ${r.svg_from || r.svg_to ? `<div class="nr-eq">${r.svg_from ? `<img src="${img(r.svg_from)}">` : ""}<span class="nr-arr">⟶</span>${r.svg_to ? `<img src="${img(r.svg_to)}">` : ""}</div>` : ""}
          ${(r.key_points || []).length ? `<div class="nr-row"><span class="ot-k">Key points</span><ul>${r.key_points.map(k => `<li>${nrEsc(k)}</li>`).join("")}</ul></div>` : ""}
          ${(r.mlinks || []).length ? `<div class="ot-row"><span class="ot-k">Mechanisms</span>${r.mlinks.map(m => `<a class="ot-chip nr-m" data-l="${nrEsc(m.link)}">${nrEsc(m.name)}</a>`).join("")}</div>` : ""}
          <div class="ot-row">${(r.chapters || []).map(c => `<a class="ot-link nr-m" data-l="${String(c).padStart(2, "0")} Simple Notes">ch ${c} notes</a>`).join(" · ")}</div></div>`;
      }
      h += `</div>`;
    }
    list.innerHTML = h || `<p class="ot-muted">Nothing matches.</p>`;
    list.querySelectorAll(".nr-card").forEach(c => c.onclick = e => { if (e.target.closest(".nr-m")) return; open = open === c.dataset.id ? null : c.dataset.id; draw(); });
    list.querySelectorAll(".nr-m").forEach(a => a.onclick = e => { e.stopPropagation(); app.workspace.openLinkText(a.dataset.l, "", true); });
  };
  inp.oninput = () => { q = inp.value; draw(); };
  drawChips(); draw();
}
