// Server kecil untuk mencoba di komputer sendiri: npm run mulai, lalu buka http://localhost:4173
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), port = Number(process.env.PORT || process.argv[2] || 4173);
const JENIS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.mp3': 'audio/mpeg' };
http.createServer(async (req, res) => {
  let u; try { u = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  const f = path.join(akar, u.endsWith('/') ? u + 'index.html' : u);
  if (f !== akar && !f.startsWith(akar + path.sep)) { res.writeHead(403).end(); return; }
  try { const isi = await fs.readFile(f); res.writeHead(200, { 'content-type': JENIS[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }).end(isi); } catch { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Tidak ditemukan'); }
}).listen(port, '127.0.0.1', () => console.log(`Jejak Kancil: http://localhost:${port}`));
