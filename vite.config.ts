import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['vite.svg'],
      manifest: {
        name: 'لندینگ پیج پت شاپ',
        short_name: 'لندینگ',
        description: 'یک لیندنیگ پیج با PWA در ری اکت',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'vite.svg',
            sizes: ,
            type: ,
          }
        ]
      },
      workbox:{
        globPatterns:[],
        runtimeCaching:[
          {
            urlPattern: ,
            handler: ,
            options: {
              cacheName: ,
              expiration:{
                maxEntries: ,
                maxAgeSeconds: 
              }
            }
          }
        ]
      }
    })
  ],
});
