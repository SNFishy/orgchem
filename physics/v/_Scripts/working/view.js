// My working: photo slots for a sheet or paper.  await dv.view("_Scripts/working", {folder: "01 Term 1/.../My Working/EM-HW1"})
// Tap ＋ to add photos (on a phone this offers the camera). Pictures are saved in the folder above.
if (typeof dv !== "undefined") {
  const o = input || {}, ad = app.vault.adapter, folder = o.folder;
  const root = dv.container.createDiv({ cls: "px-work" });
  const draw = async () => {
    if (!(await ad.exists(folder))) await ad.mkdir(folder);
    const L = (await ad.list(folder)).files.filter(f => /\.(png|jpe?g|heic|webp|gif)$/i.test(f)).sort();
    root.empty();
    const grid = root.createDiv({ cls: "px-work-grid" });
    for (const f of L) {
      const fig = grid.createDiv({ cls: "px-work-img" });
      const img = fig.createEl("img"); img.src = ad.getResourcePath(f);
      img.onclick = () => app.workspace.openLinkText(f, "", true);
      const del = fig.createEl("button", { cls: "px-work-del", text: "✕" }); let armed = false;
      del.onclick = async e => { e.stopPropagation(); if (!armed) { armed = true; del.textContent = "Remove?"; setTimeout(() => { armed = false; del.textContent = "✕"; }, 2500); return; } const bin = "_Backups/_removed-photos"; if (!(await ad.exists("_Backups"))) await ad.mkdir("_Backups"); if (!(await ad.exists(bin))) await ad.mkdir(bin); await ad.rename(f, `${bin}/${Date.now()}-${f.split("/").pop()}`); draw(); };
    }
    const add = root.createDiv({ cls: "px-work-add" });
    const inp = add.createEl("input", { attr: { type: "file", accept: "image/*", multiple: "" } });
    add.createEl("span", { text: L.length ? "＋ Add more photos" : "＋ Add photos of your working (camera or library)" });
    add.onclick = e => { if (e.target !== inp) inp.click(); };
    inp.onchange = async () => { for (const file of inp.files) { const buf = await file.arrayBuffer(); const ext = (file.name.split(".").pop() || "jpg").toLowerCase(); const name = `${folder}/${new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19)}-${Math.random().toString(36).slice(2, 6)}.${ext}`; await app.vault.createBinary(name, buf); } draw(); };
    root.addEventListener("paste", async e => { for (const it of e.clipboardData.items) if (it.type.startsWith("image/")) { const f = it.getAsFile(); await app.vault.createBinary(`${folder}/${Date.now()}.png`, await f.arrayBuffer()); } draw(); }, { once: true });
  };
  await draw();
}
