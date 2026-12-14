// Specification with red / yellow / green ratings.  await dv.view("_Scripts/spec", {mod: "EM", lec: 3})   (both optional)
// Ratings live in _Data/specrag.json as { "<id>": "r" | "y" | "g" }.
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const mods = (await PX.mods()).filter(m => m.lectures.some(l => l.status !== "waiting"));
  const SPEC = await PX.rj("_Data/spec.json", []);
  let R = await PX.rj("_Data/specrag.json", {});
  const root = dv.container.createDiv({ cls: "px-spec" });
  const single = o.lec != null;
  const key = "px-spec-" + (o.mod || "all");
  const st = Object.assign({ mod: o.mod || (mods[0] && mods[0].id), f: "all" }, single ? {} : JSON.parse(localStorage.getItem(key) || "{}"));
  if (o.mod) st.mod = o.mod;
  const open = new Set();
  const cnt = xs => { const c = { r: 0, y: 0, g: 0, n: 0 }; for (const x of xs) c[R[x.id] || "n"]++; return c; };
  const stack = (c, tot) => `<span class="sp-stack">${["g", "y", "r"].map(k => c[k] ? `<i class="sp-${k}" style="width:${100 * c[k] / (tot || 1)}%"></i>` : "").join("")}</span>`;
  const row = x => { const v = R[x.id] || ""; return `<div class="sp-row ${v ? "is-" + v : ""}" data-id="${esc(x.id)}"><span class="sp-t">${x.kind === "skill" ? `<small>skill</small>` : ""}${esc(x.t)}</span><span class="sp-btns">${[["r", "Red: don't know it"], ["y", "Yellow: getting there"], ["g", "Green: confident"]].map(([k, tt]) => `<button class="sp-b sp-${k} ${v === k ? "is-on" : ""}" data-v="${k}" title="${tt}" aria-label="${tt}"></button>`).join("")}</span></div>`; };
  const pass = x => st.f === "all" || (R[x.id] || "n") === st.f;
  const draw = () => {
    const M = mods.find(m => m.id === st.mod) || (o.mod ? null : mods[0]); if (!M) { root.innerHTML = `<p class="ot-muted">No topics yet. They appear here as soon as this module's material is added.</p>`; return; } if (!M) { root.innerHTML = `<p class="ot-muted">No topics yet.</p>`; return; }
    root.style.setProperty("--px-acc", M.color);
    const items = SPEC.filter(x => x.m === M.id && (!single || x.l == o.lec));
    if (single) { root.innerHTML = items.length ? `<div class="sp-list">${items.map(row).join("")}</div>` : `<p class="ot-muted">No topics for this one yet.</p>`; bind(); return; }
    const all = cnt(SPEC.filter(x => mods.some(m => m.id === x.m))), c = cnt(items), tot = items.length;
    let h = "";
    if (!o.mod) h += `<div class="sp-mods">${mods.map(m => { const xs = SPEC.filter(x => x.m === m.id), cc = cnt(xs); return `<button class="sp-mod ${m.id === M.id ? "is-on" : ""}" data-m="${m.id}" style="--c:${m.color}"><b>${m.emoji} ${esc(m.short)}</b>${stack(cc, xs.length)}<small>${cc.g}/${xs.length} green</small></button>`; }).join("")}</div>`;
    h += `<div class="sp-sum"><div class="sp-sum-t"><b>${tot ? Math.round(100 * c.g / tot) : 0}%</b><span>green · ${tot} topics${o.mod ? "" : ` in ${esc(M.short)}`}</span></div>${stack(c, tot)}<div class="sp-filt">${[["all", `All ${tot}`], ["r", `🔴 ${c.r}`], ["y", `🟡 ${c.y}`], ["g", `🟢 ${c.g}`], ["n", `⚪ ${c.n} not rated`]].map(([k, l]) => `<button class="sp-f ${st.f === k ? "is-on" : ""}" data-f="${k}">${l}</button>`).join("")}</div></div>`;
    h += `<div class="sp-lecs">${M.lectures.filter(l => l.status !== "waiting").map(l => { const xs = items.filter(x => x.l == l.n), vis = xs.filter(pass), cc = cnt(xs); if (!xs.length || (st.f !== "all" && !vis.length)) return "";
      return `<details class="sp-lec" data-n="${l.n}" ${open.has(l.n) || st.f === "r" ? "open" : ""}><summary><span class="sp-ln">${M.lp}${String(l.n).padStart(2, "0")}</span><span class="sp-lt">${esc(l.title)}</span>${stack(cc, xs.length)}<small>${cc.g}/${xs.length}</small></summary><div class="sp-list">${vis.map(row).join("")}<div class="sp-acts"><a class="px-chip" data-l="${esc(l.page)}">📖 Notes</a><a class="px-chip" data-l="${esc(l.slides || l.page)}">📑 Slides</a><a class="px-chip" data-l="${esc(l.qs)}">❓ Questions</a></div></div></details>`; }).join("") || `<p class="ot-muted sp-none">Nothing with that rating here.</p>`}</div>`;
    root.innerHTML = h; bind();
  };
  const bind = () => {
    PX.link(root);
    root.querySelectorAll(".sp-mod").forEach(b => b.onclick = () => { st.mod = b.dataset.m; open.clear(); save(); draw(); });
    root.querySelectorAll(".sp-f").forEach(b => b.onclick = () => { st.f = b.dataset.f; save(); draw(); });
    root.querySelectorAll(".sp-lec").forEach(d => d.ontoggle = () => { const n = Number(d.dataset.n); if (d.open) open.add(n); else open.delete(n); });
    root.querySelectorAll(".sp-b").forEach(b => b.onclick = async e => { e.preventDefault(); const id = b.closest(".sp-row").dataset.id, v = b.dataset.v;
      R = await PX.rj("_Data/specrag.json", {}); if (R[id] === v) delete R[id]; else R[id] = v; await PX.wj("_Data/specrag.json", R);
      if (single) { const r = b.closest(".sp-row"); r.className = "sp-row" + (R[id] ? " is-" + R[id] : ""); r.querySelectorAll(".sp-b").forEach(x => x.classList.toggle("is-on", x.dataset.v === R[id])); }
      else { const y = window.scrollY, sc = root.closest(".markdown-preview-view, .view-content"), sy = sc ? sc.scrollTop : 0; draw(); if (sc) sc.scrollTop = sy; else window.scrollTo(0, y); } });
  };
  const save = () => { if (!single) localStorage.setItem(key, JSON.stringify({ mod: st.mod, f: st.f })); };
  draw();
}
