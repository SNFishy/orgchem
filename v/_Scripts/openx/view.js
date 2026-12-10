// Open a page here, in a new tab, or side by side (split screen).
//   await dv.view("_Scripts/openx", {items: [["06 Exam Prep/…/Mark Scheme.md", "Mark scheme", "✅"]], lead: "When you finish"})   -> an open bar
//   window.ocOpen(path, "here" | "tab" | "split")                                                            -> used by other views
//   window.ocOpenBtns(path, label, icon, cls)                                                                -> html for a button group (wire with ocOpenWire)
window.ocOpen = (p, mode) => {
  const f = app.vault.getAbstractFileByPath(p) || app.metadataCache.getFirstLinkpathDest(p.replace(/\.md$/, ""), "");
  if (!f) return;
  const leaf = mode === "split" ? app.workspace.getLeaf("split", "vertical") : mode === "tab" ? app.workspace.getLeaf("tab") : app.workspace.getLeaf(false);
  leaf.openFile(f);
};
const oxEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
window.ocOpenBtns = (p, label, icon, cls) => `<span class="ox-grp ${cls || ""}"><button class="ox-main" data-ox="${oxEsc(p)}" data-m="here" title="Open here">${icon ? `<i>${icon}</i>` : ""}${oxEsc(label)}</button><button class="ox-alt" data-ox="${oxEsc(p)}" data-m="tab" title="Open in a new tab">⧉</button><button class="ox-alt" data-ox="${oxEsc(p)}" data-m="split" title="Open side by side (split screen)">◫</button></span>`;
window.ocOpenWire = el => el.querySelectorAll("[data-ox]").forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); window.ocOpen(b.dataset.ox, b.dataset.m); });
if (typeof dv !== "undefined" && input && input.items) {
  const root = dv.container.createDiv({ cls: "ox-bar" });
  root.innerHTML = `${input.lead ? `<span class="ox-lead">${oxEsc(input.lead)}</span>` : ""}${input.items.map(([p, l, ic]) => window.ocOpenBtns(p, l, ic)).join("")}<span class="ox-key">⧉ new tab · ◫ side by side</span>`;
  window.ocOpenWire(root);
}
