// Quizzes with five clues to each answer, the hardest first: right on the first is worth five points and on the last
// one. A wrong guess shows the next clue. Shakespeare's Plays, Best Picture Winners and Classic Novels are one random
// question after another (js/shared/rounds.js), and the ones done don't come up again. The Daily Five is one game a day
// (quizzes/five-clues/app.js).
// The page needs css/rounds.css and css/five-clues.css.

import { createResults } from './results.js';
import { startRounds } from './rounds.js';
import { pageQuizId } from './theme.js';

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

/**
 * Starts the quiz. `entries` are [{ id, title, forms, clues, wiki, sub }], where `sub` is an optional line shown with the
 * answer if no clue has said it, and `kind(e)` is what to name ("film"). The rest goes to startRounds() as it is: title, intro, back, learn and so on.
 */
export function startFiveClues({ kind, ...config }) {
  startRounds({
    featureTitle: 'Random Question',
    featureText: 'Five points on the first clue, one on the last. A wrong guess costs you a clue.',
    game: 'questions', gameName: 'Every Question', round: 1, endless: true,
    word: 'question', words: 'questions',
    results: createResults(`quiz:${pageQuizId()}:results`),
    wiki: e => e.wiki,
    stages: 5,
    worth: stage => 5 - stage,
    heading: (stage, e) => `Name the ${kind(e)}, for ${5 - stage} ${stage === 4 ? 'point' : 'points'}`,
    question(box, e, stage) { box.replaceChildren(clueList(e, stage)); },
    more: stage => (stage === 4 ? 'Show the answer' : 'Next clue'),
    keepGuessing: true,
    answer(box, e) { box.replaceChildren(...(e.sub && !e.clues.some(c => c.includes(e.sub)) ? [el('p', 'five-sub muted', e.sub)] : []), clueList(e, 4)); },
    ...config,
  });
}
