// Drug and biomolecule spotlight.  await dv.view("_Scripts/drugs")
// Click a functional group to light it up on the 3D model. Groups are found automatically (RDKit SMARTS) when the data is built.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/m3lib"); await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data(), L = D.drugs;
  const root = dv.container.createDiv({ cls: "ex dg" });
  let i = 0, g = -1;
  root.innerHTML = `<div class="ex-side"><div class="ex-list dg-list"></div><div class="ot-panel"><div class="dg-3d"></div><div class="dg-txt"></div></div></div>
    <div class="ex-note">What each drug does is general background; the chemistry (functional groups, enantiomers, reactions) links to the chapter where it is taught.</div>`;
  const st = X.stage(root.querySelector(".dg-3d"), 340);
  const sub = s => X.esc(s).replace(/(\d+)/g, "<sub>$1</sub>");
  const list = () => {
    const box = root.querySelector(".dg-list");
    box.innerHTML = L.map((d, k) => `<div class="ex-item ${k === i ? "is-on" : ""}" data-i="${k}"><span class="ex-dot" style="--c:#34d399"></span><span>${X.esc(d.name)}</span><small>${X.esc(d.use.split(/[,(]/)[0])}</small></div>`).join("");
    box.querySelectorAll(".ex-item").forEach(d => d.onclick = () => { i = Number(d.dataset.i); g = -1; list(); draw(); });
  };
  const draw = async (keep) => {
    const d = L[i], G = d.groups[g];
    root.querySelector(".dg-txt").innerHTML = `<div class="ex-h">${X.esc(d.name)}</div><div class="ex-row"><span class="ex-tag">${sub(d.formula)}</span><span class="ex-tag">M<sub>r</sub> ${d.mr}</span>${d.cip ? `<span class="ex-tag">${d.cip.length} chirality centre${d.cip.length > 1 ? "s" : ""}</span>` : ""}${X.ch(d.ch)}</div>
      <div class="ex-kv" style="margin-top:10px"><b>Used for</b><span>${X.esc(d.use)}</span><b>How it works</b><span>${X.esc(d.how)}</span></div>
      <div class="ex-k" style="margin-top:12px">Functional groups: click to highlight</div>
      <div class="ex-chips">${d.groups.map((x, k) => `<button class="ex-chip ${k === g ? "is-on" : ""}" data-g="${k}" style="--c:${x.col}">${X.esc(x.name)}</button>`).join("")}</div>`;
    root.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const k = Number(b.dataset.g); g = g === k ? -1 : k; draw(true); });
    X.wire(root.querySelector(".dg-txt"));
    await st.show(d.sdf, { style: "ball", labels: true, hl: G ? G.atoms : [], hlCol: G ? G.col : "#f5c542", z: 1.05, zoom: !keep });
  };
  list(); await draw();
}
