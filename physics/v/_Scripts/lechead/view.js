// Lecture progress strip.  await dv.view("_Scripts/lechead", {mod: "EM", lec: 3, page: "defs"})
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const M = await PX.mod(o.mod); const L = M && M.lectures.find(l => l.n == o.lec);
  if (M && L) {
    const S = await PX.stats(); const s = (S.mods[M.id].lecs[L.n]) || {}; const R = S.R;
    const root = dv.container.createDiv({ cls: "px-lh", attr: { style: `--px-acc:${M.color}` } });
    const go = (mode) => { const k = `px-tr-${mode}-${M.id}`; const st = JSON.parse(localStorage.getItem(k) || "{}"); st.lec = String(L.n); st.mod = M.id; localStorage.setItem(k, JSON.stringify(st)); PX.open(PX.trainerPage(M.id, mode)); };
    const read = !!S.T[`read:${M.id}:${L.n}`];
    const box = (a, b, t, mode) => `<button class="px-lhb" data-m="${mode}" ${b ? "" : "disabled"}><b>${a || 0}<small>/${b || 0}</small></b><span>${t}</span>${PX.bar(a || 0, b || 0)}</button>`;
    let h = `<div class="px-lh-row"><button class="px-readbtn ${read ? "is-on" : ""}">${read ? "✓ Notes read" : "○ Mark notes as read"}</button>${box(s.defsL, s.defs, "definitions learnt", "deftest")}${box(s.eqnsL, s.eqns, "equations learnt", "eqnrecall")}${box(s.dersL, s.ders, "derivations", "derivs")}${box(s.cardsL, s.cards, "cards learnt", "cards")}${box(s.qsD, s.qs, "questions tried", "qbank")}</div>`;
    if (o.page === "defs") {
      const D = (await PX.data("defs")).filter(d => d.m === M.id && d.l == L.n);
      h += `<div class="px-k">Tap a term to mark it as known (or test yourself with the buttons above)</div><div class="px-known">${D.map(d => `<button class="px-kchip ${PX.learnt(R["def:" + d.id]) ? "is-on" : ""}" data-id="${esc(d.id)}">${PX.learnt(R["def:" + d.id]) ? "✓ " : ""}${esc(d.term)}</button>`).join("")}</div>`;
    }
    if (o.page === "eqns") {
      const E = (await PX.data("eqns")).filter(d => d.m === M.id && d.l == L.n);
      h += `<div class="px-k">Tap an equation name to mark it as known</div><div class="px-known">${E.map(d => `<button class="px-kchip ${PX.learnt(R["eqn:" + d.id]) ? "is-on" : ""}" data-id="${esc(d.id)}" data-k="eqn">${PX.learnt(R["eqn:" + d.id]) ? "✓ " : ""}${esc(d.name)}</button>`).join("")}</div>`;
    }
    root.innerHTML = h;
    root.querySelectorAll(".px-lhb").forEach(b => b.onclick = () => go(b.dataset.m));
    root.querySelector(".px-readbtn").onclick = async e => { const b = e.currentTarget; const k = `read:${M.id}:${L.n}`; const T = await PX.ticks(); if (T[k]) { await PX.tick(k, null); b.classList.remove("is-on"); b.textContent = "○ Mark notes as read"; } else { await PX.tick(k); await PX.log({ k: "read", m: M.id, l: L.n, s: null, xp: PX.XP.read }); PX.toastXP(PX.XP.read); b.classList.add("is-on"); b.textContent = "✓ Notes read"; } };
    root.querySelectorAll(".px-kchip").forEach(b => b.onclick = async () => { const kind = b.dataset.k || "def"; const key = `${kind}:${b.dataset.id}`; const RR = await PX.results(); const on = !PX.learnt(RR[key]); await PX.markKnown(key, on, { m: M.id, l: L.n }); b.classList.toggle("is-on", on); b.textContent = (on ? "✓ " : "") + b.textContent.replace(/^✓ /, ""); });
  }
}
