// Space missions: the shared timeline engine with what each one did as the clue.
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
    title: 'Space Missions',
    intro: 'Name each spacecraft, station or flight from what it did. Numbers count: Apollo 11 isn’t Apollo 12. One guess each.',
    back: '../../?c=science', backLabel: 'Science and Nature quizzes',
    learn: { href: '../../learn/space-missions/', text: 'Learn the missions' },
    featureTitle: 'Every mission', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:space-missions:results'),
  words: { item: 'mission', items: 'missions', page: 'section' },
  mainName: 'Every mission',
  featureCount: `${countOf(PAGES)} missions, from 1957 to present day.`,
  dates: e => e.clue,
  sub: e => e.sub,
});
