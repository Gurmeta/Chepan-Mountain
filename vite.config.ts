import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

const githubRepo = process.env.GITHUB_REPOSITORY?.split('/')[1];

export default defineConfig({
  base:
    process.env.GITHUB_ACTIONS === 'true'
      ? `/${githubRepo || 'Chepan-Mountain'}/`
      : '/',
  plugins: [react(), tailwindcss()],
  server: {
    host: 'localhost',
    port: 3000,
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
});
