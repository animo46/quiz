// Collective nouns: the shared timeline engine with a clue for each answer (data.js).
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
    title: 'Collective Nouns',
    intro: 'Name the word for each group of animals. One guess each.',
    back: '../../?c=words', backLabel: 'Words and Ideas quizzes',
    featureTitle: 'A murder of crows', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:collective-nouns:results'),
  words: { item: 'group', items: 'groups', page: 'section' },
  mainName: 'Every group',
  featureCount: `${countOf(PAGES)} groups of animals, birds and beasts.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
