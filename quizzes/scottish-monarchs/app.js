// Kings and queens of Scotland: the shared timeline quiz, matched like the kings and queens of England.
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
    title: 'Kings and Queens of Scotland',
    intro: 'Go in order, from the dates of each reign and what they’re known for. One guess each.',
    back: '../../?c=history', backLabel: 'History quizzes',
    learn: { href: '../../learn/scottish-monarchs/', text: 'Learn the kings and queens' },
    featureTitle: 'The northern throne', pageWord: 'house',
  },
  pages: PAGES,
  prepare,
  match: matchMonarch,
  MATCH,
  results: createResults('quiz:scottish-monarchs:results'),
  words: { item: 'monarch', items: 'monarchs', page: 'house' },
  mainName: 'The full line',
  hard: { title: 'Hard Mode', detail: 'No hints. Just dates of reign' },
  featureCount: `${MONARCHS.length} reigns, from 843 to the Union of the Crowns in 1603.`,
  dates: e => e.reign,
  sub: e => [e.house, e.clue].filter(Boolean).join(' · '),
});
