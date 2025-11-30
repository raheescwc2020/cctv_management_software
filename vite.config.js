// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path'; // <-- 1. Import 'resolve'

export default defineConfig({
  plugins: [react()],
  // <-- 2. Add the resolve block below:
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'), // Set '@' to point to the 'src' directory
    },
  },
});