import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: false, // Prevents Vite from deleting old files in dist
    lib: {
      entry: "src-electron/preload.ts",
      formats: ["cjs"],
      fileName: () => "preload.js"
    },
    rollupOptions: {
      external: ["electron"]
    }
  }
});
