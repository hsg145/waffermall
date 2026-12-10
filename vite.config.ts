import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const DEFAULT_SITE_URL = 'https://hsg145.github.io/waffermall';

function resolveDeploySiteUrl(): string {
  if (process.env.VITE_SITE_URL) {
    return process.env.VITE_SITE_URL.replace(/\/+$/, '');
  }
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelHost) {
    return `https://${vercelHost.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }
  return DEFAULT_SITE_URL;
}

export default defineConfig(() => {
  const base = process.env.VITE_BASE_PATH || '/';
  const siteUrl = resolveDeploySiteUrl();

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'resolve-social-meta-urls',
        transformIndexHtml(html: string) {
          if (siteUrl === DEFAULT_SITE_URL) {
            return html;
          }
          return html.split(DEFAULT_SITE_URL).join(siteUrl);
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (
              id.includes('/node_modules/react/') ||
              id.includes('\\node_modules\\react\\') ||
              id.includes('/node_modules/react-dom/') ||
              id.includes('\\node_modules\\react-dom\\') ||
              id.includes('/node_modules/react-router') ||
              id.includes('\\node_modules\\react-router')
            ) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/motion') || id.includes('node_modules\\motion')) {
              return 'motion-vendor';
            }
            if (id.includes('node_modules/lucide-react') || id.includes('node_modules\\lucide-react')) {
              return 'icons-vendor';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
