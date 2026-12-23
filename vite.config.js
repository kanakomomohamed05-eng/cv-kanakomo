import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'gsap-vendor': ['gsap'],
          'ai-vendor': ['ai', '@ai-sdk/react', 'zod'],
          'icons-vendor': ['lucide-react'],
        },
      },
    },
  },
})
