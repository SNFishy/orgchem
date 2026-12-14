// Styling ships with the scripts so it can never be older than the pages.
try { const ad = app.vault.adapter, cp = "_Scripts/core/app.css", st = await ad.stat(cp), key = st ? st.mtime + ":" + st.size : ""; if (st && (window.pxCssKey !== key || !document.getElementById("px-css"))) { window.pxCssKey = key; const css = await ad.read(cp); let el = document.getElementById("px-css"); if (!el) { el = document.createElement("style"); el.id = "px-css"; document.head.appendChild(el); } el.textContent = css; } } catch (e) {}
// Top-of-page trail with a Back button. Back goes to whatever page you were on before (same as Alt+← / the
// arrow in Obsidian's title bar), so after opening a tab you can always return.
//   await dv.view("_Scripts/back", {crumbs: [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
if (typeof dv !== "undefined") {
  if (!window.PX || !window.pxSide) await dv.view("_Scripts/core");
  const items = (input && input.crumbs) || [];
  const here = dv.current() ? dv.current().file.path : "";
  const wrap = dv.container.createDiv({ cls: "callout oc-trail", attr: { "data-callout": "crumbs" } });
  const p = wrap.createDiv({ cls: "callout-content" }).createEl("p");
  const back = p.createEl("a", { cls: "oc-back", text: "← Back", attr: { href: "#", title: "Back to the page you were on (Alt+←)", "aria-label": "Back" } });
  let hasBack = true;
  try { const h = app.workspace.activeLeaf && app.workspace.activeLeaf.history; if (h && Array.isArray(h.backHistory)) hasBack = h.backHistory.length > 0; } catch (e) {}
  if (!hasBack) back.addClass("is-off");
  back.onclick = e => {
    e.preventDefault();
    let ok = true; try { const h = app.workspace.activeLeaf && app.workspace.activeLeaf.history; if (h && Array.isArray(h.backHistory)) ok = h.backHistory.length > 0; } catch (err) {}
    if (ok) app.commands.executeCommandById("app:go-back");
    else app.workspace.openLinkText(items.length > 1 && items[items.length - 2][0] ? items[items.length - 2][0] : "00 Home", here, false);
  };
  items.forEach(([target, label], i) => {
    if (i) p.createSpan({ cls: "oc-sep", text: "›" });
    if (target) {
      const a = p.createEl("a", { cls: "internal-link", text: label, attr: { href: target, "data-href": target } });
      a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(target, here, e.ctrlKey || e.metaKey); };
    } else p.createSpan({ cls: "oc-here", text: label });
  });
  const sp = p.createEl("a", { cls: "px-split-btn", text: "◫", attr: { href: "#", title: "Open this page side by side", "aria-label": "Open this page side by side" } });
  sp.onclick = e => { e.preventDefault(); if (window.PX && window.PX.openBeside) window.PX.openBeside(here); };
}

// ---- small running-timer pill, so the focus timer is visible on every page
if (typeof dv !== "undefined") {
  try {
    const s = JSON.parse(localStorage.getItem("px-focus") || "{}");
    if (s.run && !/Focus Timer/.test(dv.current() ? dv.current().file.name : "")) {
      const pill = dv.container.querySelector(".callout-content p").createEl("a", { cls: "px-fo-pill", attr: { href: "#" } });
      const tick = () => { if (!pill.isConnected) return clearInterval(iv); const st = JSON.parse(localStorage.getItem("px-focus") || "{}"); if (!st.run) { pill.remove(); return clearInterval(iv); }
        const e = (st.acc || 0) + (Date.now() - st.t0); const tot = st.kind === "watch" && st.mode === "focus" ? 0 : (st.mode === "focus" ? st.len : st.brkNow || st.brk) * 60000 + (st.mode === "focus" ? (st.extra || 0) : 0); const v = Math.max(0, Math.round((tot ? tot - e : e) / 1000));
        pill.textContent = `${st.mode === "focus" ? "⏱" : "☕"} ${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`; };
      const iv = setInterval(tick, 1000); tick();
      pill.onclick = ev => { ev.preventDefault(); app.workspace.openLinkText("Focus Timer", "", false); };
    }
  } catch (e) {}
}
