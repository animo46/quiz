// Premier League clubs: an any-order list quiz on the shared timeline engine (js/shared/timeline.js, list mode).
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.id],
  mode: 'list',
  shell: {
    title: 'Premier League Clubs',
    intro: 'Name every club that has played in the Premier League since 1992, region by region, in any order. Wrong guesses don’t use up a box, but they count against you.',
    back: '../../?c=sport', backLabel: 'Sport quizzes',
    learn: { href: '../../learn/premier-league/', text: 'Learn the clubs' },
    featureTitle: 'All 51 clubs', pageWord: 'region',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:premier-league:results'),
  words: { item: 'club', items: 'clubs', page: 'region' },
  mainName: 'Every Premier League club',
  featureCount: 'From 1992–93 to 2026–27.',
  miss: 'Never in the Premier League',
  dates: () => '',
  sub: () => '',
});
