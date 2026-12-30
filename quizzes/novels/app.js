// Classic Novels: five clues each, the hardest first (js/shared/five-clues.js).
import { PAGES } from './data.js';
import { WIKI } from './wiki.js';
import { entriesFrom } from '../../js/shared/clues.js';
import { startFiveClues } from '../../js/shared/five-clues.js';

startFiveClues({
  title: 'Classic Novels',
  intro: 'Name each novel from five clues, the hardest first. The ones you’ve done won’t come up again.',
  back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
  learn: { href: '../../learn/novels/', text: 'Learn the novels' },
  featureTitle: 'Name the Novel',
  word: 'novel', words: 'novels',
  entries: entriesFrom(PAGES, WIKI),
  kind: () => 'novel',
});
