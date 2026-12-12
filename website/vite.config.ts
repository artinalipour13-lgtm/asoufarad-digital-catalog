import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The API runs as a separate compose service; the browser always talks to
// /api on the same origin, which keeps cookies/session simple.
const apiTarget = process.env.API_INTERNAL_URL || 'http://api:8000'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    // Bind mounts inside the sandbox often miss native file events.
    watch: { usePolling: true, interval: 350 },
    proxy: {
      '/api': { target: apiTarget, changeOrigin: false },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
