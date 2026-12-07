
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Time-travel-portfolio/',
  plugins: [react(), tailwindcss()],
})
