// Norse mythology: the shared timeline engine with a clue phrase in place of dates.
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
    title: 'Norse Mythology',
    intro: 'Name each god, creature or world from the clue. Old Norse or English spellings both work. One guess each.',
    back: '../../?c=religion', backLabel: 'Religion and Mythology quizzes',
    learn: { href: '../../learn/norse-gods/', text: 'Learn the myths' },
    featureTitle: 'All of Norse myth', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:norse-gods:results'),
  words: { item: 'name', items: 'names', page: 'section' },
  mainName: 'All of Norse myth',
  featureCount: `${countOf(PAGES)} gods, creatures and worlds.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
