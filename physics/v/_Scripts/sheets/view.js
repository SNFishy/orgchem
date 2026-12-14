// Sheets and past papers with redo ticks.  await dv.view("_Scripts/sheets", {mod: "EM", what: "sheets"|"papers", kind: "hw"})
// Ticks are stored in _Data/ticks.json as sheet:<id>:r1..r3 (value = time or your score) and paper:<id>:r1..r5
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const mods = await PX.mods();
  const list = o.mod ? mods.filter(m => m.id === o.mod) : mods;
  const T = await PX.ticks();
  if (PX.openChips) PX.openChips(dv.container);
  const root = dv.container.createDiv({ cls: "px-sheets" });
  const what = o.what || "sheets";
  const N = what === "papers" ? 5 : 3;
  const pre = what === "papers" ? "paper" : "sheet";
  let h = "";
  for (const M of list) {
    let items = what === "papers" ? (M.papers || []) : (M.sheets || []);
    if (o.kind) items = items.filter(x => x.kind === o.kind);
    if (!items.length && !o.mod) continue;
    const doneN = items.filter(x => T[`${pre}:${x.id}:r1`]).length;
    if (!o.mod) h += `<details class="px-shd" style="--px-acc:${M.color}"><summary><span>${M.emoji}</span><b>${esc(M.name)}</b><small>${doneN}/${items.length} done</small>${PX.bar(doneN, items.length, M.color)}</summary>`;
    let gi = 0;
    const groups = {}; for (const x of items) (groups[x.group || ""] = groups[x.group || ""] || []).push(x);
    for (const g in groups) {
      const gd = groups[g].filter(x => T[`${pre}:${x.id}:r1`]).length;
      const flat = !o.mod && Object.keys(groups).length === 1;
      if (!flat) h += `<details class="px-shg" ${o.mod && gi === 0 ? "open" : ""}><summary><b>${esc(g || (what === "papers" ? "Past papers" : "Sheets"))}</b><small>${gd}/${groups[g].length} done · ${groups[g].length} item${groups[g].length === 1 ? "" : "s"}</small></summary>`; gi++;
      h += `<div class="px-sh-grid" style="--px-acc:${M.color}">`;
      for (const x of groups[g]) {
        const wait = x.status === "waiting";
        const vals = Array.from({ length: N }, (_, i) => T[`${pre}:${x.id}:r${i + 1}`]);
        const scores = vals.map(v => typeof v === "string" ? v : null).filter(Boolean);
        const best = scores.map(v => { const m = v.match(/([\d.]+)\s*\/\s*([\d.]+)/); return m ? 100 * m[1] / m[2] : parseFloat(v); }).filter(v => !isNaN(v));
        h += `<div class="px-sh ${wait ? "is-wait" : ""} ${vals[0] ? "is-done" : ""}"><div class="px-sh-t"><b>${esc(x.title)}</b>${x.note ? `<em>${esc(x.note)}</em>` : ""}${wait ? `<em>⏳ Not added yet. Drop the PDF into <code>${esc(M.folder)}/Files/${what === "papers" ? "Past Papers" : "Sheets"}</code> named <code>${esc(x.expect || x.title)}</code> and it links up.</em>` : ""}</div>
          <div class="px-sh-b">${x.q ? `<a class="px-chip" data-l="${esc(x.q)}">📄 ${what === "papers" ? "Paper" : "Questions"}</a>` : `<span class="px-chip is-off">📄 ${wait ? "to come" : "no PDF"}</span>`}${x.a ? `<a class="px-chip" data-l="${esc(x.a)}">✅ Answers</a>` : `<span class="px-chip is-off">✅ ${wait ? "to come" : "no answers yet"}</span>`}${x.extra ? x.extra.map(([t, p]) => `<a class="px-chip" data-l="${esc(p)}">${esc(t)}</a>`).join("") : ""}${x.qpage ? `<a class="px-chip" data-l="${esc(x.qpage)}">❓ Practise these</a>` : ""}<a class="px-chip" data-l="${esc(x.work)}">✍️ My working</a></div>
          ${what === "papers" ? `<div class="px-sh-rr"><div class="px-sh-rl"><span>📖 Open book redos</span><div class="px-sh-r px-ob">${[1, 2, 3].map(i => { const v = T[`paper:${x.id}:ob${i}`]; return `<label class="px-redo ${v ? "is-on" : ""}" title="Open book redo ${i}"><input type="checkbox" data-k="paper:${esc(x.id)}:ob${i}" ${v ? "checked" : ""}><span>Open ${i}</span><input class="px-score" placeholder="score" data-k="paper:${esc(x.id)}:ob${i}" value="${typeof v === "string" ? esc(v) : ""}"></label>`; }).join("")}</div></div><div class="px-sh-rl"><span>⏱ Timed, closed book</span>` : ""}
          <div class="px-sh-r">${vals.map((v, i) => `<label class="px-redo ${v ? "is-on" : ""}" title="Redo ${i + 1}"><input type="checkbox" data-k="${pre}:${esc(x.id)}:r${i + 1}" ${v ? "checked" : ""}><span>${what === "papers" ? "Go" : "Redo"} ${i + 1}</span><input class="px-score" placeholder="score" data-k="${pre}:${esc(x.id)}:r${i + 1}" value="${typeof v === "string" ? esc(v) : ""}"></label>`).join("")}${best.length ? `<span class="px-best">best ${Math.round(Math.max(...best))}%</span>` : ""}</div>${what === "papers" ? "</div></div>" : ""}</div>`;
      }
      h += flat ? `</div>` : `</div></details>`;
    }
    if (!o.mod) h += `</details>`;
  }
  root.innerHTML = h || `<p class="ot-muted">Nothing here yet.</p>`;
  PX.link(root);
  root.querySelectorAll("input[type=checkbox]").forEach(c => c.onchange = async () => { const k = c.dataset.k; const sc = c.parentElement.querySelector(".px-score").value.trim(); if (c.checked) { await PX.tick(k, sc || Date.now()); const ob = /:ob\d$/.test(k); const xp = what === "papers" && !ob ? PX.XP.paper : PX.XP.sheet; await PX.log({ k: ob ? "openbook" : pre, m: k.split(":")[1].split("-")[0], s: null, xp }); PX.toastXP(xp); } else await PX.tick(k, null); c.parentElement.classList.toggle("is-on", c.checked); });
  root.querySelectorAll(".px-score").forEach(i => i.onchange = async () => { const c = i.parentElement.querySelector("input[type=checkbox]"); if (!c.checked) { c.checked = true; c.parentElement.classList.add("is-on"); const ob = /:ob\d$/.test(i.dataset.k); const xp = what === "papers" && !ob ? PX.XP.paper : PX.XP.sheet; await PX.log({ k: ob ? "openbook" : pre, m: i.dataset.k.split(":")[1].split("-")[0], s: null, xp }); PX.toastXP(xp); } await PX.tick(i.dataset.k, i.value.trim() || Date.now()); });
}
