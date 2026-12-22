// Five Clues: ten a round (js/shared/rounds.js). Each has five clues, the hardest first: right on the first is worth five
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

startRounds({
  title: 'Five Clues',
  intro: 'Ten things to name, with five clues to each, the hardest first. The sooner you get it, the more it’s worth.',
  back: '../../', backLabel: 'All quizzes',
  featureTitle: 'Ten Questions',
  featureText: 'Five points on the first clue, one on the last. A wrong guess costs you a clue.',
  game: 'round-10', gameName: 'Ten Questions', round: 10,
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
