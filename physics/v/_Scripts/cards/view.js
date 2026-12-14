// Card grid for hub pages.  await dv.view("_Scripts/cards", {items: [[page, icon, desc], ...]})  (icon is kept for old pages; a line icon is drawn from the page name)
if (typeof dv !== "undefined") {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  if (!window.ocIconData) { try { window.ocIconData = JSON.parse(await app.vault.adapter.read("_Scripts/icons/icons.json")); } catch (e) { window.ocIconData = { icons: {}, pages: {} }; } }
  const D = window.ocIconData, ico = p => { const n = D.icons[p] ? p : (D.pages[p] || "file-text"); return `<svg class="oc-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${D.icons[n] || ""}</svg>`; };
  const items = (input && input.items) || [];
  const root = dv.container.createDiv({ cls: "sc-grid" });
  root.innerHTML = items.map(([p, i, d]) => `<a class="sc-card" data-l="${esc(p)}"><span class="sc-i">${ico(p)}</span><span class="sc-t"><b>${esc(p)}</b><em>${esc(d)}</em></span><span class="sc-go">›</span></a>`).join("");
  root.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", e.ctrlKey || e.metaKey); });
}
