// Formula sheet quiz: a lecture's formula sheet with parts blanked out.  await dv.view("_Scripts/fsheet", {mod: "EM"})
// Recall the hidden part, tap to reveal, mark yourself. Scores feed the same equation progress as the equation trainers.
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const EQ = await PX.data("eqns"), mods = (await PX.mods()).filter(m => EQ.some(e => e.m === m.id));
  const root = dv.container.createDiv({ cls: "ot px-fs" });
  let mod = o.mod || localStorage.getItem("px-fs-mod") || (mods[0] && mods[0].id), lec = localStorage.getItem("px-fs-lec-" + mod) || "", hide = localStorage.getItem("px-fs-hide") || "rhs", R = await PX.results(), st = {}, order = null;
  if (!mods.some(m => m.id === mod)) mod = mods[0] && mods[0].id;
  if (!mod) { root.innerHTML = `<p class="ot-muted">No equations yet.</p>`; return; }
  // split an equation at its first top-level relation sign
  const split = tex => { let d = 0; const rel = ["=", "\\approx", "\\propto", "\\simeq", "\\equiv", "\\geq", "\\leq", "\\sim", "\\ge", "\\le", ">", "<"]; for (let i = 0; i < tex.length; i++) { const c = tex[i]; if (c === "{") d++; else if (c === "}") d--; else if (d === 0) { if (tex.startsWith("\\left", i)) { let k = 1, j = i + 5; while (j < tex.length && k) { if (tex.startsWith("\\left", j)) { k++; j += 5; } else if (tex.startsWith("\\right", j)) { k--; j += 6; } else j++; } i = j - 1; continue; } for (const r of rel) if (tex.startsWith(r, i) && (r[0] !== "\\" || !/[a-zA-Z]/.test(tex[i + r.length] || ""))) { const L = tex.slice(0, i).trim(), Rr = tex.slice(i + r.length).trim(); if (L && Rr) return [L, r, Rr]; } } } return null; };
  const list = () => EQ.filter(e => e.m === mod && (!lec || String(e.l) === lec));
  const draw = () => {
    const M = mods.find(m => m.id === mod), lecs = [...new Set(EQ.filter(e => e.m === mod).map(e => e.l))].sort((a, b) => a - b); if (lec && !lecs.includes(Number(lec))) lec = ""; if (!lec) lec = String(lecs[0]);
    const L = list(); if (!order || order.key !== mod + lec) { order = { key: mod + lec, ids: L.map(e => e.id) }; st = {}; }
    const E = order.ids.map(id => L.find(e => e.id === id)).filter(Boolean), marked = E.filter(e => st[e.id] && st[e.id].m != null), right = marked.filter(e => st[e.id].m === 1).length, learnt = L.filter(e => PX.learnt(R["eqn:" + e.id])).length;
    root.innerHTML = `<div class="ot-stats"><div class="ot-stat"><b>${right}<small>/${E.length}</small></b><span>recalled on this sheet</span></div><div class="ot-stat"><b>${marked.length}<small>/${E.length}</small></b><span>attempted</span></div><div class="ot-stat"><b>${learnt}<small>/${L.length}</small></b><span>equations learnt</span></div></div>
      <div class="px-fo-mods px-fs-top">${o.mod ? "" : mods.map(m => `<button class="ot-chip ${m.id === mod ? "is-on" : ""}" data-mod="${m.id}">${m.emoji} ${m.id}</button>`).join("")}<select class="dropdown px-fs-lec">${lecs.map(n => { const Lc = M.lectures.find(l => l.n === n), k = EQ.filter(e => e.m === mod && e.l === n); return `<option value="${n}" ${String(n) === lec ? "selected" : ""}>${M.lp || "L"}${String(n).padStart(2, "0")} ${esc(Lc ? Lc.title : "")} (${k.filter(e => PX.learnt(R["eqn:" + e.id])).length}/${k.length})</option>`; }).join("")}</select></div>
      <div class="px-fo-f"><label>Blank out</label><div class="px-fo-mods">${[["rhs", "Right-hand sides"], ["lhs", "Left-hand sides"], ["all", "Whole equations"], ["name", "Names"], ["none", "Nothing (read it)"]].map(([k, l]) => `<button class="ot-chip ${hide === k ? "is-on" : ""}" data-hide="${k}">${l}</button>`).join("")}<span class="px-fs-sp"></span><button class="ot-btn px-sm px-fs-shuf">🔀 Shuffle</button><button class="ot-btn px-sm px-fs-reset">↺ Blank all again</button><button class="ot-btn px-sm px-fs-all">👁 Reveal all</button></div></div>
      <div class="px-fs-sheet">${E.map((e, i) => { const s = st[e.id] || {}, sp = split(e.tex), open = s.open || hide === "none", blank = `<button class="px-fs-blank" data-id="${e.id}">tap to reveal</button>`;
        let body; if (open) body = `$$${e.tex}$$`; else if (hide === "name") body = `$$${e.tex}$$`; else if (hide === "all" || !sp) body = blank; else body = hide === "rhs" ? `<span class="px-fs-part">$${sp[0]} ${sp[1]}$</span>${blank}` : `${blank}<span class="px-fs-part">$${sp[1]} ${sp[2]}$</span>`;
        const nm = hide === "name" && !open ? `<button class="px-fs-blank is-name" data-id="${e.id}">what is this called?</button>` : esc(e.name);
        return `<div class="px-fs-row ${s.m === 1 ? "ok" : s.m === 0 ? "bad" : ""} ${open ? "is-open" : ""}"><div class="px-fs-n"><i>${i + 1}</i><b>${nm}</b>${PX.learnt(R["eqn:" + e.id]) ? `<em>✓ learnt</em>` : ""}</div><div class="px-fs-eq">${body}</div>${open && hide !== "none" ? `<div class="px-fs-mk">${e.note ? `<small>${esc(e.note)}</small>` : ""}${s.m == null ? `<button class="ot-btn px-sm is-good" data-mk="1" data-id="${e.id}">✓ Had it</button><button class="ot-btn px-sm is-bad" data-mk="0" data-id="${e.id}">✗ Missed</button>` : `<span>${s.m ? "✓ had it" : "✗ missed"}</span>`}</div>` : ""}</div>`; }).join("")}</div>
      ${marked.length === E.length && E.length && hide !== "none" ? `<div class="px-fs-done"><b>${right} of ${E.length} recalled.</b> ${right === E.length ? "Clean sheet. 🎉" : "Blank it again and go for the ones you missed."}</div>` : ""}`;
    PX.renderMath(root);
    root.querySelectorAll("[data-mod]").forEach(b => b.onclick = () => { mod = b.dataset.mod; localStorage.setItem("px-fs-mod", mod); lec = localStorage.getItem("px-fs-lec-" + mod) || ""; draw(); });
    root.querySelector(".px-fs-lec").onchange = e => { lec = e.target.value; localStorage.setItem("px-fs-lec-" + mod, lec); draw(); };
    root.querySelectorAll("[data-hide]").forEach(b => b.onclick = () => { hide = b.dataset.hide; localStorage.setItem("px-fs-hide", hide); st = {}; draw(); });
    root.querySelectorAll(".px-fs-blank").forEach(b => b.onclick = () => { (st[b.dataset.id] = st[b.dataset.id] || {}).open = true; draw(); });
    root.querySelectorAll("[data-mk]").forEach(b => b.onclick = async () => { const e = EQ.find(x => x.id === b.dataset.id), v = Number(b.dataset.mk); st[e.id].m = v; try { await PX.answer("fsheet", "eqn:" + e.id, v, { m: e.m, l: e.l, q: "Write the equation: " + e.name, a: "$" + e.tex + "$", tr: "eqnrecall" }); } catch (err) {} R = await PX.results(); draw(); });
    root.querySelector(".px-fs-shuf").onclick = () => { order.ids = PX.shuffle(order.ids); draw(); };
    root.querySelector(".px-fs-reset").onclick = () => { st = {}; draw(); };
    root.querySelector(".px-fs-all").onclick = () => { for (const e of E) (st[e.id] = st[e.id] || {}).open = true; draw(); };
  };
  draw();
}
