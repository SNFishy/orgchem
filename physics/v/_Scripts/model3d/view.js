// Interactive 3D models.  await dv.view("_Scripts/model3d", {mod: "EM"})  gallery for a module (or all)
//                          await dv.view("_Scripts/model3d", {id: "kepler"})  one model
//                          await dv.view("_Scripts/model3d", {mod: "EM", lec: 6, strip: true})  links for a lecture
// Drag to turn, pinch or scroll to zoom. No internet needed: everything is drawn by this script.
// Models are defined in models1.js, models2.js, models3.js next to this file.
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {}, ad = app.vault.adapter;
  if (!window.pxModels || window.pxModels.v !== 5) {
    const reg = { v: 5, list: [], q: {} };
    const helpers = {
      V: { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] },
      hsl: (h, s, l, a) => `hsla(${Math.round(h)},${Math.round(s)}%,${Math.round(l)}%,${a == null ? 1 : a})`,
      heat: x => { x = Math.max(0, Math.min(1, x)); const r = Math.round(255 * Math.min(1, 0.15 + 1.6 * x)), g = Math.round(255 * Math.max(0, Math.min(1, 1.7 * x - 0.35))), b = Math.round(255 * Math.max(0.12, Math.min(1, 0.75 - 1.6 * x + (x > 0.8 ? (x - 0.8) * 4 : 0)))); return [r, g, b]; },
      range: (n, f) => Array.from({ length: n }, (_, i) => f(i)),
      C: { gold: "#f5c542", blue: "#60a5fa", red: "#fb7185", green: "#34d399", purple: "#a78bfa", orange: "#fb923c", cyan: "#22d3ee", grey: "#8b93a7", white: "#e6e8ee", dim: "rgba(255,255,255,.22)" }
    };
    for (const f of ["models1.js", "models2.js", "models3.js", "models4.js", "models5.js", "models6.js"]) { try { const p = "_Scripts/model3d/" + f; if (await ad.exists(p)) new Function("R", "H", await ad.read(p))(m => reg.list.push(m), helpers); } catch (e) { console.error("model3d " + f, e); } }
    try { const p = "_Scripts/model3d/models_q.js"; if (await ad.exists(p)) new Function("Q", await ad.read(p))(o => Object.assign(reg.q, o)); } catch (e) { console.error("model3d questions", e); }
    window.pxModels = reg;
  }
  const ALL = window.pxModels.list, QS = window.pxModels.q || {}; let RR = await PX.results();
  const forMod = m => ALL.filter(x => !m || x.mod.includes(m));

  // ---------------------------------------------------------------- lecture strip: just links
  if (o.strip) {
    const L = ALL.filter(x => x.lec && x.lec[o.mod] && x.lec[o.mod].includes(Number(o.lec))); if (!L.length) return;
    const d = dv.container.createDiv({ cls: "px-m3-strip" });
    d.innerHTML = `<span>🧊 3D models for this ${esc(o.word || "lecture")}</span>` + L.map(x => `<a class="px-chip" data-id="${x.id}">${x.icon || "🧊"} ${esc(x.title)}</a>`).join("");
    d.querySelectorAll("a").forEach(a => a.onclick = e => { e.preventDefault(); localStorage.setItem("px-m3-open", a.dataset.id); PX.open(`${o.mod} 3D Models`); });
    return;
  }

  const root = dv.container.createDiv({ cls: "ot px-m3" });
  const list = o.id ? ALL.filter(x => x.id === o.id) : forMod(o.mod);
  if (!list.length) { root.innerHTML = `<p class="ot-muted">No 3D models for this module yet. They are added as the lectures arrive.</p>`; return; }
  let want = localStorage.getItem("px-m3-open"); if (want) localStorage.removeItem("px-m3-open");
  let cur = list.find(x => x.id === want) || list.find(x => x.id === localStorage.getItem("px-m3-last-" + (o.mod || "all"))) || list[0];
  let P = {}, S = {}, t = 0, playing = true, yaw = 0.6, pitch = 0.35, zoom = 1, speed = 1, raf = 0, last = 0, dirty = true;
  const mods = await PX.mods();

  root.innerHTML = `<div class="px-m3-pick"></div><div class="px-m3-main"><div class="px-m3-stage"><canvas></canvas><div class="px-m3-hud"></div><div class="px-m3-tools"><button data-x="play" title="Play or pause">⏸</button><button data-x="slow" title="Speed">1×</button><button data-x="reset" title="Reset view and settings">↺</button><button data-x="full" title="Full screen">⛶</button></div><div class="px-m3-hint">drag to turn · pinch or scroll to zoom</div></div>
    <div class="px-m3-side"><div class="px-m3-info"></div><div class="px-m3-ctl"></div><div class="px-m3-more"></div></div></div>`;
  const cv = root.querySelector("canvas"), ctx = cv.getContext("2d"), stage = root.querySelector(".px-m3-stage"), hud = root.querySelector(".px-m3-hud");
  const pick = root.querySelector(".px-m3-pick"), info = root.querySelector(".px-m3-info"), ctl = root.querySelector(".px-m3-ctl"), more = root.querySelector(".px-m3-more");
  let W = 600, Hh = 400, dpr = 1;
  const size = () => { const r = stage.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(240, r.width); Hh = Math.max(220, r.height); cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr); dirty = true; };

  // ---------------------------------------------------------------- renderer
  const items = [];
  let cy, sy, cp, sp, SC, CAM = 6;
  const rot = p => { const x = p[0] * cy - p[1] * sy, y = p[0] * sy + p[1] * cy, z = p[2]; const d = y * cp - z * sp, u = y * sp + z * cp; return [x, u, d]; }; // [screen x, screen up, depth(+ = away)]
  const prj = p => { const r = rot(p), k = SC * CAM / (CAM + r[2]); return [W / 2 + r[0] * k, Hh / 2 - r[1] * k, r[2], k]; };
  const g = {
    dt: 0, get w() { return W; }, get h() { return Hh; },
    line(pts, col, w = 1.5, alpha = 1, dash) { const q = pts.map(prj); for (let i = 0; i < q.length - 1; i += 3) { const seg = q.slice(i, i + 4); if (seg.length < 2) break; let z = 0; for (const s of seg) z += s[2]; items.push({ z: z / seg.length, t: 0, q: seg, col, w, alpha, dash }); } },
    seg(a, b, col, w = 1.5, alpha = 1, dash) { const q = [prj(a), prj(b)]; items.push({ z: (q[0][2] + q[1][2]) / 2, t: 0, q, col, w, alpha, dash }); },
    arrow(a, b, col, w = 2, alpha = 1) { const q = [prj(a), prj(b)]; items.push({ z: (q[0][2] + q[1][2]) / 2 - 0.01, t: 1, q, col, w, alpha }); },
    ball(c, r, col, alpha = 1) { const q = prj(c); items.push({ z: q[2], t: 2, q, r: Math.max(0.6, r * q[3]), col, alpha }); },
    dot(c, px, col, alpha = 1) { const q = prj(c); items.push({ z: q[2], t: 3, q, r: px, col, alpha }); },
    text(c, s, col = "#e6e8ee", sz = 12, bold) { const q = prj(c); items.push({ z: q[2] - 0.2, t: 4, q, s, col, sz, bold }); },
    poly(pts, fill, alpha = 1, stroke, sw = 1) { const q = pts.map(prj); let z = 0; for (const s of q) z += s[2]; items.push({ z: z / q.length, t: 5, q, col: fill, alpha, stroke, w: sw }); },
    ring(c, n, r, col, w = 1.5, alpha = 1, seg = 72, dash) { n = helpers().V.norm(n); const V = helpers().V; let a = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]; const u = V.norm(V.cross(n, a)), v = V.cross(n, u); const pts = []; for (let i = 0; i <= seg; i++) { const th = 2 * Math.PI * i / seg; pts.push([c[0] + r * (Math.cos(th) * u[0] + Math.sin(th) * v[0]), c[1] + r * (Math.cos(th) * u[1] + Math.sin(th) * v[1]), c[2] + r * (Math.cos(th) * u[2] + Math.sin(th) * v[2])]); } g.line(pts, col, w, alpha, dash); },
    disc(c, n, r, fill, alpha = 0.3, seg = 40) { n = helpers().V.norm(n); const V = helpers().V; let a = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]; const u = V.norm(V.cross(n, a)), v = V.cross(n, u); const pts = []; for (let i = 0; i < seg; i++) { const th = 2 * Math.PI * i / seg; pts.push([c[0] + r * (Math.cos(th) * u[0] + Math.sin(th) * v[0]), c[1] + r * (Math.cos(th) * u[1] + Math.sin(th) * v[1]), c[2] + r * (Math.cos(th) * u[2] + Math.sin(th) * v[2])]); } g.poly(pts, fill, alpha); },
    wire(c, r, col = "rgba(255,255,255,.25)", w = 1, alpha = 1) { g.ring(c, [0, 0, 1], r, col, w, alpha); g.ring(c, [1, 0, 0], r, col, w, alpha); g.ring(c, [0, 1, 0], r, col, w, alpha); },
    axes(L = 1.3, lab = ["x", "y", "z"], col = "rgba(255,255,255,.35)") { [[L, 0, 0], [0, L, 0], [0, 0, L]].forEach((e, i) => { g.arrow([0, 0, 0], e, col, 1.2); if (lab && lab[i]) g.text([e[0] * 1.08, e[1] * 1.08, e[2] * 1.08], lab[i], "rgba(255,255,255,.6)", 12); }); },
    grid(L = 1.5, n = 6, z = 0, col = "rgba(255,255,255,.08)") { for (let i = -n; i <= n; i++) { const a = L * i / n; g.seg([a, -L, z], [a, L, z], col, 1); g.seg([-L, a, z], [L, a, z], col, 1); } },
    // parametric surface f(u,v) -> [x,y,z]; col(u,v,p) -> [r,g,b]
    surf(f, u0, u1, nu, v0, v1, nv, col, alpha = 1, stroke) {
      const V = helpers().V, P = []; for (let i = 0; i <= nu; i++) { P.push([]); for (let j = 0; j <= nv; j++) P[i].push(f(u0 + (u1 - u0) * i / nu, v0 + (v1 - v0) * j / nv)); }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = P[i][j], b = P[i + 1][j], c = P[i + 1][j + 1], d = P[i][j + 1]; if (!a || !b || !c || !d) continue; const n = V.norm(V.cross(V.sub(c, a), V.sub(d, b))); const rn = rot(n); const sh = 0.5 + 0.5 * Math.abs(rn[0] * 0.35 + rn[1] * 0.55 - rn[2] * 0.75); const k = col((u0 + (u1 - u0) * (i + 0.5) / nu), (v0 + (v1 - v0) * (j + 0.5) / nv), a); const fill = typeof k === "string" ? k : `rgb(${Math.round(k[0] * sh)},${Math.round(k[1] * sh)},${Math.round(k[2] * sh)})`; g.poly([a, b, c, d], fill, alpha, stroke === undefined ? fill : stroke, 0.6); }
    },
    sphere(c, r, col, alpha = 1, n = 14) { g.surf((u, v) => [c[0] + r * Math.sin(u) * Math.cos(v), c[1] + r * Math.sin(u) * Math.sin(v), c[2] + r * Math.cos(u)], 0, Math.PI, n, 0, 2 * Math.PI, n * 2, typeof col === "function" ? col : () => col, alpha); }
  };
  function helpers() { return helpers.h || (helpers.h = { V: { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } } }); }
  const paint = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, Hh);
    items.sort((a, b) => b.z - a.z); ctx.lineJoin = "round"; ctx.lineCap = "round";
    for (const it of items) {
      ctx.globalAlpha = it.alpha == null ? 1 : it.alpha;
      if (it.t === 0) { ctx.beginPath(); ctx.moveTo(it.q[0][0], it.q[0][1]); for (let i = 1; i < it.q.length; i++) ctx.lineTo(it.q[i][0], it.q[i][1]); ctx.strokeStyle = it.col; ctx.lineWidth = it.w; ctx.setLineDash(it.dash || []); ctx.stroke(); ctx.setLineDash([]); }
      else if (it.t === 1) { const [a, b] = it.q, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); ctx.strokeStyle = ctx.fillStyle = it.col; ctx.lineWidth = it.w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); if (L > 3) { const h = Math.min(L * 0.45, 5 + it.w * 2.2), ux = dx / L, uy = dy / L; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - ux * h - uy * h * 0.45, b[1] - uy * h + ux * h * 0.45); ctx.lineTo(b[0] - ux * h + uy * h * 0.45, b[1] - uy * h - ux * h * 0.45); ctx.closePath(); ctx.fill(); } }
      else if (it.t === 2) { const [x, y] = it.q, r = it.r; const gr = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.08, x, y, r); gr.addColorStop(0, "#fff"); gr.addColorStop(0.22, it.col); gr.addColorStop(1, "rgba(0,0,0,.55)"); ctx.fillStyle = it.col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.fillStyle = gr; ctx.globalAlpha *= 0.75; ctx.fill(); }
      else if (it.t === 3) { ctx.fillStyle = it.col; ctx.beginPath(); ctx.arc(it.q[0], it.q[1], it.r, 0, 6.2832); ctx.fill(); }
      else if (it.t === 4) { ctx.globalAlpha = 1; ctx.font = `${it.bold ? "700 " : ""}${it.sz}px Inter, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(10,12,18,.8)"; ctx.strokeText(it.s, it.q[0], it.q[1]); ctx.fillStyle = it.col; ctx.fillText(it.s, it.q[0], it.q[1]); }
      else if (it.t === 5) { ctx.beginPath(); ctx.moveTo(it.q[0][0], it.q[0][1]); for (let i = 1; i < it.q.length; i++) ctx.lineTo(it.q[i][0], it.q[i][1]); ctx.closePath(); ctx.fillStyle = it.col; ctx.fill(); if (it.stroke) { ctx.strokeStyle = it.stroke; ctx.lineWidth = it.w; ctx.stroke(); } }
    }
    ctx.globalAlpha = 1; items.length = 0;
  };
  const frame = now => {
    raf = 0; if (!root.isConnected) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
    if (playing && cur.anim !== false) { t += dt * speed; dirty = true; }
    if (dirty) { dirty = false; cy = Math.cos(yaw); sy = Math.sin(yaw); cp = Math.cos(pitch); sp = Math.sin(pitch); SC = Math.min(W, Hh) / 3.5 * zoom * (cur.scale || 1); g.dt = playing ? dt * speed : 0;
      try { cur.draw(g, P, t, S); paint(); if (cur.read) hud.innerHTML = cur.read(P, t, S) || ""; } catch (e) { items.length = 0; hud.textContent = "Model error: " + e.message; console.error("model3d", cur.id, e); playing = false; } }
    raf = requestAnimationFrame(frame);
  };
  const kick = () => { dirty = true; if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

  // ---------------------------------------------------------------- UI
  const load = (m, keep) => {
    cur = m; localStorage.setItem("px-m3-last-" + (o.mod || "all"), m.id); S = {}; t = 0; P = {};
    for (const p of m.params || []) P[p.k] = p.v;
    if (!keep) { yaw = (m.view && m.view.yaw != null) ? m.view.yaw : 0.6; pitch = (m.view && m.view.pitch != null) ? m.view.pitch : 0.35; zoom = (m.view && m.view.zoom) || 1; }
    playing = true; root.querySelector("[data-x=play]").textContent = "⏸"; root.querySelector("[data-x=play]").style.display = m.anim === false ? "none" : ""; root.querySelector("[data-x=slow]").style.display = m.anim === false ? "none" : "";
    pick.querySelectorAll("button[data-id]").forEach(b => b.classList.toggle("is-on", b.dataset.id === m.id)); if (gmod) localStorage.setItem("px-m3-last-" + gmod, m.id);
    info.innerHTML = `<h3>${m.icon || "🧊"} ${esc(m.title)}</h3><p>${m.what || ""}</p>`;
    ctl.innerHTML = (m.params || []).map(p => p.opts ? `<div class="px-m3-p"><label>${p.l}</label><div class="px-m3-opts">${p.opts.map(([v, l]) => `<button class="ot-chip ${String(P[p.k]) === String(v) ? "is-on" : ""}" data-k="${p.k}" data-v="${esc(v)}">${l}</button>`).join("")}</div></div>` : p.bool ? `<label class="px-fo-tog ${P[p.k] ? "is-on" : ""}"><input type="checkbox" data-k="${p.k}" ${P[p.k] ? "checked" : ""}><i></i><span>${p.l}</span></label>` : `<div class="px-m3-p"><label>${p.l}<b data-o="${p.k}">${P[p.k]}${p.u ? " " + p.u : ""}</b></label><input type="range" data-k="${p.k}" min="${p.min}" max="${p.max}" step="${p.step || 0.01}" value="${P[p.k]}"></div>`).join("");
    more.innerHTML = `${m.look && m.look.length ? `<details open><summary>👀 What to notice</summary><ul>${m.look.map(x => `<li>${x}</li>`).join("")}</ul></details>` : ""}${m.eq && m.eq.length ? `<details open><summary>🧮 Equations</summary>${m.eq.map(x => `<div class="px-m3-eq">$$${String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;")}$$</div>`).join("")}</details>` : ""}${m.lec ? `<div class="px-m3-lec">${Object.entries(m.lec).map(([mod, ns]) => { const M = mods.find(q => q.id === mod); return ns.map(n => { const L = M && (M.lectures || []).find(l => l.n === n); return L && L.page ? `<a class="px-chip" data-l="${esc(L.page)}">${M.emoji} ${M.lp || "L"}${String(n).padStart(2, "0")} notes</a>` : ""; }).join(""); }).join("")}</div>` : ""}`;
    const drawQ = () => { const qs = QS[m.id] || [], box = more.querySelector(".px-m3-qs"); if (!box || !qs.length) return; const got = qs.filter((_, i) => RR[`m3:${m.id}:${i}`] && RR[`m3:${m.id}:${i}`].s >= 1).length;
      box.innerHTML = `<summary>🧠 Explain it back <small>${got}/${qs.length}</small></summary>${qs.map((x, i) => { const r = RR[`m3:${m.id}:${i}`], open = box.dataset["o" + i]; return `<div class="px-m3-q ${r ? (r.s >= 1 ? "ok" : "bad") : ""}"><p>${esc(x[0])}</p>${open ? `<div class="px-m3-a">${esc(x[1])}</div><div class="ot-row"><button class="ot-btn px-sm is-good" data-i="${i}" data-v="1">✓ I said that</button><button class="ot-btn px-sm is-bad" data-i="${i}" data-v="0">✗ Not really</button></div>` : `<button class="ot-btn px-sm" data-show="${i}">Say it out loud, then show the answer</button>`}</div>`; }).join("")}`;
      box.querySelectorAll("[data-show]").forEach(b => b.onclick = () => { box.dataset["o" + b.dataset.show] = 1; drawQ(); });
      box.querySelectorAll("[data-v]").forEach(b => b.onclick = async () => { const i = Number(b.dataset.i); try { await PX.answer("model", `m3:${m.id}:${i}`, Number(b.dataset.v), { m: m.mod[0], q: qs[i][0], a: qs[i][1], tr: "model" }); } catch (e) {} RR = await PX.results(); delete box.dataset["o" + i]; drawQ(); }); };
    if ((QS[m.id] || []).length) { more.insertAdjacentHTML("beforeend", `<details class="px-m3-qs" open></details>`); drawQ(); }
    PX.link(more); PX.renderMath(more); PX.renderMath(info);
    ctl.querySelectorAll("input[type=range]").forEach(i => i.oninput = () => { const p = m.params.find(q => q.k === i.dataset.k); P[p.k] = Number(i.value); ctl.querySelector(`[data-o="${p.k}"]`).textContent = i.value + (p.u ? " " + p.u : ""); if (p.reset) { S = {}; t = 0; } kick(); });
    ctl.querySelectorAll("button[data-k]").forEach(b => b.onclick = () => { const p = m.params.find(q => q.k === b.dataset.k); const raw = b.dataset.v; P[p.k] = typeof p.v === "number" ? Number(raw) : raw; b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("is-on", x === b)); if (p.reset !== false) { S = {}; t = 0; } kick(); });
    ctl.querySelectorAll("input[type=checkbox]").forEach(c => c.onchange = () => { P[c.dataset.k] = c.checked; c.parentElement.classList.toggle("is-on", c.checked); kick(); });
    kick();
  };
  let gmod = o.mod || null;
  const drawPick = () => {
    const live = mods.filter(M => list.some(x => x.mod.includes(M.id)));
    if (!o.mod && !o.id) { if (!gmod || !live.some(M => M.id === gmod)) gmod = (live.find(M => cur.mod[0] === M.id) || live[0] || {}).id; }
    const L = o.mod || o.id ? list : list.filter(x => x.mod.includes(gmod)), GM = mods.find(M => M.id === gmod);
    pick.innerHTML = `${!o.mod && !o.id ? `<div class="px-m3-mods">${live.map(M => `<button class="${M.id === gmod ? "is-on" : ""}" data-mod="${M.id}" style="--c:${M.color}"><span>${M.emoji}</span><b>${M.id}</b><small>${list.filter(x => x.mod.includes(M.id)).length}</small></button>`).join("")}</div><div class="px-m3-gt">${GM ? `${GM.emoji} ${esc(GM.name)} · ${L.length} models · <a data-l="${GM.id} 3D Models">open the ${GM.id} models page</a>` : ""}</div>` : ""}<div class="px-m3-tiles">${L.map(x => `<button data-id="${x.id}" class="${x.id === cur.id ? "is-on" : ""}"><span>${x.icon || "🧊"}</span>${esc(x.title)}</button>`).join("")}</div>`;
    pick.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { load(ALL.find(x => x.id === b.dataset.id)); if (stage.scrollIntoView && window.innerWidth < 820) stage.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    pick.querySelectorAll("[data-mod]").forEach(b => b.onclick = () => { gmod = b.dataset.mod; localStorage.setItem("px-m3-gmod", gmod); const first = list.find(x => x.id === localStorage.getItem("px-m3-last-" + gmod) && x.mod.includes(gmod)) || list.find(x => x.mod[0] === gmod) || list.find(x => x.mod.includes(gmod)); drawPick(); if (first) load(first); });
    PX.link(pick);
  };
  if (list.length > 1) { if (!o.mod && !want) { const g0 = localStorage.getItem("px-m3-gmod"); if (g0 && list.some(x => x.mod.includes(g0))) { gmod = g0; if (!cur.mod.includes(g0)) cur = list.find(x => x.mod[0] === g0) || list.find(x => x.mod.includes(g0)); } } drawPick(); } else pick.remove();
  root.querySelector("[data-x=play]").onclick = e => { playing = !playing; e.currentTarget.textContent = playing ? "⏸" : "▶"; kick(); };
  root.querySelector("[data-x=slow]").onclick = e => { speed = speed === 1 ? 0.25 : speed === 0.25 ? 2 : 1; e.currentTarget.textContent = speed + "×"; };
  root.querySelector("[data-x=reset]").onclick = () => load(cur);
  root.querySelector("[data-x=full]").onclick = e => { const on = root.classList.toggle("is-full"); e.currentTarget.textContent = on ? "✕" : "⛶"; setTimeout(() => { size(); kick(); }, 30); };
  // pointer: drag = rotate, two fingers = zoom, wheel = zoom
  const pts = new Map(); let pd = 0;
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const a = [...pts.values()]; pd = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); } root.querySelector(".px-m3-hint").style.opacity = 0; });
  cv.addEventListener("pointermove", e => { if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) { yaw -= (e.clientX - prev[0]) * 0.008; pitch = Math.max(-1.55, Math.min(1.55, pitch + (e.clientY - prev[1]) * 0.008)); } else if (pts.size === 2) { const a = [...pts.values()], d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); if (pd) zoom = Math.max(0.3, Math.min(6, zoom * d / pd)); pd = d; } kick(); });
  const up = e => { pts.delete(e.pointerId); pd = 0; }; cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  cv.addEventListener("wheel", e => { e.preventDefault(); zoom = Math.max(0.3, Math.min(6, zoom * Math.exp(-e.deltaY * 0.0012))); kick(); }, { passive: false });
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => { size(); kick(); }).observe(stage);
  size(); load(cur);
  window.pxM3 = { load: id => load(ALL.find(x => x.id === id)), ids: () => list.map(x => x.id), err: () => hud.textContent.startsWith("Model error") ? hud.textContent : "" };
}
