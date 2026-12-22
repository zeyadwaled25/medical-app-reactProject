import { fileURLToPath } from 'node:url';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages serves the site from /<repository name>/
  base: command === 'build' || isPreview ? '/medical-app-reactProject/' : '/',
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()],
  server: {
    // json-server writes to db.json on every booking: do not reload the page for it
    watch: { ignored: ['**/db.json'] },
  },
  resolve: {
    alias: {
      // "@/components/..." points to "src/components/..."
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}));
