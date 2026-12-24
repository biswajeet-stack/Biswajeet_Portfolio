// Shows the site on this computer only. Run: node preview.mjs   (or double-click preview.cmd)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { exec } from 'node:child_process';

const root = path.dirname(fileURLToPath(import.meta.url)), url = 'http://localhost:4321/';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const open = () => exec(process.platform === 'win32' ? `start "" "${url}"` : `open "${url}"`);
http.createServer((req, res) => {
  const name = decodeURIComponent(new URL(req.url, url).pathname), file = path.join(root, name.endsWith('/') ? `${name}index.html` : name);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => { res.writeHead(err ? 404 : 200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); res.end(err ? 'Not found' : data); });
}).on('error', e => { if (e.code === 'EADDRINUSE') open(); else throw e; })
  .listen(4321, '127.0.0.1', () => { console.log(`Portfolio preview: ${url}\nClose this window to stop.`); open(); });
