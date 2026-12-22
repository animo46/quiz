// Great discoveries: the shared timeline engine with what happened as the clue.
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
    title: 'Great Discoveries',
    intro: 'Name what was discovered, from the story, who found it and when. One guess each.',
    back: '../../?c=science', backLabel: 'Science quizzes',
    featureTitle: 'Every discovery', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:discoveries:results'),
  words: { item: 'discovery', items: 'discoveries', page: 'section' },
  mainName: 'Every discovery',
  featureCount: `${countOf(PAGES)} discoveries, from 1543 to 2016.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
