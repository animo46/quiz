// Kings of France: the shared timeline quiz, matched like the kings and queens of England.
import { WIKI } from './wiki.js';
import { PAGES, MONARCHS } from './data.js';
import { MATCH, prepare, matchMonarch } from '../monarchs/match.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  layout: 'continuous',
  wiki: e => WIKI[e.id],
  clue: 'wide',
  shell: {
    title: 'Kings of France',
    intro: 'Name every king (and emperor) of France in order, from the dates of their reign, their nickname and what they’re known for. French spellings are fine. One guess per monarch.',
    back: '../../?c=history', backLabel: 'History quizzes',
    learn: { href: '../../learn/french-monarchs/', text: 'Learn the kings' },
    featureTitle: 'The full line', pageWord: 'house',
  },
  pages: PAGES,
  prepare,
  match: matchMonarch,
  MATCH,
  results: createResults('quiz:french-monarchs:results'),
  words: { item: 'monarch', items: 'monarchs', page: 'house' },
  mainName: 'The full line',
  hard: { title: 'Hard Mode', detail: 'No hints. Just dates of reign' },
  featureCount: `${MONARCHS.length} monarchs, from 987 to 1870.`,
  dates: e => e.reign,
  sub: e => [e.house, e.clue].filter(Boolean).join(' · '),
});
