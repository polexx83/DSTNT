import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@dstnt/components': path.resolve(__dirname, './src/components'),
      '@dstnt/tokens': path.resolve(__dirname, './src/tokens'),
      '@dstnt/utils': path.resolve(__dirname, './src/utils'),
      '@dstnt/types': path.resolve(__dirname, './src/types'),
      '@dstnt/hooks': path.resolve(__dirname, './src/hooks'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});

