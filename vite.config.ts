import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: "dist/react",
    emptyOutDir: false, // Prevents Vite from deleting old files in dist
  }
})
