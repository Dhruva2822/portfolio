import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base works across Render (/), GitHub Pages (/portfolio/), and local preview
export default defineConfig({
  plugins: [react()],
  base: './',
})
