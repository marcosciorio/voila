import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
// `vite build --mode demo` makes a static demo for GitHub Pages: the backend
// and Socket.IO are replaced by in-browser fakes (see src/demo/).
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'demo' ? '/voila/' : '/',
  resolve: mode === 'demo'
    ? { alias: { 'socket.io-client': fileURLToPath(new URL('./src/demo/fakeSocket.js', import.meta.url)) } }
    : {},
}))
