import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Cypress y MSW esperan siempre la misma URL: si el puerto está ocupado, falla.
  server: { port: 5173, strictPort: true },
})
