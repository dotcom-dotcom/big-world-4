import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Card artwork is stored at the repository root and must be copied into dist.
  publicDir: '../public',
});
