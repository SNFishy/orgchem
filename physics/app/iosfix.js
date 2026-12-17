// Physics web: keeps the bottom tab bar on the bottom of the screen and the page scrollable on iPhone.
// iOS 26 (Safari and home-screen apps) can leave the page's layout viewport out of step with what's on screen
// after the keyboard closes or after zooming: position:fixed bars then float mid-screen and scrolling sticks.
// We (1) never let a form field zoom the page, (2) hide the bar while typing, (3) nudge the page back into
// step when the keyboard closes or the app comes back, and (4) pin the bar to the visible bottom edge
// using the visual viewport, so even if iOS gets it wrong the bar sits where you can see it.
(function () {
  "use strict";
  const vv = window.visualViewport, root = document.documentElement;
  const typing = () => { const a = document.activeElement; return !!a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) && !/^(checkbox|radio|button|submit|range|file|color)$/i.test(a.type || ""); };
  const bar = () => document.getElementById("oc-tabbar");
  // the keyboard is open when a field has focus and the visible height has shrunk (a focused field alone is not
  // enough: trainers focus their answer box without the keyboard coming up)
  let full = vv ? vv.height : window.innerHeight;
  const kbOpen = () => { if (!vv) return false; if (vv.scale <= 1.02) full = Math.max(full, vv.height); return typing() && vv.height < full - 120; };
  window.addEventListener("orientationchange", () => { full = 0; setTimeout(() => { full = vv ? vv.height : 0; }, 400); });

  // (4) the tab bar follows the visible bottom edge
  const place = () => {
    const b = bar(); if (!b || !vv) return;
    const kb = kbOpen();
    document.body.classList.toggle("ph-typing", kb);
    // gap between the layout viewport's bottom (where bottom:0 puts the bar) and the bottom you can see
    let shift = vv.offsetTop + vv.height - window.innerHeight;
    if (kb || vv.scale > 1.02 || Math.abs(shift) < 1) shift = 0;
    b.style.transform = shift ? `translateY(${Math.round(shift)}px)` : "";
  };

  // (3) after the keyboard closes, make iOS lay the page out again and restore the scroll position
  let t1 = 0, t2 = 0;
  const settle = () => {
    clearTimeout(t1); clearTimeout(t2);
    const go = () => {
      if (kbOpen()) return;
      const y = window.scrollY;
      root.style.minHeight = (window.innerHeight + 1) + "px";
      requestAnimationFrame(() => { root.style.minHeight = ""; window.scrollTo(window.scrollX, y); place(); });
      // a stale "modal open" lock must never stop the page scrolling
      if (document.body.classList.contains("oc-modal-open") && !document.querySelector(".oc-review.is-in, .oc-review")) document.body.classList.remove("oc-modal-open");
    };
    t1 = setTimeout(go, 60); t2 = setTimeout(go, 420);
  };

  document.addEventListener("focusin", place, true);
  document.addEventListener("focusout", () => { place(); settle(); }, true);
  if (vv) { vv.addEventListener("resize", () => { place(); if (!kbOpen()) settle(); }); vv.addEventListener("scroll", place); }
  window.addEventListener("scroll", place, { passive: true });
  window.addEventListener("orientationchange", settle);
  window.addEventListener("pageshow", settle);
  window.addEventListener("hashchange", () => setTimeout(settle, 30));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) settle(); });
  setTimeout(place, 500);
})();
