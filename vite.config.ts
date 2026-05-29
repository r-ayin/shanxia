import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function annotationApi() {
  return {
    name: 'annotation-api',
    configureServer(server) {
      const annotationDir = path.resolve(server.config.root, 'annotations');
      const latestFile = path.join(annotationDir, 'latest.json');

      server.middlewares.use('/api/annotations', (req, res, next) => {
        if (!req.url?.startsWith('/') && req.url) return next();

        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          if (!fs.existsSync(latestFile)) {
            res.end(JSON.stringify({ version: 2, annotations: [] }));
            return;
          }
          res.end(fs.readFileSync(latestFile, 'utf8'));
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const payload = JSON.parse(body || '{}');
              const output = {
                version: 2,
                savedAt: new Date().toISOString(),
                annotations: Array.isArray(payload.annotations) ? payload.annotations : [],
              };
              fs.mkdirSync(annotationDir, { recursive: true });
              fs.writeFileSync(latestFile, JSON.stringify(output, null, 2), 'utf8');
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ ok: true, file: 'annotations/latest.json' }));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), annotationApi()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
