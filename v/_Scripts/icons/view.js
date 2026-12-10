// Shared line icons (Lucide-style, ISC licence) and the emoji → icon swap for site pages.
//   await dv.view("_Scripts/icons")  sets window.ocIcon(name|page, size) and, once per session, watches reading views
//   and replaces decorative emoji with small line icons (medals and badges keep theirs).
if (typeof dv !== "undefined" && !window.ocIconData) {
  try { window.ocIconData = JSON.parse(await app.vault.adapter.read("_Scripts/icons/icons.json")); } catch (e) { window.ocIconData = { icons: {}, pages: {} }; }
}
if (typeof window !== "undefined") {
  window.ocIcon = (k, s = 20) => { const D = window.ocIconData || { icons: {}, pages: {} }; const n = D.icons[k] ? k : (D.pages[k] || "file-text"); return `<svg class="oc-ico" xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${D.icons[n] || ""}</svg>`; };
  if (!window.ocEmojiObs && typeof MutationObserver !== "undefined" && typeof document !== "undefined") {
    const MAP = { "📖": "book-open", "🃏": "cards", "❓": "help", "🎯": "target", "📝": "file-text", "🌟": "star", "⭐": "star", "🔍": "search", "🔎": "search", "🔮": "sparkles", "🧩": "puzzle", "🪞": "mirror",
      "📈": "activity", "🧫": "test-tube", "🔤": "type", "🧠": "zap", "⏱": "clock", "🏅": "award", "✨": "sparkles", "📅": "calendar", "🗓": "calendar", "📄": "file-text", "✅": "check", "✍": "pen", "🗂": "layers",
      "🧱": "layers", "🔬": "search", "🧪": "test-tube", "🧬": "activity", "🔁": "rotate", "🔥": "flame", "📚": "library", "🏆": "trophy", "📊": "bar-chart", "🗺": "map", "⚗": "flask", "🧊": "box", "🏷": "tag",
      "📋": "clipboard", "🧮": "calculator", "⚖": "scale", "📐": "trending", "🏠": "home", "⚡": "zap", "📌": "tag", "💡": "zap", "🧰": "list", "📆": "calendar", "⏰": "clock", "🎓": "award", "📦": "box" };
    const RE = /(?:[\u{1F300}-\u{1FAFF}]|[⏰-⏺⚖⚗✅✍✨⚡⭐])️?(?:‍[\u{1F300}-\u{1FAFF}]️?)*/gu;
    const SKIP = ".gm-m, .gm-medal, .bg, .bg-card, .ld-tr, .ld-shelf, .ld-s, .gm-season, code, pre, textarea, input, .cm-editor, svg, .callout[data-callout='site'] a:first-child";
    const swap = root => {
      if (!root || !root.closest || !root.closest(".markdown-preview-view, .markdown-reading-view")) return;
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (RE.lastIndex = 0, RE.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest(SKIP))) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
      const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
      for (const n of nodes) {
        const frag = document.createDocumentFragment(); let last = 0; const s = n.nodeValue; RE.lastIndex = 0; let m;
        while ((m = RE.exec(s))) {
          if (m.index > last) frag.append(s.slice(last, m.index));
          const name = MAP[m[0].replace(/️/g, "")];
          if (name) { const sp = document.createElement("span"); sp.className = "oc-emo"; sp.innerHTML = window.ocIcon(name, 15); frag.append(sp); }
          last = m.index + m[0].length;
        }
        frag.append(s.slice(last).replace(/^\s+/, last ? " " : ""));
        n.replaceWith(frag);
      }
    };
    window.ocEmojiSwap = swap;
    window.ocEmojiObs = new MutationObserver(ms => { for (const m of ms) for (const a of m.addedNodes) { if (a.nodeType === 1) swap(a); else if (a.nodeType === 3 && a.parentElement) swap(a.parentElement); } });
    window.ocEmojiObs.observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll(".markdown-preview-view, .markdown-reading-view").forEach(swap);
  }
}
