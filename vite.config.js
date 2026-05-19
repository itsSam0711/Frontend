import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // allows network access
    port: 5173, // your dev port
    strictPort: true,
    allowedHosts: [
      'typically-educated-carolynn.ngrok-free.dev', // add your ngrok host
    ],
  },
})