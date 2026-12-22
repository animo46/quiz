// Prime ministers: the shared timeline quiz (js/shared/timeline.js) with the prime ministers' data.
import { WIKI } from './wiki.js';
import { PAGES, TERMS, PEOPLE_COUNT } from './data.js';
import { MATCH, prepare, matchPM } from './match.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.person],
  clue: 'wide',
  pages: PAGES,
  prepare,
  match: matchPM,
  MATCH,
  results: createResults('quiz:pms:results'),
  words: { item: 'prime minister', items: 'prime ministers', page: 'era' },
  mainName: 'Every prime minister',
  hard: { title: 'Hard Mode', detail: 'No hints. Just dates in office' },
  featureCount: `${PEOPLE_COUNT} prime ministers over ${TERMS.length} terms, from 1721 to present day.`,
  dates: e => e.dates,
  sub: e => `${e.party} · ${e.clue}`,
});
