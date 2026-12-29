// Name the Film: five clues each, the hardest first (js/shared/five-clues.js).
import { PAGES } from './data.js';
import { WIKI } from './wiki.js';
import { entriesFrom } from '../../js/shared/clues.js';
import { startFiveClues } from '../../js/shared/five-clues.js';

startFiveClues({
  title: 'Name the Film',
  intro: 'Five clues to each film, the hardest first. The ones you’ve done won’t come up again.',
  back: '../../?c=entertainment', backLabel: 'Entertainment quizzes',
  featureTitle: 'Random Film',
  word: 'film', words: 'films',
  entries: entriesFrom(PAGES, WIKI),
  kind: () => 'film',
});
