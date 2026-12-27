// Mengimpor utilitas Node untuk menyalin index.html ke 404.html secara lintas OS (Windows & Linux)
import fs from 'node:fs';
import path from 'node:path';
// Mengimpor fungsi defineConfig dari Vite untuk mendefinisikan konfigurasi bundler
import { defineConfig } from 'vite';
// Mengimpor plugin resmi React agar Vite mendukung JSX dan Fast Refresh
import react from '@vitejs/plugin-react';

// Plugin kecil agar refresh di route seperti /koleksi tetap terbuka normal di GitHub Pages
function copyIndexTo404() {
  return {
    name: 'copy-index-to-404',
    closeBundle() {
      const distDir = path.resolve('dist');
      const indexFile = path.join(distDir, 'index.html');
      const fallbackFile = path.join(distDir, '404.html');
      if (fs.existsSync(indexFile)) {
        fs.copyFileSync(indexFile, fallbackFile);
      }
    },
  };
}

// Mengekspor objek konfigurasi Vite
export default defineConfig({
  // Base path sesuai nama repository GitHub Pages
  base: '/Sarrada-KaosTieDye/',
  // Mendaftarkan plugin React dan fallback 404 SPA ke dalam pipeline Vite
  plugins: [react(), copyIndexTo404()],
});
