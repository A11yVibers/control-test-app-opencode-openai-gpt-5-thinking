import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use relative base so assets work under GitHub Pages subpaths
export default defineConfig({
  plugins: [react()],
  base: './',
})
