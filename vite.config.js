import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/tuzidi-mart/', // 👈 MUST match your repo name
})
