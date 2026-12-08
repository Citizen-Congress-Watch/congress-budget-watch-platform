// Serve the built preview locally, including the same dev-only API proxy as Cloud Run.
const http = require('node:http');
const https = require('node:https');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve(__dirname, '../build/client');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
http.createServer(async (req, res) => {
  if (req.url === '/api/graphql' && ['GET', 'POST'].includes(req.method)) {
    const proxy = https.request('https://ly-budget-gql-dev-702918025200.asia-east1.run.app/api/graphql', {
      method: req.method, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    }, (upstream) => {
      res.writeHead(upstream.statusCode, { 'Content-Type': upstream.headers['content-type'] || 'application/json', 'Cache-Control': 'no-store' });
      upstream.pipe(res);
    });
    proxy.on('error', () => { if (!res.headersSent) res.writeHead(502); res.end('Preview API unavailable'); });
    req.pipe(proxy);
    return;
  }
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let filename = path.resolve(root, '.' + pathname);
    if (!filename.startsWith(root + path.sep) && filename !== root) { res.writeHead(403); res.end(); return; }
    try { if (!(await fs.stat(filename)).isFile()) filename = path.join(root, 'index.html'); }
    catch { if (path.extname(filename)) { res.writeHead(404); res.end(); return; } filename = path.join(root, 'index.html'); }
    const body = await fs.readFile(filename);
    res.writeHead(200, { 'Content-Type': mime[path.extname(filename)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch { res.writeHead(500); res.end(); }
}).listen(4173, '127.0.0.1', () => console.log('Local preview: http://127.0.0.1:4173/preview/budget-discussions'));
