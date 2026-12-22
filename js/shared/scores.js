// Every quiz's saved results together, for the pages that aren't about one quiz. Each quiz keeps its own under
// quiz:<quiz id>:results (js/shared/results.js, and quizzes/flags/results.js).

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

/** Removes every saved score, and the rounds being played in the news quizzes. Settings stay. */
export function clearScores() {
  for (const key of keys()) if (RESULTS.test(key) || /^quiz:.+:play$/.test(key)) localStorage.removeItem(key);
}
