import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174, // your frontend port
    proxy: {
      '/marefiya': 'http://localhost:3000', // redirect all /marefiya requests to backend
    },
  },
  // For production, the backend URL will be configured via environment variables
  // or direct API calls in the frontend code
});

