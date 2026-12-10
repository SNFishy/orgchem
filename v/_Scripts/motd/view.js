// Molecule of the day (Home).  await dv.view("_Scripts/motd", {all: false})
// One molecule a day from _Data/explore.json (motd), spinning in 3D, with a short note and the chapter it belongs to.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/m3lib"); await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data(), L = D.motd;
  const root = dv.container.createDiv({ cls: "ex mo" });
  let i = ((X.day() * 7) % L.length + L.length) % L.length, today = i;
  root.innerHTML = `<div class="mo-card"><div class="mo-3d"></div><div class="mo-txt"></div></div>`;
  const st = X.stage(root.querySelector(".mo-3d"), (input && input.h) || 230);
  const txt = root.querySelector(".mo-txt");
  const sub = s => s.replace(/(\d+)/g, "<sub>$1</sub>");
  const draw = async () => {
    const m = L[i];
    txt.innerHTML = `<div class="ex-k">${i === today ? "Molecule of the day" : "Another molecule"}</div>
      <div class="mo-name">${X.esc(m.name)}</div>
      <div class="ex-row mo-meta"><span class="ex-tag">${sub(X.esc(m.formula))}</span><span class="ex-tag">M<sub>r</sub> ${m.mr}</span>${X.ch(m.ch)}</div>
      <p class="mo-blurb">${X.esc(m.blurb)}</p>
      <div class="ex-row"><button class="ot-btn mo-prev">◀</button><button class="ot-btn mo-next">Another ▶</button>${i !== today ? '<button class="ot-btn mo-today">Today\'s</button>' : ""}<a class="ex-ch mo-all" data-l="Molecule Collection">Your collection</a></div>`;
    X.wire(txt);
    txt.querySelector(".mo-next").onclick = () => { i = (i + 1) % L.length; draw(); };
    txt.querySelector(".mo-prev").onclick = () => { i = (i - 1 + L.length) % L.length; draw(); };
    const t = txt.querySelector(".mo-today"); if (t) t.onclick = () => { i = today; draw(); };
    await st.show(m.sdf, { style: "ball", z: 1.05, spin: true });
  };
  await draw();
}
