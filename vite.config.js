import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  envPrefix: 'REACT_APP_', // matches the variable names set in Vercel
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: { environment: 'jsdom' },
});
