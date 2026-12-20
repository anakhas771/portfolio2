import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import sitemap from 'vite-plugin-sitemap';
import { robots } from 'vite-plugin-robots';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Vercel serves the portfolio from the domain root.
  base: '/',
  build: {
    sourcemap: true,
    chunkSizeWarningLimit: 1600,
  },
  plugins: [
    tailwindcss(),
    vue(),
    robots(),
    sitemap({
      hostname: 'https://anakha-portfolio.vercel.app',
      changefreq: 'weekly',
      priority: 1,
    }),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {},
  optimizeDeps: {
    exclude: ['@tailwindcss/vite'],
    force: true,
  },
});
