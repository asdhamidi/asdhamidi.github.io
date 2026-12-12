import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';

// The commit being built, for the colophon. Empty outside a git checkout.
let commit = '';
try {
  commit = execSync('git rev-parse --short HEAD').toString().trim();
} catch {}

export default defineConfig({
  plugins: [react()],
  base: '/',
  // Stamped at build time; the footer shows it as the "last pipeline run".
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
    __BUILD_COMMIT__: JSON.stringify(commit),
  },
  server: {
    watch: {
      ignored: ['**/*.pdf'],
    },
  },
});
