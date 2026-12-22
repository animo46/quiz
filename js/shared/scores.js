// Every quiz's saved results together, for the pages that aren't about one quiz. Each quiz keeps its own under
// quiz:<quiz id>:results (js/shared/results.js, and quizzes/flags/results.js).

const RESULTS = /^quiz:([a-z0-9-]+):results$/;

const keys = () => {
  try { return Object.keys(localStorage); } catch { return []; } // storage blocked
};

/** Removes every saved score, and the rounds being played in the news quizzes. Settings stay. */
export function clearScores() {
  for (const key of keys()) if (RESULTS.test(key) || /^quiz:.+:play$/.test(key)) localStorage.removeItem(key);
}
