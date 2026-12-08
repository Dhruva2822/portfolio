import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configured for GitHub Pages deployment at https://dhruva2822.github.io/portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
