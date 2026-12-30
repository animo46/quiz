// Chinese dynasties: the shared timeline quiz with names matched by js/shared/names.js.
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

const total = PAGES.reduce((n, p) => n + p.entries.length, 0);

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.id],
  shell: {
    title: 'Chinese Dynasties',
    intro: 'Go in order, from the dates and a clue. You can leave out the word “dynasty”. One guess each.',
    back: '../../?c=history', backLabel: 'History quizzes',
    learn: { href: '../../learn/chinese-dynasties/', text: 'Learn the dynasties' },
    featureTitle: 'Name the Dynasty', pageWord: 'age',
  },
  pages: PAGES,
  prepare: forms => prepare(forms.flatMap(f => [f, `${f} dynasty`])),
  match: matchName,
  MATCH,
  results: createResults('quiz:chinese-dynasties:results'),
  words: { item: 'dynasty', items: 'dynasties', page: 'age' },
  mainName: 'Every dynasty',
  featureCount: `${total} dynasties and eras, over four thousand years.`,
  dates: e => e.dates,
  sub: e => e.clue,
});
