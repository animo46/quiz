// Planets and moons: the shared timeline engine with a clue phrase in place of dates.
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
    title: 'Planets and Moons',
    intro: 'Each clue says what one of them is like. One guess each.',
    back: '../../?c=science', backLabel: 'Science and Nature quizzes',
    featureTitle: 'The solar system', pageWord: 'section',
    learn: { href: '../../learn/planets-and-moons/', text: 'Learn the planets and moons' },
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:planets-and-moons:results'),
  words: { item: 'world', items: 'worlds', page: 'section' },
  mainName: 'The solar system',
  featureCount: `${countOf(PAGES)} planets, dwarf planets and moons.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
