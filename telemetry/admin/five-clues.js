// The Daily Five on the admin page: every daily game, as written in quizzes/five-clues/data.js or changed here. A change
// is a row in the five_clues table for that day, and wins over the written one; taking the row away puts it back.

import { ensureSchema } from '../schema.js';
import { KINDS } from '../../quizzes/five-clues/data.js';
import { MAX_CLUE, problemsWith, tidyGame } from '../../quizzes/five-clues/rules.js';
import { addDays, isDay, today, writtenGames } from '../../quizzes/five-clues/schedule.js';

async function load(db) {
  await ensureSchema(db);
  const written = writtenGames();
  const { results } = await db.prepare('SELECT day, ts, body FROM five_clues').all();
  const changed = Object.fromEntries(results.map(r => [r.day, JSON.parse(r.body)]));
  const days = [...new Set([...Object.keys(written), ...Object.keys(changed)])].sort();
  return { written, changed, days, next: addDays(days.at(-1), 1) };
}

/** Everything the page shows. `next` is the first day with no game yet. */
export async function listGames(db) {
  const { written, changed, days, next } = await load(db);
  return {
    today: today(), next, kinds: KINDS, maxClue: MAX_CLUE,
    games: days.map(day => ({ day, ...(changed[day] || written[day]), changed: Boolean(changed[day]), written: Boolean(written[day]) })),
  };
}

/**
 * Saves a day's game: { day, game }. With `game` null it takes the change away: a written game goes back to how it was,
 * and an added one goes (only the last, and only before its day, so there's never a gap). Returns {} or { problems }.
 */
export async function changeGame(db, { day, game } = {}) {
  if (!isDay(day)) return { problems: ['That isn’t a day.'] };
  const { written, changed, days, next } = await load(db);
  if (game === null) {
    if (!changed[day]) return {};
    if (!written[day] && (day !== days.at(-1) || day <= today())) return { problems: ['Only the last game can be taken off, before its day.'] };
    await db.prepare('DELETE FROM five_clues WHERE day = ?').bind(day).run();
    return {};
  }
  if (!days.includes(day) && day !== next) return { problems: [`The next free day is ${next}.`] };
  const tidy = tidyGame(game);
  const problems = problemsWith(tidy);
  if (problems.length) return { problems };
  await db.prepare('INSERT OR REPLACE INTO five_clues (day, ts, body) VALUES (?, ?, ?)').bind(day, Date.now(), JSON.stringify(tidy)).run();
  return {};
}
