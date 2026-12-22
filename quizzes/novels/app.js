// Classic novels: the shared timeline engine with the story as the clue.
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
    title: 'Classic Novels',
    intro: 'Name each novel from its story, author and year. One guess each.',
    back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
    featureTitle: 'The bookshelf', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:novels:results'),
  words: { item: 'novel', items: 'novels', page: 'section' },
  mainName: 'The bookshelf',
  featureCount: `${countOf(PAGES)} novels, from 1605 to 1967.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
