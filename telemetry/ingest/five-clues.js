// Changes to The Daily Five's daily games made on the admin page, served by kg-ingest:
//
//   GET /five-clues    { games: { '2026-12-26': { kind, title, clues, forms, wiki }, … } }
//
// Only days up to today (UK time), so a game still to come can't be read here. A day that isn't listed is played as it's
// written in quizzes/five-clues/data.js.

import { ensureSchema } from '../schema.js';
import { today } from '../../quizzes/five-clues/schedule.js';

export async function fiveClues(request, env, origin) {
  const headers = { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' };
  if (request.method !== 'GET') return new Response(null, { status: 405, headers });
  await ensureSchema(env.DB);
  const { results } = await env.DB.prepare('SELECT day, body FROM five_clues WHERE day <= ? ORDER BY day').bind(today()).all();
  const games = Object.fromEntries(results.map(r => [r.day, JSON.parse(r.body)]));
  return new Response(JSON.stringify({ games }), {
    // Short, so a change made today is with players within a minute or so
    headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60' },
  });
}
