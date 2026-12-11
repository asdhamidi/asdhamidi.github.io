import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  // Stamped at build time; the footer shows it as the "last pipeline run".
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
  server: {
    watch: {
      ignored: ['**/*.pdf'],
    },
  },
});
