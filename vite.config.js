import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Link-preview tags need absolute URLs. Set SITE_URL (e.g. https://campusify.net) in Vercel -> Environment Variables.
// Falls back to the Vercel production URL so previews still work before the custom domain is set.
const siteUrl = (env) => {
  const raw = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
  return raw.replace(/\/$/, '');
};

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };
  return {
    plugins: [
      react(),
      { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl(env)) },
    ],
    server: { port: 3000 },
    build: {
      sourcemap: false,
      rollupOptions: {
        output: { manualChunks: { vendor: ['react', 'react-dom', 'react-router-dom'] } },
      },
    },
  };
});
