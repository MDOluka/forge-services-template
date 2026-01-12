import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/forge-services-template/',
  plugins: [react()],
})
