import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/forma-barber-club/' : '/',
  build: mode === 'pages' ? { rolldownOptions: { input: ['index.html', 'animation-lab.html'] } } : undefined,
  plugins: [react()],
  appType: 'spa',
  server: { host: '127.0.0.1', port: 4189, strictPort: true },
}))
