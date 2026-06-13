import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Raven',
        short_name: 'Raven',
        description: 'A Simple flashcard app built with Vue 3, Vite, and Tailwind CSS.',
        theme_color: '#3b82f6',
        background_color: '#f3f4f6',
        display: 'standalone',
        icons: [
          {
            src: 'raven-app-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'raven-app-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      }
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
