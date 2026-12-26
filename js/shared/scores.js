// Every quiz's saved results together, for the pages that aren't about one quiz. Each quiz keeps its own under
// quiz:<quiz id>:results (js/shared/results.js, and quizzes/flags/results.js).

import { isBetter } from './results.js';

const RESULTS = /^quiz:([a-z0-9-]+):results$/;

const keys = () => {
  try { return Object.keys(localStorage); } catch { return []; } // storage blocked
};

/** Everything saved: { [quiz id]: { [game id]: record } }. */
export function allResults() {
  const all = {};
  for (const key of keys()) {
    const quiz = key.match(RESULTS)?.[1];
    if (!quiz) continue;
    try { all[quiz] = JSON.parse(localStorage.getItem(key)).games || {}; } catch { /* unreadable: left out */ }
  }
  return all;
}

/**
 * Adds another browser's results to this one's ({ [quiz id]: { [game id]: record } }), keeping the better score in each
 * game. Adding the same ones twice changes nothing. Returns { games, better }.
 */
export function addResults(incoming) {
  const mine = allResults();
  let games = 0;
  let better = 0;
  for (const [quiz, records] of Object.entries(incoming)) {
    if (!RESULTS.test(`quiz:${quiz}:results`)) continue;
    const kept = { ...mine[quiz] };
    for (const [game, theirs] of Object.entries(records)) {
      const ours = kept[game] || { plays: 0, best: null, last: null, history: [] };
      const isBest = Boolean(theirs.best) && isBetter(theirs.best, ours.best);
      games += 1;
      if (isBest) better += 1;
      const more = theirs.plays > ours.plays ? theirs : ours; // the fuller record; adding them could count a round twice
      kept[game] = {
        ...ours,
        plays: more.plays,
        best: isBest ? theirs.best : ours.best,
        last: (theirs.last?.at || 0) > (ours.last?.at || 0) ? theirs.last : ours.last,
        ...(more.sum ? { sum: more.sum } : {}),
        ...(ours.ticks || theirs.ticks ? { ticks: [...new Set([...(ours.ticks || []), ...(theirs.ticks || [])])] } : {}),
      };
    }
    localStorage.setItem(`quiz:${quiz}:results`, JSON.stringify({ version: 1, games: kept }));
  }
  return { games, better };
}

/** Removes every saved score, unfinished game, list of questions done and achievement. Settings stay. */
export function clearScores() {
  for (const key of keys()) if (RESULTS.test(key) || key === 'quiz:achievements' || /^quiz:.+:(play|playing|done|days)$/.test(key)) localStorage.removeItem(key);
}
