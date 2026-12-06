import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Port 8080 is an origin the n8n booking workflow already allows.
export default defineConfig({
  plugins: [react()],
  server: { port: 8080, strictPort: true },
  build: { target: 'es2022' },
});
