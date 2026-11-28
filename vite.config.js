import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Create a repository named luckysuie.github.io to use the root URL.
  base: '/',
})
