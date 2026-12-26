// Roman gods: the shared timeline engine with a clue phrase in place of dates.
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
    title: 'Roman Gods',
    intro: 'Each clue says what they ruled and who their Greek counterpart was. One guess each.',
    back: '../../?c=religion', backLabel: 'Religion and Mythology quizzes',
    learn: { href: '../../learn/roman-gods/', text: 'Learn the gods' },
    featureTitle: 'When in Rome', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:roman-gods:results'),
  words: { item: 'god', items: 'gods', page: 'section' },
  mainName: 'The whole pantheon',
  featureCount: `${countOf(PAGES)} gods and goddesses.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
