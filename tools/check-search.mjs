// Checks the search (js/shared/search-index.js): every quiz and game is found by its own title, the extra words are for
// quizzes that exist, every link has a page, and some things people are likely to type find the right quiz.

import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ALL_QUIZZES, QUIZZES } from '../js/registry.js';
import { MAIN, WORDS, loadGames, pieces, search } from '../js/shared/search-index.js';
import { SECTIONS } from '../quizzes/map/games.js';

const problems = [];
const entries = [...MAIN, ...await loadGames()];
const ids = new Set([...QUIZZES, ...ALL_QUIZZES].map(q => q.id));
for (const id of Object.keys(WORDS)) if (!ids.has(id)) problems.push(`WORDS: no quiz called ${id}`);
for (const id of ids) if (!WORDS[id]) problems.push(`WORDS: nothing for ${id}`);

for (const item of entries) {
  if (search(entries, item.title)[0].title !== item.title) problems.push(`${item.title}: not the first thing found by its title`);
  if (pieces(item.title, item.title).map(p => p[0]).join('') !== item.title) problems.push(`${item.title}: its pieces don't make the title`);
  const url = new URL(item.href, new URL('../', import.meta.url));
  if (!existsSync(fileURLToPath(new URL('index.html', new URL(url.pathname, url))))) problems.push(`${item.title}: no page at ${item.href}`);
  const section = url.searchParams.get('s');
  const subject = url.searchParams.get('t');
  if (section && !SECTIONS.some(s => s.id === section && (!subject || s.subjects.some(x => x.id === subject)))) problems.push(`${item.title}: no list at ${item.href}`);
}

// [typed, a title that must be in the first three]
for (const [typed, title] of [
  ['k', 'Kings and Queens of England'], ['the kings', 'Kings and Queens of England'], ['queens sc', 'Kings and Queens of Scotland'],
  ['st', 'States and Counties'], ['usa', 'US Presidents'], ['football', 'Premier League Clubs'], ['oscars', 'Best Picture Winners'],
  ['shakespeares', 'Shakespeare’s Plays'], ['shakespeare\'s', 'Shakespeare’s Plays'], ['shakespere', 'Shakespeare’s Plays'],
  ['presidnets', 'US Presidents'], ['rivers of eu', 'Rivers of Europe'], ['africa capitals', 'Capitals of Africa'],
  ['united kingdom', 'Rivers of the UK'], ['uk rivers', 'Rivers of the UK'], ['elements', 'Periodic Table'], ['mount', 'Mountain Ranges'], ['daily', 'The Daily Five'], ['flag', 'Flags'],
]) {
  const found = search(entries, typed).slice(0, 3).map(x => x.title);
  if (!found.includes(title)) problems.push(`“${typed}” finds ${found.join(', ') || 'nothing'}, not ${title}`);
}
if (search(entries, 'xyzzy').length) problems.push('“xyzzy” finds something');

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`Search: ${entries.length} OK`);
