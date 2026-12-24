// Greek mythology: the shared timeline engine with a clue phrase in place of dates.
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
    title: 'Greek Mythology',
    intro: 'Name the hero, monster or mortal from what they’re known for. One guess each.',
    back: '../../?c=religion', backLabel: 'Religion and Mythology quizzes',
    learn: { href: '../../learn/greek-myths/', text: 'Learn the myths' },
    featureTitle: 'All the myths', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:greek-myths:results'),
  words: { item: 'name', items: 'names', page: 'section' },
  mainName: 'All the myths',
  featureCount: `${countOf(PAGES)} heroes, monsters and mortals.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
