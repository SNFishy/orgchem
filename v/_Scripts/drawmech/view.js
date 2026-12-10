// Draw the mechanism: drag curly arrows onto the starting structures, then get them checked against the real mechanism.
//   await dv.view("_Scripts/drawmech")                 -> the trainer (all chapters, chapter picker)
//   await dv.view("_Scripts/drawmech", {ch: 8})        -> start in one chapter
// Data: _Data/mechanim.json (step SVGs whose curly arrows are <g data-mx='{"k":n,...}'>: curve "M tail C ..." + arrowhead whose first point is the tip)
// Results: _Data/drawmech.json {"<mech id>#<step>": {n, ok, last, box, best}}. Activity: {k: "drawmech", s: fraction, c: chapter}
// localStorage: "oc-dm" {ch}, "oc-dm-pick" (mechanism id to open next, set by other views)
const DM_FILE = "_Data/drawmech.json";
const dmEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const NS = "http://www.w3.org/2000/svg";
  const M = await rj("_Data/mechanim.json", []);
  let R = await rj(DM_FILE, {});
  let cfg = {}; try { cfg = JSON.parse(localStorage.getItem("oc-dm") || "{}"); } catch (e) {}
  if (input && input.ch) cfg.ch = String(input.ch);
  cfg.ch = cfg.ch || "all";
  const root = dv.container.createDiv({ cls: "ot dm" });
  const head = root.createDiv();
  const card = root.createDiv({ cls: "ot-panel dm-card" });
  let cur = null; // {m, si}
  let fullVB = null, drawn = [], expected = [], checked = false, revealed = false, hintOn = false, tol = 26, svg = null, layer = null, session = { right: 0, tries: 0 };
  const chs = [...new Set(M.map(m => m.ch))].sort((a, b) => a - b);
  const key = (m, si) => m.id + "#" + si;
  const due = r => r.last + [0, 1, 3, 7, 16, 35][Math.min(r.box || 0, 5)] * 864e5;
  const pickMech = () => {
    const want = localStorage.getItem("oc-dm-pick");
    if (want) { localStorage.removeItem("oc-dm-pick"); const m = M.find(x => x.id === want); if (m) return { m, si: 0 }; }
    const P = M.filter(m => cfg.ch === "all" || String(m.ch) === cfg.ch);
    if (!P.length) return null;
    const now = Date.now();
    const w = P.map(m => { const rs = m.steps.map((_, i) => R[key(m, i)]); if (rs.every(r => !r)) return 3; return rs.some(r => r && now >= due(r) && r.best < 1) ? 5 : rs.some(r => !r) ? 2 : rs.some(r => r && now >= due(r)) ? 1.5 : 0.15; });
    let t = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < P.length; i++) { t -= w[i]; if (t <= 0) return { m: P[i], si: 0 }; }
    return { m: P[P.length - 1], si: 0 };
  };
  const drawHead = () => {
    const vals = Object.values(R), tried = vals.length, full = vals.filter(r => r.best >= 1).length;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const tStep = vals.filter(r => r.last >= today.getTime()).length;
    head.innerHTML = `<div class="ot-stats"><div class="ot-stat"><b>${tried}<small>/1197</small></b><span>steps drawn</span></div><div class="ot-stat"><b>${full}</b><span>steps drawn perfectly</span></div><div class="ot-stat"><b>${session.tries ? Math.round(100 * session.right / session.tries) + "%" : "–"}</b><span>arrows right this session</span></div><div class="ot-stat"><b>${tStep}</b><span>steps today</span></div></div>
      <div class="ot-panel ot-row dm-filt"><span class="ot-k">Chapter</span><select class="dropdown dm-ch"><option value="all">All chapters</option>${chs.map(c => `<option value="${c}" ${cfg.ch === String(c) ? "selected" : ""}>Chapter ${c}</option>`).join("")}</select><button class="ot-btn dm-new">New mechanism ▶</button></div>`;
    head.querySelector(".dm-ch").onchange = e => { cfg.ch = e.target.value; localStorage.setItem("oc-dm", JSON.stringify({ ch: cfg.ch })); start(pickMech()); };
    head.querySelector(".dm-new").onclick = () => start(pickMech());
  };
  // ------------------------------------------------------------------ geometry
  const toOuter = (el, x, y) => {
    const a = el.getScreenCTM(), b = svg.getScreenCTM(); if (!a || !b) return { x, y };
    const p = new DOMPoint(x, y).matrixTransform(a).matrixTransform(b.inverse()); return { x: p.x, y: p.y };
  };
  const nums = d => (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const readExpected = () => {
    const out = [];
    svg.querySelectorAll("g[data-mx]").forEach(g => {
      let meta; try { meta = JSON.parse(g.getAttribute("data-mx")); } catch (e) { return; }
      if (!meta || typeof meta !== "object") return;
      const ps = g.querySelectorAll("path"); if (ps.length < 2) return;
      const c = nums(ps[0].getAttribute("d")), h = nums(ps[1].getAttribute("d"));
      if (c.length < 2 || h.length < 2) return;
      out.push({ g, meta, tail: toOuter(g, c[0], c[1]), head: toOuter(g, h[0], h[1]) });
    });
    return out;
  };
  const bondLength = () => {
    const L = {};
    svg.querySelectorAll("[data-mx='l'] path[class^='bond-']").forEach(p => {
      const k = p.getAttribute("class").split(" ")[0], n = nums(p.getAttribute("d")); if (n.length < 4) return;
      const a = toOuter(p, n[0], n[1]), b = toOuter(p, n[n.length - 2], n[n.length - 1]);
      (L[k] = L[k] || []).push(a, b);
    });
    const ls = Object.values(L).map(pts => { let m = 0; for (const a of pts) for (const b of pts) m = Math.max(m, dist(a, b)); return m; }).filter(x => x > 4).sort((a, b) => a - b);
    return ls.length ? ls[Math.floor(ls.length / 2)] : 32;
  };
  const curve = (a, b, bend) => {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, k = bend == null ? 0.35 : bend;
    return { d: `M${a.x},${a.y} Q${mx - dy * k},${my + dx * k} ${b.x},${b.y}` };
  };
  // ------------------------------------------------------------------ step
  const start = async pick => {
    cur = pick; drawn = []; checked = false; revealed = false; hintOn = false;
    drawHead();
    if (!cur) { card.innerHTML = `<p class="ot-muted">No mechanisms in this chapter.</p>`; return; }
    const { m, si } = cur, step = m.steps[si];
    card.innerHTML = `<div class="ot-muted">Loading…</div>`;
    let txt = "";
    try { txt = await ad.read(step[0]); } catch (e) { card.innerHTML = `<p class="ot-muted">Could not load this step.</p>`; return; }
    if (!/data-mx='\{/.test(txt)) { // no curly arrows in this step: move on
      if (si + 1 < m.steps.length) return start({ m, si: si + 1 });
      return start(pickMech());
    }
    const r = R[key(m, si)];
    card.innerHTML = `<div class="dm-h"><div><div class="dm-t">${dmEsc(m.name)}</div><div class="ot-muted">Chapter ${m.ch} · step ${si + 1} of ${m.steps.length}${r ? ` · last time ${Math.round(100 * (r.lastS || 0))}%` : " · new"}</div></div><span class="ot-badge is-teal dm-cnt"></span></div>
      <div class="dm-say">Drag from where the electrons start (a lone pair or a bond) to where they go. Draw every arrow for this step, then press Check.</div>
      <div class="dm-stage"></div><div class="dm-fb"></div>
      <div class="dm-acts"><button class="ot-btn dm-undo">↶ Undo</button><button class="ot-btn dm-clear">Clear</button><button class="ot-btn dm-hint">Hint</button><button class="ot-btn dm-show">Show answer</button><button class="ot-btn is-main dm-check">✓ Check</button></div>`;
    const stage = card.querySelector(".dm-stage");
    stage.innerHTML = txt.replace(/^[\s\S]*?(<svg)/, "$1");
    svg = stage.querySelector("svg");
    svg.removeAttribute("width"); svg.removeAttribute("height"); svg.classList.add("dm-svg");
    svg.querySelectorAll("[data-mx='r']").forEach(x => x.classList.add("dm-hide"));
    // while drawing, zoom to the starting structures (+ the reaction arrow and its conditions)
    fullVB = svg.getAttribute("viewBox");
    const box = [...svg.querySelectorAll("svg[data-mx='l'], svg[data-mx='a']")].map(x => ["x", "y", "width", "height"].map(k => Number(x.getAttribute(k)) || 0));
    if (box.length) { const x0 = Math.min(...box.map(b => b[0])), y0 = Math.min(...box.map(b => b[1])), x1 = Math.max(...box.map(b => b[0] + b[2])), y1 = Math.max(...box.map(b => b[1] + b[3])); svg.setAttribute("viewBox", `${x0 - 4} ${y0 - 4} ${x1 - x0 + 8} ${y1 - y0 + 8}`); }
    svg.querySelectorAll("g[data-mx]").forEach(g => { if (/^\{/.test(g.getAttribute("data-mx"))) g.classList.add("dm-exp"); });
    layer = document.createElementNS(NS, "g"); layer.setAttribute("class", "dm-layer");
    layer.innerHTML = `<defs>${[["", "#f5c542"], ["-ok", "#2dd4bf"], ["-bad", "#fb7185"]].map(([k, c]) => `<marker id="dm-ah${k}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("")}</defs>`;
    svg.appendChild(layer);
    expected = readExpected();
    tol = Math.max(16, Math.min(42, bondLength() * 0.8));
    card.querySelector(".dm-cnt").textContent = `${expected.length} arrow${expected.length === 1 ? "" : "s"} to draw`;
    bindDraw(); bindActs(); paint();
  };
  const paint = () => {
    layer.querySelectorAll(".dm-a, .dm-dot, .dm-tip").forEach(x => x.remove());
    drawn.forEach(a => {
      const p = document.createElementNS(NS, "path"); p.setAttribute("d", curve(a.tail, a.head, a.bend).d);
      p.setAttribute("class", "dm-a" + (checked ? (a.ok ? " is-ok" : " is-bad") : "")); p.setAttribute("marker-end", `url(#dm-ah${checked ? (a.ok ? "-ok" : "-bad") : ""})`); layer.appendChild(p);
    });
    if (hintOn && !checked) expected.forEach(e => { const c = document.createElementNS(NS, "circle"); c.setAttribute("cx", e.tail.x); c.setAttribute("cy", e.tail.y); c.setAttribute("r", tol * 0.55); c.setAttribute("class", "dm-dot"); layer.appendChild(c); });
    const u = card.querySelector(".dm-undo"); if (u) u.disabled = !drawn.length || checked;
  };
  const bindDraw = () => {
    let a = null, live = null;
    const pt = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return { x: p.x, y: p.y }; };
    svg.addEventListener("pointerdown", e => {
      if (checked || revealed) return;
      e.preventDefault(); svg.setPointerCapture(e.pointerId);
      a = pt(e);
      live = document.createElementNS(NS, "path"); live.setAttribute("class", "dm-a is-live"); live.setAttribute("marker-end", "url(#dm-ah)"); layer.appendChild(live);
    });
    svg.addEventListener("pointermove", e => { if (!a) return; const b = pt(e); live.setAttribute("d", curve(a, b).d); });
    const up = e => {
      if (!a) return; const b = pt(e); live.remove(); live = null;
      if (dist(a, b) > 8) drawn.push({ tail: a, head: b, bend: 0.35 });
      a = null; paint();
    };
    svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", () => { if (live) live.remove(); a = null; });
  };
  const check = async () => {
    if (!drawn.length) { card.querySelector(".dm-fb").innerHTML = `<div class="dm-msg">Draw at least one arrow first.</div>`; return; }
    checked = true;
    const used = new Set(); let right = 0;
    expected.forEach(e => {
      let best = -1, bd = 1e9;
      drawn.forEach((d, i) => { if (used.has(i)) return; const dt = dist(d.tail, e.tail), dh = dist(d.head, e.head); if (dt <= tol && dh <= tol * 1.15 && dt + dh < bd) { bd = dt + dh; best = i; } });
      e.ok = best >= 0; if (best >= 0) { used.add(best); drawn[best].ok = true; right++; }
    });
    // a drawn arrow pointing the wrong way round
    drawn.forEach(d => { if (!d.ok) d.rev = expected.some(e => !e.ok && dist(d.tail, e.head) <= tol && dist(d.head, e.tail) <= tol); });
    const extra = drawn.filter(d => !d.ok).length, s = expected.length ? right / (expected.length + extra) : 0;
    expected.forEach(e => e.g.classList.add(e.ok ? "dm-exp-ok" : "dm-exp-miss"));
    showAll();
    paint();
    const step = cur.m.steps[cur.si];
    const perfect = right === expected.length && !extra;
    card.querySelector(".dm-fb").innerHTML = `<div class="dm-res ${perfect ? "s2" : right ? "s1" : "s0"}"><b>${perfect ? "✓ Perfect" : `${right} of ${expected.length} arrow${expected.length === 1 ? "" : "s"} right`}${extra ? ` · ${extra} extra` : ""}</b>
      <div>${perfect ? "Every arrow starts and ends in the right place." : `Green = yours and right. Red = yours and wrong${drawn.some(d => d.rev) ? " (one is the right arrow drawn backwards: arrows go from electrons to the atom that receives them)" : ""}. Faint dashed = the arrows you missed.`}</div>
      <div class="dm-ex"><b>${dmEsc(step[1])}.</b> ${dmEsc(step[2] || "")}</div></div>`;
    await save(s);
    session.tries += expected.length; session.right += right;
    drawHead(); bindActs();
  };
  const save = async s => {
    R = await rj(DM_FILE, {});
    const k = key(cur.m, cur.si), r = R[k] = R[k] || { n: 0, ok: 0, box: 0, best: 0 };
    r.n++; r.last = Date.now(); r.lastS = Math.round(s * 100) / 100; r.best = Math.max(r.best || 0, r.lastS);
    if (s >= 1) { r.ok++; r.box = (r.box || 0) + 1; } else r.box = s >= 0.5 ? Math.max(1, (r.box || 0) - 1) : 0;
    await wj(DM_FILE, R);
    const a = await rj("_Data/activity.json", []); a.push({ t: Date.now(), k: "drawmech", s: Math.round(s * 100) / 100, c: cur.m.ch }); await wj("_Data/activity.json", a.slice(-20000));
  };
  const showAll = () => { svg.querySelectorAll(".dm-hide").forEach(x => x.classList.remove("dm-hide")); if (fullVB) svg.setAttribute("viewBox", fullVB); };
  const reveal = async () => {
    if (!checked) { revealed = true; checked = true; await save(0); }
    expected.forEach(e => { e.g.classList.remove("dm-exp-miss"); e.g.classList.add("dm-exp-ok", "dm-exp-shown"); });
    showAll();
    const step = cur.m.steps[cur.si];
    if (!card.querySelector(".dm-res")) card.querySelector(".dm-fb").innerHTML = `<div class="dm-res s1"><b>Answer shown</b><div class="dm-ex"><b>${dmEsc(step[1])}.</b> ${dmEsc(step[2] || "")}</div></div>`;
    drawn = []; paint(); drawHead(); bindActs();
  };
  const bindActs = () => {
    const acts = card.querySelector(".dm-acts"), more = cur.si + 1 < cur.m.steps.length;
    if (checked) acts.innerHTML = `<button class="ot-btn dm-retry">↻ Try this step again</button>${revealed ? "" : `<button class="ot-btn dm-show">Show the real arrows</button>`}<a class="ot-link dm-open">Open in ${dmEsc(cur.m.page)} ›</a><span class="dm-sp"></span>${more ? `<button class="ot-btn is-main dm-next">Next step (${cur.si + 2}/${cur.m.steps.length}) ▶</button>` : ""}<button class="ot-btn ${more ? "" : "is-main"} dm-new2">New mechanism ▶</button>`;
    const on = (c, f) => { const b = acts.querySelector(c); if (b) b.onclick = f; };
    on(".dm-undo", () => { drawn.pop(); paint(); });
    on(".dm-clear", () => { drawn = []; paint(); card.querySelector(".dm-fb").innerHTML = ""; });
    on(".dm-hint", () => { hintOn = !hintOn; paint(); const t = cur.m.steps[cur.si][1]; card.querySelector(".dm-fb").innerHTML = hintOn ? `<div class="dm-msg">💡 ${dmEsc(t)}. The circles mark where each arrow starts.</div>` : ""; });
    on(".dm-show", reveal);
    on(".dm-check", check);
    on(".dm-retry", () => start({ m: cur.m, si: cur.si }));
    on(".dm-next", () => start({ m: cur.m, si: cur.si + 1 }));
    on(".dm-new2", () => start(pickMech()));
    on(".dm-open", () => app.workspace.openLinkText(cur.m.page, "", false));
  };
  start(pickMech());
}
