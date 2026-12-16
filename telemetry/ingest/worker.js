// KnowledgeGen telemetry: the public endpoint the site sends play events to. Write-only for events: it has no
// way to read them back. It also serves the Quiz of the Year leaderboard at /lb (leaderboard.js), which players
// read and add their own score to. Reading events is done by the separate admin Worker, which sits behind Cloudflare Access.
//
// Abuse resistance: only POST /e, only from the site's own origin, a 1 KB body limit, strict validation
// (anything unexpected is dropped), and a rate limit per IP address. The IP is used for the rate limit in
// memory only and is never stored.

import { ensureSchema } from '../schema.js';
import { leaderboard } from './leaderboard.js';

const MAX_BODY = 1024;
const RETENTION_DAYS = 396; // about 13 months
const TYPES = new Set(['visit', 'start', 'finish']);
const DEVICES = new Set(['phone', 'tablet', 'desktop']);
const ID = /^[A-Za-z0-9-]{8,64}$/;
const SLUG = /^[a-z0-9-]{1,40}$/;
const GAME = /^[A-Za-z0-9:_.\-]{1,64}$/;

const int = (v, max) => (Number.isInteger(v) && v >= 0 && v <= max ? v : null);

function clean(e) {
  if (!e || typeof e !== 'object' || e.v !== 1) return null;
  if (!TYPES.has(e.type) || !ID.test(e.uid ?? '') || !SLUG.test(e.quiz ?? '')) return null;
  const row = {
    type: e.type,
    uid: e.uid,
    sid: ID.test(e.sid ?? '') ? e.sid : null,
    quiz: e.quiz,
    game: null, found: null, wrong: null, total: null, ms: null, gave_up: null,
    device: DEVICES.has(e.device) ? e.device : null,
    standalone: e.standalone === true ? 1 : 0,
  };
  if (e.type !== 'visit') {
    if (!GAME.test(String(e.game ?? ''))) return null;
    row.game = String(e.game);
  }
  if (e.type === 'finish') {
    row.total = int(e.total, 10000);
    row.found = int(e.found, 10000);
    if (row.total === null || row.found === null || row.found > row.total) return null;
    row.wrong = int(e.wrong ?? 0, 100000) ?? 0;
    row.ms = int(e.ms, 24 * 3600 * 1000);
    row.gave_up = e.gaveUp === true ? 1 : 0;
  }
  return row;
}

function allowedOrigins(env) {
  return (env.ALLOWED_ORIGINS || 'https://triv-ia.app,https://www.triv-ia.app,https://animo46.github.io').split(',').map(s => s.trim()).filter(Boolean);
}

const reply = (status, origin) => new Response(null, {
  status,
  headers: {
    ...(origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}),
    'Cache-Control': 'no-store',
  },
});

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/e' && url.pathname !== '/lb') return reply(404);
    const origin = request.headers.get('Origin');
    if (!origin || !allowedOrigins(env).includes(origin)) return reply(403);
    if (url.pathname === '/lb') {
      // Leaderboards (leaderboard.js): rate limited like events, the IP never stored
      if (env.LIMITER && request.method !== 'OPTIONS') {
        const { success } = await env.LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
        if (!success) return reply(429, origin);
      }
      // Adding a score: a tighter limit, so one address can't fill a board with made-up entries
      if (env.LB_LIMITER && request.method === 'POST') {
        const { success } = await env.LB_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
        if (!success) return reply(429, origin);
      }
      return leaderboard(request, env, origin);
    }
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin',
      } });
    }
    if (request.method !== 'POST') return reply(405, origin);

    // Rate limit per IP (in memory at Cloudflare; the IP is not stored)
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (env.LIMITER) {
      const { success } = await env.LIMITER.limit({ key: ip });
      if (!success) return reply(429, origin);
    }

    const length = Number(request.headers.get('Content-Length') || 0);
    if (length > MAX_BODY) return reply(413, origin);
    const text = await request.text();
    if (text.length > MAX_BODY) return reply(413, origin);
    let row;
    try { row = clean(JSON.parse(text)); } catch { row = null; }
    if (!row) return reply(400, origin);

    const now = Date.now();
    const country = typeof request.cf?.country === 'string' && /^[A-Z]{2}$/.test(request.cf.country) ? request.cf.country : null;
    ctx.waitUntil((async () => {
      await ensureSchema(env.DB);
      await env.DB.prepare(
        `INSERT INTO events (ts, day, uid, sid, type, quiz, game, found, wrong, total, ms, gave_up, device, standalone, country)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(now, new Date(now).toISOString().slice(0, 10), row.uid, row.sid, row.type, row.quiz, row.game,
        row.found, row.wrong, row.total, row.ms, row.gave_up, row.device, row.standalone, country).run();
    })().catch(err => console.error('insert failed', err.message)));
    return reply(204, origin);
  },

  // Daily: delete events older than the retention period
  async scheduled(event, env) {
    await ensureSchema(env.DB);
    await env.DB.prepare('DELETE FROM events WHERE ts < ?').bind(Date.now() - RETENTION_DAYS * 86400000).run();
  },
};
