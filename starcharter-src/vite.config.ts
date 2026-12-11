import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Built into ../starcharter so GitHub Pages serves it at /orgchem/starcharter/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "../starcharter", emptyOutDir: true, chunkSizeWarningLimit: 1200,
    // vendor code changes rarely, so browsers keep it cached between game updates
    rollupOptions: { output: { manualChunks: (id) => (id.includes("node_modules/three") ? "three" : id.includes("node_modules/react") || id.includes("node_modules/scheduler") ? "react" : undefined) } },
  },
  test: { globals: true },
});
