// Bounce: the springy feel shared by the revision apps (the same motion language as the Scrim Tracker).
//   press     anything clickable squashes under your finger and springs back when you let go
//   hover     cards lift, buttons rise a touch, icon buttons tilt
//   enter     a page's cards pop in one after another; bars grow and rings fill
//   slide     the highlight in a tab bar or menu springs from the old choice to the new one
//   answer    a right answer pops, a wrong one shakes
// It works on whatever the views draw, with no markup of its own: delegated events, and the Web Animations API on
// the separate translate / scale / rotate properties, so it never fights a view's own transforms and stays off the
// main thread. Off when the device asks for reduced motion, or with Look and Feel's "still" setting.
(function () {
  "use strict";
  if (window.OCBounce || !Element.prototype.animate) return;
  const SPRING = "cubic-bezier(.34, 1.56, .64, 1)", SOFT = "cubic-bezier(.22, 1.25, .36, 1)";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const still = () => reduce.matches || document.body.classList.contains("oc-lk-still");
  const page = () => document.getElementById("oc-page");
  const frames = n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); });

  // ---------------------------------------------------------------- what counts as pressable
  const PRESS = "a[href],button,summary,[role=button],[role=link],[role=tab],[data-a11y-press],[data-l],[data-link],[onclick],.callout.is-collapsible > .callout-title";
  const NEVER = "canvas,input:not([type=button]):not([type=submit]),textarea,select,.katex,[contenteditable=true]";
  const kindOf = new WeakMap(); // el -> {k: kind, at: time measured}
  const target = e => {
    const t = e.target; if (!t || !t.closest || t.closest(NEVER)) return null;
    let el = t.closest(PRESS);
    if (!el) { // a view's own clickable card: the outermost ancestor that shows a pointer cursor
      if (getComputedStyle(t).cursor !== "pointer") return null;
      for (el = t; el.parentElement && el.parentElement !== document.body && getComputedStyle(el.parentElement).cursor === "pointer";) el = el.parentElement;
    }
    if (el.disabled || el.getAttribute("aria-disabled") === "true") return null;
    const old = kindOf.get(el); if (old && performance.now() - old.at < 4000) return old.k ? { el, ...old } : null;
    const w = el.offsetWidth || 0, h = el.offsetHeight || 0;
    const plain = getComputedStyle(el).display === "inline" || w * h > innerWidth * innerHeight * .45 || !w;
    const k = plain ? "" : w <= 60 && h <= 60 ? "icon" : w > 150 && h > 54 ? "card" : "btn";
    const r = { k, w, h, at: performance.now() }; kindOf.set(el, r);
    return k ? { el, ...r } : null;
  };

  // ---------------------------------------------------------------- hover
  let hov = null;
  const LIFT = { icon: { scale: "1.1", rotate: "-4deg" }, btn: { translate: "0 -2px" }, card: { translate: "0 -4px" } };
  const REST = { icon: { scale: "1", rotate: "0deg" }, btn: { translate: "0 0" }, card: { translate: "0 0" } };
  const unhover = () => {
    if (!hov) return; const { el, k, a } = hov; hov = null;
    const cs = getComputedStyle(el), from = {}; for (const p of Object.keys(REST[k])) from[p] = cs[p] === "none" ? REST[k][p] : cs[p];
    a.cancel(); el.animate([from, REST[k]], { duration: 350, easing: SPRING });
  };
  document.addEventListener("pointerover", e => {
    if (e.pointerType !== "mouse" || still()) return;
    if (hov && hov.el.contains(e.target)) { const n = e.target.closest(PRESS); if (!n || n === hov.el) return; }
    const t = target(e);
    if (t && hov && t.el === hov.el) return;
    unhover();
    if (t) hov = { el: t.el, k: t.k, a: t.el.animate([{}, LIFT[t.k]], { duration: t.k === "card" ? 450 : 350, easing: SPRING, fill: "forwards" }) };
  }, { passive: true });
  document.addEventListener("pointerleave", unhover);

  // ---------------------------------------------------------------- press
  let down = null;
  const depth = t => Math.max(.88, Math.min(.985, 1 - 13 / Math.max(t.w, t.h))); // about the same number of pixels at any size
  const pressIn = t => { down = { ...t, s: depth(t) }; down.a = t.el.animate([{}, { scale: String(down.s) }], { duration: 100, easing: "ease-out", fill: "forwards" }); };
  const release = fired => {
    if (!down) return; const { el, s, a, k } = down; down = null;
    const cs = getComputedStyle(el).scale, now = parseFloat(cs) || 1, d = 1 - s, end = hov && hov.el === el && k === "icon" ? 1.1 : 1;
    a.cancel();
    if (!el.isConnected) return;
    el.animate(fired
      ? [{ scale: String(now) }, { scale: String(s), offset: .14 }, { scale: String(end + d * .6), offset: .48 }, { scale: String(end - d * .16), offset: .76 }, { scale: String(end) }]
      : [{ scale: String(now) }, { scale: String(end) }], { duration: fired ? 460 : 260, easing: "ease-out" });
  };
  document.addEventListener("pointerdown", e => { if (e.button || still()) return; release(false); const t = target(e); if (t) pressIn(t); }, { passive: true, capture: true });
  document.addEventListener("pointerup", e => release(!!down && down.el.contains(e.target)), { passive: true, capture: true });
  document.addEventListener("pointercancel", () => release(false), { passive: true, capture: true });
  document.addEventListener("dragstart", () => release(false), { passive: true, capture: true });
  document.addEventListener("touchstart", () => {}, { passive: true }); // lets :active styles show on iOS

  // ---------------------------------------------------------------- entrances
  const seen = new WeakMap(); // element -> when it last popped in
  const HEAD = '.callout[data-callout="site"]';
  const isCard = cs => (cs.backgroundImage !== "none" || !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(cs.backgroundColor)) && parseFloat(cs.borderTopLeftRadius) > 5;
  const units = (root, out, level) => {
    for (const ch of root.children) {
      if (out.length >= 40) return;
      if (/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(ch.tagName) || ch.id === "oc-top" || ch.matches(HEAD) || (level === 0 && ch.querySelector(HEAD))) continue;
      const r = ch.getBoundingClientRect();
      if (!r.height || !r.width || r.top > innerHeight || r.bottom < 0) continue;
      if (!ch.firstElementChild && !ch.textContent.trim()) continue; // a tool that hasn't drawn yet pops in when it does
      const n = ch.childElementCount;
      if (level < 5 && n && r.height > 70 && ch instanceof HTMLElement && !/^(P|UL|OL|TABLE|PRE|H\d|BUTTON|A|SUMMARY)$/.test(ch.tagName) && !isCard(getComputedStyle(ch))) { units(ch, out, level + 1); continue; }
      const t = seen.get(ch); if (t && performance.now() - t < 900) continue;
      out.push(ch);
    }
  };
  const bars = el => {
    for (const b of el.querySelectorAll('[style*="width:"]')) {
      const h = b.offsetHeight; if (!h || h > 18 || !b.parentElement || b.parentElement.offsetHeight > 24 || b.childElementCount || !/%/.test(b.style.width) || parseFloat(b.style.width) <= 0) continue;
      b.animate([{ scale: "0 1", transformOrigin: "0 50%" }, { scale: "1 1", transformOrigin: "0 50%" }], { duration: 1000, easing: SOFT, delay: 180, fill: "backwards" });
    }
    for (const c of el.querySelectorAll("circle[stroke-dashoffset]")) {
      const full = parseFloat(getComputedStyle(c).strokeDasharray), off = parseFloat(getComputedStyle(c).strokeDashoffset);
      if (full && off >= 0 && off < full) c.animate([{ strokeDashoffset: full }, { strokeDashoffset: off }], { duration: 1100, easing: SOFT, delay: 180, fill: "backwards" });
    }
  };
  const enter = (roots, quick) => {
    if (still()) return;
    const list = []; for (const r of roots) if (r.isConnected) units({ children: [r] }, list, r.parentElement && r.parentElement.classList.contains("markdown-preview-sizer") ? 0 : 1);
    const now = performance.now(), fresh = list.filter(el => { for (let p = el.parentElement, i = 0; p && i < 6; p = p.parentElement, i++) { const t = seen.get(p); if (t && now - t < 900) return false; } return true; });
    fresh.forEach((el, i) => {
      seen.set(el, now);
      el.animate([{ opacity: 0, translate: quick ? "0 8px" : "0 16px", scale: quick ? ".98" : ".95" }, { opacity: 1, offset: .45 }, { opacity: 1, translate: "0 0", scale: "1" }],
        { duration: quick ? 380 : 560, easing: SPRING, delay: Math.min(i, 12) * (quick ? 18 : 32), fill: "backwards" });
    });
    if (!quick) fresh.forEach(bars);
  };

  // New content anywhere in the page: during the first seconds after opening a page everything pops in; later, only what
  // a click brought in, and only when it is really different (a card that redraws itself to tick a box stays put).
  let navAt = performance.now(), clickAt = 0, pend = null;
  const words = nodes => { let s = ""; for (const n of nodes) { s += " " + (n.textContent || ""); if (s.length > 4000) break; } return new Set(s.slice(0, 4000).toLowerCase().match(/[a-z]{3,}/g) || []); };
  const same = (a, b) => { const A = words(a), B = words(b); if (!A.size && !B.size) return true; let n = 0; for (const w of A) if (B.has(w)) n++; return n / Math.max(A.size, B.size) > .7; };
  const flush = () => {
    const p = pend; pend = null; if (!p) return;
    const added = [...p.add].filter(n => n.isConnected && ![...p.add].some(o => o !== n && o.contains(n)));
    if (!added.length) return;
    if (performance.now() - navAt < 3500) enter(added, false);
    else if (performance.now() - clickAt < 700 && added.length <= 60 && !same(p.del, added)) enter(added, true);
  };
  const watch = new MutationObserver(ms => {
    const t = performance.now(); if (still() || !document.body.classList.contains("oc-booted") || (t - navAt > 3500 && t - clickAt > 700)) return;
    for (const m of ms) {
      if (m.target.closest && m.target.closest("svg,.katex,canvas," + HEAD)) continue;
      for (const n of m.addedNodes) if (n.nodeType === 1 && !(n instanceof SVGElement) && !/^(STYLE|SCRIPT|SPAN|I|B|EM|STRONG)$/.test(n.tagName) && !n.closest("svg,.katex")) { pend = pend || { add: new Set(), del: [] }; pend.add.add(n); }
      if (pend) for (const n of m.removedNodes) if (pend.del.length < 80) pend.del.push(n);
    }
    if (pend && !pend.q) { pend.q = 1; requestAnimationFrame(flush); }
  });

  // ---------------------------------------------------------------- the sliding highlight
  const ON = ".is-on,.on,.active,.is-active,[aria-selected=true],[aria-current=page]";
  const activeIn = g => { for (const c of g.children) { if (c.matches(ON)) return c; } const s = g.querySelector(":scope > strong"); return s || null; };
  const sig = g => { let s = g.childElementCount + "|"; for (const c of g.children) { s += (c.textContent || "").trim().slice(0, 16) + "|"; if (s.length > 200) break; } return s; };
  const box = (g, el) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  const groupOf = el => { for (let g = el.parentElement, i = 0, c = el; g && i < 3; c = g, g = g.parentElement, i++) if (g.childElementCount > 1 && g.childElementCount < 40) { const a = activeIn(g); if (a && a !== c) return { g, a }; if (a) return null; } return null; };
  const slide = (g, from, el) => {
    const to = box(g, el); if (!to.w || (Math.abs(to.x - from.x) < 3 && Math.abs(to.y - from.y) < 3)) return;
    const cs = getComputedStyle(el);
    const filled = cs.backgroundImage !== "none" || !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(cs.backgroundColor);
    if (filled) {
      if (getComputedStyle(g).position === "static") g.style.position = "relative";
      g.style.isolation = "isolate";
      const pill = document.createElement("i"); pill.className = "oc-pill"; pill.setAttribute("aria-hidden", "true");
      Object.assign(pill.style, { left: to.x + "px", top: to.y + "px", width: to.w + "px", height: to.h + "px", borderRadius: cs.borderRadius, background: cs.background, boxShadow: cs.boxShadow });
      g.append(pill);
      pill.animate([{ translate: `${from.x - to.x}px ${from.y - to.y}px`, scale: `${from.w / to.w} ${from.h / to.h}`, transformOrigin: "0 0" }, { translate: "0 0", scale: "1 1", transformOrigin: "0 0" }], { duration: 520, easing: SPRING }).finished.catch(() => {}).then(() => pill.remove());
      el.animate([{ background: "transparent", boxShadow: "none" }, { background: "transparent", boxShadow: "none" }], { duration: 430 });
    }
    el.animate([{ scale: ".92" }, { scale: "1.05", offset: .55 }, { scale: "1" }], { duration: 480, easing: "ease-out" });
  };
  const follow = async (el) => {
    const hit = groupOf(el); if (!hit) return;
    const { g, a } = hit, from = box(g, a), id = sig(g), cls = g.className;
    for (let i = 0; i < 40; i++) {
      await frames(1);
      let ng = g.isConnected ? g : null;
      if (!ng) { const host = page(); ng = host && [...host.querySelectorAll(cls ? "." + CSS.escape(cls.split(/\s+/)[0]) : ".callout-content p")].find(x => sig(x) === id); if (!ng) continue; }
      const now = activeIn(ng); if (!now) continue;
      if (ng === g && now === a) continue;
      if (now.offsetWidth) slide(ng, from, now);
      return;
    }
  };

  // ---------------------------------------------------------------- answers: right pops, wrong shakes
  const RIGHT = /(^|[\s_-])(is-)?(right|correct|good|ok|yes|hit)(?=$|\s)/, WRONG = /(^|[\s_-])(is-)?(wrong|incorrect|bad|no|miss)(?=$|\s)/;
  const judge = async el => {
    const was = el.className; if (typeof was !== "string") return;
    for (const wait of [2, 8]) {
      await frames(wait); if (!el.isConnected) return; const c = el.className; if (c === was) continue;
      if (WRONG.test(c) && !WRONG.test(was)) el.animate([{ translate: "0 0" }, { translate: "-7px 0" }, { translate: "6px 0" }, { translate: "-4px 0" }, { translate: "2px 0" }, { translate: "0 0" }], { duration: 420, easing: "ease-out" });
      else if (RIGHT.test(c) && !RIGHT.test(was)) el.animate([{ scale: ".96" }, { scale: "1.06", offset: .45 }, { scale: ".99", offset: .75 }, { scale: "1" }], { duration: 520, easing: "ease-out" });
      return;
    }
  };

  document.addEventListener("click", e => {
    if (still()) return;
    clickAt = performance.now();
    const t = target(e); if (!t) return;
    if (e.detail === 0) { down = { ...t, s: depth(t), a: { cancel() {} } }; release(true); } // Enter or Space
    follow(t.el); if (t.k !== "icon") judge(t.el);
    // a fold that just opened: its contents spring in
    const co = t.el.matches(".callout-title") && t.el.parentElement;
    if (co) setTimeout(() => { if (!co.classList.contains("is-collapsed")) { const c = co.querySelector(":scope > .callout-content"); if (c) enter([...c.children].slice(0, 14), true); } }, 0);
  }, true);
  document.addEventListener("toggle", e => { if (!still() && e.target.open && performance.now() - clickAt < 700) enter([...e.target.children].filter(c => c.tagName !== "SUMMARY").slice(0, 14), true); }, true);

  // ---------------------------------------------------------------- hooks for the page router
  window.OCBounce = {
    still, enter,
    page(sizer) { navAt = performance.now(); if (document.body.classList.contains("oc-booted")) enter([...sizer.children], false); },
    booted() { navAt = performance.now(); const s = document.querySelector("#oc-page .markdown-preview-sizer"); if (s) enter([...s.children], false); },
  };
  const start = () => { const p = page(); if (p) watch.observe(p, { childList: true, subtree: true }); };
  if (page()) start(); else document.addEventListener("DOMContentLoaded", start);
})();
