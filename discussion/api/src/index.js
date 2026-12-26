const { app } = require('@azure/functions');
const handlers = require('./handlers');

function wrap(fn) {
  return async (request, context) => {
    try {
      return await fn(request, context);
    } catch (err) {
      context.error('API error:', err);
      return {
        status: 500,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          error: err?.message || 'Internal server error.',
          code: err?.code || undefined,
          statusCode: err?.statusCode || undefined,
        }),
      };
    }
  };
}

app.http('health', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'health',
  handler: wrap((req) => handlers.handleHealth(req)),
});

app.http('authMe', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'auth/me',
  handler: wrap((req) => handlers.handleAuthMe(req)),
});

app.http('postsCollection', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  route: 'posts',
  handler: wrap((req) =>
    req.method === 'POST' ? handlers.handleCreatePost(req) : handlers.handleListPosts(req)
  ),
});

app.http('postItem', {
  methods: ['GET', 'PUT', 'DELETE'],
  authLevel: 'anonymous',
  route: 'posts/{id}',
  handler: wrap((req) => {
    const id = req.params.id;
    if (req.method === 'PUT') return handlers.handleUpdatePost(req, id);
    if (req.method === 'DELETE') return handlers.handleDeletePost(req, id);
    return handlers.handleGetPost(req, id);
  }),
});

app.http('postComments', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'posts/{id}/comments',
  handler: wrap((req) => handlers.handleCreateComment(req, req.params.id)),
});

app.http('postCommentItem', {
  methods: ['DELETE'],
  authLevel: 'anonymous',
  route: 'posts/{id}/comments/{commentId}',
  handler: wrap((req) => handlers.handleDeleteComment(req, req.params.id, req.params.commentId)),
});

app.http('imagesUpload', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'images',
  handler: wrap((req) => handlers.handleUploadImage(req)),
});

app.http('imageItem', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'images/{id}',
  handler: wrap((req) => handlers.handleGetImage(req, req.params.id)),
});

app.http('tokensCollection', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  route: 'tokens',
  handler: wrap((req) =>
    req.method === 'POST' ? handlers.handleCreateToken(req) : handlers.handleListTokens(req)
  ),
});

app.http('tokenItem', {
  methods: ['DELETE'],
  authLevel: 'anonymous',
  route: 'tokens/{id}',
  handler: wrap((req) => handlers.handleDeleteToken(req, req.params.id)),
});
