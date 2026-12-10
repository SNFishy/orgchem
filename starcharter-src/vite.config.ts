import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Built into ../starcharter so GitHub Pages serves it at /orgchem/starcharter/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "../starcharter", emptyOutDir: true, chunkSizeWarningLimit: 1200 },
  test: { globals: true },
});
