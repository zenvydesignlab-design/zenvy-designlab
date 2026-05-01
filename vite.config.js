import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false, // Ensure Vite tries other ports if 5173 is busy
  },
  preview: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
  }
})
