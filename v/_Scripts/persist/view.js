// Keeps a copy of everything this vault saves in the browser storage (keys starting "oc-": flashcard state,
// focus timer, mini papers, Molecule Collection, Look and Feel, filters …) in _Data/local-state.json, so it
// travels with the vault folder and survives a vault update. Run on every page by the Back bar.
//   window.ocPersist.sync()  -> restores anything missing from storage, then saves the current state
(() => {
  if (window.ocPersist && window.ocPersist.v === 1) return;
  const P = window.ocPersist = { v: 1 }, ad = app.vault.adapter, F = "_Data/local-state.json";
  const mine = k => k && (k.startsWith("oc-") || k.startsWith("rf:"));
  let busy = null, last = "";
  P.sync = () => busy || (busy = (async () => {
    try {
      let file = {};
      try { if (await ad.exists(F)) file = JSON.parse(await ad.read(F)).keys || {}; } catch (e) {}
      // 1. restore keys this app has lost (for example after a reinstall); the copy in storage always wins otherwise
      for (const [k, v] of Object.entries(file)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v);
      // 2. save the current state (only when something changed)
      const keys = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (mine(k)) keys[k] = localStorage.getItem(k); }
      for (const [k, v] of Object.entries(file)) if (!(k in keys)) keys[k] = v;  // never drop a saved key
      const s = JSON.stringify(keys);
      if (s !== last && s !== JSON.stringify(file)) { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(F, JSON.stringify({ saved: new Date().toISOString(), keys }, null, 0)); }
      last = s;
    } catch (e) { console.warn("ocPersist", e); }
    finally { setTimeout(() => { busy = null; }, 0); }
  })());
  P.sync();
  setInterval(() => P.sync(), 60000);
})();
