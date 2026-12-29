// Political thinkers: the shared timeline engine with a clue for each answer (data.js).
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { countOf } from '../../js/shared/clues.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.id],
  clue: 'wide',
  shell: {
    title: 'Political Thinkers',
    intro: 'The clues are their best-known ideas and books. A surname is enough. One guess each.',
    back: '../../?c=words', backLabel: 'Words and Ideas quizzes',
    featureTitle: 'Power and the people', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:political-thinkers:results'),
  words: { item: 'thinker', items: 'thinkers', page: 'section' },
  mainName: 'Every thinker',
  featureCount: `${countOf(PAGES)} thinkers, from Sun Tzu to present day.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
