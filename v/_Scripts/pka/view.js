// pKa ladder.  await dv.view("_Scripts/pka")
// Book values (OpenStax Ch. 2, 9, 15, 17, 20, 22, 24) plus a tab with Nuffield Data Book T6.5 aqueous values.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data();
  const A = D.pka.slice().sort((a, b) => a.pka - b.pka);
  const root = dv.container.createDiv({ cls: "ex pk" });
  let tab = "book", acid = A.findIndex(a => a.name === "ethanoic acid"), base = A.findIndex(a => a.name === "ethanol");
  const col = p => p < 0 ? "#ef4444" : p < 5 ? "#f97316" : p < 11 ? "#facc15" : p < 20 ? "#4ade80" : p < 30 ? "#22d3ee" : "#818cf8";
  const sup = e => { const n = Math.round(e); return n === 0 ? "1" : `10<sup>${n}</sup>`; };
  const draw = () => {
    if (tab === "db") {
      root.innerHTML = `<div class="ex-chips"><button class="ex-chip" data-t="book" style="--c:#22d3ee">Book values (organic)</button><button class="ex-chip is-on" data-t="db" style="--c:#22d3ee">Data Book T6.5 (aqueous)</button></div>
        <div class="ot-panel"><table class="pk-tab"><thead><tr><th>Acid</th><th>Equilibrium</th><th>pKa</th></tr></thead><tbody>${D.pkadb.map(r => `<tr><td>${X.esc(r.name)}</td><td class="pk-eq">${X.esc(r.eq).replace(/\^([+\-0-9]+)/g, "<sup>$1</sup>").replace(/([A-Za-z\)])(\d+)/g, "$1<sub>$2</sub>").replace(/&lt;=&gt;/g, "⇌")}</td><td><b>${r.pka}</b></td></tr>`).join("")}</tbody></table></div>
        <div class="ex-note">Values from the Nuffield Advanced Science Book of Data, Table 6.5 (298 K, in water). Water's pKa there is 14.0, from K<sub>w</sub> = [H⁺][OH⁻]; the organic book uses 15.74, which treats water as the solvent and uses K<sub>a</sub> = [H⁺][OH⁻]/[H₂O] (with [H₂O] = 55.5 mol dm⁻³). Both are right for their own definition; use the one your exam board gives.</div>`;
      root.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
      return;
    }
    const a = A[acid], b = A[base];
    const dp = b.pka - a.pka, K = dp;
    const lo = -10, hi = 62, HH = 820, y = p => (p - lo) / (hi - lo) * (HH - 40) + 20;
    const pos = A.map(r => y(r.pka)); for (let i = 1; i < pos.length; i++) pos[i] = Math.max(pos[i], pos[i - 1] + 27);
    for (let i = pos.length - 2; i >= 0; i--) pos[i] = Math.min(pos[i], pos[i + 1] - 27);
    const off = Math.min(0, pos[0] - 8); for (let i = 0; i < pos.length; i++) pos[i] -= off;
    root.innerHTML = `<div class="ex-chips"><button class="ex-chip is-on" data-t="book" style="--c:#22d3ee">Book values (organic)</button><button class="ex-chip" data-t="db" style="--c:#22d3ee">Data Book T6.5 (aqueous)</button></div>
      <div class="pk-wrap"><div class="ot-panel pk-lad" style="height:${Math.max(HH, pos[pos.length - 1] + 30)}px"><div class="pk-axis"></div>${[-10, 0, 10, 20, 30, 40, 50, 60].map(p => `<span class="pk-tick" style="top:${y(p)}px">${p}</span>`).join("")}
        <svg class="pk-lines" width="60" height="${Math.max(HH, pos[pos.length - 1] + 30)}">${A.map((r, i) => `<path d="M0,${y(r.pka)} C30,${y(r.pka)} 30,${pos[i]} 60,${pos[i]}" stroke="${col(r.pka)}" fill="none" stroke-opacity=".6"/><circle cx="0" cy="${y(r.pka)}" r="3.5" fill="${col(r.pka)}"/>`).join("")}</svg>
        ${A.map((r, i) => `<div class="pk-r ${i === acid ? "is-a" : ""} ${i === base ? "is-b" : ""}" data-i="${i}" style="top:${pos[i]}px;--c:${col(r.pka)}"><b>${r.pka}</b><span class="pk-f">${X.esc(r.f)}</span><span class="pk-n">${X.esc(r.name)}</span></div>`).join("")}
        <div class="pk-end is-top">stronger acids ↑</div><div class="pk-end is-bot">↓ weaker acids, stronger conjugate bases</div></div>
      <div class="ot-panel pk-out">
        <div class="ex-sub">Click a row to choose the <b style="color:#f472b6">acid</b>; shift-click (or use the second list) to choose the acid whose <b style="color:#22d3ee">conjugate base</b> you add.</div>
        <div class="ex-row" style="margin:8px 0"><select class="dropdown pk-sa">${A.map((r, i) => `<option value="${i}" ${i === acid ? "selected" : ""}>${X.esc(r.name)} (${r.pka})</option>`).join("")}</select><span>+ base from</span>
        <select class="dropdown pk-sb">${A.map((r, i) => `<option value="${i}" ${i === base ? "selected" : ""}>${X.esc(r.base)} (from ${X.esc(r.name)})</option>`).join("")}</select></div>
        <div class="pk-eqn">${X.esc(a.f)} + ${X.esc(b.base)} ⇌ ${X.esc(a.base)} + ${X.esc(b.f)}</div>
        <div class="ex-kv"><b>pKa of acid</b><span>${a.pka}</span><b>pKa of acid formed</b><span>${b.pka}</span><b>K</b><span>10<sup>(${b.pka} − ${a.pka})</sup> ${acid === base ? "= 1" : Math.abs(dp) < 4 ? "≈ " + Number((10 ** dp).toPrecision(2)) : "≈ " + sup(dp)}</span></div>
        <div class="pk-verd ${dp > 0 ? "is-y" : dp < 0 ? "is-n" : ""}">${acid === base ? "Same acid on both sides: K = 1." : dp > 0 ? `<b>Lies to the right.</b> ${X.esc(b.base)} is a strong enough base: the acid formed (${X.esc(b.f)}, pKa ${b.pka}) is weaker than ${X.esc(a.f)} (pKa ${a.pka}).${dp >= 3 ? " Essentially complete." : ""}` : `<b>Lies to the left.</b> ${X.esc(b.base)} is too weak a base: ${X.esc(b.f)} (pKa ${b.pka}) is a stronger acid than ${X.esc(a.f)} (pKa ${a.pka}), so only a trace of ${X.esc(a.base)} forms.`}</div>
        <p class="ex-sub">Rule (book, Ch. 9): a base works if its conjugate acid has a <b>higher</b> pKa than the acid you want to deprotonate. Equilibria favour the weaker acid.</p>
        ${a.note || b.note ? `<div class="pk-notes">${a.note ? `<div><b>${X.esc(a.name)}:</b> ${X.esc(a.note)} ${X.ch(a.ch)}</div>` : ""}${b.note && b !== a ? `<div><b>${X.esc(b.name)}:</b> ${X.esc(b.note)} ${X.ch(b.ch)}</div>` : ""}</div>` : ""}
        <div class="ex-k" style="margin-top:12px">Try</div><div class="ex-chips">${[["terminal alkyne", "hydroxide? water"], ["terminal alkyne", "ammonia"], ["propanone (α-H)", "ethanol"], ["propanone (α-H)", "ammonia"], ["phenol", "methylammonium ion"], ["ethanoic acid", "carbonic acid"]].map(([x, y2]) => { const yname = y2.startsWith("hydroxide") ? "water" : y2; return `<button class="ex-chip pk-try" data-a="${x}" data-b="${yname}" style="--c:#a78bfa">${x} + ${A.find(r => r.name === yname).base}</button>`; }).join("")}</div>
      </div></div>
      <div class="ex-note">Water: the book uses pKa 15.74; the Data Book and many A-level courses use 14.0 (see the Data Book tab for why).</div>`;
    root.querySelectorAll("[data-t]").forEach(x => x.onclick = () => { tab = x.dataset.t; draw(); });
    root.querySelectorAll(".pk-r").forEach(r => r.onclick = e => { const i = Number(r.dataset.i); if (e.shiftKey) base = i; else acid = i; draw(); });
    root.querySelector(".pk-sa").onchange = e => { acid = Number(e.target.value); draw(); };
    root.querySelector(".pk-sb").onchange = e => { base = Number(e.target.value); draw(); };
    root.querySelectorAll(".pk-try").forEach(x => x.onclick = () => { acid = A.findIndex(r => r.name === x.dataset.a); base = A.findIndex(r => r.name === x.dataset.b); draw(); });
    X.wire(root);
  };
  draw();
}
