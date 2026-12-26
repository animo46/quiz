// The daily games as players get them: the ones in data.js, with any changes made on the admin page, which come from
// the ingest Worker (telemetry/ingest/five-clues.js). The changes are kept in this browser too, for when it's offline.

import { INGEST } from '../../js/shared/telemetry.js';
import { problemsWith } from './rules.js';
import { today, writtenGames } from './schedule.js';

const KEY = 'quiz:five-clues:changes';
const WAIT_MS = 2000; // no longer than this for the changes: the game as written will do

function withChanges(changes) {
  const games = writtenGames();
  for (const [day, game] of Object.entries(changes || {})) if (!problemsWith(game).length) games[day] = game;
  const now = today();
  return new Map(Object.entries(games).filter(([day]) => day <= now).sort(([a], [b]) => (a < b ? -1 : 1)));
}

/** The games up to today, oldest first, as far as this browser knows: a Map of day → { kind, title, clues, forms, wiki }. */
export function knownGames() {
  let kept = null;
  try { kept = JSON.parse(localStorage.getItem(KEY)); } catch { /* storage blocked */ }
  return withChanges(kept);
}

/** The same, with the latest changes. */
export async function latestGames() {
  try {
    const res = await fetch(`${INGEST}/five-clues`, { credentials: 'omit', signal: AbortSignal.timeout(WAIT_MS) });
    if (!res.ok) return knownGames();
    const { games } = await res.json();
    try { localStorage.setItem(KEY, JSON.stringify(games)); } catch { /* not kept */ }
    return withChanges(games);
  } catch { return knownGames(); }
}
