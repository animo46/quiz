// Kings and queens: the shared timeline quiz (js/shared/timeline.js) with the monarchs' data.
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchMonarch } from './match.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

const total = PAGES.reduce((n, p) => n + p.entries.filter(e => !e.gap).length, 0);

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.id],
  clue: 'wide',
  pages: PAGES,
  prepare,
  match: matchMonarch,
  MATCH,
  results: createResults('quiz:monarchs:results'),
  words: { item: 'monarch', items: 'monarchs', page: 'house' },
  mainName: 'The full line',
  hard: { title: 'Hard Mode', detail: 'No hints. Just dates of reign' },
  veryHard: {
    title: 'Very Hard Mode', detail: 'Just a random year. No clues',
    game: 'very-hard', href: 'very-hard/', start: 'Start ten years',
  },
  featureCount: `${total} monarchs, from AD 871 to present day.`,
  dates: e => e.reign,
  sub: e => [e.house, e.clue].filter(Boolean).join(' · '),
});
