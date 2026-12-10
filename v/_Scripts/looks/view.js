// Look and feel settings.  await dv.view("_Scripts/looks")
// Saved in this device's local storage ("oc-looks") and applied to every page by _Scripts/looks/apply.js.
// Only changes how the vault's own pages look; it does not touch Obsidian's settings.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  if (!window.ocLooksApply) { try { new Function(await app.vault.adapter.read("_Scripts/looks/apply.js"))(); } catch (e) {} }
  const X = window.ocEx;
  const get = () => { try { return JSON.parse(localStorage.getItem("oc-looks") || "{}") || {}; } catch (e) { return {}; } };
  const set = (k, v) => { const s = get(); if (v === null || v === false || v === "") delete s[k]; else s[k] = v; localStorage.setItem("oc-looks", JSON.stringify(s)); window.ocLooksApply && window.ocLooksApply(); draw(); };
  const ACC = [["#f5c542", "Gold (default)"], ["#22d3ee", "Cyan"], ["#34d399", "Mint"], ["#60a5fa", "Blue"], ["#a78bfa", "Violet"], ["#f472b6", "Pink"], ["#fb923c", "Orange"], ["#f87171", "Coral"]];
  const FONT = [["inter", "Inter (default)"], ["system", "System"], ["serif", "Serif (bookish)"], ["round", "Rounded"]];
  const WID = [["", "Full width"], ["wide", "Wide"], ["normal", "Narrow"]];
  const root = dv.container.createDiv({ cls: "ex lk" });
  const draw = () => {
    const s = get();
    root.innerHTML = `<div class="lk-grid">
      <div class="ot-panel"><div class="ex-k">Accent colour</div><div class="lk-sw">${ACC.map(([c, n]) => `<button class="lk-c ${(s.acc || "#f5c542") === c ? "is-on" : ""}" data-acc="${c}" title="${n}" style="--c:${c}"></button>`).join("")}</div>
        <div class="ex-sub">Buttons, highlights, progress bars and the gold accents on every page.</div></div>
      <div class="ot-panel"><div class="ex-k">Text size</div><div class="ex-row"><input type="range" min="13" max="21" step="1" value="${s.size || 16}" class="lk-size" style="flex:1"><b>${s.size || 16} px</b>${s.size ? `<button class="ot-btn lk-reset-size">Reset</button>` : ""}</div>
        <div class="ex-sub">Reading text on notes, questions and papers.</div></div>
      <div class="ot-panel"><div class="ex-k">Font</div><div class="ex-chips">${FONT.map(([k, n]) => `<button class="ex-chip ${(s.font || "inter") === k ? "is-on" : ""}" data-font="${k}" style="--c:#22d3ee">${n}</button>`).join("")}</div></div>
      <div class="ot-panel"><div class="ex-k">Page width</div><div class="ex-chips">${WID.map(([k, n]) => `<button class="ex-chip ${(s.width || "") === k ? "is-on" : ""}" data-w="${k}" style="--c:#22d3ee">${n}</button>`).join("")}</div></div>
      <div class="ot-panel lk-tog">
        <label><input type="checkbox" data-t="compact" ${s.compact ? "checked" : ""}> <b>Compact</b> <span class="ex-sub">less padding, fit more on screen</span></label>
        <label><input type="checkbox" data-t="still" ${s.still ? "checked" : ""}> <b>Reduce motion</b> <span class="ex-sub">no animations or transitions</span></label>
        <label><input type="checkbox" data-t="calm" ${s.calm ? "checked" : ""}> <b>Calm menus</b> <span class="ex-sub">one accent colour instead of a colour per section</span></label>
      </div>
      <div class="ot-panel lk-prev"><div class="ex-k">Preview</div><div class="ot ot-panel" style="margin-top:6px"><b>Sample panel</b><p>Text at your chosen size, with a <a class="internal-link">link</a> and buttons.</p><div class="ex-row"><button class="ot-btn is-main">Main button</button><button class="ot-btn">Button</button><span class="ot-badge">Badge</span></div><div class="lk-bar"><i></i></div></div></div>
    </div>
    <div class="ex-row" style="margin-top:12px"><button class="ot-btn lk-all">Reset everything</button><span class="ex-sub">Settings are saved on this device and apply to every page straight away.</span></div>`;
    root.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => set("acc", b.dataset.acc === "#f5c542" ? null : b.dataset.acc));
    root.querySelectorAll("[data-font]").forEach(b => b.onclick = () => set("font", b.dataset.font === "inter" ? null : b.dataset.font));
    root.querySelectorAll("[data-w]").forEach(b => b.onclick = () => set("width", b.dataset.w || null));
    root.querySelectorAll("[data-t]").forEach(b => b.onchange = () => set(b.dataset.t, b.checked));
    const sz = root.querySelector(".lk-size"); sz.onchange = () => set("size", Number(sz.value) === 16 ? null : Number(sz.value)); sz.oninput = () => sz.nextElementSibling.textContent = sz.value + " px";
    const rs = root.querySelector(".lk-reset-size"); if (rs) rs.onclick = () => set("size", null);
    root.querySelector(".lk-all").onclick = () => { localStorage.removeItem("oc-looks"); window.ocLooksApply && window.ocLooksApply(); draw(); };
  };
  draw();
}
