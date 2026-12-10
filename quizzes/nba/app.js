// NBA teams: an any-order list quiz on the shared timeline engine (js/shared/timeline.js, list mode).
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  layout: 'tabs',
  tabLabel: g => g.replace(' Conference', ''),
  wiki: e => WIKI[e.id],
  mode: 'list',
  shell: {
    title: 'NBA Teams',
    intro: 'Name the teams in each division, in any order. Switch conferences at the top. The nickname is enough (“Celtics”). Wrong guesses don’t use up a box, but they count against you.',
    back: '../../?c=sport', backLabel: 'Sport quizzes',
    featureTitle: 'All 30 teams', moreTitle: 'One conference at a time', pageWord: 'division',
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
