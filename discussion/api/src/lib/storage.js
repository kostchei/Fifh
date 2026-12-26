const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { INITIAL_POST } = require('./seed');

const TABLES = {
  posts: 'discussionposts',
  comments: 'discussioncomments',
  tokens: 'discussiontokens',
};
const IMAGE_CONTAINER = 'discussion-images';

function createId(prefix = '') {
  const rand = crypto.randomBytes(8).toString('hex');
  return prefix ? `${prefix}_${rand}` : rand;
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || createId('post');
}

// ============================================================================
// Local File Backend (used automatically when STORAGE_CONNECTION_STRING is unset)
// ============================================================================
class LocalStorageBackend {
  constructor(baseDir) {
    this.baseDir = baseDir;
    this.imagesDir = path.join(baseDir, 'images');
    this.dbFile = path.join(baseDir, 'db.json');
    this.initialized = false;
  }

  async init() {
    if (this.initialized) return;
    fs.mkdirSync(this.imagesDir, { recursive: true });
    if (!fs.existsSync(this.dbFile)) {
      const now = new Date().toISOString();
      const seedData = {
        posts: [
          {
            ...INITIAL_POST,
            createdAt: now,
            updatedAt: now,
          },
        ],
        comments: [],
        tokens: [],
      };
      fs.writeFileSync(this.dbFile, JSON.stringify(seedData, null, 2), 'utf8');
    }
    this.initialized = true;
  }

  _read() {
    return JSON.parse(fs.readFileSync(this.dbFile, 'utf8'));
  }

  _write(data) {
    fs.writeFileSync(this.dbFile, JSON.stringify(data, null, 2), 'utf8');
  }

  async listPosts() {
    await this.init();
    const db = this._read();
    const counts = {};
    for (const c of db.comments) {
      counts[c.postId] = (counts[c.postId] || 0) + 1;
    }
    return db.posts
      .map((p) => ({ ...p, commentCount: counts[p.id] || 0 }))
      .sort((a, b) => {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }

  async getPost(id) {
    await this.init();
    const db = this._read();
    return db.posts.find((p) => p.id === id) || null;
  }

  async savePost(post) {
    await this.init();
    const db = this._read();
    const idx = db.posts.findIndex((p) => p.id === post.id);
    if (idx >= 0) {
      db.posts[idx] = post;
    } else {
      db.posts.push(post);
    }
    this._write(db);
    return post;
  }

  async deletePost(id) {
    await this.init();
    const db = this._read();
    const before = db.posts.length;
    db.posts = db.posts.filter((p) => p.id !== id);
    db.comments = db.comments.filter((c) => c.postId !== id);
    this._write(db);
    return db.posts.length < before;
  }

  async listComments(postId) {
    await this.init();
    const db = this._read();
    return db.comments
      .filter((c) => c.postId === postId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  async getComment(postId, commentId) {
    await this.init();
    const db = this._read();
    return db.comments.find((c) => c.postId === postId && c.id === commentId) || null;
  }

  async addComment(comment) {
    await this.init();
    const db = this._read();
    db.comments.push(comment);
    this._write(db);
    return comment;
  }

  async deleteComment(postId, commentId) {
    await this.init();
    const db = this._read();
    const before = db.comments.length;
    db.comments = db.comments.filter((c) => !(c.postId === postId && c.id === commentId));
    this._write(db);
    return db.comments.length < before;
  }

  async listTokens() {
    await this.init();
    const db = this._read();
    return db.tokens.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async getTokenByValue(tokenValue) {
    await this.init();
    const db = this._read();
    return db.tokens.find((t) => t.token === tokenValue) || null;
  }

  async saveToken(tokenObj) {
    await this.init();
    const db = this._read();
    const idx = db.tokens.findIndex((t) => t.id === tokenObj.id);
    if (idx >= 0) {
      db.tokens[idx] = tokenObj;
    } else {
      db.tokens.push(tokenObj);
    }
    this._write(db);
    return tokenObj;
  }

  async deleteToken(id) {
    await this.init();
    const db = this._read();
    const before = db.tokens.length;
    db.tokens = db.tokens.filter((t) => t.id !== id);
    this._write(db);
    return db.tokens.length < before;
  }

  async saveImage(id, buffer, contentType) {
    await this.init();
    fs.writeFileSync(path.join(this.imagesDir, id), buffer);
    fs.writeFileSync(
      path.join(this.imagesDir, `${id}.meta.json`),
      JSON.stringify({ contentType }),
      'utf8'
    );
  }

  async getImage(id) {
    await this.init();
    const imgPath = path.join(this.imagesDir, id);
    const metaPath = path.join(this.imagesDir, `${id}.meta.json`);
    if (!fs.existsSync(imgPath) || !fs.existsSync(metaPath)) return null;
    const buffer = fs.readFileSync(imgPath);
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    return { buffer, contentType: meta.contentType || 'application/octet-stream' };
  }
}

// ============================================================================
// Azure Table Storage + Blob Storage Backend (Production on Azure SWA)
// ============================================================================
class AzureStorageBackend {
  constructor(connectionString) {
    this.connectionString = connectionString;
    this.initialized = false;
    this.postsClient = null;
    this.commentsClient = null;
    this.tokensClient = null;
    this.containerClient = null;
  }

  async init() {
    if (this.initialized) return;
    const { TableClient } = require('@azure/data-tables');
    const { BlobServiceClient } = require('@azure/storage-blob');

    const retryOptions = { maxRetries: 1, retryDelayInMs: 500, maxRetryDelayInMs: 2000 };
    this.postsClient = TableClient.fromConnectionString(this.connectionString, TABLES.posts, { retryOptions });
    this.commentsClient = TableClient.fromConnectionString(this.connectionString, TABLES.comments, { retryOptions });
    this.tokensClient = TableClient.fromConnectionString(this.connectionString, TABLES.tokens, { retryOptions });

    const blobService = BlobServiceClient.fromConnectionString(this.connectionString, { retryOptions });
    this.containerClient = blobService.getContainerClient(IMAGE_CONTAINER);

    const withTimeout = (promise, label, ms = 10000) =>
      Promise.race([
        promise,
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error(`Timeout (${ms}ms) during ${label}`)), ms)
        ),
      ]);

    await withTimeout(
      Promise.all([
        this.postsClient.createTable().catch((err) => {
          if (err?.statusCode !== 409) throw err;
        }),
        this.commentsClient.createTable().catch((err) => {
          if (err?.statusCode !== 409) throw err;
        }),
        this.tokensClient.createTable().catch((err) => {
          if (err?.statusCode !== 409) throw err;
        }),
        this.containerClient.createIfNotExists(),
      ]),
      'storage table/blob setup'
    );

    // Seed initial post if posts table is empty
    let hasAny = false;
    await withTimeout(
      (async () => {
        for await (const _ of this.postsClient.listEntities()) {
          hasAny = true;
          break;
        }
      })(),
      'posts seed check'
    );
    if (!hasAny) {
      const now = new Date().toISOString();
      await withTimeout(
        this._upsertPost({ ...INITIAL_POST, createdAt: now, updatedAt: now }),
        'initial post seed'
      );
    }

    this.initialized = true;
  }

  _entityToPost(e) {
    return {
      id: e.rowKey,
      title: e.title || '',
      summary: e.summary || '',
      body: e.body || '',
      tags: e.tagsJson ? JSON.parse(e.tagsJson) : [],
      pinned: Boolean(e.pinned),
      author: e.author || 'Host',
      createdAt: e.createdAt,
      updatedAt: e.updatedAt,
    };
  }

  async listPosts() {
    await this.init();
    const posts = [];
    for await (const entity of this.postsClient.listEntities({
      queryOptions: { filter: "PartitionKey eq 'post'" },
    })) {
      posts.push(this._entityToPost(entity));
    }
    const counts = {};
    for await (const entity of this.commentsClient.listEntities({
      queryOptions: { select: ['partitionKey'] },
    })) {
      counts[entity.partitionKey] = (counts[entity.partitionKey] || 0) + 1;
    }
    return posts
      .map((p) => ({ ...p, commentCount: counts[p.id] || 0 }))
      .sort((a, b) => {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }

  async getPost(id) {
    await this.init();
    try {
      const entity = await this.postsClient.getEntity('post', id);
      return this._entityToPost(entity);
    } catch (err) {
      if (err.statusCode === 404) return null;
      throw err;
    }
  }

  async _upsertPost(post) {
    await this.postsClient.upsertEntity(
      {
        partitionKey: 'post',
        rowKey: post.id,
        title: post.title,
        summary: post.summary || '',
        body: post.body || '',
        tagsJson: JSON.stringify(post.tags || []),
        pinned: Boolean(post.pinned),
        author: post.author || 'Host',
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
      },
      'Replace'
    );
    return post;
  }

  async savePost(post) {
    await this.init();
    return this._upsertPost(post);
  }

  async deletePost(id) {
    await this.init();
    try {
      await this.postsClient.deleteEntity('post', id);
    } catch (err) {
      if (err.statusCode === 404) return false;
      throw err;
    }
    const comments = await this.listComments(id);
    for (const c of comments) {
      await this.commentsClient.deleteEntity(id, c.id).catch(() => {});
    }
    return true;
  }

  _entityToComment(e) {
    return {
      id: e.rowKey,
      postId: e.partitionKey,
      parentId: e.parentId || null,
      author: e.author || 'Guest',
      role: e.role || 'guest',
      tokenId: e.tokenId || '',
      body: e.body || '',
      createdAt: e.createdAt,
    };
  }

  async listComments(postId) {
    await this.init();
    const safePostId = String(postId).replace(/'/g, "''");
    const comments = [];
    for await (const entity of this.commentsClient.listEntities({
      queryOptions: { filter: `PartitionKey eq '${safePostId}'` },
    })) {
      comments.push(this._entityToComment(entity));
    }
    return comments.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  async getComment(postId, commentId) {
    await this.init();
    try {
      const entity = await this.commentsClient.getEntity(postId, commentId);
      return this._entityToComment(entity);
    } catch (err) {
      if (err.statusCode === 404) return null;
      throw err;
    }
  }

  async addComment(comment) {
    await this.init();
    await this.commentsClient.createEntity({
      partitionKey: comment.postId,
      rowKey: comment.id,
      parentId: comment.parentId || '',
      author: comment.author,
      role: comment.role || 'guest',
      tokenId: comment.tokenId || '',
      body: comment.body,
      createdAt: comment.createdAt,
    });
    return comment;
  }

  async deleteComment(postId, commentId) {
    await this.init();
    try {
      await this.commentsClient.deleteEntity(postId, commentId);
      return true;
    } catch (err) {
      if (err.statusCode === 404) return false;
      throw err;
    }
  }

  _entityToToken(e) {
    return {
      id: e.rowKey,
      token: e.token,
      label: e.label || '',
      defaultName: e.defaultName || '',
      allowedPosts: e.allowedPostsJson ? JSON.parse(e.allowedPostsJson) : null,
      revoked: Boolean(e.revoked),
      createdAt: e.createdAt,
      expiresAt: e.expiresAt || null,
      lastUsedAt: e.lastUsedAt || null,
    };
  }

  async listTokens() {
    await this.init();
    const tokens = [];
    for await (const entity of this.tokensClient.listEntities({
      queryOptions: { filter: "PartitionKey eq 'token'" },
    })) {
      tokens.push(this._entityToToken(entity));
    }
    return tokens.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async getTokenByValue(tokenValue) {
    await this.init();
    const safeVal = String(tokenValue).replace(/'/g, "''");
    for await (const entity of this.tokensClient.listEntities({
      queryOptions: { filter: `PartitionKey eq 'token' and token eq '${safeVal}'` },
    })) {
      return this._entityToToken(entity);
    }
    return null;
  }

  async saveToken(tokenObj) {
    await this.init();
    await this.tokensClient.upsertEntity(
      {
        partitionKey: 'token',
        rowKey: tokenObj.id,
        token: tokenObj.token,
        label: tokenObj.label || '',
        defaultName: tokenObj.defaultName || '',
        allowedPostsJson: tokenObj.allowedPosts ? JSON.stringify(tokenObj.allowedPosts) : '',
        revoked: Boolean(tokenObj.revoked),
        createdAt: tokenObj.createdAt,
        expiresAt: tokenObj.expiresAt || '',
        lastUsedAt: tokenObj.lastUsedAt || '',
      },
      'Replace'
    );
    return tokenObj;
  }

  async deleteToken(id) {
    await this.init();
    try {
      await this.tokensClient.deleteEntity('token', id);
      return true;
    } catch (err) {
      if (err.statusCode === 404) return false;
      throw err;
    }
  }

  async saveImage(id, buffer, contentType) {
    await this.init();
    const blobClient = this.containerClient.getBlockBlobClient(id);
    await blobClient.uploadData(buffer, {
      blobHTTPHeaders: { blobContentType: contentType },
    });
  }

  async getImage(id) {
    await this.init();
    const blobClient = this.containerClient.getBlockBlobClient(id);
    const exists = await blobClient.exists();
    if (!exists) return null;
    const download = await blobClient.download();
    const chunks = [];
    for await (const chunk of download.readableStreamBody) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    return {
      buffer: Buffer.concat(chunks),
      contentType: download.contentType || 'application/octet-stream',
    };
  }
}

let cachedStorage = null;

function getStorage() {
  if (cachedStorage) return cachedStorage;
  const rawConn = (process.env.STORAGE_CONNECTION_STRING || '').trim();
  const connStr = rawConn.replace(/^["']|["']$/g, '');
  if (connStr.length > 0) {
    cachedStorage = new AzureStorageBackend(connStr);
  } else {
    const localDir =
      process.env.LOCAL_DATA_DIR || path.resolve(__dirname, '../../../.local-data');
    cachedStorage = new LocalStorageBackend(localDir);
  }
  return cachedStorage;
}

module.exports = { getStorage, createId, slugify };
