// Numeric drill: exam-style calculations with fresh numbers every time.  await dv.view("_Scripts/numq", {mod: "EM"})
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {}, ad = app.vault.adapter;
  const sup = s => String(s).replace(/-/g, "⁻").replace(/\d/g, d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
  const sci = (x, sf = 3) => { if (!isFinite(x)) return "?"; if (x === 0) return "0"; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e < 5) return String(Number(x.toPrecision(sf))); return `${(x / Math.pow(10, e)).toFixed(sf - 1)}\\times10^{${e}}`; };
  const plain = x => sci(x).replace(/\\times10\^\{(-?\d+)\}/, (m, e) => " × 10" + sup(e));
  if (!window.pxNumBank || window.pxNumBank.v !== 2) { const L = []; try { new Function("T", "sci", await ad.read("_Scripts/numq/bank.js"))((id, m, l, t, g) => L.push({ id, m, l, t, g }), sci); } catch (e) { console.error("numq bank", e); } window.pxNumBank = { v: 2, L }; }
  const BANK = window.pxNumBank.L, mods = (await PX.mods()).filter(m => BANK.some(t => t.m === m.id));
  const root = dv.container.createDiv({ cls: "ot px-nq" });
  let mod = o.mod || localStorage.getItem("px-nq-mod") || "all", lec = "all", cur = null, Q = null, state = "ask", sess = { n: 0, s: 0 }, R = await PX.results(), given = "";
  const mk = () => { let s = Math.floor(Math.random() * 2147483646) + 1; const f = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; return { u: (lo, hi, sf = 2) => Number((lo * Math.pow(hi / lo > 0 && lo > 0 ? hi / lo : 1, lo > 0 ? f() : 0) + (lo > 0 ? 0 : (hi - lo) * f())).toPrecision(sf)), i: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)), p: a => a[Math.floor(f() * a.length)] }; };
  const pool = () => BANK.filter(t => (mod === "all" || t.m === mod) && (lec === "all" || String(t.l) === lec));
  const parse = s => { s = String(s).trim().replace(/,/g, "").replace(/−/g, "-").replace(/\s*[x×*]\s*10\s*\^?\s*\(?\s*([-+]?\d+)\s*\)?/i, "e$1").replace(/\s+/g, ""); const m = s.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i); return m ? Number(m[0]) : NaN; };
  const next = same => { const P = pool(); if (!P.length) { cur = null; return draw(); } if (!same) { const w = P.map(t => { const r = R["num:" + t.id]; return (t === cur ? 0.05 : 1) * (!r ? 3 : r.s < 1 ? 4 : 1); }); let x = Math.random() * w.reduce((a, b) => a + b, 0); cur = P[P.length - 1]; for (let i = 0; i < P.length; i++) { x -= w[i]; if (x <= 0) { cur = P[i]; break; } } }
    for (let k = 0; k < 20; k++) { try { Q = cur.g(mk()); } catch (e) { Q = null; } if (Q && isFinite(Q.a)) break; } state = "ask"; given = ""; draw(); };
  const draw = () => {
    const P = pool(), M = mods.find(m => m.id === mod), done = P.filter(t => R["num:" + t.id] && R["num:" + t.id].s >= 1).length;
    let h = `<div class="ot-stats"><div class="ot-stat"><b>${done}<small>/${P.length}</small></b><span>question types got right</span></div><div class="ot-stat"><b>${sess.n ? Math.round(100 * sess.s / sess.n) + "%" : "–"}</b><span>this session (${sess.n})</span></div></div>
      <div class="px-fo-mods px-nq-mods">${o.mod ? "" : `<button class="ot-chip ${mod === "all" ? "is-on" : ""}" data-mod="all">All</button>` + mods.map(m => `<button class="ot-chip ${m.id === mod ? "is-on" : ""}" data-mod="${m.id}">${m.emoji} ${m.id}</button>`).join("")}${M ? `<select class="dropdown px-nq-lec"><option value="all">All ${esc((M.lword || "lecture").toLowerCase())}s</option>${[...new Set(BANK.filter(t => t.m === mod).map(t => t.l))].sort((a, b) => a - b).map(n => { const L = M.lectures.find(l => l.n === n); return `<option value="${n}" ${String(n) === lec ? "selected" : ""}>${M.lp || "L"}${String(n).padStart(2, "0")} ${esc(L ? L.title : "")}</option>`; }).join("")}</select>` : ""}</div>`;
    if (!cur || !Q) { root.innerHTML = h + `<p class="ot-muted">No numeric questions here yet. They are added as each module's lectures arrive.</p>`; wire(); return; }
    const CM = mods.find(m => m.id === cur.m), ok = state === "right";
    h += `<div class="px-nq-card ${state}"><header><span class="px-pl-m" style="--c:${CM.color}">${CM.emoji} ${CM.id} ${CM.lp || "L"}${String(cur.l).padStart(2, "0")}</span><b>${esc(cur.t)}</b><i></i><small>new numbers every time</small></header>
      <div class="px-nq-q">${esc(Q.q)}</div>
      ${state === "ask" ? `<div class="px-nq-in"><input type="text" inputmode="text" placeholder="Your answer, e.g. 3.2e5 or 3.2 x 10^5" value="${esc(given)}"><span>${esc(Q.u || "")}</span><button class="ot-btn is-main px-nq-go">Check</button></div><div class="ot-row"><button class="ot-btn px-sm px-nq-show">Show the working</button><button class="ot-btn px-sm px-nq-skip">Skip</button><span class="ot-muted px-nq-tip">Within ${Math.round((Q.tol || 0.02) * 100)}% counts as right.</span></div>`
        : `<div class="px-nq-res ${ok ? "ok" : "bad"}"><b>${ok ? "✓ Correct" : state === "shown" ? "Working" : "✗ Not quite"}</b>${given !== "" && state !== "shown" ? `<span>You wrote ${esc(given)} ${esc(Q.u || "")}</span>` : ""}<span>Answer: <b>${plain(Q.a)} ${esc(Q.u || "")}</b></span></div><ol class="px-nq-steps">${Q.s.map(s => `<li>${s}</li>`).join("")}</ol><div class="ot-row"><button class="ot-btn is-main px-nq-next">Next question ›</button><button class="ot-btn px-nq-again">↻ Same type, new numbers</button></div>`}</div>`;
    root.innerHTML = h; PX.renderMath(root); wire();
    const inp = root.querySelector(".px-nq-in input"); if (inp && !document.body.classList.contains("is-phone")) setTimeout(() => inp.focus(), 30);
  };
  const check = async () => { const inp = root.querySelector(".px-nq-in input"); given = inp.value.trim(); const v = parse(given); if (isNaN(v)) { inp.classList.add("is-bad"); inp.placeholder = "Type a number first"; return; }
    const right = Q.abs != null ? Math.abs(v - Q.a) <= Q.abs : Math.abs(v - Q.a) <= Math.abs(Q.a) * (Q.tol || 0.02), p10 = !right && Q.a !== 0 && v !== 0 && Math.abs(Math.log10(Math.abs(v / Q.a)) - Math.round(Math.log10(Math.abs(v / Q.a)))) < 0.01 && Math.sign(v) === Math.sign(Q.a);
    state = right ? "right" : "wrong"; sess.n++; sess.s += right ? 1 : 0; try { await PX.answer("numq", "num:" + cur.id, right ? 1 : p10 ? 0.5 : 0, { m: cur.m, l: cur.l, q: Q.q, a: plain(Q.a) + " " + (Q.u || ""), tr: "numq" }); } catch (e) {} R = await PX.results(); draw(); if (p10) new Notice("Right digits, wrong power of ten. Check your unit conversions."); };
  function wire() {
    root.querySelectorAll("[data-mod]").forEach(b => b.onclick = () => { mod = b.dataset.mod; lec = "all"; localStorage.setItem("px-nq-mod", mod); next(); });
    const ls = root.querySelector(".px-nq-lec"); if (ls) ls.onchange = () => { lec = ls.value; next(); };
    const on = (q, f) => { const x = root.querySelector(q); if (x) x.onclick = f; };
    on(".px-nq-go", check); on(".px-nq-next", () => next()); on(".px-nq-again", () => next(true)); on(".px-nq-skip", () => next());
    on(".px-nq-show", async () => { state = "shown"; given = ""; sess.n++; try { await PX.answer("numq", "num:" + cur.id, 0, { m: cur.m, l: cur.l, q: Q.q, a: plain(Q.a) + " " + (Q.u || ""), tr: "numq" }); } catch (e) {} R = await PX.results(); draw(); });
    const inp = root.querySelector(".px-nq-in input"); if (inp) inp.onkeydown = e => { if (e.key === "Enter") check(); };
  }
  if (mod !== "all" && !mods.some(m => m.id === mod)) mod = "all";
  next();
}
