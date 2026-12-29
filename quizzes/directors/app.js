// Film Directors: the shared timeline engine with three of each director's films as the clue.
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
    title: 'Film Directors',
    intro: 'Each clue is three films by the same director. One guess each.',
    back: '../../?c=entertainment', backLabel: 'Entertainment quizzes',
    featureTitle: 'Behind the Camera', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:directors:results'),
  words: { item: 'director', items: 'directors', page: 'section' },
  mainName: 'Every director',
  featureCount: `${countOf(PAGES)} directors, from silent films to today.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
