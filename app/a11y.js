/* Accessibility layer: keyboard access, names and alt text for everything the views render.
 * Many views draw clickable cards as <a> without href or as <div>s with click handlers, which
 * a keyboard or screen reader can't reach. This makes them focusable and lets Enter / Space
 * press them, gives unnamed controls and links a name, and gives images without alt text one.
 * It runs after every render (a MutationObserver), so new views are covered automatically. */
(function () {
  "use strict";
  if (window.__a11yLayer) return;
  window.__a11yLayer = true;

  var FOCUSABLE = "a[href],button,input,select,textarea,summary,[tabindex],[contenteditable=''],[contenteditable='true']";
  // things views make clickable without using a real link or button
  var PSEUDO = "a:not([href]),[data-l],[data-link],[onclick],.ld-card,.ld-r,.callout-title,.e3-tile,.e3-part,.ot-stat,.shop-row";
  var LINKISH = "a,[data-l],[data-link]";

  function text(el) { return (el && (el.textContent || "").replace(/\s+/g, " ").trim()) || ""; }
  // text a screen reader would read: skips aria-hidden parts (KaTeX draws maths that way)
  function spoken(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, out = "";
    while ((n = w.nextNode())) { var h = n.parentElement && n.parentElement.closest("[aria-hidden=true]"); if (!h || !el.contains(h)) out += n.nodeValue; }
    return out.replace(/\s+/g, " ").trim();
  }
  function hasName(el) {
    return !!(el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title") ||
      spoken(el) || el.querySelector("img[alt]:not([alt='']),math,[role=img][aria-label]"));
  }
  function nice(s) { return String(s || "").replace(/^#\/?/, "").replace(/#/g, ": ").replace(/%20/g, " ").replace(/[_-]+/g, " ").trim(); }

  function fixPseudo(el) {
    if (el.__a11y || el.matches(FOCUSABLE)) return;
    if (el.parentElement && el.parentElement.closest(FOCUSABLE)) return;
    if (el.querySelector(FOCUSABLE)) return;
    if (el.matches("a:not([href])") && !el.matches("[data-l],[data-link]")) {
      var cs = getComputedStyle(el);
      if (cs.cursor !== "pointer") return;
    }
    el.__a11y = 1;
    el.setAttribute("tabindex", "0");
    if (!el.getAttribute("role")) el.setAttribute("role", el.matches(LINKISH) ? "link" : "button");
    el.setAttribute("data-a11y-press", "");
    if (!hasName(el)) {
      var n = el.getAttribute("data-l") || el.getAttribute("data-link");
      if (n) el.setAttribute("aria-label", nice(n));
    }
  }

  function labelFor(el) {
    if (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title")) return null;
    if (el.id && document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(el.id) : el.id) + '"]')) return null;
    if (el.closest("label")) return null;
    if (el.placeholder) return el.placeholder;
    if (el.classList.contains("cd-in")) return "Exam date";
    // nearest text before it in the same row
    var p = el.previousElementSibling;
    while (p) { var t = text(p); if (t) return t.slice(0, 80); p = p.previousElementSibling; }
    var par = el.parentElement;
    for (var i = 0; i < 3 && par; i++, par = par.parentElement) {
      var lab = par.querySelector(".label,.lbl,.ex-k,.field-label,small,b,strong,span");
      if (lab && !lab.contains(el) && text(lab)) return text(lab).slice(0, 80);
    }
    if (el.name) return nice(el.name);
    if (el.tagName === "SELECT") return "Choose an option";
    return el.type === "range" ? "Slider" : el.type === "date" ? "Date" : "Input";
  }

  function altFor(img) {
    if (img.closest("a,button,[role=link],[role=button]") && text(img.closest("a,button,[role=link],[role=button]"))) return "";
    var fig = img.closest("figure");
    var cap = fig && fig.querySelector("figcaption");
    if (cap && text(cap)) return text(cap).slice(0, 120);
    if (img.title) return img.title;
    var nx = img.nextElementSibling;
    if (nx && /cap|label|name|title/i.test(nx.className || "") && text(nx)) return text(nx).slice(0, 120);
    var src = decodeURIComponent((img.getAttribute("src") || "").split("?")[0].split("/").pop() || "");
    var base = src.replace(/\.[a-z0-9]+$/i, "");
    if (base && !/^[0-9a-f]{6,}$/i.test(base)) return nice(base);
    var host = img.closest("[data-name],[data-title]");
    if (host) return host.getAttribute("data-name") || host.getAttribute("data-title");
    return "Diagram";
  }

  function find(root, sel) { var l = Array.prototype.slice.call(root.querySelectorAll(sel)); if (root.matches(sel)) l.unshift(root); return l; }
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    var i, list;
    list = find(root, PSEUDO);
    for (i = 0; i < list.length; i++) fixPseudo(list[i]);
    list = find(root, "img:not([alt])");
    for (i = 0; i < list.length; i++) list[i].setAttribute("alt", altFor(list[i]));
    list = find(root, "input:not([type=hidden]):not([type=button]):not([type=submit]),select,textarea");
    for (i = 0; i < list.length; i++) { var l = labelFor(list[i]); if (l) list[i].setAttribute("aria-label", l); }
    list = find(root, "a[href],button");
    for (i = 0; i < list.length; i++) {
      var a = list[i];
      if (hasName(a)) continue;
      var n = a.getAttribute("data-href") || a.getAttribute("data-l") || a.getAttribute("data-link") ||
        (a.tagName === "A" ? a.getAttribute("href") : "") || (a.querySelector("svg title") && text(a.querySelector("svg title")));
      if (!n) {
        var d = (a.querySelector("svg path") || { getAttribute: function () { return ""; } }).getAttribute("d") || "";
        if (/close|dismiss/i.test(a.className) || /^M\s*6 6l12 12|^M\s*18 6 6 18/.test(d)) n = "Close";
      }
      if (n) a.setAttribute("aria-label", nice(n));
    }
    list = find(root, "[role=progressbar],svg[role=img],[role=img]:not(svg):not(img)");
    for (i = 0; i < list.length; i++) {
      var g = list[i];
      if (g.getAttribute("aria-label") || g.getAttribute("aria-labelledby") || g.querySelector("title")) continue;
      if (g.getAttribute("role") === "progressbar") {
        var row = g.parentElement, lt = "";
        for (var j = 0; j < 2 && row && !lt; j++, row = row.parentElement) lt = text(row).replace(/\d[\d,.]*\s*%?/g, "").trim().slice(0, 60);
        g.setAttribute("aria-label", lt || "Progress");
      } else {
        var cap2 = g.parentElement && (g.parentElement.getAttribute("title") || text(g.parentElement));
        g.setAttribute("aria-label", (cap2 || "Picture").slice(0, 80));
      }
    }
  }
  function tabs() {
    var i, list;
    list = document.querySelectorAll("[role=tablist]");
    for (i = 0; i < list.length; i++) {
      var kids = list[i].children;
      for (var k = 0; k < kids.length; k++) {
        if (!kids[k].getAttribute("role")) kids[k].setAttribute("role", "tab");
        var sel = /\b(is-on|active|on|sel)\b/.test(kids[k].className) ? "true" : "false";
        if (kids[k].getAttribute("aria-selected") !== sel) kids[k].setAttribute("aria-selected", sel);
      }
    }
  }

  /* ---------- text contrast: nudge text that is too faint for its background ---------- */
  function rgb(c) { var m = /rgba?\(([^)]+)\)/.exec(c || ""); if (!m) return null; var v = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; }
  function lum(c) { function f(x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); } return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function over(top, under) { var a = top.a; return { r: top.r * a + under.r * (1 - a), g: top.g * a + under.g * (1 - a), b: top.b * a + under.b * (1 - a), a: 1 }; }
  // the colour behind an element, or null when it is a gradient or picture; `memo` holds the answers for one batch
  function bgOf(el, memo) {
    if (!el || el.nodeType !== 1) return WHITE;
    if (memo.has(el)) return memo.get(el);
    var cs = getComputedStyle(el), out;
    if (cs.backgroundImage && cs.backgroundImage !== "none") out = null;
    else {
      var c = rgb(cs.backgroundColor);
      if (c && c.a >= 1) out = c;
      else { out = bgOf(el.parentElement, memo); if (out && c && c.a > 0) out = over(c, out); }
    }
    memo.set(el, out);
    return out;
  }
  function mix(c, t, k) { return { r: Math.round(c.r + (t.r - c.r) * k), g: Math.round(c.g + (t.g - c.g) * k), b: Math.round(c.b + (t.b - c.b) * k), a: 1 }; }
  var BLACK = { r: 0, g: 0, b: 0, a: 1 }, WHITE = { r: 255, g: 255, b: 255, a: 1 };

  // Only text that is new since the last look is checked, a few milliseconds at a time while the page is idle.
  // Each slice reads every style first and writes the fixes afterwards, so the browser lays the page out once, not per element.
  var checked = new WeakSet(), waiting = new Set(), hidden = new Set(), fixed = new Set(), working = false;
  var SKIP = "script,style,svg,math,canvas,.katex,[aria-hidden=true]";
  function gather(root) {
    if (!root || !root.isConnected || root.nodeType !== 1 || root.closest(SKIP)) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      if (n.nodeType === 1) return n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
      return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    } }), n;
    while ((n = w.nextNode())) { var p = n.parentElement; if (p && p !== document.body && !checked.has(p)) waiting.add(p); }
    work();
  }
  function verdict(el, memo) {
    var cs = getComputedStyle(el);
    if (!el.offsetParent && cs.position !== "fixed") { hidden.add(el); return null; } // looked at again when something changes
    checked.add(el); hidden.delete(el);
    if (parseFloat(cs.opacity) < 1) { if (el.getAnimations && el.getAnimations().length) { checked.delete(el); hidden.add(el); } return null; }
    var fg = rgb(cs.color); if (!fg) return null;
    var bg = bgOf(el, memo); if (!bg) return null;
    if (fg.a < 1) fg = over(fg, bg);
    var size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
    var need = (size >= 24 || (bold && size >= 18.66)) ? 3 : 4.5;
    if (ratio(fg, bg) >= need) return null;
    var t = ratio(BLACK, bg) > ratio(WHITE, bg) ? BLACK : WHITE, best = fg;
    for (var k = 0.1; k <= 1.0001; k += 0.1) { best = mix(fg, t, k); if (ratio(best, bg) >= need) break; }
    return "rgb(" + best.r + "," + best.g + "," + best.b + ")";
  }
  var idle = window.requestIdleCallback ? function (fn) { requestIdleCallback(fn, { timeout: 700 }); } : function (fn) { setTimeout(fn, 60); };
  function work() {
    if (working || !waiting.size) return; working = true;
    idle(function () {
      working = false;
      var end = performance.now() + 7, memo = new Map(), fixes = [];
      try {
        for (var el of waiting) {
          waiting.delete(el);
          if (el.isConnected && !checked.has(el)) { var c = verdict(el, memo); if (c) fixes.push([el, c]); }
          if (performance.now() > end) break;
        }
      } catch (e) {}
      for (var i = 0; i < fixes.length; i++) { fixes[i][0].style.setProperty("color", fixes[i][1], "important"); fixes[i][0].setAttribute("data-a11y-c", "fixed"); fixed.add(fixes[i][0]); }
      work();
    });
  }
  function resetContrast() {
    fixed.forEach(function (el) { el.style.removeProperty("color"); el.removeAttribute("data-a11y-c"); });
    fixed.clear(); checked = new WeakSet(); hidden.clear(); waiting.clear();
  }

  document.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    var el = e.target;
    if (!el || !el.hasAttribute || !el.hasAttribute("data-a11y-press")) return;
    var isBtn = el.getAttribute("role") === "button";
    if (e.key === "Enter" || (isBtn && (e.key === " " || e.key === "Spacebar"))) {
      e.preventDefault();
      el.click();
    }
  }, true);

  // a visible focus ring for keyboard users only
  var st = document.createElement("style");
  st.textContent = ":focus-visible{outline:2px solid #6d5dfc !important;outline-offset:2px !important;border-radius:4px}" +
    "[data-a11y-press]{cursor:pointer}" +
    // links inside running text need more than colour to stand out
    "p a[href]:not([class]),li a[href]:not([class]),p a.internal-link,li a.internal-link,p [data-a11y-press][role=link]:not([class]),li [data-a11y-press][role=link]:not([class]){text-decoration:underline;text-underline-offset:2px}";
  (document.head || document.documentElement).appendChild(st);

  // what changed since the last look: whole new elements, and elements whose text changed
  var fresh = new Set(), retext = new Set(), timer = 0;
  function run() {
    timer = 0;
    var roots = [], el;
    for (el of fresh) if (el.isConnected) { var p = el.parentElement, inner = false; while (p && !inner) { inner = fresh.has(p); p = p.parentElement; } if (!inner) roots.push(el); }
    fresh.clear();
    if (roots.length > 150) roots = [document.body];
    for (var i = 0; i < roots.length; i++) { scan(roots[i]); gather(roots[i]); }
    tabs();
    retext.forEach(function (t) { if (t.isConnected && !checked.has(t)) gather(t); }); retext.clear();
    hidden.forEach(function (h) { hidden.delete(h); if (h.isConnected) waiting.add(h); });
    work();
  }
  function queue() { if (!timer) timer = setTimeout(run, 80); }
  // the parts of the page's look that change colours; loading and layout classes don't count
  function look() {
    var b = document.body, d = document.documentElement;
    return [d.className, d.getAttribute("data-theme"), d.getAttribute("style"), b.className.replace(/\boc-(loading-page|booted|side-\S+)/g, "").replace(/\s+/g, " ").trim(), b.getAttribute("data-theme")].join("|");
  }
  function start() {
    fresh.add(document.body); run();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i], added = m.addedNodes;
        if (m.type === "characterData") { if (m.target.parentElement) retext.add(m.target.parentElement); continue; }
        for (var j = 0; j < added.length; j++) { if (added[j].nodeType === 1) fresh.add(added[j]); else if (added[j].nodeType === 3 && m.target.nodeType === 1) retext.add(m.target); }
      }
      queue();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    // a theme switch changes every colour: undo the nudges and check again
    var was = look();
    var retheme = function (force) { var now = look(); if (now === was && force !== true) return; was = now; resetContrast(); gather(document.body); };
    var mo = new MutationObserver(retheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme"] });
    if (window.matchMedia) { var mq = matchMedia("(prefers-color-scheme: dark)"); if (mq.addEventListener) mq.addEventListener("change", function () { retheme(true); }); }
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
