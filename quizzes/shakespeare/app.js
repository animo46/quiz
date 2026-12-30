// Shakespeare’s Plays: five clues each, the hardest first (js/shared/five-clues.js).
import { PAGES } from './data.js';
import { WIKI } from './wiki.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { entriesFrom } from '../../js/shared/clues.js';
import { startFiveClues } from '../../js/shared/five-clues.js';

// The right king without the part doesn't cost a clue
const KINGS = { 'henry-iv': ['Henry IV', 'Henry 4', 'Henry the Fourth'], 'henry-vi': ['Henry VI', 'Henry 6', 'Henry the Sixth'] };
function whichPart(e, typed) {
  const forms = KINGS[e.id.replace(/-part-\d$/, '')];
  const right = forms && matchName(prepare(forms.flatMap(f => [`=${f}`, `=King ${f}`])), typed) === MATCH.EXACT;
  return right ? 'Which part? Add the number.' : '';
}

startFiveClues({
  title: 'Shakespeare’s Plays',
  intro: 'Name each play from five clues, the hardest first. The ones you’ve done won’t come up again.',
  back: '../../?c=arts', backLabel: 'Arts and Culture quizzes',
  featureTitle: 'Name the Play',
  learn: { href: '../../learn/shakespeare/', text: 'Learn the plays' },
  ask: whichPart,
  word: 'play', words: 'plays',
  entries: entriesFrom(PAGES, WIKI),
  kind: () => 'play',
});
