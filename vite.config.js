import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const proxyConfig = {
  target: 'http://localhost:8080',
  changeOrigin: true,
  bypass: function(req) {
    if (req.headers.accept && req.headers.accept.includes('text/html')) {
      return req.url; // Allows Vite to handle HTML requests normally (fallback to index.html is built-in)
    }
  }
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    proxy: {
      '/auth': proxyConfig,
      '/products': proxyConfig,
      '/warehouses': proxyConfig,
      '/suppliers': proxyConfig,
      '/purchases': proxyConfig,
      '/api/v1/movements': proxyConfig,
      '/api/v1/alerts': proxyConfig,
      '/api/v1/reports': proxyConfig,
    },
  },
})
