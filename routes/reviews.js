'use strict';

/*
 * Traveler reviews (Testnet). Env vars are read at startup, so redeploy after changing them.
 * - Sign-in with Pi is required to post. The Pi token is verified server-side with Pi.
 * - New reviews are stored as "pending" and are hidden until the owner approves them.
 * - No seeded or fake reviews. Nothing is returned publicly except approved reviews.
 * - The public list shows a shortened username and never the Pi user ID.
 * Needs the Supabase connection (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY) and the
 * table from supabase/migrations/003_reviews.sql. Without them, reading returns an empty
 * list and posting is refused with a clear message.
 */

const express = require('express');
const router = express.Router();

const PI_API_BASE = process.env.PI_API_BASE || 'https://api.minepi.com/v2';
const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const OWNERS = (process.env.REVIEW_OWNER_USERNAMES || 'ENGYSAFAA')
  .split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);

const MAX_BODY = 500;
const MIN_BODY = 10;
const MAX_PER_DAY = 3;
const MAX_PENDING = 2;

const fail = (res, status, code, error) => res.status(status).json({ success: false, code, error });
async function readJson(response) { return response.json().catch(() => ({})); }

function dbConfigured() {
  let secure = false;
  try { secure = new URL(SUPABASE_URL).protocol === 'https:'; } catch (e) { secure = false; }
  return secure && !!SUPABASE_KEY;
}

async function db(path, method, body) {
  const response = await fetch(SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/' + path, {
    method: method || 'GET',
    headers: {
      apikey: SUPABASE_KEY,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Prefer: 'return=representation'
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await readJson(response);
  if (!response.ok) {
    const error = new Error('Reviews database request failed.');
    error.status = response.status;
    throw error;
  }
  return data;
}

async function authenticatePi(req, res) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) { fail(res, 401, 'PI_AUTH_REQUIRED', 'Sign in with Pi first.'); return null; }
  const token = auth.slice(7).trim();
  if (!token || token.length > 4000) { fail(res, 401, 'PI_AUTH_INVALID', 'Pi access token is invalid.'); return null; }
  try {
    const response = await fetch(PI_API_BASE + '/me', { headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' } });
    const user = await readJson(response);
    if (!response.ok || !user.uid) { fail(res, 401, 'PI_AUTH_REJECTED', 'Pi identity could not be verified.'); return null; }
    return user;
  } catch (e) { fail(res, 503, 'PI_AUTH_UNAVAILABLE', 'Pi identity service is unavailable.'); return null; }
}

function isOwner(user) {
  return !!(user && typeof user.username === 'string' && OWNERS.indexOf(user.username.toLowerCase()) !== -1);
}

function cleanText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

function maskName(name) {
  const s = String(name || '').trim();
  if (!s) return 'Pi user';
  return s.slice(0, 2) + '***';
}

/* Public list: approved reviews only. */
router.get('/', async (req, res) => {
  if (!dbConfigured()) return res.json({ success: true, configured: false, reviews: [] });
  try {
    const rows = await db('reviews?status=eq.approved&select=id,rating,body,pi_username,created_at&order=created_at.desc&limit=50', 'GET');
    const reviews = (Array.isArray(rows) ? rows : []).map((r) => ({
      id: r.id, rating: r.rating, body: r.body, author: maskName(r.pi_username), date: String(r.created_at || '').slice(0, 10)
    }));
    return res.json({ success: true, configured: true, reviews });
  } catch (e) {
    return res.status(502).json({ success: false, code: 'REVIEWS_UNAVAILABLE', error: 'Reviews are unavailable right now.', upstreamStatus: e.status || null });
  }
});

/* Post a review. It stays hidden until the owner approves it. */
router.post('/', async (req, res) => {
  if (!dbConfigured()) return fail(res, 503, 'REVIEWS_NOT_CONFIGURED', 'Reviews are not open yet.');
  const user = await authenticatePi(req, res);
  if (!user) return;
  const rating = Number(req.body && req.body.rating);
  const body = cleanText(req.body && req.body.body);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return fail(res, 400, 'INVALID_RATING', 'Choose a rating from 1 to 5 stars.');
  if (body.length < MIN_BODY || body.length > MAX_BODY) return fail(res, 400, 'INVALID_TEXT', 'Write between ' + MIN_BODY + ' and ' + MAX_BODY + ' characters.');
  if (/https?:\/\/|www\.|@[a-z0-9_.-]+\.[a-z]{2,}/i.test(body)) return fail(res, 400, 'LINKS_NOT_ALLOWED', 'Please do not include links or email addresses.');
  try {
    const uid = encodeURIComponent(String(user.uid));
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const recent = await db('reviews?pi_uid=eq.' + uid + '&created_at=gte.' + encodeURIComponent(since) + '&select=id,status', 'GET');
    const list = Array.isArray(recent) ? recent : [];
    if (list.length >= MAX_PER_DAY) return fail(res, 429, 'REVIEW_LIMIT', 'You can send up to ' + MAX_PER_DAY + ' reviews per day.');
    if (list.filter((r) => r.status === 'pending').length >= MAX_PENDING) return fail(res, 429, 'REVIEW_PENDING_LIMIT', 'You already have reviews waiting for approval.');
    await db('reviews', 'POST', { pi_uid: String(user.uid), pi_username: String(user.username || '').slice(0, 60), rating, body, status: 'pending' });
    return res.status(201).json({ success: true, message: 'Thank you. Your review will appear after the owner approves it.' });
  } catch (e) {
    return fail(res, 502, 'REVIEWS_UNAVAILABLE', 'Your review could not be saved. Please try again later.');
  }
});

/* Owner only: list pending reviews. */
router.get('/pending', async (req, res) => {
  if (!dbConfigured()) return fail(res, 503, 'REVIEWS_NOT_CONFIGURED', 'Reviews are not open yet.');
  const user = await authenticatePi(req, res);
  if (!user) return;
  if (!isOwner(user)) return fail(res, 403, 'NOT_OWNER', 'Only the owner can moderate reviews.');
  try {
    const rows = await db('reviews?status=eq.pending&select=id,rating,body,pi_username,created_at&order=created_at.asc&limit=50', 'GET');
    return res.json({ success: true, pending: Array.isArray(rows) ? rows : [] });
  } catch (e) {
    return res.status(502).json({ success: false, code: 'REVIEWS_UNAVAILABLE', error: 'Reviews are unavailable right now.', upstreamStatus: e.status || null });
  }
});

/* Owner only: approve or reject one review. */
router.post('/:id/moderate', async (req, res) => {
  if (!dbConfigured()) return fail(res, 503, 'REVIEWS_NOT_CONFIGURED', 'Reviews are not open yet.');
  const user = await authenticatePi(req, res);
  if (!user) return;
  if (!isOwner(user)) return fail(res, 403, 'NOT_OWNER', 'Only the owner can moderate reviews.');
  const id = String(req.params.id || '');
  const action = req.body && req.body.action;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, 'INVALID_ID', 'Invalid review.');
  if (action !== 'approve' && action !== 'reject') return fail(res, 400, 'INVALID_ACTION', 'Choose approve or reject.');
  try {
    const rows = await db('reviews?id=eq.' + id, 'PATCH', { status: action === 'approve' ? 'approved' : 'rejected', moderated_at: new Date().toISOString() });
    if (!Array.isArray(rows) || !rows.length) return fail(res, 404, 'NOT_FOUND', 'Review not found.');
    return res.json({ success: true, status: rows[0].status });
  } catch (e) {
    return fail(res, 502, 'REVIEWS_UNAVAILABLE', 'The change could not be saved.');
  }
});

module.exports = router;
