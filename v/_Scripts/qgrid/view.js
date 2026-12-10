// Practice-question tick grid for one chapter.  await dv.view("_Scripts/qgrid", {chapter: 8})
// Reads the "### Problem N-M" headings of the current page. Click a number to tick it; Ctrl/Cmd-click jumps to it.
// Ticks are saved in _Data/questions.json and counted on Home.
const QG_FILE = "_Data/questions.json";
if (typeof dv !== "undefined") {
  const ch = String(input && input.chapter || ""), ad = app.vault.adapter, cur = dv.current();
  const load = async () => { try { if (await ad.exists(QG_FILE)) return JSON.parse(await ad.read(QG_FILE)); } catch (e) {} return {}; };
  const text = await app.vault.cachedRead(app.vault.getAbstractFileByPath(cur.file.path));
  const ids = [...text.matchAll(/^### Problem (\S+)/gm)].map(m => m[1]);
  const kind = {}; let sec = "";
  for (const l of text.split("\n")) { if (/^## /.test(l)) sec = /additional|end/i.test(l) ? "end" : "in"; const m = l.match(/^### Problem (\S+)/); if (m) kind[m[1]] = sec; }
  const box = dv.container.createDiv({ cls: "qg" });
  const draw = async () => {
    const d = await load(), T = d[ch] || {}, n = ids.filter(i => T[i]).length;
    box.empty();
    const top = box.createDiv({ cls: "qg-top" });
    top.createEl("b", { text: `${n}/${ids.length}` }); top.createSpan({ text: " questions done" });
    const tr = top.createDiv({ cls: "qg-track" }); tr.createEl("i").style.width = `${ids.length ? (100 * n) / ids.length : 0}%`;
    for (const [k, lab] of [["in", "In-text"], ["end", "End of chapter"]]) {
      const list = ids.filter(i => kind[i] === k); if (!list.length) continue;
      box.createDiv({ cls: "qg-lab", text: lab });
      const g = box.createDiv({ cls: "qg-grid" });
      for (const id of list) {
        const b = g.createEl("button", { cls: "qg-b" + (T[id] ? " is-on" : ""), text: id.split("-").pop() });
        b.title = `Problem ${id}${T[id] ? " · done " + new Date(T[id]).toLocaleDateString() : ""} (Ctrl-click to jump)`;
        b.onclick = async e => {
          if (e.ctrlKey || e.metaKey) return app.workspace.openLinkText(`${cur.file.name}#Problem ${id}`, cur.file.path, false);
          const d2 = await load(), t = (d2[ch] = d2[ch] || {}); if (t[id]) delete t[id]; else t[id] = Date.now();
          if (!(await ad.exists("_Data"))) await ad.mkdir("_Data");
          await ad.write(QG_FILE, JSON.stringify(d2, null, 1)); draw();
        };
      }
    }
  };
  await draw();
}
