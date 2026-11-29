import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig, type PluginOption } from 'vite';

export default defineConfig({
  plugins: [vanillaExtractPlugin() as PluginOption, react() as PluginOption],
  build: {
    sourcemap: true,
    minify: true,
    rollupOptions: {
      output: {
        format: 'esm',
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  optimizeDeps: {
    include: ['react/jsx-runtime'],
  },
  server: {
    port: 3001,
    allowedHosts: ['.trycloudflare.com'],
  },
});
