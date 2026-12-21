'use strict';
/* MonLot — serveur zéro-dépendance (Node natif).
 * Rôle : servir l'app statique + proxifier /api/* vers l'API SCI-App avec la
 * clé partagée (jamais exposée au navigateur). Aucune donnée stockée ici.
 * Env : PORT, SCI_API_URL (ex. https://sci-app.onrender.com), MONLOT_API_KEY.
 * Rate limiting sur /api/monlot/auth (10 essais / min / IP).
 */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const SCI_API_URL = process.env.SCI_API_URL || '';
const MONLOT_API_KEY = process.env.MONLOT_API_KEY || '';

const rlBucket = new Map();
function rateLimit(ip, max, windowMs) {
  const now = Date.now();
  const b = rlBucket.get(ip);
  if (!b || now > b.reset) { rlBucket.set(ip, { count: 1, reset: now + windowMs }); return true; }
  b.count++;
  return b.count <= max;
}

const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };

function proxy(req, res) {
  const target = new URL(SCI_API_URL + req.url);
  const mod = target.protocol === 'https:' ? https : http;
  const headers = { ...req.headers, host: target.host, 'x-api-key': MONLOT_API_KEY };
  delete headers['content-length'];
  const preq = mod.request(target, { method: req.method, headers }, pres => {
    res.writeHead(pres.statusCode, pres.headers);
    pres.pipe(res);
  });
  preq.on('error', () => {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Service gestion indisponible' }));
  });
  req.pipe(preq);
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname.startsWith('/api/')) {
    if (u.pathname === '/api/monlot/auth' && !rateLimit(req.socket.remoteAddress || 'x', 10, 60000)) {
      res.writeHead(429, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: 'Trop de tentatives, réessayez dans une minute' }));
    }
    if (!SCI_API_URL || !MONLOT_API_KEY) {
      res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: 'MonLot non configuré (SCI_API_URL / MONLOT_API_KEY)' }));
    }
    return proxy(req, res);
  }
  const f = path.join(__dirname, u.pathname === '/' ? 'index.html' : path.normalize(u.pathname).replace(/^(\.\.[\/\\])+/, ''));
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});
server.listen(PORT, () => console.log('MonLot sur port ' + PORT));
