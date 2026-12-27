// Books of the Bible: the shared timeline engine, one box per book in order, with a clue to each.
import { WIKI } from './wiki.js';
import { PAGES } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

startTimeline({
  layout: 'tabs',
  wiki: e => WIKI[e.id],
  clue: 'wide',
  shell: {
    title: 'Books of the Bible',
    intro: 'Go in order, from what happens in each one or a line it’s known for. Where they’re numbered, type the number as a digit, a word or a Roman numeral. One guess each.',
    back: '../../?c=religion', backLabel: 'Religion and Mythology quizzes',
    learn: { href: '../../learn/bible-books/', text: 'Learn the books' },
    featureTitle: 'From beginning to end', pageWord: 'section',
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:bible-books:results'),
  words: { item: 'book', items: 'books', page: 'section' },
  mainName: 'All 66 books',
  featureCount: '39 in the Old Testament, 27 in the New.',
  dates: e => e.clue,
  sub: e => `Book ${e.n}`,
});
