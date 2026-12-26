// Moving scores to another phone or browser with a code (telemetry/ingest/move.js). Only when the player asks: nothing
// is sent until they tap for a code.

import { allResults, addResults } from './scores.js';

const ENDPOINT = 'https://kg-ingest.andymoss461.workers.dev/move';

/** Sends this browser's scores. Returns the code, or null if it couldn't. */
export async function getCode() {
  // Not each game's history: it isn't shown anywhere, and it's most of the size
  const scores = Object.fromEntries(Object.entries(allResults()).map(([quiz, games]) =>
    [quiz, Object.fromEntries(Object.entries(games).map(([id, { plays, best, last, sum, ticks }]) => [id, { plays, best, last, sum, ticks }]))]));
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST', body: JSON.stringify({ scores }), headers: { 'Content-Type': 'text/plain' }, credentials: 'omit',
    });
    return res.ok ? (await res.json()).code || null : null;
  } catch { return null; }
}

/** "KX7P42QM" → "KX7P 42QM" */
export const spaced = code => `${code.slice(0, 4)} ${code.slice(4)}`;

/** What was typed, as a code: capitals, no spaces. */
export const tidy = typed => typed.toUpperCase().replace(/[^A-Z0-9]/g, '');

/**
 * Adds the scores behind a code to this browser's. Returns { games, better }: how many games came over, and in how many
 * of them the score that came is the new best. Or { error: 'code' | 'busy' | 'offline' }.
 */
export async function useCode(typed) {
  const code = tidy(typed);
  if (code.length !== 8) return { error: 'code' };
  try {
    const res = await fetch(`${ENDPOINT}?code=${code}`, { credentials: 'omit' });
    if (res.status === 404) return { error: 'code' };
    if (res.status === 429) return { error: 'busy' };
    if (!res.ok) return { error: 'offline' };
    return addResults((await res.json()).scores);
  } catch { return { error: 'offline' }; }
}
