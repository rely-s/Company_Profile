import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // The repository name is part of the URL on GitHub Pages.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/Company_Profile/' : '/',
  plugins: [react()],
})
