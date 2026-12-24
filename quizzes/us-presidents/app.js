// US presidents: the shared timeline quiz with the presidents' data.
import { WIKI } from './wiki.js';
import { PAGES, TERMS, PEOPLE_COUNT } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.person],
  clue: 'wide',
  shell: {
    title: 'US Presidents',
    intro: 'Name every president in order, from the dates in office, their party and what happened on their watch. Two served non-consecutive terms: name them each time. One guess per term.',
    back: '../../?c=history', backLabel: 'History quizzes',
    learn: { href: '../../learn/us-presidents/', text: 'Learn the presidents' },
    featureTitle: 'Every president', pageWord: 'era',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:us-presidents:results'),
  words: { item: 'president', items: 'presidents', page: 'era' },
  mainName: 'Every president',
  hard: { title: 'Hard Mode', detail: 'No hints. Just dates in office' },
  featureCount: `${PEOPLE_COUNT} presidents over ${TERMS.length} terms, from 1789 to present day.`,
  dates: e => e.dates,
  sub: e => `${e.party} · ${e.clue}`,
});
