import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  root: '.', // Yeh Vite ko batayega ki configuration isi folder me hai
  server: {
    port: 5173
  }
})