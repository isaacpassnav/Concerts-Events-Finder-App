import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/Concerts-Events-Finder-App/', 
  build: {
    outDir: 'docs',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        favorites: resolve(__dirname, 'favorites.html'),
        about: resolve(__dirname, 'about.html')
      }
    }
  }
})