// Leaderboards, served by kg-ingest alongside the play counts (same D1 database).
//
//   GET  /lb?board=year-2026&uid=...   the top 50 named entries, plus this browser's own entry and rank
//                                      (boards: year-2026, and month-2026-11 and so on for Quiz of the Month)
//   POST /lb  { board, uid, name, found, total, ms }   this browser's score, once per board
//
// One entry per browser per board: a second POST for the same uid is refused (409), so a score can't be
// replaced. Names are 1 to 20 letters, numbers, spaces and a little punctuation, and a short list of rude
// words is refused. Scores come from the player's browser, so treat the board as for fun: a determined
// player could send a made-up score. To take an entry off the board, set hidden = 1 in the D1 console.

import { ensureSchema } from '../schema.js';

// Each board and its number of questions: Quiz of the Year, and a board per Quiz of the Month (month-2026-11)
const BOARDS = new Map([['year-2026', { total: 40 }]]);
const boardFor = name => BOARDS.get(name) || (/^month-20\d\d-(0[1-9]|1[0-2])$/.test(name ?? '') ? { total: 15 } : null);
const ID = /^[A-Za-z0-9-]{8,64}$/;
const NAME = /^[\p{L}\p{N}][\p{L}\p{N} .'’\-_!?&]{0,19}$/u;
const TOP = 50;
// Refused anywhere in a name, ignoring spaces and punctuation. Kept short, and without words that sit inside
// ordinary names (Hancock, Dickens), so it only catches the obvious.
const RUDE = ['fuck', 'shit', 'cunt', 'bitch', 'wank', 'twat', 'nigg', 'nazi', 'hitler', 'penis', 'vagina', 'pussy', 'whore', 'slut', 'bastard', 'asshole', 'retard'];

export const cleanName = raw => {
  const name = String(raw ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
  if (!NAME.test(name)) return null;
  const flat = name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  if (RUDE.some(w => flat.includes(w))) return null;
  return name;
};

const json = (status, body, origin) => new Response(body === undefined ? null : JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    ...(origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}),
  },
});

async function list(db, board, uid, origin) {
  const top = await db.prepare(
    `SELECT name, halves, total, ms, uid = ? AS me FROM leaderboard
     WHERE board = ? AND hidden = 0 AND name IS NOT NULL ORDER BY halves DESC, ms ASC LIMIT ?`
  ).bind(uid || '', board, TOP).all();
  let mine = null;
  if (uid && ID.test(uid)) {
    const row = await db.prepare('SELECT name, halves, total, ms, hidden FROM leaderboard WHERE board = ? AND uid = ?').bind(board, uid).first();
    if (row) {
      const ahead = await db.prepare(
        `SELECT COUNT(*) AS n FROM leaderboard WHERE board = ? AND hidden = 0 AND name IS NOT NULL
         AND (halves > ? OR (halves = ? AND ms < ?))`
      ).bind(board, row.halves, row.halves, row.ms).first();
      mine = { name: row.name, halves: row.halves, total: row.total, ms: row.ms, rank: row.name && !row.hidden ? ahead.n + 1 : null };
    }
  }
  const count = await db.prepare('SELECT COUNT(*) AS n FROM leaderboard WHERE board = ? AND hidden = 0 AND name IS NOT NULL').bind(board).first();
  return json(200, {
    board,
    players: count.n,
    top: top.results.map(r => ({ name: r.name, halves: r.halves, total: r.total, ms: r.ms, me: r.me === 1 })),
    mine,
  }, origin);
}

async function submit(db, body, origin) {
  const board = boardFor(body?.board);
  if (!board || !ID.test(body.uid ?? '')) return json(400, { error: 'bad request' }, origin);
  const name = cleanName(body.name);
  if (!name) return json(422, { error: 'name' }, origin);
  const total = body.total;
  const halves = Math.round(Number(body.found) * 2);
  const ms = Math.round(Number(body.ms));
  if (total !== board.total || !Number.isInteger(halves) || halves < 0 || halves > total * 2
    || !Number.isFinite(ms) || ms < 0 || ms > 24 * 3600 * 1000) return json(400, { error: 'bad request' }, origin);
  const done = await db.prepare(
    'INSERT INTO leaderboard (board, uid, name, halves, total, ms, ts) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (board, uid) DO NOTHING'
  ).bind(body.board, body.uid, name, halves, total, ms, Date.now()).run();
  if (!done.meta.changes) return json(409, { error: 'already on the board' }, origin);
  return list(db, body.board, body.uid, origin);
}

/** Handles /lb. `origin` has already been checked against the site's origins. */
export async function leaderboard(request, env, origin) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: {
      'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST',
      'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin',
    } });
  }
  await ensureSchema(env.DB);
  if (request.method === 'GET') {
    const url = new URL(request.url);
    const board = url.searchParams.get('board');
    if (!boardFor(board)) return json(404, { error: 'no such board' }, origin);
    return list(env.DB, board, url.searchParams.get('uid'), origin);
  }
  if (request.method === 'POST') {
    const text = await request.text();
    if (text.length > 512) return json(413, { error: 'too big' }, origin);
    let body;
    try { body = JSON.parse(text); } catch { return json(400, { error: 'bad request' }, origin); }
    return submit(env.DB, body, origin);
  }
  return json(405, { error: 'method' }, origin);
}
