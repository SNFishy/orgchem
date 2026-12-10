// Interactive periodic table.  await dv.view("_Scripts/ptable")
// Atomic weights: IUPAC Periodic Table of the Elements and Isotopes (June 2019).
// Electronegativity, covalent radius: Nuffield Data Book T4.4. First ionisation energy: Data Book T4.1.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data(), E = D.elements;
  const root = dv.container.createDiv({ cls: "ex pt" });
  const P = {
    organic: { lab: "Used in this course", src: "Elements in the book's reagents and molecules", get: e => e.note ? 1 : null, fmt: () => "" },
    en: { lab: "Electronegativity", src: "Pauling scale, Data Book T4.4", get: e => e.en, fmt: v => v.toFixed(1) },
    ie: { lab: "1st ionisation energy", src: "kJ mol⁻¹, Data Book T4.1", get: e => e.ie, fmt: v => Math.round(v) },
    rcov: { lab: "Covalent radius", src: "nm, Data Book T4.4", get: e => e.rcov, fmt: v => v.toFixed(3) },
    mols: { lab: "Molecules in this vault", src: "how many of the 1,566 3D molecules contain it", get: e => e.mols || null, fmt: v => v },
  };
  let prop = localStorage.getItem("oc-pt-p") || "organic", sel = localStorage.getItem("oc-pt-s") || "C";
  root.innerHTML = `<div class="ex-chips pt-props"></div><div class="pt-wrap"><div class="pt-grid"></div><div class="ot-panel pt-info"></div></div><div class="pt-legend"></div>
   <div class="ex-note">Atomic weights from the IUPAC Periodic Table of the Elements and Isotopes (2019): a range in [ ] means the weight varies in nature. Electronegativity, radius and ionisation energy are Nuffield Data Book values; grey means the Data Book has no value.</div>`;
  const grid = root.querySelector(".pt-grid"), info = root.querySelector(".pt-info"), leg = root.querySelector(".pt-legend");
  const chips = root.querySelector(".pt-props");
  chips.innerHTML = Object.entries(P).map(([k, p]) => `<button class="ex-chip" data-p="${k}" style="--c:#22d3ee">${p.lab}</button>`).join("");
  const ramp = t => { // dark blue -> cyan -> yellow -> red
    const st = [[30, 58, 138], [34, 211, 238], [250, 204, 21], [239, 68, 68]]; t = Math.max(0, Math.min(1, t)) * 3; const k = Math.min(2, Math.floor(t)), f = t - k;
    const c = st[k].map((a, j) => Math.round(a + (st[k + 1][j] - a) * f)); return `rgb(${c})`;
  };
  const draw = () => {
    localStorage.setItem("oc-pt-p", prop); localStorage.setItem("oc-pt-s", sel);
    chips.querySelectorAll(".ex-chip").forEach(b => b.classList.toggle("is-on", b.dataset.p === prop));
    const p = P[prop], vals = E.map(p.get).filter(v => v != null);
    const lo = Math.min(...vals), hi = Math.max(...vals);
    const sc = prop === "mols" ? v => Math.log(v) / Math.log(hi) : v => (v - lo) / (hi - lo || 1);
    grid.innerHTML = E.map(e => {
      const v = p.get(e), bg = v == null ? "" : prop === "organic" ? "#0e7490" : ramp(sc(v));
      return `<div class="pt-el ${e.sym === sel ? "is-sel" : ""} ${v == null ? "is-none" : ""}" data-s="${e.sym}" style="grid-row:${e.row};grid-column:${e.col};${bg ? `--bg:${bg}` : ""}" title="${X.esc(e.name)}">
        <span class="pt-z">${e.Z}</span><b>${e.sym}</b><span class="pt-v">${v == null || prop === "organic" ? "" : p.fmt(v)}</span></div>`;
    }).join("") + `<div class="pt-gap" style="grid-row:8;grid-column:1/19"></div><div class="pt-fl" style="grid-row:9;grid-column:1/3">La–Lu</div><div class="pt-fl" style="grid-row:10;grid-column:1/3">Ac–Lr</div>`;
    grid.querySelectorAll(".pt-el").forEach(d => d.onclick = () => { sel = d.dataset.s; draw(); });
    leg.innerHTML = prop === "organic" ? `<span class="pt-sw" style="background:#0e7490"></span> elements this course uses in reagents or molecules (click one)` :
      `<span>${p.fmt(lo)}</span><span class="pt-bar"></span><span>${p.fmt(hi)}</span><span class="ex-sub">${p.lab}: ${p.src}</span>`;
    const e = E.find(x => x.sym === sel) || E[5];
    const sub = s => s.replace(/(\d+)/g, "<sub>$1</sub>");
    info.innerHTML = `<div class="ex-row"><div class="pt-big" style="--bg:${p.get(e) == null ? "#334155" : prop === "organic" ? "#0e7490" : ramp(sc(p.get(e)))}"><span>${e.Z}</span><b>${e.sym}</b></div>
      <div><div class="ex-h" style="text-transform:capitalize">${X.esc(e.name)}</div><div class="ex-sub">Group ${e.col <= 18 && e.row <= 7 ? e.col : "f-block"} · Period ${e.row <= 7 ? e.row : e.row - 3}</div></div></div>
      <div class="ex-kv" style="margin-top:10px">
        <b>Atomic weight</b><span>${e.w ? X.esc(e.w) + (e.range ? ` <span class="ex-sub">${X.esc(e.range)}</span>` : "") : "none (all isotopes radioactive)"} <span class="ex-sub">IUPAC 2019</span></span>
        <b>Electronegativity</b><span>${e.en != null ? e.en.toFixed(1) : "–"}</span>
        <b>1st IE</b><span>${e.ie != null ? Math.round(e.ie) + " kJ mol⁻¹" : "–"}</span>
        <b>Covalent radius</b><span>${e.rcov != null ? e.rcov.toFixed(3) + " nm" : "–"}</span>
        <b>In this vault</b><span>${e.mols ? e.mols + " molecule" + (e.mols === 1 ? "" : "s") + " in 3D" : "no molecules"}</span>
      </div>
      ${e.note ? `<div class="pt-org"><div class="ex-k">In organic chemistry</div><p>${X.esc(e.note)}</p>${e.chs.length ? `<div class="ex-row">${e.chs.map(n => X.ch(n)).join("")}</div>` : ""}</div>` : `<p class="ex-sub" style="margin-top:12px">Not used in this course.</p>`}
      ${e.en != null && sel !== "C" ? (() => { const C = E.find(x => x.sym === "C"); const d = Math.abs(e.en - C.en); return `<div class="pt-bond"><div class="ex-k">C–${e.sym} bond</div><p>Δ electronegativity = |${e.en.toFixed(1)} − ${C.en.toFixed(1)}| = <b>${d.toFixed(1)}</b>: ${d < 0.5 ? "essentially nonpolar covalent" : d < 2 ? "polar covalent, " + (e.en > C.en ? "C is δ+ and " + e.sym + " is δ−" : "C is δ− and " + e.sym + " is δ+") : "ionic character"}. <span class="ex-sub">(book rule of thumb: below 0.5 nonpolar, 0.5–2 polar, above 2 ionic)</span></p></div>`; })() : ""}`;
    X.wire(info);
  };
  chips.querySelectorAll(".ex-chip").forEach(b => b.onclick = () => { prop = b.dataset.p; draw(); });
  draw();
}
