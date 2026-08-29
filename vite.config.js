import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use a relative base to support GitHub Pages project sites without extra config.
export default defineConfig({
  base: './',
  plugins: [react()],
});
