// Five Clues: a bit of everything, with five clues each (js/shared/five-clues.js).
import { KINDS, QUESTIONS } from './data.js';
import { startFiveClues } from '../../js/shared/five-clues.js';

// It was first played ten to a round: questions that came up then count as done, with no points
const SEEN = 'quiz:five-clues:seen';
const DONE = 'quiz:five-clues:done';
try {
  const seen = JSON.parse(localStorage.getItem(SEEN));
  if (seen && !localStorage.getItem(DONE)) localStorage.setItem(DONE, JSON.stringify(Object.fromEntries(seen.map(id => [id, null]))));
  localStorage.removeItem(SEEN);
} catch { /* storage blocked: nothing was kept */ }

startFiveClues({
  title: 'Five Clues',
  intro: 'Name it from five clues, the hardest first. Play as many as you like: the ones you’ve done won’t come up again.',
  back: '../../', backLabel: 'All quizzes',
  entries: QUESTIONS,
  kind: e => KINDS[e.kind],
});
