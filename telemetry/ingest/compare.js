// How everyone did in one game, for the comparison on the results screen, served by kg-ingest:
//
//   GET /compare?quiz=monarchs&game=all
//     { rounds, players, scores: [[found, total, players], ...], items: [[name, seen, got], ...] }
//     or {} until enough people have played
//
// Totals only: nothing about any one player. `scores` counts each player once, at their best. Rounds with nothing
// right are left out (someone having a look). The answer is worked out at most once an hour for each game.

import { ensureSchema } from '../schema.js';

const MIN_ROUNDS = 50;
const MIN_PLAYERS = 20;
const MIN_SEEN = 20;       // an answer's percentage needs this many rounds behind it
const MAX_ROUNDS = 2000;   // the latest rounds, for the percentages
const KEEP_MS = 3600000;
const SLUG = /^[a-z0-9-]{1,40}$/;

async function work(db, quiz, game) {
  const [{ results: [{ rounds }] }, { results: scores }, { results: items }] = await db.batch([
    db.prepare("SELECT COUNT(*) AS rounds FROM events WHERE quiz = ? AND type = 'finish' AND game = ? AND found > 0").bind(quiz, game),
    db.prepare(
      `SELECT found, total, COUNT(*) AS n FROM (
         SELECT total, MAX(found) AS found FROM events
         WHERE quiz = ? AND type = 'finish' AND game = ? AND found > 0 GROUP BY uid, total)
       GROUP BY total, found ORDER BY total, found`
    ).bind(quiz, game),
    db.prepare(
      `SELECT json_extract(j.value, '$[0]') AS name, COUNT(*) AS seen, SUM(json_extract(j.value, '$[1]') IN ('r', 'c')) AS got
       FROM (SELECT r.items FROM rounds r JOIN events e ON e.id = r.event_id
             WHERE r.quiz = ? AND r.game = ? AND e.found > 0 ORDER BY r.event_id DESC LIMIT ${MAX_ROUNDS}) AS x, json_each(x.items) AS j
       GROUP BY name HAVING seen >= ${MIN_SEEN} LIMIT 1000`
    ).bind(quiz, game),
  ]);
  const players = scores.reduce((sum, s) => sum + s.n, 0);
  if (rounds < MIN_ROUNDS || players < MIN_PLAYERS) return {};
  return { rounds, players, scores: scores.map(s => [s.found, s.total, s.n]), items: items.map(i => [i.name, i.seen, i.got]) };
}

export async function compare(request, env, ctx, origin) {
  const headers = { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' };
  if (request.method !== 'GET') return new Response(null, { status: 405, headers });
  const { searchParams } = new URL(request.url);
  const quiz = searchParams.get('quiz') ?? '';
  const game = searchParams.get('game') ?? '';
  if (!SLUG.test(quiz) || !SLUG.test(game)) return new Response(null, { status: 400, headers });
  await ensureSchema(env.DB);
  const kept = await env.DB.prepare('SELECT ts, body FROM comparisons WHERE quiz = ? AND game = ?').bind(quiz, game).first();
  let body = kept && Date.now() - kept.ts < KEEP_MS ? kept.body : null;
  if (!body) {
    body = JSON.stringify(await work(env.DB, quiz, game));
    // Only for games with something to say, so made-up names can't fill the table
    if (body !== '{}') {
      ctx.waitUntil(env.DB.prepare('INSERT OR REPLACE INTO comparisons (quiz, game, ts, body) VALUES (?, ?, ?, ?)')
        .bind(quiz, game, Date.now(), body).run().catch(err => console.error('comparison not kept', err.message)));
    }
  }
  return new Response(body, { headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=600' } });
}
