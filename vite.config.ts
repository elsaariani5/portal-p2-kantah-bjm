import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          geo: ['leaflet', 'shpjs', 'jszip', '@turf/area'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
