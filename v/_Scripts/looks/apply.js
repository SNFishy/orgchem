// Applies the Look and feel settings (localStorage "oc-looks") to the whole vault. Loaded once per session by
// _Scripts/back and _Scripts/landing, and again whenever you change a setting on the Look and Feel page.
window.ocLooksApply = function () {
  let s = {}; try { s = JSON.parse(localStorage.getItem("oc-looks") || "{}") || {}; } catch (e) {}
  const b = document.body, st = b.style;
  const acc = s.acc || "#f5c542", h = acc.replace("#", ""), rgb = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).join(", ");
  if (s.acc && s.acc !== "#f5c542") {
    for (const [k, v] of [["--oc-accent", acc], ["--oc-gold", acc], ["--oc-accent-rgb", rgb], ["--oc-gold-rgb", rgb], ["--oc-accent-soft", `rgba(${rgb}, .12)`], ["--s-chip", `rgba(${rgb}, .10)`]]) st.setProperty(k, v);
  } else for (const k of ["--oc-accent", "--oc-gold", "--oc-accent-rgb", "--oc-gold-rgb", "--oc-accent-soft", "--s-chip"]) st.removeProperty(k);
  const FONTS = { inter: null, system: 'system-ui, -apple-system, "Segoe UI", sans-serif', serif: 'Georgia, "Iowan Old Style", "Times New Roman", serif', round: '"Nunito", "Varela Round", "Segoe UI", system-ui, sans-serif' };
  if (FONTS[s.font]) st.setProperty("--s-font", FONTS[s.font]); else st.removeProperty("--s-font");
  b.classList.toggle("oc-lk-size", !!s.size); if (s.size) st.setProperty("--oc-lk-size", s.size + "px"); else st.removeProperty("--oc-lk-size");
  for (const c of ["oc-lk-wide", "oc-lk-full", "oc-lk-narrow"]) b.classList.remove(c); if (s.width === "wide") b.classList.add("oc-lk-wide"); if (s.width === "normal") b.classList.add("oc-lk-narrow"); if (!s.width || s.width === "full") b.classList.add("oc-lk-full");
  b.classList.toggle("oc-lk-compact", !!s.compact);
  b.classList.toggle("oc-lk-still", !!s.still);
  b.classList.toggle("oc-lk-calm", !!s.calm);
};
window.ocLooksApply();
