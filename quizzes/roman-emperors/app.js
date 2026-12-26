// Roman emperors: the shared timeline quiz with names matched by js/shared/names.js.
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

const total = PAGES.reduce((n, p) => n + p.entries.length, 0);

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.id],
  clue: 'wide',
  shell: {
    title: 'Roman Emperors',
    intro: 'Go in order, from the dates of each reign and what they’re known for. It ends with the crisis of 235. One guess each.',
    back: '../../?c=history', backLabel: 'History quizzes',
    learn: { href: '../../learn/roman-emperors/', text: 'Learn the emperors' },
    featureTitle: 'The age of the Caesars', pageWord: 'dynasty',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:roman-emperors:results'),
  words: { item: 'emperor', items: 'emperors', page: 'dynasty' },
  mainName: 'Every emperor',
  hard: { title: 'Hard Mode', detail: 'No hints. Just dates of reign' },
  featureCount: `${total} emperors, from 27 BC to AD 235.`,
  dates: e => e.dates,
  sub: e => [e.note, e.clue].filter(Boolean).join(' · '),
});
