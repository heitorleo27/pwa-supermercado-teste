import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/pwa-supermercado-teste/',
  
  plugins: [
    react(),
    VitePWA({
      strategies: 'generateSW',
      filename: 'service-worker.js',
      manifestFilename: 'manifest.webmanifest',
      
      devOptions: {
        enabled: true,
        type: 'module',
        navigateFallback: 'index.html'
      },
      
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        globDirectory: 'dist',
        
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }
            }
          },
          {
            urlPattern: /^https:\/\/world\.openfoodfacts\.org\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 }
            }
          }
        ],
        
        navigateFallback: '/pwa-supermercado-teste/index.html',
        navigateFallbackDenylist: [/^\/api/, /^\/_/],
        
        skipWaiting: true,
        clientsClaim: true
      },
      
      manifest: {
        name: "ShelfScan - Controle de Estoque",
        short_name: "ShelfScan",
        description: "Controle simples e rápido de estoque e validade",
        
        start_url: "/pwa-supermercado-teste/",
        scope: "/pwa-supermercado-teste/",
        
        display: "standalone",
        background_color: "#121212",
        theme_color: "#121212",
        lang: "pt-BR",
        orientation: "portrait",
        
        icons: [
          {
            src: "/pwa-supermercado-teste/icons/icon-72x72.png",
            sizes: "72x72",
            type: "image/png"
          },
          {
            src: "/pwa-supermercado-teste/icons/icon-96x96.png",
            sizes: "96x96",
            type: "image/png"
          },
          {
            src: "/pwa-supermercado-teste/icons/icon-128x128.png",
            sizes: "128x128",
            type: "image/png"
          },
          {
            src: "/pwa-supermercado-teste/icons/icon-144x144.png",
            sizes: "144x144",
            type: "image/png"
          },
          {
            src: "/pwa-supermercado-teste/icons/icon-152x152.png",
            sizes: "152x152",
            type: "image/png"
          },
          {
            src: "/pwa-supermercado-teste/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any maskable"
          },
          {
            src: "/pwa-supermercado-teste/icons/icon-384x384.png",
            sizes: "384x384",
            type: "image/png"
          },
          {
            src: "/pwa-supermercado-teste/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png"
          }
        ],
        
        screenshots: [
          {
            src: "/pwa-supermercado-teste/screenshots/home.png",
            sizes: "540x720",
            type: "image/png",
            form_factor: "narrow",
            label: "Tela inicial"
          }
        ]
      },
      
      includeAssets: [
        'icons/*.png',
        'screenshots/*.png',
        'vite.svg'
      ],
      
      selfDestroying: process.env.NODE_ENV === 'development'
    })
  ],
  
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});