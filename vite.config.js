import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// On GitHub Pages this is served from /twowings-website/, so the production
// build needs that base path. Local dev stays at root.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/twowings-website/' : '/',
  plugins: [react()],
  server: {
    host: true,
  },
}))
