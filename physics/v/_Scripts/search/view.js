// Search everything: pages, definitions, equations, derivations, questions.  await dv.view("_Scripts/search")
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc;
  const mods = await PX.mods();
  const [defs, eqns, ders, qs] = await Promise.all([PX.data("defs"), PX.data("eqns"), PX.data("derivs"), PX.data("qbank")]);
  const lecOf = (m, l) => { const M = mods.find(x => x.id === m); return M && M.lectures.find(x => x.n == l); };
  const pages = app.vault.getMarkdownFiles().filter(f => !f.path.startsWith("_")).map(f => ({ t: f.basename, p: f.path }));
  const root = dv.container.createDiv({ cls: "px-search" });
  root.innerHTML = `<input class="px-sin" placeholder="Search notes, definitions, equations, sheets… (e.g. Gauss, Roche, Legendre, tunnelling)" autocomplete="off"><div class="px-sres"></div>`;
  const inp = root.querySelector("input"), out = root.querySelector(".px-sres");
  const run = () => {
    const q = PX.norm(inp.value); if (q.length < 2) { out.innerHTML = `<p class="ot-muted">Type at least 2 letters. Tip: Obsidian's own search (Ctrl/Cmd+Shift+F) also searches inside every note.</p>`; return; }
    const W = q.split(" ");
    const hit = s => { const n = PX.norm(s); return W.every(w => n.includes(w)); };
    const P = pages.filter(x => hit(x.t)).slice(0, 25);
    const Dd = defs.filter(d => hit(d.term) || hit(d.def)).sort((a, b) => hit(b.term) - hit(a.term)).slice(0, 30);
    const E = eqns.filter(d => hit(d.name) || hit(d.note || "")).slice(0, 20);
    const Dv = ders.filter(d => hit(d.title)).slice(0, 10);
    const Q = qs.filter(d => hit(d.q)).slice(0, 15);
    const tag = x => { const M = mods.find(m => m.id === x.m); const L = lecOf(x.m, x.l); return `<span class="px-mchip" style="--c:${M ? M.color : "#888"}">${esc(x.m)} ${L ? M.lp + String(L.n).padStart(2, "0") : ""}</span>`; };
    const link = x => { const L = lecOf(x.m, x.l); return L ? L.page : ""; };
    let h = "";
    if (P.length) h += `<div class="px-k">Pages</div>${P.map(x => `<a class="px-sr" data-l="${esc(x.p)}">📄 ${esc(x.t)}</a>`).join("")}`;
    if (Dd.length) h += `<div class="px-k">Definitions</div>${Dd.map(x => `<a class="px-sr" data-l="${esc(lecOf(x.m, x.l) ? lecOf(x.m, x.l).defs : "")}">${tag(x)}<b>${esc(x.term)}</b><span>${esc(x.def)}</span></a>`).join("")}`;
    if (E.length) h += `<div class="px-k">Equations</div>${E.map(x => `<a class="px-sr" data-l="${esc(lecOf(x.m, x.l) ? lecOf(x.m, x.l).eqns : "")}">${tag(x)}<b>${esc(x.name)}</b><span>$${x.tex}$</span></a>`).join("")}`;
    if (Dv.length) h += `<div class="px-k">Derivations</div>${Dv.map(x => `<a class="px-sr" data-l="${esc(lecOf(x.m, x.l) ? lecOf(x.m, x.l).ders : "")}">${tag(x)}<b>${esc(x.title)}</b></a>`).join("")}`;
    if (Q.length) h += `<div class="px-k">Questions</div>${Q.map(x => `<a class="px-sr" data-l="${esc(lecOf(x.m, x.l) ? lecOf(x.m, x.l).qs : "")}">${tag(x)}<span>${esc(x.q.slice(0, 160))}</span></a>`).join("")}`;
    out.innerHTML = h || `<p class="ot-muted">No matches.</p>`; PX.link(out);
  };
  inp.oninput = run; run(); setTimeout(() => inp.focus(), 50);
}
