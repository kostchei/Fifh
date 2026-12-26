const crypto = require('crypto');
const { getStorage } = require('./storage');

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function extractToken(req) {
  const headerToken =
    (typeof req.headers?.get === 'function'
      ? req.headers.get('x-access-token')
      : req.headers?.['x-access-token']) || '';
  const queryToken =
    (typeof req.query?.get === 'function'
      ? req.query.get('token')
      : req.query?.token) || '';
  return String(headerToken || queryToken || '').trim();
}

async function authenticate(req) {
  const token = extractToken(req);
  if (!token) return null;

  const adminToken = (process.env.ADMIN_TOKEN || '').trim();
  if (adminToken && safeEqual(token, adminToken)) {
    return {
      role: 'admin',
      tokenId: 'admin',
      label: 'Host (Admin)',
      defaultName: 'Host',
      allowedPosts: null,
    };
  }

  const storage = getStorage();
  const record = await storage.getTokenByValue(token);
  if (!record || record.revoked) return null;

  if (record.expiresAt && new Date(record.expiresAt).getTime() < Date.now()) {
    return null;
  }

  // Record last-used timestamp (best-effort)
  const now = new Date().toISOString();
  if (!record.lastUsedAt || Date.now() - new Date(record.lastUsedAt).getTime() > 60_000) {
    storage.saveToken({ ...record, lastUsedAt: now }).catch(() => {});
  }

  return {
    role: 'guest',
    tokenId: record.id,
    label: record.label || 'Invited Guest',
    defaultName: record.defaultName || record.label || '',
    allowedPosts: Array.isArray(record.allowedPosts) && record.allowedPosts.length > 0
      ? record.allowedPosts
      : null,
  };
}

function canAccessPost(session, postId) {
  if (!session) return false;
  if (session.role === 'admin') return true;
  if (!session.allowedPosts) return true;
  return session.allowedPosts.includes(postId);
}

module.exports = { authenticate, canAccessPost, extractToken };
