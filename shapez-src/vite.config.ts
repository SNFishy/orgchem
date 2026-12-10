import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Built into ../shapez so GitHub Pages serves it at /orgchem/shapez/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "../shapez", emptyOutDir: true, chunkSizeWarningLimit: 900 },
  test: { globals: true, setupFiles: ["src/test-setup.ts"] },
});
