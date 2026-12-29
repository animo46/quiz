// Bond Films: the shared timeline engine, one box per film, in order.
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
    title: 'Bond Films',
    intro: 'Every official James Bond film, in order. You get the year, the Bond and a clue. One guess each.',
    back: '../../?c=entertainment', backLabel: 'Entertainment quizzes',
    featureTitle: 'Licensed to Quiz', pageWord: 'era',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:bond-films:results'),
  words: { item: 'film', items: 'films', page: 'era' },
  mainName: 'Every Bond film',
  featureCount: `${countOf(PAGES)} films, from 1962 to 2021.`,
  dates: e => e.year,
  sub: e => `${e.sub} · ${e.clue}`,
});
