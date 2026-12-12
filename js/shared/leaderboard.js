// Leaderboards (Quiz of the Year), stored by the kg-ingest Worker (telemetry/ingest/leaderboard.js).
// A player chooses to send their score with a name to show. Their browser is identified by its own random id
// (kg:lb-id), separate from the play-count id, so the board works even with play counting turned off: sending
// a score is the player's own choice. The Worker keeps one entry per id per board.

import { LEADERBOARD_URL } from './telemetry.js';

const ID_KEY = 'kg:lb-id';
const newId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());

/** This browser's leaderboard id (made on first use), or null if storage is blocked. */
export function leaderboardId() {
  try {
    let id = localStorage.getItem(ID_KEY);
    if (!id) { id = newId(); localStorage.setItem(ID_KEY, id); }
    return id;
  } catch { return null; }
}

async function call(url, options) {
  if (!LEADERBOARD_URL) throw new Error('no leaderboard');
  const res = await fetch(url, { credentials: 'omit', cache: 'no-store', ...options });
  const body = await res.json().catch(() => null);
  if (!res.ok) { const err = new Error(body?.error || `HTTP ${res.status}`); err.status = res.status; throw err; }
  return body;
}

/** { players, top: [{ name, halves, total, ms, me }], mine: { name, halves, total, ms, rank } | null } */
export const getBoard = board => call(`${LEADERBOARD_URL}?board=${encodeURIComponent(board)}&uid=${encodeURIComponent(leaderboardId() || '')}`);

/** Sends this browser's score. Throws with status 422 for a name that isn't allowed, 409 if already sent. */
export const submitScore = (board, { name, found, total, ms }) => call(LEADERBOARD_URL, {
  method: 'POST',
  // text/plain needs no CORS preflight; the Worker parses it as JSON
  headers: { 'Content-Type': 'text/plain' },
  body: JSON.stringify({ board, uid: leaderboardId(), name, found, total, ms: Math.round(ms) }),
});
