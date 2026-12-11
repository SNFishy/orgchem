import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Built into ../crystalforge so GitHub Pages serves it at /orgchem/crystalforge/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "../crystalforge", emptyOutDir: true, chunkSizeWarningLimit: 1500 },
  test: { globals: true },
});
