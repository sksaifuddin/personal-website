import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Local stand-in for the /work rewrite in vercel.json: run the portfolio on port 3000.
  server: { proxy: { '^/work(/|$)': 'http://localhost:3000' } },
})
