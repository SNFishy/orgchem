import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

/** After a build, list every file in the service worker so the whole game works offline from the first launch. */
function precache() {
  return {
    name: "cf-precache",
    apply: "build" as const,
    closeBundle() {
      const out = fileURLToPath(new URL("../crystalforge", import.meta.url));
      const files: string[] = [];
      const walk = (d: string) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else files.push(relative(out, p).split("\\").join("/")); } };
      walk(out);
      const list = files.filter((f) => f !== "sw.js" && !f.startsWith("splash/") && !f.endsWith(".map")).sort();
      const h = createHash("sha1");
      for (const f of list) h.update(f).update(readFileSync(join(out, f)));
      const build = h.digest("hex").slice(0, 10);
      const sw = join(out, "sw.js");
      const src = readFileSync(sw, "utf8").replace('const CACHE = "cf-v3";', `const CACHE = "cf-${build}";`).replace("const PRECACHE = [];", `const PRECACHE = ${JSON.stringify(["./", ...list])};`);
      writeFileSync(sw, src);
      // the running game knows its own build (meta tag) and checks version.json now and then for a newer one
      const index = join(out, "index.html");
      writeFileSync(index, readFileSync(index, "utf8").replace("<head>", `<head>\n    <meta name="cf-build" content="${build}" />`));
      writeFileSync(join(out, "version.json"), JSON.stringify({ build, at: new Date().toISOString() }) + "\n");
    },
  };
}

// Built into ../crystalforge so GitHub Pages serves it at /orgchem/crystalforge/
export default defineConfig({
  base: "./",
  plugins: [react(), precache()],
  build: {
    outDir: "../crystalforge", emptyOutDir: true, chunkSizeWarningLimit: 1500,
    // vendor code changes rarely, so browsers keep it cached between game updates
    rollupOptions: { output: { manualChunks: (id) => (id.includes("node_modules/three") ? "three" : id.includes("node_modules/react") || id.includes("node_modules/scheduler") ? "react" : undefined) } },
  },
  test: { globals: true },
});
