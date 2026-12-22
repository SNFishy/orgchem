// OrgChem web: save the whole site for offline use, and tidy away outdated copies.
(function () {
  "use strict";
  const V = window.OCVault;
  const O = {
    async all(btn, out) {
      if (!("caches" in window)) { out.textContent = "This browser can't save the site for offline use."; return; }
      btn.disabled = true;
      const c = await caches.open("oc-v");
      const have = new Set((await c.keys()).map(r => r.url));
      const todo = V.files.map(f => new URL(V.url(f), location.href).href).filter(u => !have.has(u));
      let done = 0, bytes = 0, fail = 0; const total = todo.length;
      const step = () => { out.textContent = total ? `Saving… ${done} of ${total} files (${(bytes / 1e6).toFixed(0)} MB)` : "Everything is already saved for offline."; };
      step();
      let i = 0;
      const worker = async () => {
        while (i < todo.length) {
          const u = todo[i++];
          try { const r = await fetch(u); if (r.ok) { await c.put(u, r.clone()); bytes += Number(r.headers.get("content-length")) || (await r.clone().blob()).size; } else fail++; } catch (e) { fail++; }
          done++; if (done % 25 === 0) step();
        }
      };
      await Promise.all(Array.from({ length: 8 }, worker));
      out.textContent = fail ? `Saved ${done - fail} files; ${fail} didn't download. Press again to retry.` : "Done: the whole site now works offline.";
      btn.disabled = false;
    },
    async tidy() {
      if (!("caches" in window)) return;
      const c = await caches.open("oc-v");
      const want = new Set(V.files.map(f => new URL(V.url(f), location.href).href));
      want.add(new URL("v/_manifest.json", location.href).href);
      for (const r of await c.keys()) if (!want.has(r.url) && r.url.startsWith(new URL("./", location.href).href)) await c.delete(r);
    },
  };
  window.OCOffline = O;
  setTimeout(() => { try { if (Date.now() - (Number(localStorage.getItem("ocapp:tidy")) || 0) > 864e5 && V.man) { localStorage.setItem("ocapp:tidy", String(Date.now())); O.tidy(); } } catch (e) {} }, 20000);
})();
