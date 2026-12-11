import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Built into ../crystalforge so GitHub Pages serves it at /orgchem/crystalforge/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "../crystalforge", emptyOutDir: true, chunkSizeWarningLimit: 1500,
    // vendor code changes rarely, so browsers keep it cached between game updates
    rollupOptions: { output: { manualChunks: (id) => (id.includes("node_modules/three") ? "three" : id.includes("node_modules/react") || id.includes("node_modules/scheduler") ? "react" : undefined) } },
  },
  test: { globals: true },
});
