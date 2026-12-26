// Moving scores to another phone or browser, served by kg-ingest:
//
//   POST /move  { scores }      keeps a copy of the player's scores and answers with { code }
//   GET  /move?code=KX7P42QM    { scores }, for 24 hours; 404 after that, or for a code that never was
//
// `scores` is { [quiz]: { [game]: { plays, best, last, sum, ticks } } } and nothing else: no id, so a copy can't be tied to
// anyone's play counts. Anyone with the code can read it, so it's long enough not to be guessed (31^8) and tries are
// rate limited in worker.js.

import { ensureSchema } from '../schema.js';

const DAY_MS = 86400000;
const MAX_BODY = 96 * 1024;
const LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // none that look alike (0 O, 1 I L)
const CODE = new RegExp(`^[${LETTERS}]{8}$`);
const QUIZ = /^[a-z0-9-]{1,40}$/;
const GAME = /^[A-Za-z0-9:_.\-]{1,64}$/;

const makeCode = () => [...crypto.getRandomValues(new Uint32Array(8))].map(n => LETTERS[n % LETTERS.length]).join('');
const TICK = /^[a-z0-9-]{1,60}$/; // something got right: a bird, an artwork, a day
const num = (v, max) => typeof v === 'number' && v >= 0 && v <= max;
const plain = o => o && typeof o === 'object' && !Array.isArray(o);

const cleanResult = r => (plain(r) && num(r.found, 10000) && num(r.total, 10000) && num(r.ms, 1e10) && num(r.at, 1e14)
  ? { found: r.found, wrong: num(r.wrong, 1e6) ? r.wrong : 0, total: r.total, ms: r.ms, gaveUp: r.gaveUp === true, at: r.at } : null);

/** The scores with only the fields expected, or null if there are none. */
export function cleanScores(scores) {
  if (!plain(scores)) return null;
  const out = {};
  for (const [quiz, games] of Object.entries(scores).slice(0, 100)) {
    if (!QUIZ.test(quiz) || !plain(games)) continue;
    for (const [game, r] of Object.entries(games).slice(0, 200)) {
      if (!GAME.test(game) || !plain(r) || !Number.isInteger(r.plays) || r.plays < 1 || r.plays > 1e6) continue;
      (out[quiz] ||= {})[game] = {
        plays: r.plays,
        best: cleanResult(r.best),
        last: cleanResult(r.last),
        ...(plain(r.sum) && num(r.sum.found, 1e9) && num(r.sum.total, 1e9) ? { sum: { found: r.sum.found, total: r.sum.total } } : {}),
        ...(Array.isArray(r.ticks) ? { ticks: r.ticks.filter(t => typeof t === 'string' && TICK.test(t)).slice(0, 1000) } : {}),
      };
    }
  }
  return Object.keys(out).length ? out : null;
}

export async function move(request, env, origin) {
  const headers = { 'Access-Control-Allow-Origin': origin, Vary: 'Origin', 'Cache-Control': 'no-store', 'Content-Type': 'application/json; charset=utf-8' };
  const answer = (status, data) => new Response(JSON.stringify(data), { status, headers });
  const now = Date.now();

  if (request.method === 'GET') {
    const code = new URL(request.url).searchParams.get('code') ?? '';
    if (!CODE.test(code)) return answer(404, {});
    await ensureSchema(env.DB);
    const row = await env.DB.prepare('SELECT body FROM moves WHERE code = ? AND ts > ?').bind(code, now - DAY_MS).first();
    return row ? new Response(row.body, { headers }) : answer(404, {});
  }

  if (request.method === 'POST') {
    const text = await request.text();
    if (text.length > MAX_BODY) return answer(413, {});
    let scores;
    try { scores = cleanScores(JSON.parse(text).scores); } catch { scores = null; }
    if (!scores) return answer(400, {});
    await ensureSchema(env.DB);
    const code = makeCode();
    await env.DB.batch([
      env.DB.prepare('DELETE FROM moves WHERE ts <= ?').bind(now - DAY_MS),
      env.DB.prepare('INSERT INTO moves (code, ts, body) VALUES (?, ?, ?)').bind(code, now, JSON.stringify({ scores })),
    ]);
    return answer(200, { code });
  }
  return answer(405, {});
}
