// Operas: five clues each, mostly from the plot, the hardest first (js/shared/five-clues.js).
import { PAGES } from './data.js';
import { WIKI } from './wiki.js';
import { entriesFrom } from '../../js/shared/clues.js';
import { startFiveClues } from '../../js/shared/five-clues.js';

startFiveClues({
  title: 'Operas',
  intro: 'Name each opera from five clues, the hardest first. Most are about the story. The ones you’ve done won’t come up again.',
  back: '../../?c=music', backLabel: 'Music quizzes',
  featureTitle: 'Name the Opera',
  word: 'opera', words: 'operas',
  entries: entriesFrom(PAGES, WIKI),
  kind: () => 'opera',
});
