// Keyboard shortcuts for trainer pages.  await dv.view("_Scripts/keys")
//   1–9 or A–D: pick an answer · Enter: check / reveal · → or N: next · ←: previous · Esc: Home
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  const box = dv.container.createDiv({ cls: "oc-keys" });
  box.innerHTML = `<span>Keys</span><kbd>1</kbd>–<kbd>4</kbd> answer <kbd>Enter</kbd> check <kbd>→</kbd> next <kbd>←</kbd> back <kbd>Esc</kbd> Home`;
  const page = () => dv.container.closest(".markdown-preview-view, .markdown-reading-view, .view-content") || document.body;
  const vis = el => el && el.offsetParent !== null && !el.disabled;
  const btns = sel => [...page().querySelectorAll(sel)].filter(vis);
  const byText = (re, extra) => btns(`button, a.ot-btn, .ot-btn${extra ? ", " + extra : ""}`).find(b => re.test((b.className || "") + " " + (b.textContent || "")));
  const handler = e => {
    if (!dv.container.isConnected) { document.removeEventListener("keydown", handler, true); return; }
    const leaf = dv.container.closest(".workspace-leaf"); if (leaf && !leaf.classList.contains("mod-active")) return;
    const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if (e.key === "Escape") { if (typing) { t.blur(); return; } e.preventDefault(); app.workspace.openLinkText("00 Home", "", false); return; }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    let target = null;
    const k = e.key;
    if (/^[1-9]$/.test(k) || /^[a-dA-D]$/.test(k)) {
      const i = /^[1-9]$/.test(k) ? Number(k) - 1 : "abcd".indexOf(k.toLowerCase());
      let opts = btns('[class*="-opts"] button, [class*="-opts"] [data-k], [class*="-opts"] [data-i], [class*="-opts"] label');
      if (!opts.length) opts = btns('[class*="-opts"] > *');
      target = opts[i];
    } else if (k === "Enter" || k === " ") target = byText(/(^|\s)(\w+-)?(chk|rv|show|rev|reveal)\b|check|reveal|show answer|mark scheme/i);
    else if (k === "ArrowRight" || k === "n" || k === "N") target = byText(/(^|\s)\w+-(next|n)\b|next|new (question|unknown|route)|skip|▶/i);
    else if (k === "ArrowLeft") target = byText(/(^|\s)\w+-prev\b|previous|◀|← back/i);
    if (target) { e.preventDefault(); e.stopPropagation(); target.click(); target.classList.add("oc-key-hit"); setTimeout(() => target.classList.remove("oc-key-hit"), 220); }
  };
  document.addEventListener("keydown", handler, true);
  if (dv.component && dv.component.register) dv.component.register(() => document.removeEventListener("keydown", handler, true));
}
