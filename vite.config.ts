import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/uisample/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 6767,
  },
})
