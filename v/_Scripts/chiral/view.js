// Chirality in real life.  await dv.view("_Scripts/chiral")
// Mirror-image pairs in 3D, side by side. Every R/S label was checked with RDKit's CIP labeller when the data was built.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/m3lib"); await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data(), L = D.chiral;
  const root = dv.container.createDiv({ cls: "ex cr" });
  let i = 0, style = "ball", spin = false;
  root.innerHTML = `<div class="ex-chips cr-pick">${L.map((p, k) => `<button class="ex-chip" data-i="${k}" style="--c:#f472b6">${X.esc(p.title)}</button>`).join("")}</div>
    <div class="ot-panel"><div class="cr-pair"><div class="cr-side"><div class="cr-3d a"></div><div class="cr-cap a"></div></div><div class="cr-mirror"><span>mirror</span></div><div class="cr-side"><div class="cr-3d b"></div><div class="cr-cap b"></div></div></div>
    <div class="ex-row cr-ctl"><button class="ot-btn cr-sync">⟲ Turn as mirror images</button><button class="ot-btn cr-sty">Space-filling</button><span class="ex-sub">The gold atom is the chirality centre.</span></div><div class="cr-note"></div></div>
    <div class="ex-note">Smell, taste and drug effects are general-interest facts; the ibuprofen facts are from the book (Ch. 5). R/S labels were checked automatically by the CIP rules.</div>`;
  const sa = X.stage(root.querySelector(".cr-3d.a"), 300), sb = X.stage(root.querySelector(".cr-3d.b"), 300);
  const draw = async () => {
    const p = L[i];
    root.querySelectorAll(".cr-pick .ex-chip").forEach(b => b.classList.toggle("is-on", Number(b.dataset.i) === i));
    const cap = (m, el) => { root.querySelector(el).innerHTML = `<div class="cr-lab">${X.esc(m.label)}</div><div class="cr-eff">${X.esc(m.effect)}</div>`; };
    cap(p.items[0], ".cr-cap.a"); cap(p.items[1], ".cr-cap.b");
    root.querySelector(".cr-note").innerHTML = `<p>${X.esc(p.note)}</p>${X.ch(p.ch)}`;
    X.wire(root.querySelector(".cr-note"));
    const va = await sa.show(p.items[0].sdf, { style, hl: p.items[0].hl, hlCol: "#f5c542", z: 1.1 });
    const vb = await sb.show(p.items[1].sdf, { style, hl: p.items[1].hl, hlCol: "#f5c542", z: 1.1 });
    if (spin) { if (va) va.spin("y", 1); if (vb) vb.spin("y", -1); }
  };
  root.querySelectorAll(".cr-pick .ex-chip").forEach(b => b.onclick = () => { i = Number(b.dataset.i); draw(); });
  root.querySelector(".cr-sty").onclick = e => { style = style === "ball" ? "space" : "ball"; e.target.textContent = style === "ball" ? "Space-filling" : "Ball and stick"; draw(); };
  root.querySelector(".cr-sync").onclick = e => { spin = !spin; [sa, sb].forEach((s, k) => { const v = s.viewer(); if (v) v.spin(spin ? "y" : false, k ? -1 : 1); }); e.target.textContent = spin ? "■ Stop turning" : "⟲ Turn as mirror images"; };
  await draw();
}
