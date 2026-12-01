import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Redireciona chamadas do front para o backend Spring Boot
      '/produtos': 'http://localhost:8080',
      '/tags': 'http://localhost:8080',
      '/api': 'http://localhost:8080',
    },
  },
})