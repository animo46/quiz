// Classic Albums: the shared timeline engine with an album as the clue and who made it as the answer.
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
    title: 'Classic Albums',
    intro: 'Each clue is an album. Name the singer or band who made it. One guess each.',
    back: '../../?c=music', backLabel: 'Music quizzes',
    featureTitle: 'Side A, Track One', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:albums:results'),
  words: { item: 'artist', items: 'artists', page: 'section' },
  mainName: 'Every album',
  featureCount: `${countOf(PAGES)} albums, from the 1950s to present day.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
