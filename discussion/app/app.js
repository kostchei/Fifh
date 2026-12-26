import { renderMarkdown } from './markdown.js';

const TOKEN_STORAGE_KEY = 'fifh_discussion_token';
const NAME_STORAGE_KEY = 'fifh_discussion_name';
const THEME_STORAGE_KEY = 'fifh_discussion_theme';

const state = {
  token: '',
  session: null,
  posts: [],
  activePostId: null,
  activePost: null,
  comments: [],
  replyToId: null,
};

const $ = (id) => document.getElementById(id);

// Theme
function initTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
  document.documentElement.dataset.theme = saved;
  $('btn-theme').textContent = saved === 'dark' ? 'Light' : 'Dark';
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem(THEME_STORAGE_KEY, next);
  $('btn-theme').textContent = next === 'dark' ? 'Light' : 'Dark';
}

// Toast
let toastTimer = null;
function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

// API helper
async function api(path, options = {}) {
  const headers = {
    'X-Access-Token': state.token,
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  };
  const res = await fetch(path, { ...options, headers });
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { error: text || 'Unexpected server response.' };
  }
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Image upload helper (base64 JSON)
async function uploadImageFile(file) {
  if (!file) return null;
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image must be 5 MB or smaller.');
  }
  const dataBase64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.readAsDataURL(file);
  });
  const alt = file.name ? file.name.replace(/\.[^.]+$/, '') : 'image';
  return await api('/api/images', {
    method: 'POST',
    body: JSON.stringify({
      contentType: file.type,
      dataBase64,
      alt,
    }),
  });
}

function insertAtCursor(textarea, text) {
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  const before = textarea.value.slice(0, start);
  const after = textarea.value.slice(end);
  const prefix = before && !before.endsWith('\n') ? '\n' : '';
  const suffix = after && !after.startsWith('\n') ? '\n' : '';
  textarea.value = `${before}${prefix}${text}${suffix}${after}`;
  const pos = start + prefix.length + text.length;
  textarea.focus();
  textarea.setSelectionRange(pos, pos);
}

function wirePasteUpload(textarea) {
  textarea.addEventListener('paste', async (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type && item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (!file) return;
        try {
          showToast('Uploading image...');
          const uploaded = await uploadImageFile(file);
          insertAtCursor(textarea, uploaded.markdown);
          showToast('Image uploaded!');
        } catch (err) {
          showToast(err.message);
        }
        return;
      }
    }
  });
}

// Auth flow
async function tryAuthenticate(token) {
  state.token = token;
  const data = await api('/api/auth/me');
  state.session = data;
  localStorage.setItem(TOKEN_STORAGE_KEY, token);

  // Strip ?token= from URL bar while preserving ?post=
  const url = new URL(window.location.href);
  if (url.searchParams.has('token')) {
    url.searchParams.delete('token');
    window.history.replaceState({}, '', url.pathname + (url.search ? url.search : ''));
  }

  $('gate-screen').classList.add('hidden');
  $('app-root').classList.remove('hidden');

  const isAdmin = data.role === 'admin';
  $('role-badge').classList.toggle('hidden', !isAdmin);
  $('btn-new-post').classList.toggle('hidden', !isAdmin);
  $('btn-manage-tokens').classList.toggle('hidden', !isAdmin);
  $('session-pill').textContent = data.label;

  const savedName = localStorage.getItem(NAME_STORAGE_KEY) || data.defaultName || '';
  $('comment-author').value = savedName;

  try {
    await loadPosts();
  } catch (err) {
    showToast(err.message || 'Could not load threads.');
    $('threads-container').innerHTML = `<div class="error-banner">${escapeHtml(err.message || 'Backend error loading threads.')}</div>`;
  }
}

function showGate(errorMessage = '') {
  state.token = '';
  state.session = null;
  $('app-root').classList.add('hidden');
  $('gate-screen').classList.remove('hidden');
  const errEl = $('gate-error');
  if (errorMessage) {
    errEl.textContent = errorMessage;
    errEl.classList.remove('hidden');
  } else {
    errEl.classList.add('hidden');
  }
}

// Posts
async function loadPosts(preferredPostId = null) {
  const { posts } = await api('/api/posts');
  state.posts = posts;
  $('thread-count').textContent = `${posts.length}`;
  renderThreadList();

  const urlPostId = new URLSearchParams(window.location.search).get('post');
  const targetId =
    preferredPostId ||
    (urlPostId && posts.some((p) => p.id === urlPostId) ? urlPostId : null) ||
    (state.activePostId && posts.some((p) => p.id === state.activePostId) ? state.activePostId : null) ||
    (posts[0] ? posts[0].id : null);

  if (targetId) {
    await selectPost(targetId);
  } else {
    $('post-view').classList.add('hidden');
    $('comments-section').classList.add('hidden');
  }
}

function renderThreadList() {
  const container = $('threads-container');
  if (state.posts.length === 0) {
    container.innerHTML = '<p class="hint">No discussion threads available yet.</p>';
    return;
  }
  container.innerHTML = state.posts
    .map((p) => {
      const active = p.id === state.activePostId ? ' active' : '';
      const pin = p.pinned ? '📌 ' : '';
      return `
        <button type="button" class="thread-item${active}" data-post-id="${escapeHtml(p.id)}">
          <div class="thread-item-title">${pin}${escapeHtml(p.title)}</div>
          <div class="thread-item-meta">
            <span>${p.commentCount || 0} ${(p.commentCount || 0) === 1 ? 'reply' : 'replies'}</span>
            <span>${formatDate(p.createdAt).split(',')[0]}</span>
          </div>
        </button>
      `;
    })
    .join('');

  container.querySelectorAll('.thread-item').forEach((btn) => {
    btn.addEventListener('click', () => selectPost(btn.dataset.postId));
  });
}

async function selectPost(postId) {
  state.activePostId = postId;
  state.replyToId = null;
  renderThreadList();

  const url = new URL(window.location.href);
  url.searchParams.set('post', postId);
  window.history.replaceState({}, '', url.pathname + url.search);

  const { post, comments } = await api(`/api/posts/${encodeURIComponent(postId)}`);
  state.activePost = post;
  state.comments = comments;
  renderActivePost();
  renderComments();
}

function renderActivePost() {
  const p = state.activePost;
  if (!p) return;

  $('post-view').classList.remove('hidden');
  $('comments-section').classList.remove('hidden');
  $('post-title').textContent = p.title;

  const isAdmin = state.session?.role === 'admin';
  const adminActions = $('post-admin-actions');
  adminActions.classList.toggle('hidden', !isAdmin);

  const tagsHtml = (p.tags || [])
    .map((t) => `<span class="tag">#${escapeHtml(t)}</span>`)
    .join('');

  $('post-meta').innerHTML = `
    <span>By <strong>${escapeHtml(p.author || 'Host')}</strong></span>
    <span>•</span>
    <span>${formatDate(p.createdAt)}</span>
    ${tagsHtml}
  `;

  $('post-body').innerHTML = renderMarkdown(p.body, state.token);
}

// Comments (nested tree)
function buildCommentTree(comments) {
  const map = new Map();
  const roots = [];
  for (const c of comments) {
    map.set(c.id, { ...c, children: [] });
  }
  for (const node of map.values()) {
    if (node.parentId && map.has(node.parentId)) {
      map.get(node.parentId).children.push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}

function renderCommentNode(node, isRoot) {
  const isAdmin = state.session?.role === 'admin';
  const canDelete = isAdmin;
  const hostBadge = node.role === 'admin' ? '<span class="badge">Host</span>' : '';
  const childrenHtml =
    node.children.length > 0
      ? `<div class="comment-children">${node.children.map((ch) => renderCommentNode(ch, false)).join('')}</div>`
      : '';

  const replyBoxHtml =
    state.replyToId === node.id
      ? `
        <form class="reply-composer" data-reply-form="${escapeHtml(node.id)}">
          <div class="form-row">
            <label>Reply to ${escapeHtml(node.author)}</label>
            <textarea rows="3" name="body" placeholder="Write a reply (Markdown &amp; pasted images supported)..." required></textarea>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
            <button type="button" class="btn btn-sm" data-cancel-reply>Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Post Reply</button>
          </div>
        </form>
      `
      : '';

  return `
    <div class="comment-node ${isRoot ? 'root-comment' : ''}" data-comment-id="${escapeHtml(node.id)}">
      <div class="comment-meta">
        <span class="comment-author">${escapeHtml(node.author)}</span>
        ${hostBadge}
        <span class="comment-time">${formatDate(node.createdAt)}</span>
      </div>
      <div class="md-body">${renderMarkdown(node.body, state.token)}</div>
      <div class="comment-actions">
        <button type="button" class="btn btn-sm" data-reply-to="${escapeHtml(node.id)}">Reply</button>
        ${
          canDelete
            ? `<button type="button" class="btn btn-sm btn-danger" data-delete-comment="${escapeHtml(node.id)}">Delete</button>`
            : ''
        }
      </div>
      ${replyBoxHtml}
      ${childrenHtml}
    </div>
  `;
}

function renderComments() {
  const count = state.comments.length;
  $('comments-heading').textContent = count === 0 ? 'Discussion' : `Discussion (${count})`;

  const listEl = $('comments-list');
  if (count === 0) {
    listEl.innerHTML = '<p class="hint">No replies yet. Start the conversation below!</p>';
    return;
  }

  const tree = buildCommentTree(state.comments);
  listEl.innerHTML = tree.map((node) => renderCommentNode(node, true)).join('');

  listEl.querySelectorAll('[data-reply-to]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.replyToId = state.replyToId === btn.dataset.replyTo ? null : btn.dataset.replyTo;
      renderComments();
      const ta = listEl.querySelector('.reply-composer textarea');
      if (ta) {
        wirePasteUpload(ta);
        ta.focus();
      }
    });
  });

  listEl.querySelectorAll('[data-cancel-reply]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.replyToId = null;
      renderComments();
    });
  });

  listEl.querySelectorAll('[data-delete-comment]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Delete this comment?')) return;
      try {
        await api(
          `/api/posts/${encodeURIComponent(state.activePostId)}/comments/${encodeURIComponent(
            btn.dataset.deleteComment
          )}`,
          { method: 'DELETE' }
        );
        showToast('Comment deleted.');
        await selectPost(state.activePostId);
        await loadPosts(state.activePostId);
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  listEl.querySelectorAll('[data-reply-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const parentId = form.dataset.replyForm;
      const body = form.querySelector('textarea').value.trim();
      const author = ($('comment-author').value || state.session?.defaultName || 'Guest').trim();
      if (!body) return;
      localStorage.setItem(NAME_STORAGE_KEY, author);
      try {
        await api(`/api/posts/${encodeURIComponent(state.activePostId)}/comments`, {
          method: 'POST',
          body: JSON.stringify({ parentId, author, body }),
        });
        state.replyToId = null;
        showToast('Reply posted.');
        await loadPosts(state.activePostId);
      } catch (err) {
        showToast(err.message);
      }
    });
  });
}

// Admin: Post Modal
function openPostModal(post = null) {
  $('post-modal-error').classList.add('hidden');
  $('post-preview').classList.add('hidden');
  $('edit-post-body').classList.remove('hidden');
  $('btn-post-preview').textContent = 'Preview';

  if (post) {
    $('post-modal-title').textContent = 'Edit Thread';
    $('edit-post-id').value = post.id;
    $('edit-post-title').value = post.title;
    $('edit-post-summary').value = post.summary || '';
    $('edit-post-tags').value = (post.tags || []).join(', ');
    $('edit-post-pinned').checked = Boolean(post.pinned);
    $('edit-post-body').value = post.body;
  } else {
    $('post-modal-title').textContent = 'New Discussion Thread';
    $('edit-post-id').value = '';
    $('edit-post-title').value = '';
    $('edit-post-summary').value = '';
    $('edit-post-tags').value = '';
    $('edit-post-pinned').checked = false;
    $('edit-post-body').value = '';
  }

  $('post-modal').classList.remove('hidden');
}

// Admin: Invite Tokens Modal
async function openTokensModal() {
  $('tokens-modal-error').classList.add('hidden');
  const scopeSelect = $('new-token-scope');
  scopeSelect.innerHTML =
    '<option value="all">All threads (current &amp; future)</option>' +
    state.posts
      .map((p) => `<option value="${escapeHtml(p.id)}">Only: ${escapeHtml(p.title)}</option>`)
      .join('');

  $('tokens-modal').classList.remove('hidden');
  await refreshTokensList();
}

async function refreshTokensList() {
  const { tokens } = await api('/api/tokens');
  const list = $('tokens-list');
  if (tokens.length === 0) {
    list.innerHTML = '<p class="hint">No invite links created yet. Generate one above to share with your group.</p>';
    return;
  }

  const origin = window.location.origin;
  list.innerHTML = tokens
    .map((t) => {
      const scopedPost = t.allowedPosts && t.allowedPosts.length === 1 ? t.allowedPosts[0] : null;
      const inviteUrl = scopedPost
        ? `${origin}/?post=${encodeURIComponent(scopedPost)}&token=${encodeURIComponent(t.token)}`
        : `${origin}/?token=${encodeURIComponent(t.token)}`;
      const scopeLabel = scopedPost ? `Scoped to: ${scopedPost}` : 'All threads';
      const expiryLabel = t.expiresAt ? `Expires ${formatDate(t.expiresAt)}` : 'No expiry';
      const usedLabel = t.lastUsedAt ? `Last used ${formatDate(t.lastUsedAt)}` : 'Not used yet';

      return `
        <div class="token-row">
          <div class="token-row-top">
            <div>
              <strong>${escapeHtml(t.label)}</strong>
              <span class="hint"> • ${escapeHtml(scopeLabel)} • ${escapeHtml(expiryLabel)} • ${escapeHtml(usedLabel)}</span>
            </div>
            <div style="display:flex;gap:0.4rem;">
              <button type="button" class="btn btn-sm btn-primary" data-copy-url="${escapeHtml(inviteUrl)}">Copy Link</button>
              <button type="button" class="btn btn-sm btn-danger" data-revoke-token="${escapeHtml(t.id)}">Revoke</button>
            </div>
          </div>
          <div class="token-url">${escapeHtml(inviteUrl)}</div>
        </div>
      `;
    })
    .join('');

  list.querySelectorAll('[data-copy-url]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copyUrl);
        showToast('Invite link copied to clipboard!');
      } catch {
        prompt('Copy this invite link:', btn.dataset.copyUrl);
      }
    });
  });

  list.querySelectorAll('[data-revoke-token]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Revoke this invite link? Anyone using it will immediately lose access.')) return;
      try {
        await api(`/api/tokens/${encodeURIComponent(btn.dataset.revokeToken)}`, { method: 'DELETE' });
        showToast('Invite link revoked.');
        await refreshTokensList();
      } catch (err) {
        showToast(err.message);
      }
    });
  });
}

// Event Wiring
function initEvents() {
  $('btn-theme').addEventListener('click', toggleTheme);

  $('gate-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = $('token-input').value.trim();
    if (!token) return;
    try {
      await tryAuthenticate(token);
    } catch (err) {
      showGate(err.message || 'Invalid access token.');
    }
  });

  $('btn-logout').addEventListener('click', () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    showGate('');
    $('token-input').value = '';
  });

  // Top-level comment form
  $('comment-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const author = $('comment-author').value.trim();
    const body = $('comment-body').value.trim();
    if (!author || !body || !state.activePostId) return;
    localStorage.setItem(NAME_STORAGE_KEY, author);
    try {
      await api(`/api/posts/${encodeURIComponent(state.activePostId)}/comments`, {
        method: 'POST',
        body: JSON.stringify({ author, body }),
      });
      $('comment-body').value = '';
      showToast('Comment posted!');
      await loadPosts(state.activePostId);
    } catch (err) {
      showToast(err.message);
    }
  });

  // Image upload in comments
  $('btn-comment-upload').addEventListener('click', () => $('comment-image-input').click());
  $('comment-image-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      showToast('Uploading image...');
      const uploaded = await uploadImageFile(file);
      insertAtCursor($('comment-body'), uploaded.markdown);
      showToast('Image attached!');
    } catch (err) {
      showToast(err.message);
    }
  });
  wirePasteUpload($('comment-body'));

  // Image upload in post editor
  $('btn-post-upload').addEventListener('click', () => $('post-image-input').click());
  $('post-image-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      showToast('Uploading image...');
      const uploaded = await uploadImageFile(file);
      insertAtCursor($('edit-post-body'), uploaded.markdown);
      showToast('Image uploaded!');
    } catch (err) {
      showToast(err.message);
    }
  });
  wirePasteUpload($('edit-post-body'));

  // Post preview toggle
  $('btn-post-preview').addEventListener('click', () => {
    const bodyEl = $('edit-post-body');
    const prevEl = $('post-preview');
    const showingPreview = !prevEl.classList.contains('hidden');
    if (showingPreview) {
      prevEl.classList.add('hidden');
      bodyEl.classList.remove('hidden');
      $('btn-post-preview').textContent = 'Preview';
    } else {
      prevEl.innerHTML = renderMarkdown(bodyEl.value, state.token);
      prevEl.classList.remove('hidden');
      bodyEl.classList.add('hidden');
      $('btn-post-preview').textContent = 'Edit';
    }
  });

  // Admin buttons
  $('btn-new-post').addEventListener('click', () => openPostModal(null));
  $('btn-edit-post').addEventListener('click', () => openPostModal(state.activePost));
  $('btn-delete-post').addEventListener('click', async () => {
    if (!state.activePost) return;
    if (!confirm(`Delete "${state.activePost.title}" and all its comments?`)) return;
    try {
      await api(`/api/posts/${encodeURIComponent(state.activePost.id)}`, { method: 'DELETE' });
      state.activePostId = null;
      showToast('Thread deleted.');
      await loadPosts();
    } catch (err) {
      showToast(err.message);
    }
  });

  $('post-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = $('post-modal-error');
    errEl.classList.add('hidden');

    const editId = $('edit-post-id').value.trim();
    const payload = {
      title: $('edit-post-title').value.trim(),
      summary: $('edit-post-summary').value.trim(),
      tags: $('edit-post-tags').value.trim(),
      pinned: $('edit-post-pinned').checked,
      body: $('edit-post-body').value.trim(),
    };

    try {
      const res = editId
        ? await api(`/api/posts/${encodeURIComponent(editId)}`, {
            method: 'PUT',
            body: JSON.stringify(payload),
          })
        : await api('/api/posts', {
            method: 'POST',
            body: JSON.stringify(payload),
          });
      $('post-modal').classList.add('hidden');
      showToast(editId ? 'Thread updated!' : 'Thread created!');
      await loadPosts(res.post.id);
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove('hidden');
    }
  });

  $('btn-manage-tokens').addEventListener('click', openTokensModal);

  $('token-create-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = $('tokens-modal-error');
    errEl.classList.add('hidden');

    const label = $('new-token-label').value.trim();
    const defaultName = $('new-token-name').value.trim() || label;
    const scope = $('new-token-scope').value;
    const daysRaw = $('new-token-days').value.trim();

    try {
      await api('/api/tokens', {
        method: 'POST',
        body: JSON.stringify({
          label,
          defaultName,
          allowedPosts: scope === 'all' ? null : [scope],
          expiresInDays: daysRaw ? Number(daysRaw) : null,
        }),
      });
      $('new-token-label').value = '';
      $('new-token-name').value = '';
      $('new-token-days').value = '';
      showToast('Invite link generated!');
      await refreshTokensList();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove('hidden');
    }
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $(btn.dataset.closeModal).classList.add('hidden');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });
  });
}

// Bootstrap
async function boot() {
  initTheme();
  initEvents();

  const urlToken = new URLSearchParams(window.location.search).get('token');
  const savedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
  const candidate = (urlToken || savedToken || '').trim();

  if (!candidate) {
    showGate('');
    return;
  }

  try {
    await tryAuthenticate(candidate);
  } catch (err) {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    showGate(urlToken ? 'That invite link is invalid or has been revoked.' : '');
  }
}

boot();
