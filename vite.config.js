import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(rawId) {
          const id = rawId.replace(/\\/g, '/')
          if (id.includes('/node_modules/three/')) {
            return 'three-core'
          }
          if (id.includes('/node_modules/@react-three/')) {
            return 'react-three-vendor'
          }
          if (id.includes('/node_modules/framer-motion/')) {
            return 'motion-vendor'
          }
          if (id.includes('/node_modules/qrcode/')) {
            return 'qr-vendor'
          }
        },
      },
    },
  },
})
