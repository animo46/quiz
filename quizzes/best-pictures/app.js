// Best Picture winners: the shared timeline engine with each film’s story as the clue.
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
    title: 'Best Picture Winners',
    intro: 'Name every film to win the Oscar for Best Picture, from its story, year and director. One guess each.',
    back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
    featureTitle: 'Every winner', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:best-pictures:results'),
  words: { item: 'film', items: 'films', page: 'section' },
  mainName: 'Every winner',
  featureCount: `${countOf(PAGES)} films, from 1927 to present day.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
