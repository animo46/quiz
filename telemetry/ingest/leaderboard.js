// Leaderboards, served by kg-ingest alongside the play counts (same D1 database).
//
//   GET  /lb?board=year-2026&uid=...   the top 50 named entries, plus this browser's own entry and rank
//                                      (boards: year-2026, and month-2026-11 and so on for Quiz of the Month)
//   POST /lb  { board, uid, name, found, total, ms }   this browser's score, once per board
//
// One entry per browser per board: a second POST for the same uid is refused (409), so a score can't be
// replaced. Names are checked by cleanName below. Names are only ever shown as text (textContent), never as HTML.
// Scores come from the player's browser, so treat the board as for fun: a determined player could send a
// made-up score. The checks below only refuse scores that couldn't happen in the real quiz. To take an entry off
// the board, use the Leaderboard section of the admin dashboard (kg-admin).

import { ensureSchema } from '../schema.js';

// Each board and its number of questions: Quiz of the Year, and a board per Quiz of the Month (month-2026-11)
const BOARDS = new Map([['year-2026', { total: 40 }]]);
const FIRST_MONTH = '2026-11';
/** A Quiz of the Month board only for a month that has a quiz: from the first one up to this month, no December. */
const monthBoard = (name, now = new Date()) => {
  const m = /^month-(20\d\d-(0[1-9]|1[0-2]))$/.exec(name ?? '');
  if (!m || m[2] === '12') return null;
  return m[1] >= FIRST_MONTH && m[1] <= now.toISOString().slice(0, 7) ? { total: 15 } : null;
};
export const boardFor = (name, now) => BOARDS.get(name) || monthBoard(name, now);
const ID = /^[A-Za-z0-9-]{8,64}$/;
const NAME = /^[\p{L}\p{N}][\p{L}\p{N} .'’\-_!?&]{0,19}$/u;
const TOP = 50;
const SECOND = 1000;
const QUESTION_MS = 30 * SECOND; // each question has 30 seconds
const MIN_MS_PER_POINT = SECOND; // no one types a right answer in under a second

// Refused anywhere in a name, ignoring spaces and punctuation. Kept to words that don't sit inside ordinary
// names (Hancock, Dickens), so it only catches the obvious.
const RUDE = ['fuck', 'fck', 'shit', 'cunt', 'bitch', 'wank', 'twat', 'nigg', 'nazi', 'hitler', 'penis', 'vagina',
  'pussy', 'whore', 'slut', 'bastard', 'asshole', 'arsehole', 'retard', 'faggot', 'dildo', 'blowjob', 'jizz', 'porn',
  'paedophile', 'pedophile', 'kkk', 'molest', 'tosser', 'bollock', 'boobs', 'motherf'];
// Refused only as a whole word, as they sit inside ordinary names (Dickens, Hancock, Titus, Cassidy, Grape, Therapist)
const RUDE_WORDS = new Set(['dick', 'dicks', 'cock', 'cocks', 'fag', 'fags', 'tit', 'tits', 'cum', 'ass', 'arse',
  'rape', 'rapist', 'sex', 'anal', 'knob', 'prick', 'piss', 'spunk', 'paedo', 'pedo', 'heil']);
// Names that would look like the site speaking
const RESERVED = ['admin', 'moderator', 'official', 'trivia', 'knowledgegen', 'staff', 'system'];

// Letters from other alphabets that look like Latin ones (Cyrillic, Greek), so “fuсk” with a Cyrillic с is caught
const LOOKALIKE = {
  а: 'a', в: 'b', е: 'e', һ: 'h', і: 'i', ј: 'j', к: 'k', м: 'm', н: 'h', о: 'o', р: 'p', с: 'c', т: 't', у: 'y',
  х: 'x', ѕ: 's', ԁ: 'd', ӏ: 'l', α: 'a', β: 'b', ε: 'e', η: 'n', ι: 'i', κ: 'k', ν: 'v', ο: 'o', ρ: 'p', τ: 't',
  υ: 'u', χ: 'x', ω: 'w',
};
// Digits used as letters (sh1t, 5lut)
const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', 9: 'g' };

const script = c => /\p{Script=Latin}/u.test(c) ? 'latin' : /\p{Script=Cyrillic}/u.test(c) ? 'cyrillic'
  : /\p{Script=Greek}/u.test(c) ? 'greek' : null;

/** The name to store, or null if it can't go on the board. */
export const cleanName = raw => {
  // NFKC turns fullwidth and “mathematical” letters (Ｆ, 𝐟) into plain ones, so they can't slip past the checks
  const name = String(raw ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim();
  if (!NAME.test(name)) return null;
  // Latin mixed with Cyrillic or Greek is almost always someone dodging the filter or copying another name
  const scripts = new Set([...name].map(script).filter(Boolean));
  if (scripts.size > 1) return null;
  // No links: “site.com”, “www…”, “http…”
  if (/\.[a-z]{2,}\b/i.test(name) || /\b(www|https?)\b/i.test(name)) return null;
  const lower = [...name.toLowerCase()].map(c => LOOKALIKE[c] || c).join('')
    .normalize('NFD').replace(/\p{M}/gu, '');
  const words = lower.split(/[^a-z0-9]+/).filter(Boolean);
  const forms = [lower, lower.replace(/[0-9]/g, d => LEET[d] || d)];
  for (const form of forms) {
    const flat = form.replace(/[^a-z]/g, '');
    if (RUDE.some(w => flat.includes(w)) || RESERVED.some(w => flat.startsWith(w) && flat.length <= w.length + 2)) return null;
  }
  const leetWords = words.map(w => w.replace(/[0-9]/g, d => LEET[d] || d));
  if ([...words, ...leetWords].some(w => RUDE_WORDS.has(w))) return null;
  return name;
};

/** The score as stored, or null if it couldn't have happened in the real quiz. */
export const cleanScore = (body, board) => {
  const total = body.total;
  const found = Number(body.found);
  const halves = found * 2;
  const ms = Math.round(Number(body.ms));
  if (total !== board.total || !Number.isInteger(halves) || halves < 0 || halves > total * 2) return null;
  // Time is the sum of the time spent on each question, each at most 30 seconds (a little slack for rounding)
  if (!Number.isFinite(ms) || ms > total * QUESTION_MS + 5 * SECOND) return null;
  if (ms < Math.floor(found) * MIN_MS_PER_POINT) return null;
  return { halves, total, ms };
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
  const score = cleanScore(body, board);
  if (!score) return json(400, { error: 'bad request' }, origin);
  const done = await db.prepare(
    'INSERT INTO leaderboard (board, uid, name, halves, total, ms, ts) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (board, uid) DO NOTHING'
  ).bind(body.board, body.uid, name, score.halves, score.total, score.ms, Date.now()).run();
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
