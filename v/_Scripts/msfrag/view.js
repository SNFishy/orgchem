// Mass spectrum fragmentation.  await dv.view("_Scripts/msfrag")
// The molecular ion forms, then breaks into the fragments listed in _Data/spectro.json, one at a time, each one growing its peak.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx, esc = X.esc;
  const S = JSON.parse(await app.vault.adapter.read("_Data/spectro.json")).filter(u => u.ms && u.ms.peaks && u.ms.peaks.length);
  const LOSS = { 1: "H•", 15: "CH₃•", 17: "OH•", 18: "H₂O", 28: "CO or C₂H₄", 29: "C₂H₅• or CHO•", 31: "CH₃O•", 35: "Cl•", 36: "HCl", 43: "C₃H₇• or CH₃CO•", 44: "CO₂", 45: "COOH• or C₂H₅O•", 46: "NO₂", 57: "C₄H₉•", 77: "C₆H₅•", 79: "Br•", 81: "Br•", 127: "I•" };
  const st = Object.assign({ id: "u01" }, JSON.parse(localStorage.getItem("oc-msfrag") || "{}"));
  const root = dv.container.createDiv({ cls: "ex ms" });
  let timer = null, shown = 0;
  const peaksOf = u => { const P = u.ms.peaks.map(([mz, lab], i) => ({ mz: Number(mz), lab: String(lab), i })); const base = P.find(p => /base/i.test(p.lab)) || P[P.length - 1];
    P.forEach(p => { p.h = p === base ? 100 : /^M⁺|^M\+/.test(p.lab) ? (/weak/i.test(p.lab) ? 8 : 35) : /M\+2/.test(p.lab) ? 30 : 25 + ((p.mz * 37) % 50); p.base = p === base; p.M = /^M⁺|^M\+(?!2)/.test(p.lab) && p.i === 0; }); return P; };
  const draw = () => {
    clearInterval(timer);
    const u = S.find(x => x.id === st.id) || S[0]; st.id = u.id; localStorage.setItem("oc-msfrag", JSON.stringify({ id: st.id }));
    const P = peaksOf(u), M = u.ms.M || (P.find(p => p.M) || P[0]).mz, f = app.vault.getAbstractFileByPath(u.svg || ""), lo = Math.max(0, Math.floor((Math.min(...P.map(p => p.mz)) - 10) / 10) * 10), hi = Math.ceil((M + 8) / 10) * 10;
    const order = [...P].sort((a, b) => (b.M - a.M) || (b.mz - a.mz));
    const W = 520, H = 230, x = m => 40 + (m - lo) / (hi - lo) * (W - 70), y = h => H - 30 - h / 100 * (H - 60);
    let ax = ""; for (let m = lo; m <= hi; m += hi - lo > 100 ? 20 : 10) ax += `<line class="ms-tk" x1="${x(m)}" y1="${H - 30}" x2="${x(m)}" y2="${H - 25}"/><text class="ms-ax" x="${x(m)}" y="${H - 12}">${m}</text>`;
    const bars = P.map(p => `<g class="ms-b" data-mz="${p.mz}"><line class="ms-bar ${p.base ? "is-base" : p.M ? "is-m" : ""}" x1="${x(p.mz)}" x2="${x(p.mz)}" y1="${H - 30}" y2="${H - 30}" data-y="${y(p.h)}"/><text class="ms-bl" x="${x(p.mz)}" y="${y(p.h) - 6}">${p.mz}</text></g>`).join("");
    root.innerHTML = `<div class="ms-top"><div class="ot-panel ms-pick"><div class="ex-k">Compound</div><div class="ex-row"><select class="ms-sel">${S.map(x => `<option value="${x.id}" ${x.id === u.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select><button class="ot-btn ms-rand" title="Random compound">🎲</button></div>
        ${f ? `<div class="ms-mol"><img src="${app.vault.getResourcePath(f)}" alt=""></div>` : ""}<div class="ms-f">${esc(u.formula || "")} · M<sub>r</sub> = ${M}</div></div>
      <div class="ot-panel ms-specp"><div class="ex-row" style="justify-content:space-between"><div class="ex-k">Mass spectrum</div><button class="ot-btn ms-play">▶ Fire the electron beam</button></div>
        <svg class="ms-svg" viewBox="0 0 ${W} ${H}"><line class="ms-base" x1="30" y1="${H - 30}" x2="${W - 20}" y2="${H - 30}"/><line class="ms-base" x1="30" y1="${H - 30}" x2="30" y2="20"/>${ax}<text class="ms-ax" x="${W - 22}" y="${H - 12}" text-anchor="end">m/z</text><text class="ms-ax" x="34" y="16" text-anchor="start">abundance</text>${bars}</svg></div></div>
      <div class="ms-steps"></div>
      ${u.ms.notes ? `<div class="ex-note" style="margin-top:12px">${esc(u.ms.notes)}</div>` : ""}`;
    const box = root.querySelector(".ms-steps");
    const card = p => { const loss = M - p.mz; const nm = p.M ? "Molecular ion M⁺•" : p.lab.replace(/\(base peak\)/i, "").trim();
      return `<div class="ms-card ${p.base ? "is-base" : p.M ? "is-m" : ""}"><div class="ms-mz">${p.mz}</div><div><b>${esc(nm)}</b>${p.base ? ` <span class="ms-tag">base peak</span>` : ""}<div class="ex-sub">${p.M ? `An electron is knocked out: M + e⁻ → M⁺• + 2e⁻. Its m/z gives the M<sub>r</sub>.` : loss > 0 ? `M⁺• loses ${loss}${LOSS[loss] ? ` (${LOSS[loss]})` : ""}. Only the charged piece is detected; the neutral radical is not.` : ""}</div></div></div>`; };
    const showUpTo = n => { shown = n; root.querySelectorAll(".ms-bar").forEach(b => { const p = P.find(q => String(q.mz) === b.parentNode.dataset.mz); const on = order.indexOf(p) < n; b.setAttribute("y2", on ? b.dataset.y : H - 30); b.parentNode.classList.toggle("is-on", on); });
      box.innerHTML = order.slice(0, n).map(card).join("") + (n < order.length ? `<div class="ms-wait">${n ? "next fragment…" : "Press ▶ to ionise the molecule"}</div>` : ""); };
    const play = () => { clearInterval(timer); showUpTo(0); let k = 0; timer = setInterval(() => { k++; showUpTo(k); if (k >= order.length) clearInterval(timer); }, 1100); };
    root.querySelector(".ms-play").onclick = play;
    root.querySelector(".ms-sel").onchange = e => { st.id = e.target.value; draw(); };
    root.querySelector(".ms-rand").onclick = () => { st.id = S[Math.floor(Math.random() * S.length)].id; draw(); };
    root.querySelectorAll(".ms-b").forEach(g => g.onclick = () => { const p = P.find(q => String(q.mz) === g.dataset.mz); const k = order.indexOf(p); if (k + 1 > shown) showUpTo(k + 1); });
    play();
  };
  draw();
  const obs = new MutationObserver(() => { if (!root.isConnected) { clearInterval(timer); obs.disconnect(); } }); obs.observe(document.body, { childList: true, subtree: true });
}
