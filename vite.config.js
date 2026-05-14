import { defineConfig } from 'vite'

export default defineConfig({
  // Set base to './' so that all assets are linked relatively.
  // This ensures the site works correctly on GitHub Pages or any subfolder.
  base: './',
})
