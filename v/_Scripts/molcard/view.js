// Collectable molecule cards.  await dv.view("_Scripts/molcard")  then
//   window.ocCard.mol(id)          -> card for a molecule in 07 Molecules (id = its sdf name)
//   window.ocCard.spec(u, page)    -> card for a Spectra Library compound (u from _Data/spectro.json)
// Facts come from _Data/molcards.json (built from the vault's own data by tools/molcard_build.py).
// Collected = in your Molecule Collection (localStorage "oc-collect"). Turning a molecule in 3D follows the
// Collection's own rules.
(() => {
  if (window.ocCard && window.ocCard.v === 1) return;
  const K = window.ocCard = { v: 1 }, ad = app.vault.adapter;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sub = f => String(f || "").replace(/(\d+)/g, m => [...m].map(d => "₀₁₂₃₄₅₆₇₈₉"[d]).join("")).replace(/([+-])$/, "<sup>$1</sup>");
  const COL = ["#22d3ee", "#a78bfa", "#f472b6", "#34d399", "#f5c542", "#fb923c", "#60a5fa"];
  let data = null;
  const load = async () => {
    if (data) return data;
    const [mc, idx] = await Promise.all(["_Data/molcards.json", "_Data/molindex.json"].map(async p => { try { return JSON.parse(await ad.read(p)); } catch (e) { return null; } }));
    const byId = {}; for (const r of idx || []) byId[r[0]] = r;
    return (data = { mc: mc || { mol: {}, spec: {} }, idx: byId });
  };
  const owned = id => { try { return !!JSON.parse(localStorage.getItem("oc-collect") || "{}")[`07 Molecules/sdf/${id}.sdf`]; } catch (e) { return false; } };
  const hue = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COL[h % COL.length]; };
  const res = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const close = () => { const o = document.querySelector(".oc-cardov"); if (o) { o.classList.add("is-out"); setTimeout(() => o.remove(), 180); } document.removeEventListener("keydown", onKey, true); };
  const onKey = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
  const openNote = (p, e) => { if (!p) return; const f = app.vault.getAbstractFileByPath(p.endsWith(".md") ? p : p + ".md") || app.metadataCache.getFirstLinkpathDest(p, ""); if (f) { close(); app.workspace.getLeaf(e && (e.ctrlKey || e.metaKey) ? "tab" : false).openFile(f); } };
  // c = {name, formula, img, facts[], chips[], groups[], id, page, kicker}
  const show = c => {
    close();
    const color = hue(c.groups[0] || c.name), have = c.id ? owned(c.id) : null;
    const ov = document.createElement("div"); ov.className = "oc-cardov";
    ov.innerHTML = `<div class="oc-mcard" style="--c:${color}">
      <button class="oc-mc-x" aria-label="Close">✕</button>
      <div class="oc-mc-top"><div class="oc-mc-k">${esc(c.kicker || "Molecule card")}</div><div class="oc-mc-n">${esc(c.name)}</div><div class="oc-mc-f">${sub(c.formula)}</div></div>
      <div class="oc-mc-art">${c.img ? `<img src="${res(c.img)}" alt="">` : `<div class="oc-mc-noimg">${sub(c.formula)}</div>`}</div>
      ${c.groups.length ? `<div class="oc-mc-g">${c.groups.map(g => `<span>${esc(g)}</span>`).join("")}</div>` : ""}
      <div class="oc-mc-fact"><div class="oc-mc-fk">💡 Did you know? <span class="oc-mc-i"></span></div><div class="oc-mc-ft"></div>${c.facts.length > 1 ? `<button class="oc-mc-next">Another fact ›</button>` : ""}</div>
      ${c.chips.length ? `<div class="oc-mc-ch">${c.chips.map(n => `<a data-c="${n}">Ch. ${n}</a>`).join("")}</div>` : ""}
      <div class="oc-mc-own ${have ? "is-on" : ""}">${have === null ? "Not in the 3D collection" : have ? "★ In your collection" : "Not collected yet · open packs in the Molecule Collection"}</div>
      <div class="oc-mc-act">${c.id ? `<button class="oc-mc-3d">🧊 Turn in 3D</button>` : ""}${c.page ? `<button class="oc-mc-open">Open full page →</button>` : ""}</div>
    </div>`;
    document.body.appendChild(ov);
    let i = 0; const F = c.facts.length ? c.facts : ["No extra facts for this one yet."];
    const put = () => { ov.querySelector(".oc-mc-ft").textContent = F[i]; ov.querySelector(".oc-mc-i").textContent = F.length > 1 ? `${i + 1}/${F.length}` : ""; const ft = ov.querySelector(".oc-mc-ft"); ft.classList.remove("is-new"); void ft.offsetWidth; ft.classList.add("is-new"); };
    put();
    ov.onclick = e => { if (e.target === ov) close(); };
    ov.querySelector(".oc-mc-x").onclick = close;
    const nx = ov.querySelector(".oc-mc-next"); if (nx) nx.onclick = () => { i = (i + 1) % F.length; put(); };
    ov.querySelectorAll(".oc-mc-ch a").forEach(a => a.onclick = e => openNote(`${String(a.dataset.c).padStart(2, "0")} Simple Notes`, e));
    const op = ov.querySelector(".oc-mc-open"); if (op) op.onclick = e => openNote(c.page, e);
    const b3 = ov.querySelector(".oc-mc-3d"); if (b3) b3.onclick = async () => {
      const art = ov.querySelector(".oc-mc-art"); art.innerHTML = ""; art.classList.add("is-3d"); b3.disabled = true; b3.textContent = "Drag to turn";
      try { if (!window.ocM3) new Function(await ad.read("_Scripts/m3lib/view.js").then(s => s.replace(/^if \(typeof dv !== "undefined"\)/m, "if (true)")))(); } catch (e) {}
      try { await window.ocM3.mini(art, `07 Molecules/sdf/${c.id}.sdf`, { style: "ball", h: 200, z: 1.1 }); } catch (e) { art.textContent = "3D viewer could not start."; }
      const own = ov.querySelector(".oc-mc-own"); if (own && owned(c.id)) { own.classList.add("is-on"); own.textContent = "★ In your collection"; }
    };
    document.addEventListener("keydown", onKey, true);
  };
  K.mol = async (id, extraFacts) => {
    const { mc, idx } = await load(); const r = idx[id] || [], m = mc.mol[id] || { f: [], g: [] };
    show({ id, name: r[1] || r[2] || id, formula: r[2] || "", img: r[3], facts: (extraFacts || []).concat(m.f), groups: (m.g || []).slice(0, 3).concat((r[5] || []).filter(x => x && !(m.g || []).includes(x)).slice(0, 1)), chips: (r[4] || []).slice(0, 6), page: r[7] });
  };
  K.spec = async (u, page) => {
    const { mc, idx } = await load(); const s = mc.spec[u.id] || { f: [] }, id = s.mol, r = id ? idx[id] || [] : [], m = id ? mc.mol[id] || { f: [], g: [] } : { f: [], g: [] };
    const hints = (u.hints || []).slice(0, 1).map(h => "Spectra clue: " + h);
    show({ id: id || null, name: u.name, formula: u.formula, img: r[3], kicker: "Spectra Library card", facts: s.f.concat(hints, m.f), groups: [u.class].concat((m.g || []).filter(g => g !== u.class)).slice(0, 3), chips: (r[4] || []).slice(0, 6), page });
  };
  K.esc = esc;
})();
