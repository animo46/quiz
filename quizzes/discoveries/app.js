// Great Discoveries: How Did They Find It? Ten a round (js/shared/rounds.js). Each is a drawing of how the discovery was
// made with its story, for three points; why it mattered and who found it cost a point each. A wrong guess shows the next clue.
import { DISCOVERIES } from './data.js';
import { drawing } from './drawings.js';
import { createResults } from '../../js/shared/results.js';
import { startRounds } from '../../js/shared/rounds.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const CLUES = ['How it was found', 'Why it mattered', 'Who and when'];

/** The clues as a list, each with its points; the ones not shown yet say only what they'll be about. */
function clueList(e, shown) {
  const list = el('ol', 'three');
  list.append(...e.clues.map((clue, i) => {
    const li = el('li', i === shown ? 'is-latest' : i < shown ? '' : 'is-hidden');
    li.append(el('b', '', 3 - i), el('span', '', i <= shown ? clue : CLUES[i]));
    if (i > shown) li.setAttribute('aria-hidden', 'true');
    return li;
  }));
  return list;
}

function draw(box, e, stage) {
  box.innerHTML = drawing(e.id);
  box.append(clueList(e, stage));
}

startRounds({
  title: 'Great Discoveries',
  intro: 'Each one starts as a drawing of how it was made. Work out what was found. There are ten in a round.',
  back: '../../?c=science', backLabel: 'Science and Nature quizzes',
  learn: { href: '../../learn/discoveries/', text: 'Learn the discoveries' },
  featureTitle: 'How Did They Find It?',
  featureText: 'Three points from the drawing and its story. Each extra clue, or a wrong guess, costs a point.',
  game: 'round-10', gameName: 'How Did They Find It?', round: 10,
  entries: DISCOVERIES,
  word: 'discovery', words: 'discoveries',
  results: createResults('quiz:discoveries:results'),
  wiki: e => e.wiki,
  stages: 3,
  worth: stage => 3 - stage,
  heading: stage => `What did they discover? For ${3 - stage} ${stage === 2 ? 'point' : 'points'}`,
  question: draw,
  more: stage => ['Show why it mattered', 'Show who and when', 'Show the answer'][stage],
  keepGuessing: true,
  answer(box, e) { draw(box, e, 2); },
});
