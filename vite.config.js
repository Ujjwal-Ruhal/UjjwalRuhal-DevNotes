// What this file does: Configures Vite and its React support. Why we need it: Vite needs to transform JSX and serve the app. How it connects: npm scripts start and build this project.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Input: none. Output: Vite settings. Failure: Vite reports an invalid plugin setup.
// Vite injects a tiny inline React-refresh preamble in development. Allow inline scripts only on this local dev server; production pages use Helmet's stricter policy in server/index.js.
export default defineConfig({ plugins: [react()], server: { headers: { 'Content-Security-Policy': "default-src 'self'; base-uri 'self'; connect-src 'self' ws://localhost:5173; font-src 'self' data: https://fonts.gstatic.com; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; object-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com" }, proxy: { '/api': 'http://localhost:4000' } } })
