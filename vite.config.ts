import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/tarefas-typescript/', // <-- A MÁGICA ACONTECE AQUI
  plugins: [react()],
})