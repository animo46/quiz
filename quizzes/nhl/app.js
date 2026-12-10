// NHL teams: an any-order list quiz on the shared timeline engine (js/shared/timeline.js, list mode).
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
    title: 'NHL Teams',
    intro: 'Name the teams in each division, in any order. Switch conferences at the top. The nickname is enough (“Bruins”). Wrong guesses don’t use up a box, but they count against you.',
    back: '../../?c=sport', backLabel: 'Sport quizzes',
    featureTitle: 'All 32 teams', moreTitle: 'One conference at a time', pageWord: 'division',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:nhl:results'),
  words: { item: 'team', items: 'teams', page: 'division' },
  mainName: 'Every NHL team',
  featureCount: 'Two conferences, two divisions each.',
  miss: 'Not an NHL team',
  dates: () => '',
  sub: () => '',
});
