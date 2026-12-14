
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // www.riscella.com serves this project from the domain root. A
  // /Riscella_Enterprises_Ltd/ base makes inner-page refreshes 404 and
  // the fallback redirect loop until the address is too long.
  base: '/',
})
