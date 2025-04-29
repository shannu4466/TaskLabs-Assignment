import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    lib: {
      entry: path.resolve(__dirname, 'src/contentScript.ts'),
      formats: ['iife'],
      name: 'ContentScript'
    },
    rollupOptions: {
      output: {
        entryFileNames: `contentScript.js`
      }
    }
  }
});
