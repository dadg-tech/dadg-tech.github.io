import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function ruDevRewrite(): Plugin {
  return {
    name: 'ru-dev-rewrite',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const [path, query] = req.url.split('?');
          if (path === '/ru' || path === '/ru/') {
            req.url = `/index.html${query ? `?${query}` : ''}`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), ruDevRewrite()],
  root: 'src',
  publicDir: '../public',
  base: '/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});
