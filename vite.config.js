import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    host: '0.0.0.0',
    // Allow any hostname (Render URL or a custom domain).
    allowedHosts: true,
  },
})
