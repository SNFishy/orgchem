// Rotatable 3D molecule viewer (3Dmol.js, runs offline from _Scripts/lib/3Dmol-min.js).
//   await dv.view("_Scripts/mol3d", {mols: [{sdf: "07 Molecules/sdf/abc123.sdf", name: "ethene", dashed: [[0, 1]]}], h: 240, auto: false})
// Each molecule gets a card: a 2D picture until you click "3D" (keeps the number of live WebGL views low),
// then drag to rotate, scroll to zoom, right-drag to move. Dashed pairs (0-based atom indices) are drawn as
// yellow dashed lines: forming/breaking bonds in a transition-state sketch.
const M3_LIB = "_Scripts/lib/3Dmol-min.js";
const M3_MAX_LIVE = 10;

async function m3Lib() {
  if (window.__oc3Dmol) return window.__oc3Dmol;
  if (!window.__oc3DmolLoading) {
    window.__oc3DmolLoading = (async () => {
      const code = await app.vault.adapter.read(M3_LIB);
      const m = { exports: {} };
      new Function("module", "exports", "define", code)(m, m.exports, undefined);
      window.__oc3Dmol = m.exports;
      return m.exports;
    })();
  }
  return window.__oc3DmolLoading;
}

function m3Track(v) {
  window.__ocLive = (window.__ocLive || []).filter(x => x.el && x.el.isConnected);
  window.__ocLive.push(v);
  while (window.__ocLive.length > M3_MAX_LIVE) {
    const old = window.__ocLive.shift();
    try { old.close(); } catch (e) { console.warn(e); }
  }
}

async function m3Show(slot, mol, h, style) {
  const $3Dmol = await m3Lib();
  const sdf = await app.vault.adapter.read(mol.sdf);
  try { const c = JSON.parse(localStorage.getItem("oc-collect") || "{}"); if (!c[mol.sdf]) { c[mol.sdf] = Date.now(); localStorage.setItem("oc-collect", JSON.stringify(c)); } } catch (e) {}
  slot.empty();
  const box = slot.createDiv({ cls: "m3-gl" });
  box.style.height = h + "px";
  const viewer = $3Dmol.createViewer(box, { backgroundColor: "#15151c", antialias: true });
  viewer.addModel(sdf, "sdf");
  const st = style || "stick";
  if (st === "sphere") viewer.setStyle({}, { sphere: { scale: 0.32, colorscheme: "Jmol" }, stick: { radius: 0.14, colorscheme: "Jmol" } });
  else if (st === "spacefill") viewer.setStyle({}, { sphere: { colorscheme: "Jmol" } });
  else viewer.setStyle({}, { stick: { radius: 0.16, colorscheme: "Jmol" }, sphere: { scale: 0.24, colorscheme: "Jmol" } });
  const atoms = viewer.getModel().selectedAtoms({});
  for (const [i, j] of mol.dashed || []) {
    const a = atoms[i], b = atoms[j];
    if (a && b) viewer.addCylinder({ start: { x: a.x, y: a.y, z: a.z }, end: { x: b.x, y: b.y, z: b.z }, radius: 0.07, color: "#f5c542", dashed: true, fromCap: 1, toCap: 1, dashLength: 0.22, gapLength: 0.16 });
  }
  if (mol.labels) viewer.addPropertyLabels("elem", { not: { elem: ["C", "H"] } }, { fontColor: "white", fontSize: 12, showBackground: false, alignment: "center" });
  viewer.zoomTo(); viewer.zoom(0.95); viewer.render();
  const live = { el: box, close: () => { viewer.clear(); box.remove(); slot.removeClass("is-live"); m3Placeholder(slot, mol, h, style); } };
  slot.addClass("is-live");
  m3Track(live);
  return viewer;
}

function m3Placeholder(slot, mol, h, style) {
  slot.empty();
  const ph = slot.createDiv({ cls: "m3-ph" });
  ph.style.height = h + "px";
  if (mol.svg) {
    const f = app.vault.getAbstractFileByPath(mol.svg);
    if (f) ph.createEl("img", { attr: { src: app.vault.getResourcePath(f) } });
  }
  const b = ph.createEl("button", { cls: "m3-go", text: "⟳ 3D" });
  b.onclick = async e => { e.preventDefault(); b.setText("loading…"); try { await m3Show(slot, mol, h, style); } catch (err) { ph.createDiv({ cls: "m3-err", text: "3D failed: " + err.message }); console.error(err); } };
  slot.__go = b.onclick;
}

if (typeof dv !== "undefined") {
  const o = Object.assign({ mols: [], h: 230, auto: false, style: "stick" }, typeof input === "object" && input ? input : {});
  const wrap = dv.container.createDiv({ cls: "m3-row" });
  const slots = [];
  for (const mol of o.mols) {
    const card = wrap.createDiv({ cls: "m3-card" });
    const slot = card.createDiv({ cls: "m3-slot" });
    const cap = card.createDiv({ cls: "m3-cap" });
    if (mol.note) { const a = cap.createEl("a", { cls: "internal-link", text: mol.name || mol.note, attr: { "data-href": mol.note, href: mol.note } }); a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(mol.note, dv.current().file.path, true); }; }
    else cap.setText(mol.name || "");
    if (mol.role) cap.createSpan({ cls: `m3-role m3-${mol.role.replace(/\W+/g, "-").toLowerCase()}`, text: mol.role });
    m3Placeholder(slot, mol, o.h, o.style);
    slots.push(slot);
  }
  if (o.mols.length > 1) {
    const all = wrap.createEl("button", { cls: "m3-all", text: "⟳ 3D all" });
    all.onclick = async e => { e.preventDefault(); for (const s of slots) if (!s.hasClass("is-live") && s.__go) await s.__go(e); };
  }
  if (o.auto) for (const s of slots) await s.__go(new Event("click"));
}
