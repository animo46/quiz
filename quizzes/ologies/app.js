// Ologies: the shared timeline engine with a clue for each answer (data.js).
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
    title: 'Ologies',
    intro: 'Each clue is what one of them studies. British and American spellings both work. One guess each.',
    back: '../../?c=words', backLabel: 'Words and Ideas quizzes',
    featureTitle: 'The study of everything', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:ologies:results'),
  words: { item: 'subject', items: 'subjects', page: 'section' },
  mainName: 'Every subject',
  featureCount: `${countOf(PAGES)} subjects, from animals to bell-ringing.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
