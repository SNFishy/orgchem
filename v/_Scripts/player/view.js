// Mechanism step player.  await dv.view("_Scripts/player")   (localStorage "oc-player" = mechanism id to open)
const PL_esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const D = JSON.parse(await ad.read("_Data/drills.json"));
  const M = {}; for (const d of D) (M[d.mech] = M[d.mech] || []).push(d);
  for (const k in M) M[k].sort((a, b) => a.step - b.step);
  const ids = Object.keys(M);
  let mid = localStorage.getItem("oc-player"); if (!M[mid]) mid = ids[0];
  let i = 0, predict = localStorage.getItem("oc-player-p") === "1", shown = false, timer = null;
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const root = dv.container.createDiv({ cls: "ot pl", attr: { tabindex: "0" } });
  const bar = root.createDiv({ cls: "ot-panel ot-row" });
  const sC = bar.createEl("select", { cls: "dropdown" }); for (const c of [...new Set(D.map(d => d.chapter))]) sC.createEl("option", { text: `Chapter ${c}`, value: String(c) });
  const sM = bar.createEl("select", { cls: "dropdown pl-m" });
  const pB = bar.createEl("button", { cls: "ot-chip" }); pB.onclick = () => { predict = !predict; localStorage.setItem("oc-player-p", predict ? "1" : "0"); shown = false; draw(); };
  const stage = root.createDiv({ cls: "ot-panel pl-stage" });
  const fillM = () => { sM.empty(); for (const k of ids.filter(k => String(M[k][0].chapter) === sC.value)) sM.createEl("option", { text: M[k][0].name, value: k }); sM.value = mid; };
  const go = k => { mid = k; i = 0; shown = false; localStorage.setItem("oc-player", k); stop(); draw(); };
  const stop = () => { clearInterval(timer); timer = null; };
  const draw = () => {
    const S = M[mid], s = S[i]; pB.setText(predict ? "✓ Predict first" : "Predict first"); pB.toggleClass("is-on", predict);
    const hide = predict && !shown;
    stage.innerHTML = `<div class="pl-h"><div><b>${PL_esc(s.name)}</b><div class="ot-muted">${PL_esc(s.reagents)}${s.conditions ? " · " + PL_esc(s.conditions) : ""}</div></div><a class="ot-link pl-open">open on its page</a></div>
      <div class="pl-dots">${S.map((x, j) => `<button class="pl-dot ${j === i ? "is-cur" : j < i ? "is-done" : ""}" data-j="${j}">${j + 1}</button>`).join("")}<span class="ot-muted">Step ${i + 1} of ${S.length}: <b>${PL_esc(s.title)}</b></span></div>
      <div class="ot-img pl-img"><img src="${img(hide ? s.blank : s.answer)}"></div>
      ${hide ? `<div class="ot-row"><span class="ot-muted">Where do the ${s.arrows} arrow${s.arrows === 1 ? "" : "s"} go?</span><button class="ot-btn is-main pl-rev">Reveal arrows</button></div>` : `<div class="pl-desc">${PL_esc(s.desc)}</div>`}
      <div class="pl-nav"><button class="ot-btn pl-prev" ${i === 0 ? "disabled" : ""}>◀</button><button class="ot-btn pl-play">${timer ? "⏸ Pause" : "▶ Auto-play"}</button><button class="ot-btn is-main pl-next">${i >= S.length - 1 ? "Next mechanism ▶▶" : "Next step ▶"}</button><span class="ot-muted pl-keys">← → keys work too</span></div>`;
    stage.querySelectorAll(".pl-dot").forEach(b => b.onclick = () => { i = Number(b.dataset.j); shown = false; draw(); });
    const rv = stage.querySelector(".pl-rev"); if (rv) rv.onclick = () => { shown = true; draw(); };
    stage.querySelector(".pl-prev").onclick = () => step(-1);
    stage.querySelector(".pl-next").onclick = () => step(1);
    stage.querySelector(".pl-play").onclick = () => { if (timer) stop(); else timer = setInterval(() => { if (!root.isConnected) return stop(); if (predict && !shown) { shown = true; draw(); } else step(1, true); }, 5000); draw(); };
    stage.querySelector(".pl-open").onclick = () => app.workspace.openLinkText(s.link, "", true);
  };
  const step = (d, auto) => { const S = M[mid];
    if (d > 0 && predict && !shown) { shown = true; return draw(); }
    if (i + d >= S.length) { if (auto) return stop(), draw(); const k = ids[(ids.indexOf(mid) + 1) % ids.length]; mid = k; sC.value = String(M[k][0].chapter); fillM(); return go(k); }
    i = Math.max(0, i + d); shown = false; draw(); };
  root.onkeydown = e => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } };
  sC.value = String(M[mid][0].chapter); fillM();
  sC.onchange = () => { mid = ids.find(k => String(M[k][0].chapter) === sC.value); fillM(); go(mid); };
  sM.onchange = () => go(sM.value);
  draw();
}
