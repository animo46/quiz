// Greek gods: the shared timeline engine with a clue phrase in place of dates.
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
    title: 'Greek Gods',
    intro: 'Name each god or goddess from what they ruled and their symbols. One guess each.',
    back: '../../?c=religion', backLabel: 'Religion and Mythology quizzes',
    featureTitle: 'The whole pantheon', pageWord: 'section',
    learn: { href: '../../learn/greek-gods/', text: 'Learn the Greek gods' },
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:greek-gods:results'),
  words: { item: 'god', items: 'gods', page: 'section' },
  mainName: 'The whole pantheon',
  featureCount: `${countOf(PAGES)} gods and goddesses, from the first beings to the Olympians.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
