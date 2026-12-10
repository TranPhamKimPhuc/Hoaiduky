import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    // Mọi request /api được chuyển sang backend
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
