


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api-n8n': {
        target: 'https://n8n.srv1106977.hstgr.cloud',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api-n8n/, ''),
      },
    },
  },
})