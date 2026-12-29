// Latin phrases: the shared timeline engine with a clue for each answer (data.js).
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
    title: 'Latin Phrases',
    intro: 'Each clue is what one of them means in English. Type the Latin. One guess each.',
    back: '../../?c=words', backLabel: 'Words and Ideas quizzes',
    featureTitle: 'Lost in translation', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:latin-phrases:results'),
  words: { item: 'phrase', items: 'phrases', page: 'section' },
  mainName: 'Every phrase',
  featureCount: `${countOf(PAGES)} phrases still in use.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
