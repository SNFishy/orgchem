// Shared 3Dmol helpers.  await dv.view("_Scripts/m3lib")  then window.ocM3:
//   ocM3.lib()                         -> the 3Dmol module (loaded once from _Scripts/lib/3Dmol-min.js, works offline)
//   ocM3.viewer(el, opts)              -> a 3Dmol viewer in el (dark background)
//   ocM3.show(viewer, sdfText, opts)   -> load a molecule: {style: "ball"|"stick"|"space", charges: [..], labels, surface, hl: [idx], hlCol}
//   ocM3.mini(el, sdfPath, opts)       -> small self-contained viewer (Daily 10)
(() => {
  if (window.ocM3 && window.ocM3.v === 3) return;
  const M = window.ocM3 = { v: 3 };
  // molecule collection: every structure you open in 3D is remembered (Explore > Molecule Collection)
  M.collect = p => { try { const c = JSON.parse(localStorage.getItem("oc-collect") || "{}"); if (!c[p]) { c[p] = Date.now(); localStorage.setItem("oc-collect", JSON.stringify(c)); } } catch (e) {} };
  M.lib = async () => {
    if (window.__oc3Dmol) return window.__oc3Dmol;
    if (!window.__oc3DmolLoading) window.__oc3DmolLoading = (async () => { const code = await app.vault.adapter.read("_Scripts/lib/3Dmol-min.js"); const m = { exports: {} }; new Function("module", "exports", "define", code)(m, m.exports, undefined); window.__oc3Dmol = m.exports; return m.exports; })();
    return window.__oc3DmolLoading;
  };
  M.sdf = async p => { M.collect(p); M._c = M._c || {}; if (!(p in M._c)) M._c[p] = (await app.vault.adapter.exists(p)) ? await app.vault.adapter.read(p) : ""; return M._c[p]; };
  M.viewer = async (el, o = {}) => { const $3 = await M.lib(), v = $3.createViewer(el, { backgroundColor: o.bg || "#10131b", antialias: true }); M.rest(el, v); return v; };
  // a model only turns while you can see it: a spinning one that is scrolled away (or removed) would keep the graphics card busy
  M.rest = (el, v) => {
    if (!v || !v.spin || typeof IntersectionObserver === "undefined") return;
    const spin = v.spin.bind(v); let want = null, seen = true;
    v.spin = (...a) => { want = a.length && a[0] === false ? null : a; if (!want) spin(false); else if (seen) spin(...want); };
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (want) { spin(false); if (seen) spin(...want); } }).observe(el);
  };
  // red (δ−) -> white -> blue (δ+)
  M.qcol = q => { const x = Math.max(-1, Math.min(1, q / 0.35)); const w = 1 - Math.abs(x); const r = x < 0 ? 255 : Math.round(255 * w + 60 * (1 - w)), g = Math.round(255 * w + (x < 0 ? 60 : 120) * (1 - w)), b = x > 0 ? 255 : Math.round(255 * w + 70 * (1 - w)); return `rgb(${r},${g},${b})`; };
  M.ELC = { C: "#9aa3b5", H: "#eef2f7", O: "#f43f5e", N: "#60a5fa", S: "#facc15", Cl: "#4ade80", Br: "#f97316", F: "#a3e635", I: "#c084fc", P: "#fb923c", B: "#fda4af", Mg: "#34d399", Li: "#c084fc", Na: "#a78bfa", K: "#a78bfa", Si: "#d6b88a" };
  M.show = async (v, sdf, o = {}) => {
    const $3 = await M.lib();
    v.removeAllModels(); v.removeAllShapes(); v.removeAllLabels(); v.removeAllSurfaces();
    const mdl = v.addModel(sdf, "sdf"); const atoms = mdl.selectedAtoms({});
    const hlSet = new Set(o.hl || []), col = a => hlSet.has(a.index) ? (o.hlCol || "#f5c542") : o.charges && o.charges[a.index] != null ? M.qcol(o.charges[a.index]) : (M.ELC[a.elem] || "#cbd5e1");
    const st = o.style || "ball";
    const spec = st === "space" ? { sphere: { colorfunc: col, scale: 1 } } : st === "stick" ? { stick: { radius: 0.17, colorfunc: col } } : { stick: { radius: 0.13, colorfunc: col }, sphere: { scale: 0.26, colorfunc: col } };
    v.setStyle({}, spec);
    if (o.charges && o.qlabels !== false) for (const a of atoms) { const q = o.charges[a.index]; if (q == null || a.elem === "H" || Math.abs(q) < 0.15) continue; v.addLabel(q > 0 ? "δ+" : "δ−", { position: { x: a.x, y: a.y, z: a.z }, fontSize: 13, fontColor: q > 0 ? "#93c5fd" : "#fda4af", backgroundColor: "#0b0d14", backgroundOpacity: 0.65, borderThickness: 0, inFront: true, alignment: "center" }); }
    if (o.labels) for (const a of atoms) if (a.elem !== "C" && a.elem !== "H") v.addLabel(a.elem, { position: { x: a.x, y: a.y, z: a.z }, fontSize: 12, fontColor: "#fff", showBackground: false, inFront: true, alignment: "center" });
    if (o.surface && o.charges) { for (const a of atoms) a.properties = Object.assign(a.properties || {}, { q: o.charges[a.index] || 0 }); v.addSurface($3.SurfaceType.VDW, { opacity: 0.72, colorscheme: { prop: "q", gradient: new $3.Gradient.RWB(-0.35, 0.35) } }); }
    else if (o.surface) v.addSurface($3.SurfaceType.VDW, { opacity: 0.55, color: "#94a3b8" });
    for (const i of o.hl || []) { const a = atoms[i]; if (a) v.addSphere({ center: { x: a.x, y: a.y, z: a.z }, radius: 0.62, color: o.hlCol || "#f5c542", opacity: 0.4 }); }
    if (o.zoom !== false) { v.zoomTo(); v.zoom(o.z || 0.9); }
    v.render();
    return atoms;
  };
  M.mini = async (el, path, o = {}) => {
    el.innerHTML = ""; const box = document.createElement("div"); box.className = "m3-mini"; box.style.height = (o.h || 260) + "px"; box.style.position = "relative"; el.appendChild(box);
    try { const v = await M.viewer(box); await M.show(v, await M.sdf(path), o); const hint = document.createElement("div"); hint.className = "m3-mini-hint"; hint.textContent = "drag to turn · scroll to zoom"; box.appendChild(hint); return v; }
    catch (e) { box.textContent = "3D viewer could not start: " + e.message; }
  };
})();
