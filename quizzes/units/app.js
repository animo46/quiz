// Units of measurement: the shared timeline engine with what each one measures as the clue.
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
    title: 'Units of Measurement',
    intro: 'Each clue says what one of them measures. British and American spellings both work. One guess each.',
    back: '../../?c=science', backLabel: 'Science and Nature quizzes',
    learn: { href: '../../learn/units/', text: 'Learn the units' },
    featureTitle: 'How much, how far, how fast', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:units:results'),
  words: { item: 'unit', items: 'units', page: 'section' },
  mainName: 'Every unit',
  featureCount: `${countOf(PAGES)} units, old and new.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
