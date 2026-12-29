// Word origins: the shared timeline engine with a clue for each answer (data.js).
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
    title: 'Word Origins',
    intro: 'Each clue is where an English word came from. Type the English word. One guess each.',
    back: '../../?c=words', backLabel: 'Words and Ideas quizzes',
    featureTitle: 'Borrowed words', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:word-origins:results'),
  words: { item: 'word', items: 'words', page: 'section' },
  mainName: 'Every word',
  featureCount: `${countOf(PAGES)} words from around the world.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
