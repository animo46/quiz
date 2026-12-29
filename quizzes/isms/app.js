// Isms: the shared timeline engine with a clue for each answer (data.js).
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
    title: 'Isms',
    intro: 'Name each one from what it holds. One guess each.',
    back: '../../?c=words', backLabel: 'Words and Ideas quizzes',
    featureTitle: 'Schools of thought', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:isms:results'),
  words: { item: 'ism', items: 'isms', page: 'section' },
  mainName: 'Every ism',
  featureCount: `${countOf(PAGES)} isms in politics, philosophy, religion and art.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
