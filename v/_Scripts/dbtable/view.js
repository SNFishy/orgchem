// Render a Data Book CSV as a searchable, sortable table.
//   await dv.view("_Scripts/dbtable", {csv: "05 Data Book/tables/T4.6.csv"})
function dbCSV(t) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(f); f = ""; } else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; } else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(x => x !== ""));
}
if (typeof dv !== "undefined") {
  const files = [].concat(input.csv || []);
  for (const path of files) {
    let rows = []; try { rows = dbCSV(await app.vault.adapter.read(path)); } catch (e) { dv.paragraph(`⚠️ Could not read ${path}`); continue; }
    const head = rows.shift() || [];
    const box = dv.container.createDiv({ cls: "dbt" });
    const bar = box.createDiv({ cls: "dbt-bar" });
    bar.createEl("b", { text: path.split("/").pop() });
    const s = bar.createEl("input", { cls: "dbt-search", attr: { type: "search", placeholder: `Filter ${rows.length} rows…` } });
    const n = bar.createSpan({ cls: "dbt-n" });
    const wrap = box.createDiv({ cls: "dbt-wrap" });
    const tb = wrap.createEl("table"); const thr = tb.createEl("thead").createEl("tr"); const body = tb.createEl("tbody");
    let sortK = -1, dir = 1;
    head.forEach((h, k) => { const th = thr.createEl("th", { text: h }); th.onclick = () => { dir = sortK === k ? -dir : 1; sortK = k; draw(); }; });
    const num = v => { const m = String(v).replace(/−/g, "-").replace(/\s/g, "").match(/^[-+±]?\d*\.?\d+(?:[eE][-+]?\d+)?/); return m ? parseFloat(m[0].replace("±", "")) : NaN; };
    const draw = () => {
      const q = s.value.trim().toLowerCase();
      let r = rows.filter(x => !q || x.join(" ").toLowerCase().includes(q));
      if (sortK >= 0) r = r.slice().sort((a, b) => { const x = num(a[sortK]), y = num(b[sortK]); return (isNaN(x) || isNaN(y) ? String(a[sortK]).localeCompare(String(b[sortK])) : x - y) * dir; });
      body.empty(); for (const x of r) { const tr = body.createEl("tr"); head.forEach((h, k) => tr.createEl("td", { text: x[k] == null ? "" : x[k] })); }
      n.setText(`${r.length}/${rows.length}`);
      thr.querySelectorAll("th").forEach((th, k) => th.toggleClass("is-sort", k === sortK));
    };
    s.oninput = draw; draw();
  }
}
