// Instruments of the Orchestra: the shared timeline engine with what each one looks like, or how it's played, as the clue.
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
    title: 'Instruments of the Orchestra',
    intro: 'Each clue says what it looks like or how it’s played, section by section, as they’re set out in a score. One guess each.',
    back: '../../?c=music', backLabel: 'Music quizzes',
    featureTitle: 'Name the Instrument', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:instruments:results'),
  words: { item: 'instrument', items: 'instruments', page: 'section' },
  mainName: 'Every instrument',
  featureCount: `${countOf(PAGES)} instruments, from the woodwind to the strings.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
