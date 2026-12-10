// Polymers and materials gallery.  await dv.view("_Scripts/polymers")
// Each polymer: a short chain (2–4 repeat units, ends capped) in 3D beside its monomer(s). Facts from the book, Ch. 31 (Kevlar: Ch. 21).
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/m3lib"); await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data(), L = D.poly;
  const root = dv.container.createDiv({ cls: "ex po" });
  let i = 0, mi = 0;
  const kind = p => p.type.startsWith("chain") ? ["Chain-growth (addition)", "#60a5fa"] : ["Step-growth (condensation)", "#f472b6"];
  root.innerHTML = `<div class="ex-row po-filter"><button class="ex-chip is-on" data-f="all" style="--c:#22d3ee">All</button><button class="ex-chip" data-f="chain" style="--c:#60a5fa">Chain-growth</button><button class="ex-chip" data-f="step" style="--c:#f472b6">Step-growth</button></div>
    <div class="ex-side"><div class="ex-list po-list"></div><div class="ot-panel po-main"><div class="ex-two"><div><div class="ex-k">Short chain</div><div class="po-3d a"></div></div><div><div class="ex-k po-mk">Monomer</div><div class="po-3d b"></div><div class="ex-chips po-mons"></div></div></div><div class="po-txt"></div></div></div>
    <div class="ex-note">The 3D models show only a few repeat units with the chain ends capped; real chains have thousands. Uses are general background; the chemistry is from the book (Ch. 31).</div>`;
  const sa = X.stage(root.querySelector(".po-3d.a"), 300), sb = X.stage(root.querySelector(".po-3d.b"), 300);
  let filt = "all";
  const list = () => {
    const box = root.querySelector(".po-list");
    box.innerHTML = L.map((p, k) => ({ p, k })).filter(({ p }) => filt === "all" || p.type.startsWith(filt)).map(({ p, k }) => `<div class="ex-item ${k === i ? "is-on" : ""}" data-i="${k}" style="--c:${kind(p)[1]}"><span class="ex-dot"></span><span>${X.esc(p.name)}</span><small>${X.esc(p.short)}</small></div>`).join("");
    box.querySelectorAll(".ex-item").forEach(d => d.onclick = () => { i = Number(d.dataset.i); mi = 0; list(); draw(); });
  };
  const sub = s => X.esc(s).replace(/(\d+)/g, "<sub>$1</sub>");
  const draw = async () => {
    const p = L[i], [kl, kc] = kind(p);
    root.querySelector(".po-txt").innerHTML = `<div class="ex-h">${X.esc(p.name)} <span class="ex-tag">${X.esc(p.short)}</span></div>
      <div class="ex-kv"><b>Type</b><span style="color:${kc}">${X.esc(p.type)}</span><b>Monomer${p.mons.length > 1 ? "s" : ""}</b><span>${X.esc(p.monomer)}</span><b>Repeat unit</b><span class="po-rep">${X.esc(p.repeat)}</span><b>Uses</b><span>${X.esc(p.uses)}</span></div>
      <div class="ex-row" style="margin-top:10px">${X.ch(p.ch)}</div>`;
    root.querySelector(".po-mk").textContent = p.mons.length > 1 ? "Monomers" : "Monomer";
    root.querySelector(".po-mons").innerHTML = p.mons.length > 1 ? p.mons.map((m, k) => `<button class="ex-chip ${k === mi ? "is-on" : ""}" data-m="${k}" style="--c:#a78bfa">${sub(m.formula)}</button>`).join("") : "";
    root.querySelectorAll(".po-mons .ex-chip").forEach(b => b.onclick = () => { mi = Number(b.dataset.m); draw(); });
    X.wire(root.querySelector(".po-txt"));
    await sa.show(p.sdf, { style: "ball", z: 1.0 });
    if (p.mons[mi]) await sb.show(p.mons[mi].sdf, { style: "ball", z: 0.9 });
  };
  root.querySelectorAll(".po-filter .ex-chip").forEach(b => b.onclick = () => { filt = b.dataset.f; root.querySelectorAll(".po-filter .ex-chip").forEach(x => x.classList.toggle("is-on", x === b)); list(); });
  list(); await draw();
}
