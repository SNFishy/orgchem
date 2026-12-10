// Reagent cheat sheet.  await dv.view("_Scripts/reagents")   (data: _Data/reagents.json)
const rgEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const R = JSON.parse(await app.vault.adapter.read("_Data/reagents.json"));
  const byId = Object.fromEntries(R.map(r => [r.id, r]));
  const cats = [...new Set(R.map(r => r.category))].sort();
  let cat = localStorage.getItem("oc-rg") || "all", q = "", aOnly = false, focus = null;
  const root = dv.container.createDiv({ cls: "ot rg" });
  const top = root.createDiv({ cls: "ot-row" });
  const s = top.createEl("input", { cls: "ot-input ot-grow", attr: { type: "search", placeholder: `Search ${R.length} reagents: name, formula, what it does…` } });
  const lab = top.createEl("label", { cls: "rm-tog" }); const cb = lab.createEl("input", { attr: { type: "checkbox" } }); lab.appendText(" A-level only");
  const chips = root.createDiv({ cls: "ot-row" });
  const mk = (id, t, n) => { const b = chips.createEl("button", { cls: "ot-chip", text: t }); b.createEl("span", { text: String(n) }); b.dataset.id = id; b.onclick = () => { cat = id; focus = null; localStorage.setItem("oc-rg", cat); draw(); }; };
  mk("all", "All", R.length); for (const c of cats) mk(c, c, R.filter(r => r.category === c).length);
  const info = root.createDiv({ cls: "ot-muted" });
  const grid = root.createDiv({ cls: "rg-grid" });
  const draw = () => {
    chips.querySelectorAll(".ot-chip").forEach(b => b.toggleClass("is-on", b.dataset.id === cat && !focus));
    const qq = q.toLowerCase();
    let rows = focus ? [focus, ...focus.compare.map(i => byId[i]).filter(Boolean)] : R.filter(r => (cat === "all" || r.category === cat) && (!aOnly || r.level === "A-level") &&
      (!qq || [r.name, r.formula, (r.aka || []).join(" "), (r.does || []).join(" "), r.category].join(" ").toLowerCase().includes(qq)));
    info.innerHTML = focus ? `Comparing <b>${rgEsc(focus.formula)}</b> with the reagents it is often confused with · <a class="ot-link rg-clear">show all</a>` : `${rows.length} reagent${rows.length === 1 ? "" : "s"}`;
    grid.innerHTML = rows.map(r => `<div class="rg-card ${focus === r ? "is-focus" : ""}">
      <div class="rg-h"><div><div class="rg-f">${rgEsc(r.formula)}</div><div class="rg-n">${rgEsc(r.name)}</div></div><div class="rg-b"><span class="ot-badge">${rgEsc(r.category)}</span>${r.strength ? `<span class="ot-badge is-violet">${rgEsc(r.strength)}</span>` : ""}${r.level === "A-level" ? '<span class="ot-badge is-teal">A-level</span>' : ""}</div></div>
      <div class="ot-k">Does</div><ul>${(r.does || []).map(x => `<li>${rgEsc(x)}</li>`).join("")}</ul>
      ${(r.leaves_alone || []).length ? `<div class="ot-k">Leaves alone</div><div class="rg-la">${r.leaves_alone.map(x => `<span>${rgEsc(x)}</span>`).join("")}</div>` : ""}
      ${r.conditions ? `<div class="ot-k">Conditions</div><div class="rg-c">${rgEsc(r.conditions)}</div>` : ""}
      ${r.watch_out ? `<div class="rg-w">⚠ ${rgEsc(r.watch_out)}</div>` : ""}
      <div class="rg-foot">${r.compare.length ? `<span class="ot-k">Compare</span>${r.compare.map(i => byId[i] ? `<button class="ot-chip" data-cmp="${r.id}">${rgEsc(byId[i].formula)}</button>` : "").join("")}` : ""}
      ${(r.mlinks || []).slice(0, 3).map(m => `<a class="ot-link" data-l="${rgEsc(m.link)}" title="${rgEsc(m.name)}">⚗️ ${rgEsc(m.name.length > 34 ? m.name.slice(0, 32) + "…" : m.name)}</a>`).join("")}
      <span class="ot-muted rg-ch">ch ${(r.chapters || []).join(", ")}</span></div></div>`).join("");
    grid.querySelectorAll("[data-cmp]").forEach(b => b.onclick = () => { focus = byId[b.dataset.cmp]; draw(); root.scrollIntoView({ behavior: "smooth" }); });
    grid.querySelectorAll("[data-l]").forEach(a => a.onclick = () => app.workspace.openLinkText(a.dataset.l, "", false));
    const c = info.querySelector(".rg-clear"); if (c) c.onclick = () => { focus = null; draw(); };
  };
  s.oninput = () => { q = s.value.trim(); focus = null; draw(); };
  { const pre = localStorage.getItem("oc-rg-q"); if (pre) { localStorage.removeItem("oc-rg-q"); s.value = pre; q = pre; cat = "all"; } }
  cb.onchange = () => { aOnly = cb.checked; draw(); };
  draw();
}
