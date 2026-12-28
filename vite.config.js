import { existsSync, readFile } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'local-404',
      apply: 'serve',
      configureServer({ middlewares, config }) {
        // Run after Vite resolves directory indexes and extensionless HTML links.
        return () => middlewares.use((req, res, next) => {
          if (!['GET', 'HEAD'].includes(req.method) || !req.headers.accept?.includes('text/html')) return next();
          const path = new URL(req.url, 'http://localhost').pathname;
          if (path.endsWith('.html') && existsSync(join(config.root, path))) return next();
          readFile(join(config.root, '404.html'), (error, page) => {
            if (error) return next(error);
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(page);
          });
        });
      }
    }
  ],
  assetsInclude: ['**/*.glb'],
  define: {
    'process.env.NODE_ENV': '"production"'
  },
  build: {
    outDir: 'assets/home-app',
    emptyOutDir: true,
    minify: 'esbuild',
    lib: {
      entry: 'src/home/main.jsx',
      formats: ['es'],
      cssFileName: 'home-interactive',
      fileName: () => 'home-interactive.js'
    }
  }
});
