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
    intro: 'Name each Roman god or goddess from what they ruled, with the Greek counterpart as a clue. One guess each.',
    back: '../../?c=religion', backLabel: 'Religion and Mythology quizzes',
    learn: { href: '../../learn/roman-gods/', text: 'Learn the gods' },
    featureTitle: 'The whole pantheon', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:roman-gods:results'),
  words: { item: 'god', items: 'gods', page: 'section' },
  mainName: 'The whole pantheon',
  featureCount: `${countOf(PAGES)} gods and goddesses of ancient Rome.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
