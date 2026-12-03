import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Uses relative base './' so it works seamlessly on GitHub Pages under any repository subpath
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
