// Saved results for the kings and queens quiz, kept in this browser's localStorage.
// Shape: { version: 1, games: { [gameId]: { plays, best, last, history: [result, ...newest first] } } }
// A result is { found, wrong, total, ms, gaveUp, at }: found = right answers, wrong = wrong guesses, `at` = timestamp in ms.

const KEY = 'quiz:monarchs:results';
const HISTORY_LENGTH = 20;

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data && data.version === 1 && data.games && typeof data.games === 'object') return data;
  } catch { /* storage unavailable or corrupt */ }
  return { version: 1, games: {} };
}

function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; }
}

/** True if result `a` beats `b`: more right, then fewer wrong guesses, then a faster time. */
export function isBetter(a, b) {
  if (!b) return true;
  const diff = a.found * b.total - b.found * a.total; // compares found/total without rounding
  if (diff) return diff > 0;
  if ((a.wrong || 0) !== (b.wrong || 0)) return (a.wrong || 0) < (b.wrong || 0);
  return a.ms < b.ms;
}

/** The saved record for a game, or null if it has never been played. */
export function getRecord(gameId) {
  return load().games[gameId] || null;
}

export function hasResults() {
  return Object.keys(load().games).length > 0;
}

/**
 * Save a finished round. Returns { record, isBest, previousBest, saved }.
 * `saved` is false if the browser wouldn't store it (private mode, storage full).
 */
export function saveResult(gameId, { found, wrong, total, ms, gaveUp }) {
  const data = load();
  const result = { found, wrong, total, ms: Math.round(ms), gaveUp: Boolean(gaveUp), at: Date.now() };
  const record = data.games[gameId] || { plays: 0, best: null, last: null, history: [] };
  const previousBest = record.best;
  const isBest = found > 0 && isBetter(result, previousBest); // a round with nothing found never counts as a best
  record.plays += 1;
  record.last = result;
  if (isBest) record.best = result;
  record.history = [result, ...(record.history || [])].slice(0, HISTORY_LENGTH);
  data.games[gameId] = record;
  return { record, isBest, previousBest, saved: save(data) };
}

export function clearResults() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
