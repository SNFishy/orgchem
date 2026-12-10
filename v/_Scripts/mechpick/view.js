// One 3D viewer per mechanisms page (replaces one script per step, which made long pages laggy).
//   await dv.view("_Scripts/mechpick", {mechs: [{name, mols: [{sdf, svg, name, role, dashed, note}]}]})
const MP_LIB = "_Scripts/lib/3Dmol-min.js";
const mpEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
async function mpLib() {
  if (window.__oc3Dmol) return window.__oc3Dmol;
  if (!window.__oc3DmolLoading) window.__oc3DmolLoading = (async () => { const code = await app.vault.adapter.read(MP_LIB); const m = { exports: {} }; new Function("module", "exports", "define", code)(m, m.exports, undefined); window.__oc3Dmol = m.exports; return m.exports; })();
  return window.__oc3DmolLoading;
}
if (typeof dv !== "undefined") {
  const o = input || {}, M = (o.mechs || []).filter(m => m.mols.length);
  const root = dv.container.createDiv({ cls: "ot mp" });
  if (!M.length) return;
  const head = root.createDiv({ cls: "mp-head" });
  head.createSpan({ cls: "ot-k", text: "🧊 3D viewer" });
  const sel = head.createEl("select", { cls: "dropdown" }); M.forEach((m, i) => sel.createEl("option", { text: m.name, value: String(i) }));
  const chips = root.createDiv({ cls: "mp-chips" });
  const stage = root.createDiv({ cls: "mp-stage" });
  let viewer = null, cur = null, style = "stick";
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const show2d = mol => { stage.empty(); if (viewer) { try { viewer.clear(); } catch (e) {} viewer = null; }
    const ph = stage.createDiv({ cls: "mp-ph" }); if (mol.svg) ph.createEl("img", { attr: { src: img(mol.svg) } });
    const b = ph.createEl("button", { cls: "ot-btn is-main", text: "⟳ Rotate in 3D" }); b.onclick = () => show3d(mol); };
  const show3d = async mol => {
    const $3Dmol = await mpLib(), sdf = await app.vault.adapter.read(mol.sdf); stage.empty();
    const box = stage.createDiv({ cls: "mp-gl" });
    viewer = $3Dmol.createViewer(box, { backgroundColor: "#15151c", antialias: true }); viewer.addModel(sdf, "sdf");
    if (style === "sphere") viewer.setStyle({}, { sphere: { scale: 0.32, colorscheme: "Jmol" }, stick: { radius: 0.14, colorscheme: "Jmol" } });
    else viewer.setStyle({}, { stick: { radius: 0.16, colorscheme: "Jmol" }, sphere: { scale: 0.24, colorscheme: "Jmol" } });
    const atoms = viewer.getModel().selectedAtoms({});
    for (const [i, j] of mol.dashed || []) { const a = atoms[i], b = atoms[j]; if (a && b) viewer.addCylinder({ start: { x: a.x, y: a.y, z: a.z }, end: { x: b.x, y: b.y, z: b.z }, radius: 0.07, color: "#f5c542", dashed: true, fromCap: 1, toCap: 1, dashLength: 0.22, gapLength: 0.16 }); }
    viewer.zoomTo(); viewer.zoom(0.95); viewer.render();
    const bar = stage.createDiv({ cls: "mp-bar" });
    const st = bar.createEl("button", { cls: "ot-chip", text: style === "sphere" ? "Sticks" : "Ball and stick" }); st.onclick = () => { style = style === "sphere" ? "stick" : "sphere"; show3d(mol); };
    if (mol.note) { const a = bar.createEl("a", { cls: "ot-link", text: "open molecule page" }); a.onclick = () => app.workspace.openLinkText(mol.note, "", true); }
  };
  const drawChips = () => {
    const m = M[Number(sel.value)]; chips.empty();
    m.mols.forEach((mol, i) => { const c = chips.createEl("button", { cls: "ot-chip" + (cur === mol ? " is-on" : "") }); c.createSpan({ text: mol.name }); if (mol.role) c.createEl("small", { text: " " + mol.role }); c.onclick = () => { cur = mol; drawChips(); show2d(mol); }; });
    if (!cur || !m.mols.includes(cur)) { cur = m.mols[0]; drawChips(); show2d(cur); }
  };
  const play = head.createEl("button", { cls: "ot-btn", text: "▶ Play steps" });
  play.onclick = () => { const m = M[Number(sel.value)]; if (m.id) localStorage.setItem("oc-player", m.id); app.workspace.openLinkText("Mechanism Player", "", true); };
  sel.onchange = () => { cur = null; drawChips(); };
  drawChips();
}
