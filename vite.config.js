import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  root: fileURLToPath(new URL('./site/', import.meta.url)),
  resolve: {
    alias: {
      '@components': fileURLToPath(new URL('./components/', import.meta.url)),
      '@styles': fileURLToPath(new URL('./styles/', import.meta.url)),
    },
  },
  server: {
    fs: {
      allow: [fileURLToPath(new URL('.', import.meta.url))],
    },
  },
  build: {
    outDir: fileURLToPath(new URL('./dist/', import.meta.url)),
    emptyOutDir: true,
  },
});
