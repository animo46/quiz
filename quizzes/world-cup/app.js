// World Cup winners: the shared timeline quiz, one box per tournament.
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

const total = PAGES.reduce((n, p) => n + p.entries.filter(e => !e.gap).length, 0);

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.id],
  shell: {
    title: 'World Cup Winners',
    intro: 'You get the year and the host of each men’s tournament. One guess each.',
    back: '../../?c=sport', backLabel: 'Sport quizzes',
    learn: { href: '../../learn/world-cup/', text: 'Learn the World Cups' },
    featureTitle: 'Champions of the world', pageWord: 'era',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:world-cup:results'),
  words: { item: 'winner', items: 'winners', page: 'era' },
  mainName: 'Every World Cup',
  featureCount: `${total} tournaments, from 1930 to 2026.`,
  dates: e => e.dates,
  sub: e => (e.host ? `Host: ${e.host}` : ''),
});
