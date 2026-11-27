#!/usr/bin/env node
/**
 * Zero-dependency Node 24 local static HTTP server for ./out
 * Usage: node scripts/serve.mjs [--port=4173] [--host=127.0.0.1]
 */

import http from 'node:http';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUT_DIR = path.resolve(__dirname, '..', 'out');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

function parseArgs(argv) {
  let port = Number(process.env.PORT || 4173);
  let host = process.env.HOST || '127.0.0.1';
  for (const arg of argv) {
    if (arg.startsWith('--port=')) port = Number(arg.slice('--port='.length));
    else if (arg.startsWith('--host=')) host = arg.slice('--host='.length);
  }
  return { port, host };
}

async function resolveFile(urlPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const normalized = path.posix.normalize(decoded);
  const rel = normalized.replace(/^\/+/, '');
  const fullPath = path.resolve(OUT_DIR, rel);

  // Prevent directory traversal outside OUT_DIR
  if (fullPath !== OUT_DIR && !fullPath.startsWith(`${OUT_DIR}${path.sep}`)) {
    return null;
  }

  if (existsSync(fullPath)) {
    const stat = await fs.stat(fullPath);
    if (stat.isFile()) return fullPath;
    if (stat.isDirectory()) {
      const idx = path.join(fullPath, 'index.html');
      if (existsSync(idx)) return idx;
    }
  }

  const withHtml = `${fullPath}.html`;
  if (existsSync(withHtml)) return withHtml;

  return null;
}

const { port, host } = parseArgs(process.argv.slice(2));

const server = http.createServer(async (req, res) => {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const urlObj = new URL(req.url || '/', `http://${host}:${port}`);
  const filePath = await resolveFile(urlObj.pathname);

  if (!filePath) {
    const notFoundPath = path.join(OUT_DIR, '404.html');
    if (existsSync(notFoundPath)) {
      const body = await fs.readFile(notFoundPath);
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(method === 'HEAD' ? undefined : body);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const body = await fs.readFile(filePath);
  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': body.length,
    'Cache-Control': 'no-cache',
  });
  res.end(method === 'HEAD' ? undefined : body);
});

server.listen(port, host, () => {
  console.log(`Serving ./out at http://${host}:${port}`);
});
