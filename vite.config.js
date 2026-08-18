import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/vaxthus/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        plants: resolve(__dirname, 'plants.html'),
        care: resolve(__dirname, 'care.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
