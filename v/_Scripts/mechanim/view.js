// Animated curly arrows (2D).  await dv.view("_Scripts/mechanim", {id: "ch11-sn2-..."})   one mechanism, opens on click
//                              await dv.view("_Scripts/mechanim", {all: true})          browse every mechanism (3D tab)
// Reads _Data/mechanim.json {id, ch, name, page, steps: [[svgPath, title, desc]]} and the step SVGs themselves.
// Each arrow in a step SVG sits in <g data-mx='{"k":n,"brk":[i,j,order],"frm":[i,j,x1,y1,x2,y2,existing]}'>:
// the player draws the arrows one at a time, fades the bond that loses its electrons, grows the bond that forms,
// then brings in the product of the step.
const MA = window.ocMechAnim = window.ocMechAnim || {};
MA.esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
MA.data = async () => {
  if (MA._d) return MA._d;
  const ad = app.vault.adapter, p = "_Data/mechanim.json";
  try { MA._d = (await ad.exists(p)) ? JSON.parse(await ad.read(p)) : []; } catch (e) { MA._d = []; }
  return MA._d;
};
MA.svg = async p => { MA._s = MA._s || {}; if (!(p in MA._s)) { try { MA._s[p] = (await app.vault.adapter.exists(p)) ? await app.vault.adapter.read(p) : ""; } catch (e) { MA._s[p] = ""; } } return MA._s[p]; };
// ---------------------------------------------------------------- one player
MA.player = async (el, mech, opt = {}) => {
  const esc = MA.esc, N = mech.steps.length;
  el.innerHTML = `<div class="ma-box"><div class="ma-top"><b class="ma-t">${esc(mech.name)}</b><div class="ma-dots">${mech.steps.map((s, i) => `<button data-s="${i}" title="Step ${i + 1}: ${esc(s[1])}">${i + 1}</button>`).join("")}</div>
    <div class="ma-ctl"><button data-x="prev" title="Previous step">⏮</button><button data-x="play" title="Play or pause">⏸</button><button data-x="next" title="Next step">⏭</button><button data-x="again" title="Replay from step 1">↺</button><button data-x="spd" title="Speed">1×</button>${opt.page ? `<button data-x="page" title="Open the notes for this mechanism">notes ↗</button>` : ""}</div></div>
    <div class="ma-stage"></div><div class="ma-bar"><i></i></div><div class="ma-cap"></div></div>`;
  const stage = el.querySelector(".ma-stage"), cap = el.querySelector(".ma-cap"), bar = el.querySelector(".ma-bar i");
  const texts = await Promise.all(mech.steps.map(s => s[0] ? MA.svg(s[0]) : ""));
  let si = 0, tm = 0, playing = true, speed = 1, raf = 0, last = 0, S = null;
  const ARW = 900, GAP = 250, PRE = 450, POST = 500, FADE = 700;
  const holdFor = i => 1600 + Math.min(4000, (mech.steps[i][2] || "").length * 18);
  const setup = i => {
    stage.innerHTML = texts[i] || `<div class="ot-muted" style="padding:20px">No drawing for this step.</div>`;
    const sv = stage.querySelector("svg"); S = { arrows: [], len: 0 };
    if (sv) { sv.removeAttribute("width"); sv.removeAttribute("height"); sv.classList.add("ma-svg"); }
    const L = stage.querySelector('svg[data-mx="l"]'), A = stage.querySelector('svg[data-mx="a"]'), R = stage.querySelector('svg[data-mx="r"]');
    S.L = L; S.after = [A, R].filter(Boolean);
    const bondPaths = (i0, j0) => L ? [...L.querySelectorAll("path")].filter(p => p.classList.contains(`atom-${i0}`) && p.classList.contains(`atom-${j0}`) && [...p.classList].some(c => c.startsWith("bond-"))) : [];
    for (const g of stage.querySelectorAll("g[data-mx]")) {
      let info = {}; try { info = JSON.parse(g.getAttribute("data-mx")); } catch (e) {}
      const ps = g.querySelectorAll("path"), curve = ps[0], head = ps[1]; if (!curve) continue;
      let len = 200; try { len = curve.getTotalLength(); } catch (e) {}
      curve.style.strokeDasharray = `${len} ${len}`;
      const a = { k: info.k || 0, curve, head, len, brk: [], frm: null };
      if (info.brk) { const bp = bondPaths(info.brk[0], info.brk[1]), o = info.brk[2] || 1; a.brk = o <= 1 ? bp : bp.slice(Math.round(bp.length * (o - 1) / o)); }
      if (info.frm && L) {
        const [i0, j0, x1, y1, x2, y2, ex] = info.frm, ns = "http://www.w3.org/2000/svg";
        if (ex) { a.glow = bondPaths(i0, j0); }
        else { const ln = document.createElementNS(ns, "line"); ln.setAttribute("x1", x1); ln.setAttribute("y1", y1); ln.setAttribute("x2", x2); ln.setAttribute("y2", y2); ln.setAttribute("stroke", "#f5c542"); ln.setAttribute("stroke-width", "2.4"); ln.setAttribute("stroke-linecap", "round"); ln.setAttribute("class", "ma-new"); L.insertBefore(ln, L.firstChild.nextSibling); a.frm = { ln, L: Math.hypot(x2 - x1, y2 - y1) }; }
      }
      S.arrows.push(a);
    }
    S.arrows.sort((p, q) => p.k - q.k);
    S.tA = PRE + S.arrows.length * (ARW + GAP); S.tB = S.tA + POST; S.tC = S.tB + (S.after.length ? FADE : 0); S.end = S.tC + holdFor(i);
    const st = mech.steps[i];
    cap.innerHTML = `<b>Step ${i + 1} of ${N}${st[1] ? ": " + esc(st[1]) : ""}</b><span>${esc(st[2]).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</span>`;
    el.querySelectorAll(".ma-dots button").forEach((b, j) => { b.classList.toggle("is-on", j === i); b.classList.toggle("is-done", j < i); });
  };
  const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  const show = () => {
    if (!S) return;
    S.arrows.forEach((a, n) => {
      const t0 = PRE + n * (ARW + GAP), x = ease((tm - t0) / ARW);
      a.curve.style.strokeDashoffset = String(a.len * (1 - x)); a.curve.style.opacity = x > 0 ? 1 : 0;
      if (a.head) a.head.style.opacity = x >= 0.97 ? 1 : 0;
      a.brk.forEach(p => { p.style.opacity = String(1 - 0.85 * x); });
      if (a.frm) { const y = ease((tm - t0 - ARW * 0.35) / (ARW * 0.65)); a.frm.ln.style.strokeDasharray = `${a.frm.L * y} ${a.frm.L}`; a.frm.ln.style.opacity = y > 0 ? 1 : 0; }
      if (a.glow) a.glow.forEach(p => { p.style.filter = x > 0.3 && x < 1 ? "drop-shadow(0 0 3px #f5c542)" : ""; });
    });
    const f = ease((tm - S.tB) / FADE);
    S.after.forEach(e => { e.style.opacity = String(f); e.style.transform = `translateX(${(1 - f) * -14}px)`; });
    if (S.L && S.after.length) S.L.style.opacity = String(1 - 0.4 * f);
    bar.style.width = (100 * (si + Math.min(1, tm / S.end)) / N).toFixed(1) + "%";
  };
  const go = i => { si = Math.max(0, Math.min(N - 1, i)); tm = 0; setup(si); show(); };
  const loop = now => {
    raf = 0; if (!el.isConnected) return;
    const dt = last ? Math.min(80, now - last) : 16; last = now;
    if (playing) { tm += dt * speed; if (tm >= S.end) { if (si < N - 1) go(si + 1); else { tm = S.end; playing = false; pb.textContent = "▶"; } } show(); }
    if (playing) raf = requestAnimationFrame(loop);
  };
  const run = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };
  const pb = el.querySelector('[data-x="play"]');
  pb.onclick = () => { if (!playing && si === N - 1 && tm >= S.end) go(0); playing = !playing; pb.textContent = playing ? "⏸" : "▶"; if (playing) run(); };
  el.querySelector('[data-x="prev"]').onclick = () => { go(tm > 900 ? si : si - 1); run(); };
  el.querySelector('[data-x="next"]').onclick = () => { if (si < N - 1) go(si + 1); else { tm = S.end; show(); } run(); };
  el.querySelector('[data-x="again"]').onclick = () => { go(0); playing = true; pb.textContent = "⏸"; run(); };
  el.querySelector('[data-x="spd"]').onclick = e => { speed = speed === 1 ? 0.5 : speed === 0.5 ? 2 : 1; e.currentTarget.textContent = speed + "×"; };
  const pg = el.querySelector('[data-x="page"]'); if (pg) pg.onclick = () => app.workspace.openLinkText(mech.page + "#" + mech.name, "", false);
  el.querySelectorAll(".ma-dots button").forEach(b => b.onclick = () => { go(Number(b.dataset.s)); run(); });
  stage.onclick = () => pb.onclick();
  go(0); if (opt.paused) { playing = false; pb.textContent = "▶"; tm = 0; show(); } else run();
  return { go, state: () => ({ si, tm, playing, arrows: S ? S.arrows.length : 0 }) };
};
// ---------------------------------------------------------------- browser over all mechanisms
MA.browser = async (el, opt = {}) => {
  const esc = MA.esc, all = await MA.data();
  if (!all.length) { el.innerHTML = `<p class="ot-muted">No mechanisms found.</p>`; return; }
  const chs = [...new Set(all.map(m => m.ch))].sort((a, b) => a - b);
  let ch = Number(localStorage.getItem("oc-ma-ch")) || chs[0], q = "", cur = localStorage.getItem("oc-ma-last");
  el.innerHTML = `<div class="ma-br"><div class="ma-side"><div class="ma-f"><select class="ma-ch">${chs.map(c => `<option value="${c}">Chapter ${c}</option>`).join("")}<option value="0">All chapters</option></select><input class="ma-q" type="search" placeholder="Search ${all.length} mechanisms"></div><div class="ma-list"></div></div><div class="ma-main"></div></div>`;
  const list = el.querySelector(".ma-list"), main = el.querySelector(".ma-main"), sel = el.querySelector(".ma-ch");
  sel.value = String(ch);
  const open = m => { cur = m.id; localStorage.setItem("oc-ma-last", m.id); list.querySelectorAll("button").forEach(b => b.classList.toggle("is-on", b.dataset.id === m.id)); MA.player(main, m, { page: true }); };
  const draw = () => {
    const L = all.filter(m => (!ch || m.ch === ch) && (!q || m.name.toLowerCase().includes(q)));
    list.innerHTML = L.map(m => `<button data-id="${m.id}" class="${m.id === cur ? "is-on" : ""}"><small>${m.ch}</small>${esc(m.name)}<i>${m.steps.length}</i></button>`).join("") || `<p class="ot-muted">Nothing matches.</p>`;
    list.querySelectorAll("button").forEach(b => b.onclick = () => open(all.find(m => m.id === b.dataset.id)));
    return L;
  };
  sel.onchange = () => { ch = Number(sel.value); localStorage.setItem("oc-ma-ch", ch); const L = draw(); if (L[0] && !L.some(m => m.id === cur)) open(L[0]); };
  el.querySelector(".ma-q").oninput = e => { q = e.target.value.trim().toLowerCase(); if (q) { ch = 0; sel.value = "0"; } draw(); };
  const L = draw(); open(all.find(m => m.id === cur && (!ch || m.ch === ch)) || L[0] || all[0]);
};
if (typeof dv !== "undefined" && input) {
  const o = input || {};
  const root = dv.container.createDiv({ cls: "ot ma" });
  if (o.all) await MA.browser(root, o);
  else {
    const all = await MA.data(), m = all.find(x => x.id === o.id);
    if (m && m.steps.some(s => s[0])) {
      const n = m.steps.length;
      root.innerHTML = `<div class="ma-row"><button class="ma-open"><span>▶</span><em>Watch the curly arrows move</em></button><button class="ma-steps"><span>☰</span><em>Steps as pictures</em></button><small>${n} step${n > 1 ? "s" : ""}</small></div><div class="ma-slot"></div>`;
      const slot = root.querySelector(".ma-slot"), ob = root.querySelector(".ma-open"), sb = root.querySelector(".ma-steps");
      // the static "Curly arrows" fold that follows this block: its own title is hidden and this button opens it
      const scope = () => root.closest(".markdown-preview-view, .markdown-reading-view, .view-content") || document;
      const fold = () => [...scope().querySelectorAll('.callout[data-callout="steps"]')].find(c => root.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING);
      let tries = 0; const link = () => { const f = fold(); if (f) { f.classList.add("ma-linked"); sb.classList.toggle("is-on", !f.classList.contains("is-collapsed")); } else if (tries++ < 20) setTimeout(link, 150); else sb.style.display = "none"; };
      setTimeout(link, 0);
      sb.onclick = () => { const f = fold(); if (!f) return; const t = f.querySelector(":scope > .callout-title"); if (t) t.click(); setTimeout(() => sb.classList.toggle("is-on", !f.classList.contains("is-collapsed")), 60); };
      ob.onclick = () => { if (slot.childElementCount) { slot.innerHTML = ""; ob.classList.remove("is-on"); ob.querySelector("em").textContent = "Watch the curly arrows move"; return; }
        MA.player(slot, m); ob.classList.add("is-on"); ob.querySelector("em").textContent = "Close the animation"; };
    }
  }
}
