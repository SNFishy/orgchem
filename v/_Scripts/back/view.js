// Top-of-page trail with a Back button. Back goes to whatever page you were on before (same as Alt+← / the
// arrow in Obsidian's title bar), so after opening a tab you can always return.
//   await dv.view("_Scripts/back", {crumbs: [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 8"]]})
if (typeof dv !== "undefined" && !window.__ocLooks) { window.__ocLooks = 1; try { new Function(await app.vault.adapter.read("_Scripts/looks/apply.js"))(); } catch (e) { console.warn(e); } }
if (typeof dv !== "undefined") { try { if (!window.ocPersist) new Function(await app.vault.adapter.read("_Scripts/persist/view.js"))(); else window.ocPersist.sync(); } catch (e) { console.warn(e); } }
// automatic sync with your other devices and the website (Obsidian only: the website has its own)
if (typeof dv !== "undefined" && !window.OCSync && !window.ocCloud) { try { new Function(await app.vault.adapter.read("_Scripts/cloud/engine.js"))(); } catch (e) { console.warn(e); } }
if (typeof dv !== "undefined") {
  const items = (input && input.crumbs) || [];
  const here = dv.current() ? dv.current().file.path : "";
  const wrap = dv.container.createDiv({ cls: "callout oc-trail", attr: { "data-callout": "crumbs" } });
  const p = wrap.createDiv({ cls: "callout-content" }).createEl("p");
  const back = p.createEl("a", { cls: "oc-back", text: "← Back", attr: { href: "#", title: "Back to the page you were on (Alt+←)", "aria-label": "Back" } });
  let hasBack = true;
  try { const h = app.workspace.activeLeaf && app.workspace.activeLeaf.history; if (h && Array.isArray(h.backHistory)) hasBack = h.backHistory.length > 0; } catch (e) {}
  if (!hasBack) back.addClass("is-off");
  if (window.ocCloud && !window.OCSync) { const off = window.ocCloud.chip(p); if (dv.component && off) dv.component.register(off); }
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
}
