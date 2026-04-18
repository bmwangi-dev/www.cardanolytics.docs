import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Serve index.html for any unknown route so React Router handles it
  appType: 'spa',

  // Allow Vite to resolve markdown files in /docs as raw strings
  assetsInclude: [],
});
