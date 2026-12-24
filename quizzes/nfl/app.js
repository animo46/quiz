// NFL teams: an any-order list quiz on the shared timeline engine (js/shared/timeline.js, list mode).
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  wiki: e => WIKI[e.id],
  mode: 'list',
  layout: 'board',
  shell: {
    title: 'NFL Teams',
    intro: 'Name all 32 teams, in any order. Each one drops into its division as soon as you type it. The nickname alone is enough. Wrong guesses count against you.',
    back: '../../?c=sport', backLabel: 'Sport quizzes',
    learn: { href: '../../learn/nfl/', text: 'Learn the teams' },
    featureTitle: 'All 32 teams', pageWord: 'division',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:nfl:results'),
  words: { item: 'team', items: 'teams', page: 'division' },
  mainName: 'Every NFL team',
  featureCount: 'The AFC and NFC, four divisions each.',
  miss: 'Not an NFL team',
  dates: () => '',
  sub: () => '',
});
