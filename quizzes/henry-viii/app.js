// The wives of Henry VIII: a one-page timeline quiz with names matched by js/shared/names.js.
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  shell: {
    title: 'Wives of Henry VIII',
    intro: 'Name Henry VIII’s six wives in order, from the dates of each marriage and how it ended. A surname is enough. One guess each.',
    back: '../../?c=history', backLabel: 'History quizzes',
    featureTitle: 'The six wives', moreTitle: '', pageWord: 'page',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:henry-viii:results'),
  words: { item: 'wife', items: 'wives', page: 'page' },
  mainName: 'The six wives',
  featureCount: 'Married between 1509 and 1547.',
  dates: e => e.dates,
  sub: e => e.fate,
});
