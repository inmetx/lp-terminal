/**
 * LP Terminal 本地开发服务器
 * - 静态文件服务（当前目录）
 * - /api/* 和 /rpc 请求代理到 https://lp-terminal.xyz
 * 
 * 用法: node server.js [端口号，默认3000]
 */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 3000;
const PROXY_TARGET = 'https://lp-terminal.xyz';
const STATIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
};

function proxyRequest(req, res) {
  const targetUrl = new URL(req.url, PROXY_TARGET);
  const options = {
    hostname: targetUrl.hostname,
    port: 443,
    path: targetUrl.pathname + targetUrl.search,
    method: req.method,
    headers: {
      ...req.headers,
      host: targetUrl.hostname,
      origin: PROXY_TARGET,
      referer: PROXY_TARGET + '/',
    },
  };
  // 移除可能干扰的 headers
  delete options.headers['accept-encoding'];

  const proxyReq = https.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, {
      ...proxyRes.headers,
      'access-control-allow-origin': '*',
    });
    proxyRes.pipe(res);
  });

  proxyReq.on('error', (err) => {
    console.error(`[PROXY ERROR] ${req.method} ${req.url}:`, err.message);
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Proxy error', message: err.message }));
  });

  req.pipe(proxyReq);
}

function serveStatic(req, res) {
  let filePath = path.join(STATIC_DIR, decodeURIComponent(req.url.split('?')[0]));

  // 默认 index.html
  if (filePath === STATIC_DIR || filePath.endsWith(path.sep)) {
    filePath = path.join(filePath, 'index.html');
  }

  // 安全检查：防止路径穿越
  if (!filePath.startsWith(STATIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // SPA fallback: 非文件请求返回 index.html
      filePath = path.join(STATIC_DIR, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000',
      });
      res.end(data);
    });
  });
}

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  // 代理 API 和 RPC 请求
  if (url.startsWith('/api/') || url === '/rpc' || url.startsWith('/rpc/')) {
    console.log(`[PROXY] ${req.method} ${req.url}`);
    proxyRequest(req, res);
    return;
  }

  // 静态文件
  serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════════╗');
  console.log('  ║       LP TERMINAL - Local Server         ║');
  console.log('  ╠══════════════════════════════════════════╣');
  console.log(`  ║  Local:   http://localhost:${PORT}          ║`);
  console.log(`  ║  Proxy:   ${PROXY_TARGET}       ║`);
  console.log('  ║  Static:  ' + STATIC_DIR.slice(0, 28).padEnd(28) + ' ║');
  console.log('  ╚══════════════════════════════════════════╝');
  console.log('');
  console.log('  按 Ctrl+C 停止服务器');
  console.log('');
});
