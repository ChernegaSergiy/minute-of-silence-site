import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: ['index.html', 'privacy/index.html']
    }
  },
  plugins: [
    svelte(),
    ViteImageOptimizer({
      png: { quality: 80 },
      jpeg: { quality: 80 },
      webp: { quality: 80 }
    })
  ],
  server: {
    port: 5173,
    host: true
  }
})
