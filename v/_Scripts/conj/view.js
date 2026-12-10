// Colour from conjugation.  await dv.view("_Scripts/conj")
// Book values (Ch. 14): buta-1,3-diene 217 nm, hexa-1,3,5-triene 258, octa-1,3,5,7-tetraene 290, β-carotene (11 C=C) 455 nm;
// isolated C=C absorbs below 200 nm; colour appears with about 8 or more conjugated C=C; each alkyl group adds about 5 nm.
// Values between the book points are ESTIMATED (smooth curve through them) and labelled so.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx;
  const BOOK = { 2: [217, "buta-1,3-diene"], 3: [258, "hexa-1,3,5-triene"], 4: [290, "octa-1,3,5,7-tetraene"], 11: [455, "β-carotene (with ring and methyl groups)"] };
  // monotone curve through (4,290) and (11,455), passing ~400 nm near 8 C=C as the book describes
  const est = n => n <= 4 ? BOOK[n][0] : n >= 11 ? 455 : Math.round(290 + 165 * (1 - Math.exp(-(n - 4) / 5)) / (1 - Math.exp(-7 / 5)));
  const BANDS = [[380, 435, "violet", "#8b5cf6", "yellow-green", "#a3e635"], [435, 480, "blue", "#3b82f6", "yellow / orange", "#f59e0b"], [480, 490, "green-blue", "#06b6d4", "orange", "#f97316"],
    [490, 500, "blue-green", "#14b8a6", "red", "#ef4444"], [500, 560, "green", "#22c55e", "purple", "#a855f7"], [560, 580, "yellow-green", "#a3e635", "violet", "#8b5cf6"],
    [580, 595, "yellow", "#facc15", "blue", "#3b82f6"], [595, 605, "orange", "#f97316", "green-blue", "#06b6d4"], [605, 750, "red", "#ef4444", "blue-green", "#14b8a6"]];
  const wl = nm => { // visible wavelength -> rgb (approx.)
    let r = 0, g = 0, b = 0;
    if (nm < 380 || nm > 750) return null;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else r = 1;
    return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
  };
  let n = Number(localStorage.getItem("oc-conj-n") || 2), alk = 0;
  const root = dv.container.createDiv({ cls: "ex cj" });
  root.innerHTML = `<div class="ot-panel"><div class="ex-row"><span class="ex-k">Conjugated C=C bonds</span><input type="range" min="1" max="11" step="1" class="cj-n" style="flex:1;min-width:220px"><b class="cj-nv ex-big"></b></div>
    <div class="ex-row" style="margin-top:6px"><span class="ex-k">Alkyl groups on the chain</span><input type="range" min="0" max="4" step="1" class="cj-a" value="0"><b class="cj-av"></b><span class="ex-sub">(book rule of thumb: about +5 nm each)</span></div>
    <div class="cj-mol"></div><div class="cj-spec"></div><div class="cj-out"></div></div>
    <div class="ex-note is-sim">Solid points are book values (Ch. 14). Values between 4 and 11 C=C are <b>estimated</b> from a smooth curve through the book values, matching the book's statement that colour appears at about 8 or more conjugated C=C. Colours on screen are approximate.</div>`;
  const sN = root.querySelector(".cj-n"), sA = root.querySelector(".cj-a"); sN.value = n;
  const chain = k => { // zigzag polyene with k C=C
    const pts = []; const N = 2 * k; for (let i = 0; i < N; i++) pts.push([20 + i * 34, i % 2 ? 22 : 52]);
    const W = Math.max(120, 40 + (N - 1) * 34);
    let s = `<svg viewBox="0 0 ${W} 74" class="cj-svg" style="max-width:${Math.min(100, W / 7.8)}%">`;
    for (let i = 0; i < N - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#cbd5e1" stroke-width="2.4"/>`;
      if (i % 2 === 0) { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ox = -dy / L * 6, oy = dx / L * 6; s += `<line x1="${x1 + ox + dx * .15}" y1="${y1 + oy + dy * .15}" x2="${x2 + ox - dx * .15}" y2="${y2 + oy - dy * .15}" stroke="#22d3ee" stroke-width="2.4"/>`; } }
    return s + "</svg>";
  };
  const draw = () => {
    localStorage.setItem("oc-conj-n", n);
    root.querySelector(".cj-nv").textContent = n; root.querySelector(".cj-av").textContent = alk;
    const base = n === 1 ? null : est(n), lam = base == null ? null : base + 5 * alk, book = BOOK[n] && alk === 0;
    root.querySelector(".cj-mol").innerHTML = chain(n);
    // spectrum 180-800
    const x = v => ((v - 180) / 620 * 100).toFixed(2) + "%";
    let sp = `<div class="cj-bar"><div class="cj-uv">UV</div><div class="cj-vis"></div>`;
    for (const [k, [v]] of Object.entries(BOOK)) sp += `<span class="cj-pt" style="left:${x(v)}" title="${v} nm (book)"></span>`;
    sp += lam ? `<span class="cj-mark" style="left:${x(lam)}"><b>${lam} nm</b></span>` : `<span class="cj-mark is-uv" style="left:${x(185)}"><b>&lt; 200 nm</b></span>`;
    sp += `</div><div class="cj-ax"><span style="left:${x(200)}">200</span><span style="left:${x(400)}">400</span><span style="left:${x(600)}">600</span><span style="left:${x(800)}">800 nm</span></div>`;
    root.querySelector(".cj-spec").innerHTML = sp;
    const band = lam && BANDS.find(b => lam >= b[0] && lam < b[1]);
    const ex = n === 1 ? "ethene-type isolated C=C (book: below 200 nm)" : book ? BOOK[n][1] + " (book value)" : BOOK[n] ? `${BOOK[n][0]} nm (book) + ${5 * alk} nm for ${alk} alkyl group${alk > 1 ? "s" : ""} (rule of thumb)` : "estimated" + (alk ? ` (+${5 * alk} nm for ${alk} alkyl group${alk > 1 ? "s" : ""})` : "");
    root.querySelector(".cj-out").innerHTML = `<div class="cj-res">
      <div><div class="ex-k" style="text-transform:none">λ<sub>max</sub></div><div class="ex-big">${lam ? lam + " nm" : "&lt; 200 nm"}</div><div class="ex-sub">${X.esc(ex)}</div></div>
      <div><div class="ex-k">Absorbs</div><div class="cj-sw" style="background:${band ? wl(lam) : "#1e293b"}"></div><div>${band ? band[2] : "ultraviolet only"}</div></div>
      <div><div class="ex-k">You see</div><div class="cj-sw" style="background:${band ? band[5] : "#f8fafc"}"></div><div><b>${band ? band[4] : "colourless"}</b></div></div></div>
      <p class="cj-why">${!band ? `All the absorption is in the UV (below 400 nm), so no visible light is removed and the compound looks <b>colourless</b>. ${n >= 2 ? "Conjugation has still lowered the HOMO–LUMO gap: compare an isolated C=C (below 200 nm)." : ""}`
        : `The HOMO–LUMO gap is now small enough to absorb visible <b>${band[2]}</b> light. White light minus ${band[2]} looks <b>${band[4]}</b> (the complementary colour). ${n >= 11 ? "This is why carrots look orange." : ""}`}
      More conjugated C=C → more π molecular orbitals → smaller HOMO–LUMO gap → lower energy, longer wavelength (E = hc/λ).</p>`;
  };
  sN.oninput = () => { n = Number(sN.value); draw(); };
  sA.oninput = () => { alk = Number(sA.value); draw(); };
  draw();
}
