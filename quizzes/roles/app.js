// Famous Roles: the shared timeline engine with a character as the clue, and the film or show under it.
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
    title: 'Famous Roles',
    intro: 'Each clue is a character, with the film or show they’re in. Name the actor who played them. One guess each.',
    back: '../../?c=entertainment', backLabel: 'Entertainment quizzes',
    featureTitle: 'Who Played Them?', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:roles:results'),
  words: { item: 'actor', items: 'actors', page: 'section' },
  mainName: 'Every role',
  featureCount: `${countOf(PAGES)} characters from film and television.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
