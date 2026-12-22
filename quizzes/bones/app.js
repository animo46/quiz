// Bones of the body: the shared timeline engine with a clue phrase in place of dates.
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
    title: 'Bones of the Body',
    intro: 'Name each bone from where it is and what it does. Everyday names count as well as the proper ones. One guess each.',
    back: '../../?c=science', backLabel: 'Science quizzes',
    featureTitle: 'Head to toe', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:bones:results'),
  words: { item: 'bone', items: 'bones', page: 'section' },
  mainName: 'Head to toe',
  featureCount: `${countOf(PAGES)} bones, from the skull to the toes.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
