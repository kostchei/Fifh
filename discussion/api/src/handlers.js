const crypto = require('crypto');
const { getStorage, createId, slugify } = require('./lib/storage');
const { authenticate, canAccessPost } = require('./lib/auth');

const ALLOWED_IMAGE_TYPES = new Map([
  ['image/png', 'png'],
  ['image/jpeg', 'jpg'],
  ['image/jpg', 'jpg'],
  ['image/webp', 'webp'],
  ['image/gif', 'gif'],
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

function json(status, body, extraHeaders = {}) {
  return {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
    body: JSON.stringify(body),
  };
}

async function readJsonBody(req) {
  if (typeof req.json === 'function') {
    return await req.json();
  }
  return req.body || {};
}

// GET /api/health (Admin diagnostic)
async function handleHealth(req) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (session.role !== 'admin') return json(403, { error: 'Admin token required.' });

  const hasConn = Boolean((process.env.STORAGE_CONNECTION_STRING || '').trim());
  try {
    const storage = getStorage();
    await storage.init();
    const posts = await storage.listPosts();
    return json(200, {
      ok: true,
      mode: hasConn ? 'azure-storage' : 'local-file',
      postCount: posts.length,
    });
  } catch (err) {
    return json(500, {
      ok: false,
      mode: hasConn ? 'azure-storage' : 'local-file',
      error: err?.message || String(err),
      code: err?.code || null,
      statusCode: err?.statusCode || null,
    });
  }
}

// GET /api/auth/me
async function handleAuthMe(req) {
  const session = await authenticate(req);
  if (!session) {
    return json(401, { error: 'Invalid or expired access token.' });
  }
  return json(200, {
    ok: true,
    role: session.role,
    label: session.label,
    defaultName: session.defaultName,
    allowedPosts: session.allowedPosts,
  });
}

// GET /api/posts
async function handleListPosts(req) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });

  const storage = getStorage();
  const all = await storage.listPosts();
  const visible = all.filter((p) => canAccessPost(session, p.id));
  return json(200, { posts: visible });
}

// GET /api/posts/:id
async function handleGetPost(req, postId) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (!canAccessPost(session, postId)) {
    return json(403, { error: 'Your invite link does not grant access to this thread.' });
  }

  const storage = getStorage();
  const post = await storage.getPost(postId);
  if (!post) return json(404, { error: 'Discussion post not found.' });

  const comments = await storage.listComments(postId);
  return json(200, { post, comments });
}

// POST /api/posts (Admin)
async function handleCreatePost(req) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (session.role !== 'admin') return json(403, { error: 'Admin token required.' });

  const data = await readJsonBody(req);
  const title = String(data.title || '').trim();
  const body = String(data.body || '').trim();
  if (!title || !body) {
    return json(400, { error: 'Both title and body are required.' });
  }

  const storage = getStorage();
  let id = data.id ? slugify(data.id) : slugify(title);
  const existing = await storage.getPost(id);
  if (existing) {
    id = `${id}-${crypto.randomBytes(3).toString('hex')}`;
  }

  const now = new Date().toISOString();
  const tags = Array.isArray(data.tags)
    ? data.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 8)
    : String(data.tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 8);

  const post = {
    id,
    title,
    summary: String(data.summary || '').trim(),
    body,
    tags,
    pinned: Boolean(data.pinned),
    author: String(data.author || session.defaultName || 'Host').trim(),
    createdAt: now,
    updatedAt: now,
  };

  await storage.savePost(post);
  return json(201, { post });
}

// PUT /api/posts/:id (Admin)
async function handleUpdatePost(req, postId) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (session.role !== 'admin') return json(403, { error: 'Admin token required.' });

  const storage = getStorage();
  const existing = await storage.getPost(postId);
  if (!existing) return json(404, { error: 'Discussion post not found.' });

  const data = await readJsonBody(req);
  const title = data.title !== undefined ? String(data.title).trim() : existing.title;
  const body = data.body !== undefined ? String(data.body).trim() : existing.body;
  if (!title || !body) {
    return json(400, { error: 'Title and body cannot be empty.' });
  }

  const tags =
    data.tags !== undefined
      ? Array.isArray(data.tags)
        ? data.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 8)
        : String(data.tags || '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
            .slice(0, 8)
      : existing.tags;

  const updated = {
    ...existing,
    title,
    summary: data.summary !== undefined ? String(data.summary).trim() : existing.summary,
    body,
    tags,
    pinned: data.pinned !== undefined ? Boolean(data.pinned) : existing.pinned,
    updatedAt: new Date().toISOString(),
  };

  await storage.savePost(updated);
  return json(200, { post: updated });
}

// DELETE /api/posts/:id (Admin)
async function handleDeletePost(req, postId) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (session.role !== 'admin') return json(403, { error: 'Admin token required.' });

  const storage = getStorage();
  const deleted = await storage.deletePost(postId);
  if (!deleted) return json(404, { error: 'Discussion post not found.' });
  return json(200, { ok: true });
}

// POST /api/posts/:id/comments
async function handleCreateComment(req, postId) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (!canAccessPost(session, postId)) {
    return json(403, { error: 'Your invite link does not grant access to this thread.' });
  }

  const storage = getStorage();
  const post = await storage.getPost(postId);
  if (!post) return json(404, { error: 'Discussion post not found.' });

  const data = await readJsonBody(req);
  const body = String(data.body || '').trim();
  const author = String(data.author || session.defaultName || 'Guest').trim().slice(0, 60);
  const parentId = data.parentId ? String(data.parentId).trim() : null;

  if (!body) return json(400, { error: 'Comment body cannot be empty.' });
  if (body.length > 10000) return json(400, { error: 'Comment is too long (max 10,000 chars).' });
  if (!author) return json(400, { error: 'Please enter a display name.' });

  if (parentId) {
    const parent = await storage.getComment(postId, parentId);
    if (!parent) return json(400, { error: 'Parent comment not found.' });
  }

  const comment = {
    id: createId('cmt'),
    postId,
    parentId,
    author,
    role: session.role,
    tokenId: session.tokenId,
    body,
    createdAt: new Date().toISOString(),
  };

  await storage.addComment(comment);
  return json(201, { comment });
}

// DELETE /api/posts/:id/comments/:commentId
async function handleDeleteComment(req, postId, commentId) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });

  const storage = getStorage();
  const comment = await storage.getComment(postId, commentId);
  if (!comment) return json(404, { error: 'Comment not found.' });

  if (session.role !== 'admin' && comment.tokenId !== session.tokenId) {
    return json(403, { error: 'You can only delete your own comments.' });
  }

  await storage.deleteComment(postId, commentId);
  return json(200, { ok: true });
}

// POST /api/images
async function handleUploadImage(req) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });

  const data = await readJsonBody(req);
  const contentType = String(data.contentType || '').toLowerCase().trim();
  const ext = ALLOWED_IMAGE_TYPES.get(contentType);
  if (!ext) {
    return json(400, { error: 'Unsupported image type. Use PNG, JPEG, WebP, or GIF.' });
  }

  const rawBase64 = String(data.dataBase64 || '').replace(/^data:[^;]+;base64,/, '');
  if (!rawBase64) return json(400, { error: 'Missing image data.' });

  const buffer = Buffer.from(rawBase64, 'base64');
  if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
    return json(400, { error: 'Image must be between 1 byte and 5 MB.' });
  }

  const id = `${createId('img')}.${ext}`;
  const storage = getStorage();
  await storage.saveImage(id, buffer, contentType);

  return json(201, {
    id,
    url: `/api/images/${id}`,
    markdown: `![${String(data.alt || 'image').replace(/[\[\]]/g, '')}](/api/images/${id})`,
  });
}

// GET /api/images/:id
async function handleGetImage(req, imageId) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });

  if (!/^[a-zA-Z0-9._-]+$/.test(imageId)) {
    return json(400, { error: 'Invalid image id.' });
  }

  const storage = getStorage();
  const img = await storage.getImage(imageId);
  if (!img) return json(404, { error: 'Image not found.' });

  return {
    status: 200,
    headers: {
      'Content-Type': img.contentType,
      'Cache-Control': 'private, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
    },
    body: img.buffer,
  };
}

// GET /api/tokens (Admin)
async function handleListTokens(req) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (session.role !== 'admin') return json(403, { error: 'Admin token required.' });

  const storage = getStorage();
  const tokens = await storage.listTokens();
  return json(200, { tokens });
}

// POST /api/tokens (Admin)
async function handleCreateToken(req) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (session.role !== 'admin') return json(403, { error: 'Admin token required.' });

  const data = await readJsonBody(req);
  const label = String(data.label || '').trim().slice(0, 80);
  if (!label) return json(400, { error: 'Please provide a label (e.g., person or group name).' });

  const defaultName = String(data.defaultName || label).trim().slice(0, 60);
  const allowedPosts =
    Array.isArray(data.allowedPosts) && data.allowedPosts.length > 0
      ? data.allowedPosts.map((id) => String(id).trim()).filter(Boolean)
      : null;

  let expiresAt = null;
  if (data.expiresInDays && Number(data.expiresInDays) > 0) {
    const ms = Number(data.expiresInDays) * 24 * 60 * 60 * 1000;
    expiresAt = new Date(Date.now() + ms).toISOString();
  }

  const tokenObj = {
    id: createId('tok'),
    token: crypto.randomBytes(18).toString('base64url'),
    label,
    defaultName,
    allowedPosts,
    revoked: false,
    createdAt: new Date().toISOString(),
    expiresAt,
    lastUsedAt: null,
  };

  const storage = getStorage();
  await storage.saveToken(tokenObj);
  return json(201, { token: tokenObj });
}

// DELETE /api/tokens/:id (Admin)
async function handleDeleteToken(req, tokenId) {
  const session = await authenticate(req);
  if (!session) return json(401, { error: 'Access token required.' });
  if (session.role !== 'admin') return json(403, { error: 'Admin token required.' });

  const storage = getStorage();
  const deleted = await storage.deleteToken(tokenId);
  if (!deleted) return json(404, { error: 'Invite token not found.' });
  return json(200, { ok: true });
}

module.exports = {
  handleHealth,
  handleAuthMe,
  handleListPosts,
  handleGetPost,
  handleCreatePost,
  handleUpdatePost,
  handleDeletePost,
  handleCreateComment,
  handleDeleteComment,
  handleUploadImage,
  handleGetImage,
  handleListTokens,
  handleCreateToken,
  handleDeleteToken,
};
