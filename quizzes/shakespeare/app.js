// Shakespeare’s plays: the shared timeline engine with the plot as the clue.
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
    title: 'Shakespeare’s Plays',
    intro: 'Name each play from its plot. One guess each.',
    back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
    featureTitle: 'The complete plays', pageWord: 'section',
    learn: { href: '../../learn/shakespeare/', text: 'Learn the plays' },
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:shakespeare:results'),
  words: { item: 'play', items: 'plays', page: 'section' },
  mainName: 'The complete plays',
  featureCount: `${countOf(PAGES)} plays, in three sections.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
