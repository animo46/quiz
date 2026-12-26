// KnowledgeGen telemetry: the public endpoint the site sends play events to. Write-only for events: it has no
// way to read them back, only totals for a whole game at /compare (compare.js). At /move
// (move.js) it holds a player's scores for a day while they move them to another phone. It also serves the Quiz of the Year leaderboard at /lb (leaderboard.js), which players
// read and add their own score to. Reading events is done by the separate admin Worker, which sits behind Cloudflare Access.
//
// It serves changes to The Daily Five's daily games at /five-clues (five-clues.js), up to today's.
//
// It takes messages from the feedback form at /feedback (feedback.js), and can't read them back.
//
// It also takes visit counts from Le Tour 2027 at /tour (tour.js), from that site's origin only.
//
// Abuse resistance: only POST /e, only from the site's own origin, a 1 KB body limit (32 KB for a finished round
// with its questions), strict validation
// (anything unexpected is dropped), and a rate limit per IP address. The IP is used for the rate limit in
// memory only and is never stored.

import { ensureSchema } from '../schema.js';
import { leaderboard } from './leaderboard.js';
import { tourEvent } from './tour.js';
import { compare } from './compare.js';
import { move } from './move.js';
import { fiveClues } from './five-clues.js';
import { saveFeedback } from './feedback.js';

const MAX_BODY = 1024;
const MAX_FINISH_BODY = 32 * 1024; // a finished round lists every question, up to MAX_ITEMS
const MAX_ITEMS = 500;
const OUTCOMES = new Set(['r', 'c', 'w', 's', 't', 'm']); // see js/shared/telemetry.js
const MAX_TYPED = 5;     // typed answers kept per question
const MAX_MISSES = 100;  // list-quiz wrong guesses per round
const RETENTION_DAYS = 396; // about 13 months
const TYPES = new Set(['visit', 'start', 'finish', 'claim']);
const DEVICES = new Set(['phone', 'tablet', 'desktop']);
const ID = /^[A-Za-z0-9-]{8,64}$/;
const SLUG = /^[a-z0-9-]{1,40}$/;
const HOST = /^[a-z0-9.-]{1,80}$/;
const TAG = /^[a-z0-9._-]{1,40}$/;
const GAME = /^[A-Za-z0-9:_.\-]{1,64}$/;

const int = (v, max) => (Number.isInteger(v) && v >= 0 && v <= max ? v : null);

// What the player typed: short strings only (js/shared/telemetry.js trims them to 40 characters)
const typedOk = (list, max) => Array.isArray(list) && list.length <= max
  && list.every(t => typeof t === 'string' && t.length >= 1 && t.length <= 40);

// How each question went: [[name, outcome, typed?], ...]. Anything malformed drops the list, not the round.
function cleanItems(items) {
  if (!Array.isArray(items) || !items.length || items.length > MAX_ITEMS) return null;
  for (const i of items) {
    if (!Array.isArray(i) || i.length < 2 || i.length > 3 || typeof i[0] !== 'string' || !i[0] || i[0].length > 80
      || !OUTCOMES.has(i[1]) || (i.length === 3 && !typedOk(i[2], MAX_TYPED))) return null;
  }
  return JSON.stringify(items.map(([name, outcome, typed]) => (typed?.length ? [name, outcome, typed] : [name, outcome])));
}

// Wrong guesses in a list quiz, not tied to one question
const cleanMisses = misses => (typedOk(misses, MAX_MISSES) && misses.length ? JSON.stringify(misses) : null);

// One name per site: phone, app and link-checking addresses are filed under the main one
const SAME_SITE = {
  'com.reddit.frontpage': 'reddit.com', 'com.google.android.gm': 'mail.google.com',
  'com.google.android.googlequicksearchbox': 'google.com', 'com.facebook.katana': 'facebook.com',
  'com.linkedin.android': 'linkedin.com', 'lnkd.in': 'linkedin.com', 't.co': 'x.com', 'twitter.com': 'x.com',
};
function cleanHost(ref) {
  if (typeof ref !== 'string' || !HOST.test(ref)) return null;
  if (SAME_SITE[ref]) return SAME_SITE[ref];
  if (/^google\.(com?\.)?[a-z]{2,3}$/.test(ref)) return 'google.com';
  return ref.replace(/^(?:[a-z]+\.)(reddit|facebook|instagram|linkedin|x|twitter|duckduckgo|bing)\.com$/, '$1.com').replace(/^twitter\.com$/, 'x.com');
}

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
  if (e.type === 'visit') {
    row.ref = cleanHost(e.ref);
    row.tag = row.ref && TAG.test(e.tag ?? '') ? e.tag : null;
  } else {
    if (!GAME.test(String(e.game ?? ''))) return null;
    row.game = String(e.game);
  }
  if (e.type === 'claim') {
    // Count it?: the answer's name and what was typed for it. Kept in its own table, not with the plays.
    if (typeof e.name !== 'string' || !e.name || e.name.length > 80 || !typedOk([e.typed], 1)) return null;
    row.name = e.name;
    row.typed = e.typed;
  }
  if (e.type === 'finish') {
    row.total = int(e.total, 10000);
    row.found = int(e.found, 10000);
    if (row.total === null || row.found === null || row.found > row.total) return null;
    row.wrong = int(e.wrong ?? 0, 100000) ?? 0;
    row.ms = int(e.ms, 24 * 3600 * 1000);
    row.gave_up = e.gaveUp === true ? 1 : 0;
    row.items = cleanItems(e.items);
    row.misses = row.items ? cleanMisses(e.misses) : null;
  }
  return row;
}

// Each site may only use its own paths
function allowedOrigins(env, pathname) {
  const list = pathname === '/tour'
    ? env.TOUR_ORIGINS || 'https://tour.triv-ia.app'
    : env.ALLOWED_ORIGINS || 'https://triv-ia.app,https://www.triv-ia.app,https://animo46.github.io';
  return list.split(',').map(s => s.trim()).filter(Boolean);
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
    if (!['/e', '/lb', '/compare', '/move', '/tour', '/five-clues', '/feedback'].includes(url.pathname)) return reply(404);
    const origin = request.headers.get('Origin');
    if (!origin || !allowedOrigins(env, url.pathname).includes(origin)) return reply(403);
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
    if (url.pathname === '/move') {
      // Moving scores (move.js): the tighter limit, so codes can't be guessed at speed
      if (env.LB_LIMITER) {
        const { success } = await env.LB_LIMITER.limit({ key: `move:${request.headers.get('CF-Connecting-IP') || 'unknown'}` });
        if (!success) return reply(429, origin);
      }
      try { return await move(request, env, origin); } catch (err) {
        console.error('move failed', err.message);
        return reply(500, origin);
      }
    }
    if (url.pathname === '/feedback') {
      // The feedback form (feedback.js): the tighter limit
      if (env.LB_LIMITER) {
        const { success } = await env.LB_LIMITER.limit({ key: `feedback:${request.headers.get('CF-Connecting-IP') || 'unknown'}` });
        if (!success) return reply(429, origin);
      }
      try { return reply(await saveFeedback(request, env), origin); } catch (err) {
        console.error('feedback failed', err.message);
        return reply(500, origin);
      }
    }
    if (url.pathname === '/compare') {
      if (env.LIMITER) {
        const { success } = await env.LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
        if (!success) return reply(429, origin);
      }
      try { return await compare(request, env, ctx, origin); } catch (err) {
        console.error('comparison failed', err.message);
        return reply(500, origin);
      }
    }
    if (url.pathname === '/five-clues') {
      if (env.LIMITER) {
        const { success } = await env.LIMITER.limit({ key: `five:${request.headers.get('CF-Connecting-IP') || 'unknown'}` });
        if (!success) return reply(429, origin);
      }
      try { return await fiveClues(request, env, origin); } catch (err) {
        console.error('five clues failed', err.message);
        return reply(500, origin);
      }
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

    if (url.pathname === '/tour') return reply(await tourEvent(request, env, ctx), origin);

    const length = Number(request.headers.get('Content-Length') || 0);
    if (length > MAX_FINISH_BODY) return reply(413, origin);
    const text = await request.text();
    if (text.length > MAX_FINISH_BODY) return reply(413, origin);
    let row;
    try { row = clean(JSON.parse(text)); } catch { row = null; }
    if (!row) return reply(400, origin);
    if (text.length > MAX_BODY && !row.items) return reply(413, origin); // only a round's question list may be long

    const now = Date.now();
    const country = typeof request.cf?.country === 'string' && /^[A-Z]{2}$/.test(request.cf.country) ? request.cf.country : null;
    const day = new Date(now).toISOString().slice(0, 10);
    ctx.waitUntil((async () => {
      await ensureSchema(env.DB);
      if (row.type === 'claim') {
        // Once per player for the same answer: tapping again in a later round adds nothing
        return env.DB.prepare('INSERT OR IGNORE INTO claims (day, uid, quiz, game, name, typed) VALUES (?, ?, ?, ?, ?, ?)')
          .bind(day, row.uid, row.quiz, row.game, row.name, row.typed.toLowerCase()).run();
      }
      const event = env.DB.prepare(
        `INSERT INTO events (ts, day, uid, sid, type, quiz, game, found, wrong, total, ms, gave_up, device, standalone, country)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(now, day, row.uid, row.sid, row.type, row.quiz, row.game,
        row.found, row.wrong, row.total, row.ms, row.gave_up, row.device, row.standalone, country);
      if (row.ref) {
        return env.DB.batch([event, env.DB.prepare(
          'INSERT INTO arrivals (event_id, ts, day, uid, sid, quiz, ref, tag) VALUES (last_insert_rowid(), ?, ?, ?, ?, ?, ?, ?)'
        ).bind(now, day, row.uid, row.sid, row.quiz, row.ref, row.tag)]);
      }
      if (!row.items) return event.run();
      // One row per round for its questions, tied to the event (a batch is one transaction, so last_insert_rowid() is the event's)
      return env.DB.batch([event, env.DB.prepare(
        'INSERT INTO rounds (event_id, day, quiz, game, items, misses) VALUES (last_insert_rowid(), ?, ?, ?, ?, ?)'
      ).bind(day, row.quiz, row.game, row.items, row.misses)]);
    })().catch(err => console.error('insert failed', err.message)));
    return reply(204, origin);
  },

  // Daily: delete events (with their arrivals and rounds' questions) and feedback older than the retention period
  async scheduled(event, env) {
    await ensureSchema(env.DB);
    const cutoff = Date.now() - RETENTION_DAYS * 86400000;
    await env.DB.batch([
      env.DB.prepare('DELETE FROM events WHERE ts < ?').bind(cutoff),
      env.DB.prepare('DELETE FROM arrivals WHERE ts < ?').bind(cutoff),
      env.DB.prepare('DELETE FROM tour_events WHERE ts < ?').bind(cutoff),
      env.DB.prepare('DELETE FROM rounds WHERE day < ?').bind(new Date(cutoff).toISOString().slice(0, 10)),
      env.DB.prepare('DELETE FROM feedback WHERE ts < ?').bind(cutoff),
      env.DB.prepare('DELETE FROM moves WHERE ts < ?').bind(Date.now() - 86400000),
      env.DB.prepare('DELETE FROM claims WHERE day < ?').bind(new Date(cutoff).toISOString().slice(0, 10)),
    ]);
  },
};
