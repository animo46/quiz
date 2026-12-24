// Great composers: the shared timeline engine with their best-known music as the clue.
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
    title: 'Great Composers',
    intro: 'Name each composer from their best-known music. A surname is enough, unless there are two of them. One guess each.',
    back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
    learn: { href: '../../learn/composers/', text: 'Learn the composers' },
    featureTitle: 'Every composer', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:composers:results'),
  words: { item: 'composer', items: 'composers', page: 'section' },
  mainName: 'Every composer',
  featureCount: `${countOf(PAGES)} composers, from the Middle Ages to present day.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
