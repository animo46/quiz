// NBA teams: an any-order list quiz on the shared timeline engine (js/shared/timeline.js, list mode).
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  layout: 'board',
  tabLabel: g => g.replace(' Conference', ''),
  wiki: e => WIKI[e.id],
  mode: 'list',
  shell: {
    title: 'NBA Teams',
    intro: 'Name every team, in any order. Each one drops into its division as soon as you type it. The nickname alone is enough. Wrong guesses count against you.',
    back: '../../?c=sport', backLabel: 'Sport quizzes',
    learn: { href: '../../learn/nba/', text: 'Learn the teams' },
    featureTitle: 'All 30 teams', pageWord: 'division',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:nba:results'),
  words: { item: 'team', items: 'teams', page: 'division' },
  mainName: 'Every NBA team',
  featureCount: 'Two conferences, three divisions each.',
  miss: 'Not an NBA team',
  dates: () => '',
  sub: () => '',
});
