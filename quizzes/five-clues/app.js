// Five Clues: one random question after another (js/shared/rounds.js). Each has five clues, the hardest first: right on the first is worth five
// points and on the last one. A wrong guess shows the next clue.
import { KINDS, QUESTIONS } from './data.js';
import { createResults } from '../../js/shared/results.js';
import { startRounds } from '../../js/shared/rounds.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

/** The clues as a list, each with its points; the ones not shown yet are empty boxes. */
function clueList(e, shown) {
  const list = el('ol', 'five');
  list.append(...e.clues.map((clue, i) => {
    const li = el('li', i === shown ? 'is-latest' : i < shown ? '' : 'is-hidden');
    li.append(el('b', '', 5 - i), el('span', '', i <= shown ? clue : ''));
    if (i > shown) li.setAttribute('aria-hidden', 'true');
    return li;
  }));
  return list;
}

// It was first played ten to a round: questions that came up then count as done, with no points
const SEEN = 'quiz:five-clues:seen';
const DONE = 'quiz:five-clues:done';
try {
  const seen = JSON.parse(localStorage.getItem(SEEN));
  if (seen && !localStorage.getItem(DONE)) localStorage.setItem(DONE, JSON.stringify(Object.fromEntries(seen.map(id => [id, null]))));
  localStorage.removeItem(SEEN);
} catch { /* storage blocked: nothing was kept */ }

startRounds({
  title: 'Five Clues',
  intro: 'Name it from five clues, the hardest first. Play as many as you like: the ones you’ve done won’t come up again.',
  back: '../../', backLabel: 'All quizzes',
  featureTitle: 'Random Question',
  featureText: 'Five points on the first clue, one on the last. A wrong guess costs you a clue.',
  game: 'questions', gameName: 'Every Question', round: 1, endless: true,
  entries: QUESTIONS,
  word: 'question', words: 'questions',
  results: createResults('quiz:five-clues:results'),
  wiki: e => e.wiki,
  stages: 5,
  worth: stage => 5 - stage,
  heading: (stage, e) => `Name the ${KINDS[e.kind]}, for ${5 - stage} ${stage === 4 ? 'point' : 'points'}`,
  question(box, e, stage) { box.replaceChildren(clueList(e, stage)); },
  more: stage => (stage === 4 ? 'Show the answer' : 'Next clue'),
  keepGuessing: true,
  answer(box, e) { box.replaceChildren(clueList(e, 4)); },
});
