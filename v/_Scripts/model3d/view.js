// 3D Models tab.  await dv.view("_Scripts/model3d", {})                 the whole tab: category tabs, tiles, viewer
//                 await dv.view("_Scripts/model3d", {cat: "orb"})      one category
//                 await dv.view("_Scripts/model3d", {ch: 11, strip: true})  chapter strip: links to this chapter's models
// Canvas models (drawn by this script, no internet needed) are defined in models_*.js next to this file:
//   R({id, cat, ch: [chapters], title, what, params: [{k,l,min,max,step,v,u}|{k,l,bool,v}|{k,l,opts:[[v,label]],v}],
//      look: [...], eq: [latex...], view: {yaw,pitch,zoom}, draw(g,P,t,S), read(P,t,S) -> HUD html})
//   Q({id: [[question, model answer, [key points]]]})  explain-it-back questions, marked by window.ocMark
// Three categories are panels rather than canvas models: Molecules (3Dmol + SDF files), Curly arrows (2D animations)
// and 3D quizzes. Results: _Data/m3d-results.json; every answer also goes to _Data/activity.json as {k: "m3d"}.
const M3V = 3;
const M3CATS = [
  ["mol", "Molecules", "#60a5fa"], ["mech", "Mechanisms in 3D", "#e0245e"], ["shape", "Shapes, forces & IR", "#38bdf8"], ["stereo", "Stereochemistry", "#f472b6"], ["conf", "Conformations", "#34d399"], ["orb", "Orbitals", "#a78bfa"],
  ["bio", "Biomolecules", "#fbbf24"], ["poly", "Polymers & transition states", "#fb923c"],
  ["arrows", "Curly arrows", "#fb7185"], ["quiz", "3D quizzes", "#22d3ee"]];
const M3PANEL = { mol: 1, arrows: 1, quiz: 1 };
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter, o = input || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, x) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(x)); };
  const AF = Object.getPrototypeOf(async function () {}).constructor;
  // ------------------------------------------------------------ registry + helpers shared by every model file
  if (!window.ocM3R || window.ocM3R.v !== M3V) {
    const reg = { v: M3V, list: [], q: {} };
    const V = { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
      // rotate p about axis (unit) through origin by angle
      rot: (p, ax, th) => { const c = Math.cos(th), s = Math.sin(th), d = ax[0] * p[0] + ax[1] * p[1] + ax[2] * p[2], x = [ax[1] * p[2] - ax[2] * p[1], ax[2] * p[0] - ax[0] * p[2], ax[0] * p[1] - ax[1] * p[0]]; return [p[0] * c + x[0] * s + ax[0] * d * (1 - c), p[1] * c + x[1] * s + ax[1] * d * (1 - c), p[2] * c + x[2] * s + ax[2] * d * (1 - c)]; },
      perp: a => { const t = Math.abs(a[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]; const c = [a[1] * t[2] - a[2] * t[1], a[2] * t[0] - a[0] * t[2], a[0] * t[1] - a[1] * t[0]]; const l = Math.hypot(...c) || 1; return [c[0] / l, c[1] / l, c[2] / l]; } };
    const EL = { C: ["#9aa3b5", 0.34], H: ["#eef2f7", 0.22], O: ["#f43f5e", 0.33], N: ["#60a5fa", 0.33], S: ["#facc15", 0.42], Cl: ["#4ade80", 0.42], Br: ["#f97316", 0.46], F: ["#a3e635", 0.3], I: ["#c084fc", 0.52], P: ["#fb923c", 0.42], B: ["#fda4af", 0.32], Mg: ["#34d399", 0.45], Li: ["#c084fc", 0.4], Na: ["#a78bfa", 0.45], X: ["#94a3b8", 0.36] };
    const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
    const H = {
      V, EL, ease, G: {},
      hsl: (h, s, l, a) => `hsla(${Math.round(h)},${Math.round(s)}%,${Math.round(l)}%,${a == null ? 1 : a})`,
      range: (n, f) => Array.from({ length: n }, (_, i) => f(i)),
      C: { gold: "#f5c542", blue: "#60a5fa", red: "#fb7185", green: "#34d399", purple: "#a78bfa", orange: "#fb923c", cyan: "#22d3ee", grey: "#8b93a7", white: "#e6e8ee", pink: "#f472b6", arrow: "#e0245e", dim: "rgba(255,255,255,.22)", plus: "#3b82f6", minus: "#ef4444" },
      // piecewise keyframes: [[s0, value], [s1, value], ...] -> value at s (numbers or [x,y,z])
      kf: (K, s) => { if (!Array.isArray(K) || !Array.isArray(K[0])) return K; if (s <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (s <= K[i][0]) { const a = K[i - 1], b = K[i], u = ease((s - a[0]) / ((b[0] - a[0]) || 1)); return typeof a[1] === "number" ? a[1] + (b[1] - a[1]) * u : V.lerp(a[1], b[1], u); } return K[K.length - 1][1]; },
      // three directions making angle `ang` (deg) with the axis, spread 120° round it (ang 109.5: the other three bonds of a tetrahedral atom whose fourth bond lies along the axis)
      tri: (axis, ang, phase = 0) => { const a = V.norm(axis), u = V.perp(a), w = V.cross(a, u), th = ang * Math.PI / 180; return [0, 1, 2].map(k => { const f = phase + k * 2 * Math.PI / 3; return V.norm(V.add(V.mul(a, Math.cos(th)), V.add(V.mul(u, Math.sin(th) * Math.cos(f)), V.mul(w, Math.sin(th) * Math.sin(f))))); }); },
      // energy curve as a small SVG for the HUD. pts: [[x 0..1, y 0..1]], at: x of the marker
      curve: (pts, at, o = {}) => { const W = o.w || 210, Hh = o.h || 82, X = x => 14 + x * (W - 28), Y = y => Hh - 16 - y * (Hh - 30); let d = ""; pts.forEach((p, i) => d += (i ? "L" : "M") + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)); let my = pts[0][1]; for (let i = 1; i < pts.length; i++) if (pts[i][0] >= at) { const a = pts[i - 1], b = pts[i]; my = a[1] + (b[1] - a[1]) * ((at - a[0]) / ((b[0] - a[0]) || 1)); break; } else my = pts[i][1];
        return `<svg class="m3-curve" width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}"><path d="${d}" fill="none" stroke="${o.col || "#f5c542"}" stroke-width="2"/>${(o.marks || []).map(([x, l]) => `<text x="${X(x)}" y="${Hh - 4}" fill="#8b93a7" font-size="9" text-anchor="middle">${l}</text>`).join("")}<circle cx="${X(at)}" cy="${Y(my)}" r="5" fill="#fff" stroke="${o.col || "#f5c542"}" stroke-width="2"/>${o.label ? `<text x="6" y="10" fill="#aab2c5" font-size="9">${o.label}</text>` : ""}</svg>`; },
      // generic Hückel-style p-orbital lobe pair at c along axis n with coefficient k (sign = phase)
      lobe: (g, c, n, k, o = {}) => { if (Math.abs(k) < 0.02) return; const a = V.norm(n), L = (o.L || 0.55) * Math.sqrt(Math.abs(k)) * (o.boost || 1.6), w = L * 0.55, u = V.perp(a), v = V.cross(a, u);
        const up = k > 0 ? (o.pos || H.C.plus) : (o.neg || H.C.minus), dn = k > 0 ? (o.neg || H.C.minus) : (o.pos || H.C.plus);
        for (const [sg, col] of [[1, up], [-1, dn]]) g.surf((th, ph) => { const r = Math.sin(th); const z = (1 - Math.cos(th)) / 2 * L * 2 * sg; return [c[0] + a[0] * z + (u[0] * Math.cos(ph) + v[0] * Math.sin(ph)) * w * r * Math.sin(th / 2 + 0.2), c[1] + a[1] * z + (u[1] * Math.cos(ph) + v[1] * Math.sin(ph)) * w * r * Math.sin(th / 2 + 0.2), c[2] + a[2] * z + (u[2] * Math.cos(ph) + v[2] * Math.sin(ph)) * w * r * Math.sin(th / 2 + 0.2)]; }, 0, Math.PI, 10, 0, 2 * Math.PI, 14, () => col, o.alpha == null ? 0.55 : o.alpha, "rgba(0,0,0,0)"); },
      // ellipsoidal hybrid lobe from c along n (big lobe) with optional small back lobe
      hyb: (g, c, n, o = {}) => { const a = V.norm(n), L = o.L || 0.75, w = o.w || 0.32, u = V.perp(a), v = V.cross(a, u), col = o.col || "#a78bfa", al = o.alpha == null ? 0.55 : o.alpha;
        g.surf((th, ph) => { const z = L * (1 - Math.cos(th)) / 2, r = w * Math.sin(th); return [c[0] + a[0] * z + (u[0] * Math.cos(ph) + v[0] * Math.sin(ph)) * r, c[1] + a[1] * z + (u[1] * Math.cos(ph) + v[1] * Math.sin(ph)) * r, c[2] + a[2] * z + (u[2] * Math.cos(ph) + v[2] * Math.sin(ph)) * r]; }, 0, Math.PI, 10, 0, 2 * Math.PI, 14, () => col, al, "rgba(0,0,0,0)");
        if (o.back !== false) { const L2 = L * 0.28, w2 = w * 0.45, c2 = o.back || o.neg || "#64748b"; g.surf((th, ph) => { const z = -L2 * (1 - Math.cos(th)) / 2, r = w2 * Math.sin(th); return [c[0] + a[0] * z + (u[0] * Math.cos(ph) + v[0] * Math.sin(ph)) * r, c[1] + a[1] * z + (u[1] * Math.cos(ph) + v[1] * Math.sin(ph)) * r, c[2] + a[2] * z + (u[2] * Math.cos(ph) + v[2] * Math.sin(ph)) * r]; }, 0, Math.PI, 6, 0, 2 * Math.PI, 10, () => typeof c2 === "string" ? c2 : "#64748b", al * 0.8, "rgba(0,0,0,0)"); } },
      // ball-and-stick: atoms [{e, p:[x,y,z], q?:charge label, hl?:colour, a?:alpha, lab?:text, r?:scale}], bonds [[i, j, order(0..3, fractional = partial), colour?]]
      atoms: (g, A, B, o = {}) => {
        const k = o.k || 1, sw = o.sw || 5;
        for (const b of B || []) {
          const [i, j, ord, bc] = b, a = A[i], c = A[j]; if (!a || !c || ord <= 0.02 || a.hide || c.hide) continue;
          const pa = V.mul(a.p, k), pc = V.mul(c.p, k), al = Math.min(a.a == null ? 1 : a.a, c.a == null ? 1 : c.a) * (b[4] == null ? 1 : b[4]);
          const ca = bc || (EL[a.e] || EL.X)[0], cc = bc || (EL[c.e] || EL.X)[0], m = V.lerp(pa, pc, 0.5);
          const partial = ord % 1 !== 0 && ord < 1;
          if (partial) { const dl = V.len(V.sub(a.p, c.p)); if (dl > 3.0) continue; g.seg(pa, pc, bc || "#f5c542", 2.5, al * Math.max(0.35, ord) * Math.min(1, (3.0 - dl) / 0.5), [5, 5]); continue; }  // no dashed line until the atoms are close enough to be bonding
          if (ord >= 1.9 || (ord > 1 && ord < 1.9)) {
            // second (and third) line offset in the plane of a neighbour
            let nb = null; for (const q of B) { if (q[2] < 0.9) continue; const other = q[0] === i && q[1] !== j ? q[1] : q[1] === i && q[0] !== j ? q[0] : null; if (other != null && A[other]) { nb = A[other].p; break; } }
            const ax = V.norm(V.sub(pc, pa)); let off = nb ? V.sub(V.mul(nb, k), pa) : V.perp(ax); off = V.norm(V.sub(off, V.mul(ax, V.dot(off, ax)))); const d = V.mul(off, 0.13 * k / (o.k || 1) * (o.k || 1));
            const frac = ord - 1; // 1 -> double, 0.5 -> aromatic
            g.seg(pa, m, ca, sw * 0.8, al); g.seg(m, pc, cc, sw * 0.8, al);
            if (ord >= 1.9) { g.seg(V.add(pa, V.mul(d, 1.6)), V.add(pc, V.mul(d, 1.6)), ca === cc ? ca : "#cbd5e1", sw * 0.55, al * Math.min(1, frac)); if (ord >= 2.9) g.seg(V.sub(pa, V.mul(d, 1.6)), V.sub(pc, V.mul(d, 1.6)), "#cbd5e1", sw * 0.55, al); }
            else g.seg(V.add(pa, V.mul(d, 1.6)), V.add(pc, V.mul(d, 1.6)), "#cbd5e1", sw * 0.45, al * 0.8, [4, 4]);
            continue;
          }
          g.seg(pa, m, ca, sw, al); g.seg(m, pc, cc, sw, al);
        }
        A.forEach((a, n) => { if (a.hide) return; const el = EL[a.e] || EL.X, p = V.mul(a.p, k), r = el[1] * k * (a.r || 1) * (o.rs || 1);
          g.ball(p, r, a.hl || el[0], a.a == null ? 1 : a.a);
          if (a.lab) g.text(V.add(p, [0, 0, r * 1.9]), a.lab, a.labc || "#fff", a.labs || 12, true);
          if (a.tag) g.text(p, a.tag, "#f8fafc", a.tags || 11, true);
          if (a.q) g.text(V.add(p, [r * 1.3, r * 0.4, r * 1.3]), a.q, a.q.includes("+") ? "#93c5fd" : a.q.includes("−") || a.q.includes("-") ? "#fda4af" : "#e6e8ee", 13, true);
          if (o.lab && el && a.e !== "C" && a.e !== "H" && !a.lab) g.text(p, a.e, "#f8fafc", 10, true); });
      },
      // draw a geometry from _Data/m3d-geo.json. opt: {k, mirror, hl:{idx:col}, lab:{idx:text}, hide:Set, shift:[x,y,z], tf:p=>p}
      geo: (g, key, o = {}) => { const G = H.G[key]; if (!G) { g.text([0, 0, 0], "(missing geometry " + key + ")", "#fb7185", 12); return null; }
        const sh = o.shift || [0, 0, 0], A = G.x.map((x, i) => { let p = o.mirror ? [-x[0], x[1], x[2]] : x.slice(); if (o.tf) p = o.tf(p, i); return { e: G.e[i], p: V.add(p, sh), hl: o.hl && o.hl[i], lab: o.lab && o.lab[i], hide: o.hide && o.hide.has(i), a: o.alpha && o.alpha[i], q: o.charges !== false && G.q && G.q[i] ? (G.q[i] > 0 ? "+" : "−") : null }; });
        H.atoms(g, A, G.b, { k: o.k || 0.32, sw: o.sw || 4.5, lab: o.elab }); return A; },
      // curved 3D curly arrow from a to b bulging along n, drawn up to fraction f (0..1)
      curly: (g, a, b, n, f = 1, col, half) => { if (f <= 0) return; const m = V.add(V.lerp(a, b, 0.5), V.mul(V.norm(n), V.len(V.sub(b, a)) * 0.45)); const N = 22, pts = []; for (let i = 0; i <= N * f; i++) { const t = i / N; pts.push(V.add(V.add(V.mul(a, (1 - t) * (1 - t)), V.mul(m, 2 * t * (1 - t))), V.mul(b, t * t))); } if (pts.length < 2) return; g.line(pts, col || "#e0245e", 3, 1); if (f >= 0.98) { const p = pts[pts.length - 2]; g.arrow(p, pts[pts.length - 1], col || "#e0245e", 3, 1, half); } }
    };
    for (const f of ["models_stereo.js", "models_conf.js", "models_orb.js", "models_bio.js", "models_poly.js", "models_mech.js"]) { try { const p = "_Scripts/model3d/" + f; if (await ad.exists(p)) new Function("R", "H", await ad.read(p))(m => reg.list.push(m), H); } catch (e) { console.error("model3d " + f, e); } }
    try { const p = "_Scripts/model3d/models_q.js"; if (await ad.exists(p)) new Function("Q", await ad.read(p))(x => Object.assign(reg.q, x)); } catch (e) { console.error("model3d questions", e); }
    reg.H = H; window.ocM3R = reg;
  }
  const REG = window.ocM3R, ALL = REG.list, QS = REG.q, H = REG.H;
  if (!Object.keys(H.G).length) H.G = await rj("_Data/m3d-geo.json", {});
  const catOf = id => M3CATS.find(c => c[0] === id);
  const MOLS = async () => (window.__ocM3Mols = window.__ocM3Mols || await rj("_Data/m3d-mols.json", []));

  // ------------------------------------------------------------ chapter strip
  if (o.strip) {
    const n = Number(o.ch), L = ALL.filter(x => (x.ch || []).includes(n)), mols = (await MOLS()).filter(r => r[3].includes(n) && !r[7]).length;
    const ma = window.ocMechAnim && window.ocMechAnim._d ? window.ocMechAnim._d : await rj("_Data/mechanim.json", []), nm = ma.filter(m => m.ch === n).length;
    if (!L.length && !mols && !nm) return;
    const d = dv.container.createDiv({ cls: "m3-strip" });
    d.innerHTML = `<span class="m3-strip-h">3D for this chapter</span>${L.map(x => `<a data-id="${x.id}" style="--c:${catOf(x.cat)[2]}"><i></i>${esc(x.title)}</a>`).join("")}${mols ? `<a data-cat="mol" style="--c:#60a5fa"><i></i>${mols} molecules in 3D</a>` : ""}${nm ? `<a data-cat="arrows" style="--c:#fb7185"><i></i>${nm} animated mechanism${nm > 1 ? "s" : ""}</a>` : ""}`;
    d.querySelectorAll("a").forEach(a => a.onclick = e => { e.preventDefault(); if (a.dataset.id) localStorage.setItem("oc-m3-open", a.dataset.id); else { localStorage.setItem("oc-m3-opencat", a.dataset.cat); localStorage.setItem("oc-m3-ch", n); localStorage.setItem("oc-ma-ch", n); } app.workspace.openLinkText("3D Models", "", false); });
    return;
  }

  // ------------------------------------------------------------ layout
  try { if (!window.ocMark) await dv.view("_Scripts/automark"); } catch (e) { console.error("model3d automark", e); }
  const root = dv.container.createDiv({ cls: "ot px-m3 oc-m3" });
  let want = localStorage.getItem("oc-m3-open"); if (want) localStorage.removeItem("oc-m3-open");
  let wantCat = localStorage.getItem("oc-m3-opencat"); if (wantCat) localStorage.removeItem("oc-m3-opencat");
  const counts = { mol: (await MOLS()).length, arrows: (await rj("_Data/mechanim.json", [])).length, quiz: 3 };
  let cat = o.cat || (want && (ALL.find(x => x.id === want) || {}).cat) || wantCat || localStorage.getItem("oc-m3-cat") || "stereo";
  if (!catOf(cat)) cat = "stereo";
  let RES = await rj("_Data/m3d-results.json", {});
  root.innerHTML = `${o.cat ? "" : `<div class="px-m3-mods">${M3CATS.map(c => `<button data-cat="${c[0]}" style="--c:${c[2]}"><b>${c[1]}</b><small>${M3PANEL[c[0]] ? (c[0] === "quiz" ? 3 : counts[c[0]]) : ALL.filter(x => x.cat === c[0]).length}</small></button>`).join("")}</div>`}<div class="m3-body"></div>`;
  const body = root.querySelector(".m3-body");
  const logAct = async (s, c) => { const A = await rj("_Data/activity.json", []); A.push({ t: Date.now(), k: "m3d", s, c: c || undefined }); await wj("_Data/activity.json", A.slice(-20000)); };
  const logMiss = async (q, a, c) => { const M = await rj("_Data/auto-mistakes.json", []); if (!M.some(m => m.q === q)) M.push({ t: Date.now(), src: "3D Models", q, a, c }); await wj("_Data/auto-mistakes.json", M.slice(-400)); };
  let stopCanvas = null;
  const openCat = async c => {
    cat = c; localStorage.setItem("oc-m3-cat", c);
    root.querySelectorAll(".px-m3-mods button").forEach(b => b.classList.toggle("is-on", b.dataset.cat === c));
    if (stopCanvas) { stopCanvas(); stopCanvas = null; }
    body.innerHTML = "";
    if (c === "mol") return molPanel(body);
    if (c === "arrows") {
      if (!document.getElementById("oc-ma-css")) { try { const st = document.createElement("style"); st.id = "oc-ma-css"; st.textContent = await ad.read("_Scripts/mechanim/view.css"); document.head.appendChild(st); } catch (e) {} }
      if (!window.ocMechAnim || !window.ocMechAnim.browser) await new AF("dv", "input", await ad.read("_Scripts/mechanim/view.js"))(undefined, null); return window.ocMechAnim.browser(body); }
    if (c === "quiz") return quizPanel(body);
    stopCanvas = canvasPanel(body, ALL.filter(x => x.cat === c));
  };
  root.querySelectorAll(".px-m3-mods button").forEach(b => b.onclick = () => openCat(b.dataset.cat));

  // ------------------------------------------------------------ canvas models (physics-style viewer)
  function canvasPanel(host, list) {
    if (!list.length) { host.innerHTML = `<p class="ot-muted">No models here yet.</p>`; return () => {}; }
    let cur = list.find(x => x.id === want) || list.find(x => x.id === localStorage.getItem("oc-m3-last-" + cat)) || list[0]; want = null;
    let P = {}, S = {}, t = 0, playing = true, yaw = 0.6, pitch = 0.35, zoom = 1, speed = 1, raf = 0, last = 0, dirty = true, aim = null, alive = true;
    const c3 = catOf(cat);
    host.innerHTML = `<div class="px-m3-gt">${esc(c3[1])} · ${list.length} model${list.length > 1 ? "s" : ""}</div><div class="px-m3-tiles">${list.map(x => `<button data-id="${x.id}" style="--c:${c3[2]}"><i></i>${esc(x.title)}</button>`).join("")}</div>
      <div class="px-m3-main"><div class="px-m3-stage"><canvas></canvas><div class="px-m3-hud"></div><div class="px-m3-tools"><button data-x="play" title="Play or pause">⏸</button><button data-x="slow" title="Speed">1×</button><button data-x="reset" title="Reset view and settings">↺</button><button data-x="full" title="Full screen">⛶</button></div><div class="px-m3-hint">drag to turn · scroll to zoom</div></div>
      <div class="px-m3-side"><div class="px-m3-info"></div><div class="px-m3-ctl"></div><div class="px-m3-more"></div></div></div>`;
    const cv = host.querySelector("canvas"), ctx = cv.getContext("2d"), stage = host.querySelector(".px-m3-stage"), hud = host.querySelector(".px-m3-hud");
    const info = host.querySelector(".px-m3-info"), ctl = host.querySelector(".px-m3-ctl"), more = host.querySelector(".px-m3-more");
    let W = 600, Hh = 400, dpr = 1;
    const size = () => { const r = stage.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(240, r.width); Hh = Math.max(220, r.height); cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr); dirty = true; };
    const items = []; let cy, sy, cp, sp, SC, CAM = 6;
    const rot = p => { const x = p[0] * cy - p[1] * sy, y = p[0] * sy + p[1] * cy, z = p[2]; const d = y * cp - z * sp, u = y * sp + z * cp; return [x, u, d]; };
    const prj = p => { const r = rot(p), k = SC * CAM / (CAM + r[2]); return [W / 2 + r[0] * k, Hh / 2 - r[1] * k, r[2], k]; };
    const V = H.V;
    const g = {
      dt: 0, get w() { return W; }, get h() { return Hh; },
      line(pts, col, w = 1.5, alpha = 1, dash) { const q = pts.map(prj); for (let i = 0; i < q.length - 1; i += 3) { const seg = q.slice(i, i + 4); if (seg.length < 2) break; let z = 0; for (const s of seg) z += s[2]; items.push({ z: z / seg.length, t: 0, q: seg, col, w, alpha, dash }); } },
      seg(a, b, col, w = 1.5, alpha = 1, dash) { const q = [prj(a), prj(b)]; items.push({ z: (q[0][2] + q[1][2]) / 2, t: 0, q, col, w: w * Math.min(1.6, Math.max(0.5, (q[0][3] + q[1][3]) / 2 / SC)), alpha, dash }); },
      arrow(a, b, col, w = 2, alpha = 1, half) { const q = [prj(a), prj(b)]; items.push({ z: (q[0][2] + q[1][2]) / 2 - 0.01, t: 1, q, col, w, alpha, half }); },
      ball(c, r, col, alpha = 1) { const q = prj(c); items.push({ z: q[2], t: 2, q, r: Math.max(0.6, r * q[3]), col, alpha }); },
      dot(c, px, col, alpha = 1) { const q = prj(c); items.push({ z: q[2], t: 3, q, r: px, col, alpha }); },
      text(c, s, col = "#e6e8ee", sz = 12, bold) { const q = prj(c); items.push({ z: q[2] - 0.6, t: 4, q, s, col, sz, bold }); },
      poly(pts, fill, alpha = 1, stroke, sw = 1) { const q = pts.map(prj); let z = 0; for (const s of q) z += s[2]; items.push({ z: z / q.length, t: 5, q, col: fill, alpha, stroke, w: sw }); },
      ring(c, n, r, col, w = 1.5, alpha = 1, seg = 72, dash) { n = V.norm(n); const u = V.perp(n), v = V.cross(n, u); const pts = []; for (let i = 0; i <= seg; i++) { const th = 2 * Math.PI * i / seg; pts.push(V.add(c, V.add(V.mul(u, r * Math.cos(th)), V.mul(v, r * Math.sin(th))))); } g.line(pts, col, w, alpha, dash); },
      disc(c, n, r, fill, alpha = 0.3, seg = 40) { n = V.norm(n); const u = V.perp(n), v = V.cross(n, u); const pts = []; for (let i = 0; i < seg; i++) { const th = 2 * Math.PI * i / seg; pts.push(V.add(c, V.add(V.mul(u, r * Math.cos(th)), V.mul(v, r * Math.sin(th))))); } g.poly(pts, fill, alpha); },
      surf(f, u0, u1, nu, v0, v1, nv, col, alpha = 1, stroke) {
        const P2 = []; for (let i = 0; i <= nu; i++) { P2.push([]); for (let j = 0; j <= nv; j++) P2[i].push(f(u0 + (u1 - u0) * i / nu, v0 + (v1 - v0) * j / nv)); }
        for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = P2[i][j], b = P2[i + 1][j], c = P2[i + 1][j + 1], d = P2[i][j + 1]; const n = V.norm(V.cross(V.sub(c, a), V.sub(d, b))); const rn = rot(n); const sh = 0.55 + 0.45 * Math.abs(rn[0] * 0.35 + rn[1] * 0.55 - rn[2] * 0.75); const k = col((u0 + (u1 - u0) * (i + 0.5) / nu), (v0 + (v1 - v0) * (j + 0.5) / nv), a);
          let fill = k; if (typeof k === "string" && k[0] === "#") { const n2 = parseInt(k.slice(1), 16); fill = `rgb(${Math.round((n2 >> 16 & 255) * sh)},${Math.round((n2 >> 8 & 255) * sh)},${Math.round((n2 & 255) * sh)})`; } else if (Array.isArray(k)) fill = `rgb(${Math.round(k[0] * sh)},${Math.round(k[1] * sh)},${Math.round(k[2] * sh)})`;
          g.poly([a, b, c, d], fill, alpha, stroke === undefined ? fill : stroke, 0.6); } },
      sphere(c, r, col, alpha = 1, n = 12) { g.surf((u, v) => [c[0] + r * Math.sin(u) * Math.cos(v), c[1] + r * Math.sin(u) * Math.sin(v), c[2] + r * Math.cos(u)], 0, Math.PI, n, 0, 2 * Math.PI, n * 2, typeof col === "function" ? col : () => col, alpha); },
      // turn the camera so direction d points straight away from you (e.g. lowest-priority group, or along a C–C bond)
      aim(d) { const r = Math.hypot(d[0], d[1]); aim = [Math.atan2(d[0], d[1]), Math.atan2(-d[2], r)]; },
      // projected screen point (for overlays)
      scr: p => prj(p)
    };
    const paint = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, Hh);
      items.sort((a, b) => b.z - a.z); ctx.lineJoin = "round"; ctx.lineCap = "round";
      for (const it of items) {
        ctx.globalAlpha = it.alpha == null ? 1 : it.alpha;
        if (it.t === 0) { ctx.beginPath(); ctx.moveTo(it.q[0][0], it.q[0][1]); for (let i = 1; i < it.q.length; i++) ctx.lineTo(it.q[i][0], it.q[i][1]); ctx.strokeStyle = it.col; ctx.lineWidth = it.w; ctx.setLineDash(it.dash || []); ctx.stroke(); ctx.setLineDash([]); }
        else if (it.t === 1) { const [a, b] = it.q, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); ctx.strokeStyle = ctx.fillStyle = it.col; ctx.lineWidth = it.w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); if (L > 0.5) { const h = 7 + it.w * 2, ux = dx / L, uy = dy / L; ctx.beginPath(); ctx.moveTo(b[0] + ux * 2, b[1] + uy * 2); ctx.lineTo(b[0] - ux * h - uy * h * 0.5, b[1] - uy * h + ux * h * 0.5); if (it.half) ctx.lineTo(b[0] - ux * h * 0.7, b[1] - uy * h * 0.7); else ctx.lineTo(b[0] - ux * h + uy * h * 0.5, b[1] - uy * h - ux * h * 0.5); ctx.closePath(); ctx.fill(); } }
        else if (it.t === 2) { const [x, y] = it.q, r = it.r; const gr = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.08, x, y, r); gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(0.25, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,0,0,.5)"); ctx.fillStyle = it.col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.fillStyle = gr; ctx.fill(); }
        else if (it.t === 3) { ctx.fillStyle = it.col; ctx.beginPath(); ctx.arc(it.q[0], it.q[1], it.r, 0, 6.2832); ctx.fill(); }
        else if (it.t === 4) { ctx.globalAlpha = 1; ctx.font = `${it.bold ? "700 " : ""}${it.sz}px Inter, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(10,12,18,.85)"; ctx.strokeText(it.s, it.q[0], it.q[1]); ctx.fillStyle = it.col; ctx.fillText(it.s, it.q[0], it.q[1]); }
        else if (it.t === 5) { ctx.beginPath(); ctx.moveTo(it.q[0][0], it.q[0][1]); for (let i = 1; i < it.q.length; i++) ctx.lineTo(it.q[i][0], it.q[i][1]); ctx.closePath(); ctx.fillStyle = it.col; ctx.fill(); if (it.stroke) { ctx.strokeStyle = it.stroke; ctx.lineWidth = it.w; ctx.stroke(); } }
      }
      ctx.globalAlpha = 1; items.length = 0;
    };
    const frame = now => {
      raf = 0; if (!alive || !root.isConnected) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
      if (playing && cur.anim !== false) { t += dt * speed; dirty = true; }
      if (aim) { const dy = Math.atan2(Math.sin(aim[0] - yaw), Math.cos(aim[0] - yaw)), dp = aim[1] - pitch; yaw += dy * 0.18; pitch += dp * 0.18; dirty = true; if (Math.abs(dy) + Math.abs(dp) < 0.002) aim = null; }
      if (dirty) { dirty = false; cy = Math.cos(yaw); sy = Math.sin(yaw); cp = Math.cos(pitch); sp = Math.sin(pitch); SC = Math.min(W, Hh) / 3.5 * zoom * (cur.scale || 1); g.dt = playing ? dt * speed : 0;
        try { cur.draw(g, P, t, S); paint(); if (cur.read) hud.innerHTML = cur.read(P, t, S) || ""; } catch (e) { items.length = 0; hud.textContent = "Model error: " + e.message; console.error("model3d", cur.id, e); playing = false; } }
      if (playing || aim || dirty) raf = requestAnimationFrame(frame);
    };
    const kick = () => { dirty = true; if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
    const drawQ = (m) => {
      const qs = QS[m.id] || [], box = more.querySelector(".px-m3-qs"); if (!box || !qs.length) return;
      const got = qs.filter((_, i) => RES[`${m.id}:${i}`] && RES[`${m.id}:${i}`].got * 2 >= RES[`${m.id}:${i}`].of).length;
      const qi = Number(box.dataset.qi || 0) % qs.length, x = qs[qi], r = RES[`${m.id}:${qi}`];
      box.innerHTML = `<summary>Explain it back <small>${got}/${qs.length}</small></summary><div class="m3-qnav">${qs.map((_, i) => { const rr = RES[`${m.id}:${i}`]; return `<button data-qi="${i}" class="${i === qi ? "is-on" : ""} ${rr ? (rr.got * 2 >= rr.of ? "ok" : "bad") : ""}">${i + 1}</button>`; }).join("")}${r ? `<span class="ot-muted">last time ${r.got}/${r.of}</span>` : ""}</div><div class="m3-qcard"></div>`;
      box.querySelectorAll("[data-qi]").forEach(b => b.onclick = () => { box.dataset.qi = b.dataset.qi; drawQ(m); });
      const card = box.querySelector(".m3-qcard");
      if (window.ocMark && window.ocMark.widget) window.ocMark.widget(card, {
        key: `oc-m3-w-${m.id}-${qi}`, q: x[0], points: (x[2] || [x[1]]).map(t => ({ t })), rows: 4,
        placeholder: "Say it in your own words, using what you can see in the model.", model: `<div>${esc(x[1])}</div>`,
        onSave: async rr => { RES = await rj("_Data/m3d-results.json", {}); RES[`${m.id}:${qi}`] = { got: rr.got, of: rr.of, t: Date.now() }; await wj("_Data/m3d-results.json", RES); await logAct(rr.of ? rr.got / rr.of : 0, (m.ch || [])[0]); if (rr.got * 2 < rr.of) await logMiss(x[0], x[1], (m.ch || [])[0]); box.dataset.qi = (qi + 1) % qs.length; drawQ(m); },
        onSkip: () => { box.dataset.qi = (qi + 1) % qs.length; drawQ(m); }
      });
      else card.innerHTML = `<p><b>${esc(x[0])}</b></p><details><summary>Show the answer</summary><p>${esc(x[1])}</p></details>`;
    };
    const load = (m, keep) => {
      cur = m; localStorage.setItem("oc-m3-last-" + cat, m.id); S = {}; t = 0; P = {}; aim = null;
      for (const p of m.params || []) P[p.k] = p.v;
      if (!keep) { yaw = (m.view && m.view.yaw != null) ? m.view.yaw : 0.6; pitch = (m.view && m.view.pitch != null) ? m.view.pitch : 0.35; zoom = (m.view && m.view.zoom) || 1; }
      playing = m.anim !== false; const pb = host.querySelector("[data-x=play]"); pb.textContent = "⏸"; pb.style.display = m.anim === false ? "none" : ""; host.querySelector("[data-x=slow]").style.display = m.anim === false ? "none" : "";
      host.querySelectorAll(".px-m3-tiles button").forEach(b => b.classList.toggle("is-on", b.dataset.id === m.id));
      info.innerHTML = `<h3>${esc(m.title)}</h3><p>${m.what || ""}</p>${(m.ch || []).length ? `<div class="m3-chs">${m.ch.map(n => `<span>Chapter ${n}</span>`).join("")}</div>` : ""}`;
      ctl.innerHTML = (m.params || []).map(p => p.opts ? `<div class="px-m3-p"><label>${p.l}</label><div class="px-m3-opts">${p.opts.map(([v, l]) => `<button class="m3-chip ${String(P[p.k]) === String(v) ? "is-on" : ""}" data-k="${p.k}" data-v="${esc(v)}">${l}</button>`).join("")}</div></div>` : p.bool ? `<label class="m3-tog ${P[p.k] ? "is-on" : ""}"><input type="checkbox" data-k="${p.k}" ${P[p.k] ? "checked" : ""}><i></i><span>${p.l}</span></label>` : p.btn ? `<button class="m3-chip m3-btn" data-b="${p.k}">${p.l}</button>` : `<div class="px-m3-p"><label>${p.l}<b data-o="${p.k}">${P[p.k]}${p.u ? " " + p.u : ""}</b></label><input type="range" data-k="${p.k}" min="${p.min}" max="${p.max}" step="${p.step || 0.01}" value="${P[p.k]}"></div>`).join("");
      more.innerHTML = `${m.look && m.look.length ? `<details open><summary>What to notice</summary><ul>${m.look.map(x => `<li>${x}</li>`).join("")}</ul></details>` : ""}${m.eq && m.eq.length ? `<details open><summary>Equations and numbers</summary>${m.eq.map(x => `<div class="px-m3-eq">$$${String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;")}$$</div>`).join("")}</details>` : ""}`;
      if ((QS[m.id] || []).length) { more.insertAdjacentHTML("beforeend", `<details class="px-m3-qs" open></details>`); drawQ(m); }
      ctl.querySelectorAll("input[type=range]").forEach(i => i.oninput = () => { const p = m.params.find(q => q.k === i.dataset.k); P[p.k] = Number(i.value); ctl.querySelector(`[data-o="${p.k}"]`).textContent = i.value + (p.u ? " " + p.u : ""); if (p.reset) { S = {}; t = 0; } if (p.pause) { playing = false; host.querySelector("[data-x=play]").textContent = "▶"; if (P.auto) { P.auto = false; const c = ctl.querySelector('input[data-k="auto"]'); if (c) { c.checked = false; c.parentElement.classList.remove("is-on"); } } } kick(); });
      ctl.querySelectorAll("button[data-k]").forEach(b => b.onclick = () => { const p = m.params.find(q => q.k === b.dataset.k); const raw = b.dataset.v; P[p.k] = typeof p.v === "number" ? Number(raw) : raw; b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("is-on", x === b)); if (p.reset !== false) { S = {}; t = 0; } kick(); });
      ctl.querySelectorAll("button[data-b]").forEach(b => b.onclick = () => { S["btn_" + b.dataset.b] = (S["btn_" + b.dataset.b] || 0) + 1; S.pressed = b.dataset.b; kick(); });
      ctl.querySelectorAll("input[type=checkbox]").forEach(c => c.onchange = () => { P[c.dataset.k] = c.checked; c.parentElement.classList.toggle("is-on", c.checked); if (c.dataset.k === "auto" && c.checked) { playing = true; host.querySelector("[data-x=play]").textContent = "⏸"; } kick(); });
      kick();
    };
    host.querySelectorAll(".px-m3-tiles button").forEach(b => b.onclick = () => { load(list.find(x => x.id === b.dataset.id)); if (window.innerWidth < 820) stage.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    host.querySelector("[data-x=play]").onclick = e => { playing = !playing; e.currentTarget.textContent = playing ? "⏸" : "▶"; kick(); };
    host.querySelector("[data-x=slow]").onclick = e => { speed = speed === 1 ? 0.25 : speed === 0.25 ? 0.5 : speed === 0.5 ? 2 : 1; e.currentTarget.textContent = speed + "×"; };
    host.querySelector("[data-x=reset]").onclick = () => load(cur);
    host.querySelector("[data-x=full]").onclick = e => { const on = root.classList.toggle("is-full"); e.currentTarget.textContent = on ? "✕" : "⛶"; setTimeout(() => { size(); kick(); }, 30); };
    const pts = new Map(); let pd = 0;
    cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); aim = null; if (pts.size === 2) { const a = [...pts.values()]; pd = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); } host.querySelector(".px-m3-hint").style.opacity = 0; });
    cv.addEventListener("pointermove", e => { if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) { yaw -= (e.clientX - prev[0]) * 0.008; pitch = Math.max(-1.55, Math.min(1.55, pitch + (e.clientY - prev[1]) * 0.008)); } else if (pts.size === 2) { const a = [...pts.values()], d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); if (pd) zoom = Math.max(0.3, Math.min(6, zoom * d / pd)); pd = d; } kick(); });
    const up = e => { pts.delete(e.pointerId); pd = 0; }; cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("wheel", e => { e.preventDefault(); zoom = Math.max(0.3, Math.min(6, zoom * Math.exp(-e.deltaY * 0.0012))); kick(); }, { passive: false });
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => { size(); kick(); }).observe(stage);
    size(); load(cur);
    window.ocM3v = Object.assign(window.ocM3v || {}, { load: id => load(list.find(x => x.id === id) || cur), ids: () => list.map(x => x.id), err: () => hud.textContent.startsWith("Model error") ? hud.textContent : "", setT: x => { t = x; kick(); }, pause: () => { playing = false; kick(); }, set: (k, v) => { P[k] = v; kick(); }, press: k => { S["btn_" + k] = (S["btn_" + k] || 0) + 1; S.pressed = k; kick(); } });
    return () => { alive = false; };
  }

  // ------------------------------------------------------------ Molecules: every molecule in the book, real 3D (3Dmol)
  async function molPanel(host) {
    await dv.view("_Scripts/m3lib"); const M = window.ocM3;
    const rows = (await MOLS()).filter(r => !r[7]), CH = await rj("_Data/m3d-charges.json", {});
    const FGS = [...new Set(rows.flatMap(r => r[4]))].sort();
    const chs = [...new Set(rows.flatMap(r => r[3]))].sort((a, b) => a - b);
    let ch = Number(localStorage.getItem("oc-m3-ch")) || 0, fg = localStorage.getItem("oc-m3-fg") || "", q = "";
    const st = Object.assign({ style: "ball", charges: false, surface: false, labels: true, measure: false, compare: false, spin: false, sync: true }, JSON.parse(localStorage.getItem("oc-m3-molst") || "{}"));
    st.measure = false;
    let slot = 0, picks = [null, null], viewers = [null, null], sel = [[], []], meas = [];
    host.innerHTML = `<div class="m3-mol"><div class="m3-mside"><div class="m3-mf"><select class="m3-ch"><option value="0">All chapters</option>${chs.map(c => `<option value="${c}">Chapter ${c}</option>`).join("")}</select><select class="m3-fg"><option value="">Every functional group</option>${FGS.map(f => `<option>${esc(f)}</option>`).join("")}</select><input type="search" class="m3-q" placeholder="Search by name or formula"></div><div class="m3-mcount ot-muted"></div><div class="m3-mlist"></div></div>
      <div class="m3-mmain"><div class="m3-mbar"><div class="m3-seg" data-g="style"><button data-v="ball">Ball and stick</button><button data-v="stick">Sticks</button><button data-v="space">Space filling</button></div>
        <button class="m3-chip" data-t="charges" title="Colour atoms by partial charge: red δ−, blue δ+">δ+/δ− colours</button><button class="m3-chip" data-t="surface" title="Electron-density surface, coloured by charge when δ colours are on">Surface</button><button class="m3-chip" data-t="labels">Atom labels</button><button class="m3-chip" data-t="measure" title="Click 2 atoms for a bond length, 3 for an angle, 4 for a dihedral">Measure</button><button class="m3-chip" data-t="compare">Side by side</button><button class="m3-chip" data-t="spin">Spin</button></div>
        <div class="m3-views"><div class="m3-view" data-s="0"><div class="m3-gl"></div><div class="m3-vname"></div></div><div class="m3-view" data-s="1"><div class="m3-gl"></div><div class="m3-vname"></div></div></div>
        <div class="m3-meas"></div><div class="m3-minfo"></div></div></div>`;
    const list = host.querySelector(".m3-mlist"), selCh = host.querySelector(".m3-ch"), selFg = host.querySelector(".m3-fg"), views = host.querySelectorAll(".m3-view"), measBox = host.querySelector(".m3-meas"), minfo = host.querySelector(".m3-minfo");
    selCh.value = String(ch); selFg.value = fg;
    const filt = () => rows.filter(r => (!ch || r[3].includes(ch)) && (!fg || r[4].includes(fg)) && (!q || r[1].toLowerCase().includes(q) || r[2].toLowerCase().includes(q)));
    const drawList = () => { const L = filt(); host.querySelector(".m3-mcount").textContent = `${L.length} molecule${L.length === 1 ? "" : "s"}`; list.innerHTML = L.slice(0, 400).map(r => `<button data-id="${r[0]}" class="${picks.some(p => p && p[0] === r[0]) ? "is-on" : ""}"><span>${esc(r[1])}</span><small>${esc(r[2])}</small></button>`).join("") + (L.length > 400 ? `<p class="ot-muted">Showing 400. Search or filter to narrow it down.</p>` : ""); list.querySelectorAll("button").forEach(b => b.onclick = () => pick(rows.find(r => r[0] === b.dataset.id))); return L; };
    const syncBar = () => { host.querySelectorAll(".m3-seg button").forEach(b => b.classList.toggle("is-on", b.dataset.v === st.style)); host.querySelectorAll("[data-t]").forEach(b => b.classList.toggle("is-on", !!st[b.dataset.t])); host.querySelector(".m3-views").classList.toggle("is-two", st.compare); views.forEach((v, i) => v.classList.toggle("is-act", st.compare && i === slot)); localStorage.setItem("oc-m3-molst", JSON.stringify(st)); };
    const ensure = async i => { if (!viewers[i]) { viewers[i] = await M.viewer(views[i].querySelector(".m3-gl")); viewers[i].setClickable({}, true, a => clickAtom(i, a)); } return viewers[i]; };
    const render = async i => {
      const r = picks[i]; if (!r) return; const v = await ensure(i);
      const atoms = await M.show(v, await M.sdf(`07 Molecules/sdf/${r[0]}.sdf`), { style: st.style, charges: st.charges ? CH[r[0]] : null, surface: st.surface, labels: st.labels, zoom: !st._keep });
      v.setClickable({}, true, a => clickAtom(i, a));
      v.spin(st.spin ? "y" : false);
      views[i].querySelector(".m3-vname").textContent = r[1];
      sel[i] = []; drawSel(i, atoms);
      if (st.compare && st.sync && viewers[0] && viewers[1] && !viewers[0].__linked) { try { viewers[0].linkViewer(viewers[1]); viewers[1].linkViewer(viewers[0]); viewers[0].__linked = true; } catch (e) {} }
    };
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    const ang = (a, b, c) => { const u = [a.x - b.x, a.y - b.y, a.z - b.z], w = [c.x - b.x, c.y - b.y, c.z - b.z]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / (Math.hypot(...u) * Math.hypot(...w))))) * 180 / Math.PI; };
    const dih = (a, b, c, d) => { const V = H.V, p = [a, b, c, d].map(x => [x.x, x.y, x.z]); const b1 = V.sub(p[1], p[0]), b2 = V.sub(p[2], p[1]), b3 = V.sub(p[3], p[2]); const n1 = V.cross(b1, b2), n2 = V.cross(b2, b3), m1 = V.cross(n1, V.norm(b2)); return Math.atan2(V.dot(m1, n2), V.dot(n1, n2)) * 180 / Math.PI; };
    const drawSel = (i) => {
      const v = viewers[i]; if (!v) return; v.removeAllShapes();
      const s = sel[i];
      for (const a of s) v.addSphere({ center: { x: a.x, y: a.y, z: a.z }, radius: 0.42, color: "#f5c542", opacity: 0.6 });
      for (let k = 0; k + 1 < s.length; k++) v.addCylinder({ start: { x: s[k].x, y: s[k].y, z: s[k].z }, end: { x: s[k + 1].x, y: s[k + 1].y, z: s[k + 1].z }, radius: 0.05, color: "#f5c542", dashed: true, fromCap: 1, toCap: 1 });
      v.render();
      const nm = a => `${a.elem}${a.index + 1}`;
      let h = "";
      if (s.length === 1) h = `Picked <b>${nm(s[0])}</b>. Click another atom.`;
      if (s.length >= 2) h += `<span>${nm(s[0])}–${nm(s[1])} <b>${dist(s[0], s[1]).toFixed(2)} Å</b> (${(dist(s[0], s[1]) * 100).toFixed(0)} pm)</span>`;
      if (s.length >= 3) h += `<span>angle ${nm(s[0])}–${nm(s[1])}–${nm(s[2])} <b>${ang(s[0], s[1], s[2]).toFixed(1)}°</b></span>`;
      if (s.length >= 4) h += `<span>dihedral <b>${dih(s[0], s[1], s[2], s[3]).toFixed(1)}°</b></span>`;
      measBox.innerHTML = st.measure ? `<div class="m3-mh"><b>Measure</b> ${h || "Click 2 atoms for a bond length, 3 for a bond angle, 4 for a dihedral (torsion) angle."}${s.length ? ` <a class="m3-clr">clear</a>` : ""}</div><div class="m3-ref">Typical: C–H 1.09 Å · C–C 1.54 Å · C=C 1.34 Å · C≡C 1.20 Å · C–O 1.43 Å · C=O 1.21 Å · tetrahedral 109.5° · trigonal 120° · linear 180°</div>` : "";
      const c = measBox.querySelector(".m3-clr"); if (c) c.onclick = () => { sel[i] = []; drawSel(i); };
    };
    const clickAtom = (i, a) => { if (!st.measure) return; if (sel[i].length >= 4 || sel[i].some(x => x.index === a.index)) sel[i] = []; sel[i].push(a); drawSel(i); };
    const showInfo = () => { const r = picks[slot]; if (!r) { minfo.innerHTML = ""; return; } const q2 = CH[r[0]];
      let extremes = ""; if (st.charges && q2) { const mn = Math.min(...q2), mx = Math.max(...q2); extremes = `<div class="ot-muted">Most δ− atom: ${mn.toFixed(2)} · most δ+ atom: +${mx.toFixed(2)} (Gasteiger partial charges, worked out by the build from electronegativity; a guide, not a measurement)</div>`; }
      minfo.innerHTML = `<div class="m3-mi"><b>${esc(r[1])}</b><span>${esc(r[2])}</span>${r[4].map(f => `<em>${esc(f)}</em>`).join("")}${r[3].map(n => `<span class="m3-chp">ch ${n}</span>`).join("")}<a class="m3-note">open notes ↗</a></div>${extremes}`;
      minfo.querySelector(".m3-note").onclick = () => { const m = (window.__ocMolIdx || []).find(x => x[0] === r[0]); app.workspace.openLinkText(m ? m[7] : "07 Molecules/" + r[1], "", true); };
    };
    const pick = async r => { if (!r) return; picks[slot] = r; localStorage.setItem("oc-m3-mol" + slot, r[0]); drawList(); showInfo(); await render(slot); if (st.compare && slot === 0 && !picks[1]) { slot = 1; syncBar(); } };
    host.querySelectorAll(".m3-seg button").forEach(b => b.onclick = async () => { st.style = b.dataset.v; syncBar(); st._keep = true; await render(0); if (st.compare) await render(1); st._keep = false; });
    host.querySelectorAll("[data-t]").forEach(b => b.onclick = async () => { const k = b.dataset.t; st[k] = !st[k]; syncBar(); if (k === "compare") { views[1].style.display = st.compare ? "" : "none"; if (st.compare) { slot = 1; if (!picks[1]) { const L = filt(); picks[1] = L.find(r => r !== picks[0]) || picks[0]; } await render(1); } else slot = 0; syncBar(); [0, 1].forEach(i => viewers[i] && viewers[i].resize()); return; }
      if (k === "measure") { drawSel(slot); return; } if (k === "spin") { viewers.forEach(v => v && v.spin(st.spin ? "y" : false)); return; } st._keep = true; await render(0); if (st.compare) await render(1); st._keep = false; showInfo(); });
    views.forEach((v, i) => v.addEventListener("pointerdown", () => { if (st.compare && slot !== i) { slot = i; syncBar(); showInfo(); } }));
    selCh.onchange = () => { ch = Number(selCh.value); localStorage.setItem("oc-m3-ch", ch); drawList(); };
    selFg.onchange = () => { fg = selFg.value; localStorage.setItem("oc-m3-fg", fg); drawList(); };
    host.querySelector(".m3-q").oninput = e => { q = e.target.value.trim().toLowerCase(); drawList(); };
    window.__ocMolIdx = window.__ocMolIdx || await rj("_Data/molindex.json", []);
    views[1].style.display = st.compare ? "" : "none";
    syncBar(); const L = drawList();
    const first = rows.find(r => r[0] === localStorage.getItem("oc-m3-mol0")) || L[0] || rows[0];
    picks[0] = first; if (st.compare) picks[1] = rows.find(r => r[0] === localStorage.getItem("oc-m3-mol1")) || L[1] || first;
    slot = 0; drawList(); showInfo(); await render(0); if (st.compare) { await render(1); slot = 1; syncBar(); }
    window.ocM3mol = { pick: id => pick(rows.find(r => r[0] === id)), toggle: k => host.querySelector(`[data-t="${k}"]`).click(), click: (i, n) => { const v = viewers[i]; const a = v.getModel().selectedAtoms({})[n]; clickAtom(i, a); }, viewers };
  }

  // ------------------------------------------------------------ 3D quizzes
  async function quizPanel(host) {
    await dv.view("_Scripts/m3lib"); const M = window.ocM3;
    const QZ = await rj("_Data/m3d-quiz.json", { chiral: [], name: [] });
    const MODES = [["find", "Find the chirality centres"], ["rs", "R or S?"], ["name", "Name it from its 3D model"]];
    let mode = localStorage.getItem("oc-m3-qmode") || "find", ch = Number(localStorage.getItem("oc-m3-qch")) || 0, score = { n: 0, ok: 0, run: 0 };
    const chs = [...new Set([...QZ.chiral, ...QZ.name].flatMap(r => r[3]))].sort((a, b) => a - b);
    host.innerHTML = `<div class="m3-quiz"><div class="m3-qtop"><div class="m3-seg">${MODES.map(([k, l]) => `<button data-m="${k}">${l}</button>`).join("")}</div><select class="m3-qch"><option value="0">All chapters</option>${chs.map(c => `<option value="${c}">Chapter ${c}</option>`).join("")}</select><div class="m3-score"></div></div>
      <div class="m3-qmain"><div class="m3-qview"><div class="m3-gl"></div><div class="m3-qhint">drag to turn · scroll to zoom</div></div><div class="m3-qside"></div></div></div>`;
    const side = host.querySelector(".m3-qside"), gl = host.querySelector(".m3-gl"), selCh = host.querySelector(".m3-qch");
    selCh.value = String(ch);
    const v = await M.viewer(gl);
    const rnd = a => a[Math.floor(Math.random() * a.length)];
    const shuf = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
    const drawScore = () => host.querySelector(".m3-score").innerHTML = `<b>${score.ok}/${score.n}</b> this session${score.run > 1 ? ` · <b>${score.run}</b> in a row` : ""}`;
    const stripStereo = s => s.replace(/\((?:\d+[a-z]?)?[RS](?:,\s*\d*[a-z]?[RS])*\)-?/g, "").replace(/\b[RS]-/g, "");
    const done = async (ok, c, q, a) => { score.n++; if (ok) { score.ok++; score.run++; } else score.run = 0; drawScore(); await logAct(ok ? 1 : 0, c); if (!ok) await logMiss(q, a, c); };
    let atoms = [], clicked = new Set(), cur = null, locked = false;
    const showMol = async (id, hl, col) => { atoms = await M.show(v, await M.sdf(`07 Molecules/sdf/${id}.sdf`), { style: "ball", labels: true, hl, hlCol: col }); v.setClickable({}, true, a => onClick(a)); };
    let onClick = () => {};
    const redrawMarks = () => { v.removeAllShapes(); for (const i of clicked) { const a = atoms[i]; v.addSphere({ center: { x: a.x, y: a.y, z: a.z }, radius: 0.55, color: "#f5c542", opacity: 0.55 }); } v.render(); };
    const pool = arr => arr.filter(r => !ch || r[3].includes(ch));
    const next = async () => {
      locked = false; clicked = new Set(); v.removeAllShapes(); v.removeAllLabels();
      if (mode === "find") {
        const P = pool(QZ.chiral); if (!P.length) { side.innerHTML = `<p class="ot-muted">No molecules for this chapter. Pick another chapter.</p>`; return; }
        cur = rnd(P); await showMol(cur[0]);
        const draw = () => { side.innerHTML = `<div class="m3-qq"><span class="m3-k">Find the chirality centres</span><h3>${esc(cur[1])}</h3><p>Click every carbon that is a chirality centre (four different groups). Click again to unselect. Then check.</p><div class="ot-row"><button class="ot-btn is-main m3-go">Check (${clicked.size} picked)</button><button class="ot-btn m3-skip">New molecule</button></div><div class="m3-fb"></div></div>`;
          side.querySelector(".m3-go").onclick = check; side.querySelector(".m3-skip").onclick = next; };
        onClick = a => { if (locked) return; if (clicked.has(a.index)) clicked.delete(a.index); else clicked.add(a.index); redrawMarks(); side.querySelector(".m3-go").textContent = `Check (${clicked.size} picked)`; };
        const check = async () => {
          if (locked) return; locked = true; const right = new Set(cur[2].map(x => x[0])); const ok = right.size === clicked.size && [...right].every(i => clicked.has(i));
          v.removeAllShapes();
          for (const [i, l] of cur[2]) { const a = atoms[i]; v.addSphere({ center: { x: a.x, y: a.y, z: a.z }, radius: 0.6, color: clicked.has(i) ? "#34d399" : "#fb7185", opacity: 0.6 }); v.addLabel(l, { position: { x: a.x, y: a.y, z: a.z }, fontSize: 14, fontColor: "#fff", backgroundColor: "#0b0d14", backgroundOpacity: 0.7, inFront: true }); }
          for (const i of clicked) if (!right.has(i)) { const a = atoms[i]; v.addSphere({ center: { x: a.x, y: a.y, z: a.z }, radius: 0.6, color: "#64748b", opacity: 0.6 }); }
          v.render();
          const n = right.size;
          side.querySelector(".m3-fb").innerHTML = `<div class="m3-res ${ok ? "ok" : "bad"}"><b>${ok ? "✓ Right." : "✗ Not quite."}</b> ${esc(cur[1])} has <b>${n}</b> chirality centre${n > 1 ? "s" : ""}: green = found, red = missed, grey = not a centre. Each centre carries its R/S label for the 3D shape shown.</div><div class="ot-row"><button class="ot-btn is-main m3-nx">Next ▶</button></div>`;
          side.querySelector(".m3-nx").onclick = next; side.querySelector(".m3-go").disabled = true;
          await done(ok, cur[3][0], `How many chirality centres in ${cur[1]} (3D quiz)?`, `${n} (${cur[2].map(x => "C" + (x[0] + 1) + " " + x[1]).join(", ")})`);
        };
        draw();
      } else if (mode === "rs") {
        const P = pool(QZ.chiral); if (!P.length) { side.innerHTML = `<p class="ot-muted">No molecules for this chapter.</p>`; return; }
        cur = rnd(P); const c = rnd(cur[2]); await showMol(cur[0], [c[0]], "#f5c542");
        side.innerHTML = `<div class="m3-qq"><span class="m3-k">R or S?</span><h3>${esc(stripStereo(cur[1]))}</h3><p>Look at the carbon inside the gold sphere. Rank its four groups by the CIP rules, turn the model so the lowest-priority group points away from you, then decide.</p><div class="ot-row m3-rs"><button class="ot-btn" data-a="R">R (clockwise)</button><button class="ot-btn" data-a="S">S (anticlockwise)</button></div><div class="m3-fb"></div></div>`;
        onClick = () => {};
        side.querySelectorAll("[data-a]").forEach(b => b.onclick = async () => { if (locked) return; locked = true; const ok = b.dataset.a === c[1];
          side.querySelectorAll("[data-a]").forEach(x => { x.disabled = true; x.classList.toggle("is-right", x.dataset.a === c[1]); x.classList.toggle("is-wrong", x === b && !ok); });
          side.querySelector(".m3-fb").innerHTML = `<div class="m3-res ${ok ? "ok" : "bad"}"><b>${ok ? "✓ Right." : "✗ Not quite."}</b> This centre is <b>${c[1]}</b>. Check: priorities go by atomic number of the atoms attached, then the next atoms out; with priority 4 pointing away, 1 → 2 → 3 clockwise is R.</div><div class="ot-row"><button class="ot-btn is-main m3-nx">Next ▶</button></div>`;
          side.querySelector(".m3-nx").onclick = next;
          await done(ok, cur[3][0], `Is the highlighted centre in ${stripStereo(cur[1])} R or S? (3D quiz)`, c[1]); });
      } else {
        const P = pool(QZ.name); if (P.length < 4) { side.innerHTML = `<p class="ot-muted">Not enough molecules for this chapter. Pick another chapter.</p>`; return; }
        cur = rnd(P); await showMol(cur[0]);
        const base = s => s.replace(/^\((?:[^()]*)\)-/, "").replace(/^(cis|trans|E|Z)-/, "");
        let others = shuf(QZ.name.filter(r => r[2] === cur[2] && r[1] !== cur[1] && base(r[1]) !== base(cur[1])));
        if (others.length < 3) others = others.concat(shuf(QZ.name.filter(r => r[1] !== cur[1] && !others.includes(r) && base(r[1]) !== base(cur[1]))));
        const opts = shuf([cur, ...others.slice(0, 3)]);
        side.innerHTML = `<div class="m3-qq"><span class="m3-k">Name it from its 3D model</span><h3>Which molecule is this?</h3><p>Turn it round. Count the carbons, find the functional group, then match the name.</p><div class="m3-opts">${opts.map((r, i) => `<button class="ot-btn" data-i="${i}">${esc(r[1])}</button>`).join("")}</div><div class="m3-fb"></div></div>`;
        onClick = () => {};
        side.querySelectorAll("[data-i]").forEach(b => b.onclick = async () => { if (locked) return; locked = true; const r = opts[Number(b.dataset.i)], ok = r === cur;
          side.querySelectorAll("[data-i]").forEach(x => { x.disabled = true; x.classList.toggle("is-right", opts[Number(x.dataset.i)] === cur); x.classList.toggle("is-wrong", x === b && !ok); });
          side.querySelector(".m3-fb").innerHTML = `<div class="m3-res ${ok ? "ok" : "bad"}"><b>${ok ? "✓ Right." : "✗ Not quite."}</b> It is <b>${esc(cur[1])}</b> (${esc(cur[2].toLowerCase())}).</div><div class="ot-row"><button class="ot-btn is-main m3-nx">Next ▶</button></div>`;
          side.querySelector(".m3-nx").onclick = next;
          await done(ok, cur[3][0], `Name this molecule from its 3D model (${cur[2].toLowerCase()})`, cur[1]); });
      }
    };
    const setMode = m => { mode = m; localStorage.setItem("oc-m3-qmode", m); host.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("is-on", b.dataset.m === m)); next(); };
    host.querySelectorAll("[data-m]").forEach(b => b.onclick = () => setMode(b.dataset.m));
    selCh.onchange = () => { ch = Number(selCh.value); localStorage.setItem("oc-m3-qch", ch); next(); };
    drawScore(); setMode(mode);
    window.ocM3quiz = { cur: () => cur, click: i => onClick(atoms[i]), mode: setMode };
  }

  await openCat(cat);
}
