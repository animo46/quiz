// Best Picture Winners: five clues each, the hardest first (js/shared/five-clues.js).
import { PAGES } from './data.js';
import { WIKI } from './wiki.js';
import { entriesFrom } from '../../js/shared/clues.js';
import { startFiveClues } from '../../js/shared/five-clues.js';

startFiveClues({
  title: 'Best Picture Winners',
  intro: 'Name the film that won the Oscar for Best Picture from five clues, the hardest first. The ones you’ve done won’t come up again.',
  back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
  learn: { href: '../../learn/best-pictures/', text: 'Learn the winners' },
  featureTitle: 'Random Winner',
  word: 'film', words: 'films',
  entries: entriesFrom(PAGES, WIKI),
  kind: () => 'film',
});
