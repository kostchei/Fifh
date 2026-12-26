const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

// Default dev admin token if not provided via environment
if (!process.env.ADMIN_TOKEN) {
  process.env.ADMIN_TOKEN = 'dev-admin-token';
}

const handlers = require('./api/src/handlers');

const APP_DIR = path.join(__dirname, 'app');
const PORT = Number(process.env.PORT || 4280);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 8 * 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function routeApi(req, urlObj) {
  const pathname = urlObj.pathname;
  const method = req.method.toUpperCase();

  let parsedBody = {};
  if (method === 'POST' || method === 'PUT') {
    const raw = await readBody(req);
    if (raw) {
      try {
        parsedBody = JSON.parse(raw);
      } catch {
        return {
          status: 400,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify({ error: 'Invalid JSON body.' }),
        };
      }
    }
  }

  const adaptedReq = {
    method,
    headers: req.headers,
    query: urlObj.searchParams,
    body: parsedBody,
  };

  if (pathname === '/api/auth/me' && method === 'GET') {
    return handlers.handleAuthMe(adaptedReq);
  }
  if (pathname === '/api/posts' && method === 'GET') {
    return handlers.handleListPosts(adaptedReq);
  }
  if (pathname === '/api/posts' && method === 'POST') {
    return handlers.handleCreatePost(adaptedReq);
  }

  let m;
  if ((m = pathname.match(/^\/api\/posts\/([^/]+)\/comments\/([^/]+)$/)) && method === 'DELETE') {
    return handlers.handleDeleteComment(adaptedReq, decodeURIComponent(m[1]), decodeURIComponent(m[2]));
  }
  if ((m = pathname.match(/^\/api\/posts\/([^/]+)\/comments$/)) && method === 'POST') {
    return handlers.handleCreateComment(adaptedReq, decodeURIComponent(m[1]));
  }
  if ((m = pathname.match(/^\/api\/posts\/([^/]+)$/))) {
    const id = decodeURIComponent(m[1]);
    if (method === 'GET') return handlers.handleGetPost(adaptedReq, id);
    if (method === 'PUT') return handlers.handleUpdatePost(adaptedReq, id);
    if (method === 'DELETE') return handlers.handleDeletePost(adaptedReq, id);
  }
  if (pathname === '/api/images' && method === 'POST') {
    return handlers.handleUploadImage(adaptedReq);
  }
  if ((m = pathname.match(/^\/api\/images\/([^/]+)$/)) && method === 'GET') {
    return handlers.handleGetImage(adaptedReq, decodeURIComponent(m[1]));
  }
  if (pathname === '/api/tokens' && method === 'GET') {
    return handlers.handleListTokens(adaptedReq);
  }
  if (pathname === '/api/tokens' && method === 'POST') {
    return handlers.handleCreateToken(adaptedReq);
  }
  if ((m = pathname.match(/^\/api\/tokens\/([^/]+)$/)) && method === 'DELETE') {
    return handlers.handleDeleteToken(adaptedReq, decodeURIComponent(m[1]));
  }

  return {
    status: 404,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ error: 'Not found' }),
  };
}

function serveStatic(res, pathname) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.normalize(path.join(APP_DIR, safePath));
  if (!filePath.startsWith(APP_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const target = fs.existsSync(filePath) && fs.statSync(filePath).isFile()
    ? filePath
    : path.join(APP_DIR, 'index.html');

  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://localhost:${PORT}`);
    if (urlObj.pathname.startsWith('/api/')) {
      const result = await routeApi(req, urlObj);
      res.writeHead(result.status || 200, result.headers || {});
      res.end(result.body);
      return;
    }
    serveStatic(res, urlObj.pathname);
  } catch (err) {
    console.error(err);
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Internal server error.' }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\nFiFh discussion board running at http://127.0.0.1:${PORT}`);
  console.log(`Admin URL: http://127.0.0.1:${PORT}/?token=${encodeURIComponent(process.env.ADMIN_TOKEN)}\n`);
});
