import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  define: {
    // Netlify sets CONTEXT at build time: production, deploy-preview or
    // branch-deploy. Empty for local builds.
    'import.meta.env.VITE_DEPLOY_CONTEXT': JSON.stringify(
      process.env.CONTEXT ?? '',
    ),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@shirans/shared': path.resolve(__dirname, '../shared/src/index.ts'),
      // The prerender bundle (`vite build --ssr`) never sanitizes form input,
      // and the real package pulls in jsdom; see src/prerender/dompurify-stub.ts.
      ...(isSsrBuild && {
        'isomorphic-dompurify': path.resolve(__dirname, 'src/prerender/dompurify-stub.ts'),
      }),
    },
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json', '.css', '.scss', '.md'],
  },
  assetsInclude: ['**/*.MOV', '**/*.mov'],
  server: {
    port: 5174,
    host: true,
  },
}));
