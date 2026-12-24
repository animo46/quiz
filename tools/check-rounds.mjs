// Checks the quizzes played in rounds (js/shared/rounds.js): Famous Artworks and the ones with five clues. Every answer is accepted for itself
// and for nothing else in its game, everything a question needs is there, no clue contains its answer, and the pictures
// exist and are credited.
// Run: npm run check-rounds
import { existsSync, readFileSync } from 'node:fs';
import { MATCH, prepare, matchName } from '../js/shared/names.js';
import { normalise } from '../js/shared/text.js';
import { KINDS, QUESTIONS } from '../quizzes/five-clues/data.js';
import { entriesFrom } from '../js/shared/clues.js';
import { ARTWORKS } from '../quizzes/artworks/data.js';

const ROOT = new URL('../', import.meta.url);
const problems = [];

/** The checks every rounds quiz shares: ids, titles and answers. */
function checkEntries(quiz, entries) {
  const ids = new Set();
  const prepared = new Map(entries.map(e => [e, prepare(e.forms)]));
  for (const e of entries) {
    if (ids.has(e.id)) problems.push(`${quiz}: ${e.id} is there twice`);
    ids.add(e.id);
    if (!/^[a-z0-9-]+$/.test(e.id)) problems.push(`${quiz}: odd id "${e.id}"`);
    if (!e.wiki || /[#|[\]{}_]/.test(e.wiki)) problems.push(`${quiz}: odd Wikipedia title for ${e.title}: "${e.wiki}"`);
    if (matchName(prepared.get(e), e.title) !== MATCH.EXACT) problems.push(`${quiz}: ${e.title} isn't accepted for itself`);
    for (const form of e.forms) {
      for (const other of entries) {
        if (other !== e && matchName(prepared.get(other), form.replace(/^=/, ''))) problems.push(`${quiz}: "${form}" (${e.title}) is also accepted for ${other.title}`);
      }
    }
  }
}

checkEntries('artworks', ARTWORKS);
const credits = readFileSync(new URL('images/art/CREDITS.txt', ROOT), 'utf8');
for (const a of ARTWORKS) {
  for (const key of ['artist', 'date', 'medium', 'place']) if (!a[key]) problems.push(`artworks: ${a.title} has no ${key}`);
  const [x, y, w, h] = a.crop || [];
  if (!(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1.001 && y + h <= 1.001)) problems.push(`artworks: ${a.title}'s detail isn't inside the picture`);
  for (const file of [`${a.id}.jpg`, `${a.id}-detail.jpg`]) {
    if (!existsSync(new URL(`images/art/${file}`, ROOT))) problems.push(`artworks: images/art/${file} is missing (tools/build-art.mjs)`);
  }
  if (!credits.includes(`${a.id}.jpg\n`)) problems.push(`artworks: ${a.title} isn't in images/art/CREDITS.txt`);
}

checkEntries('five-clues', QUESTIONS);
for (const q of QUESTIONS) if (!KINDS[q.kind]) problems.push(`five-clues: ${q.title} is a "${q.kind}"?`);

const FIVE = { 'five-clues': QUESTIONS };
for (const [quiz, size] of [['shakespeare', 38], ['best-pictures', 98], ['novels', 57]]) {
  const { PAGES } = await import(`../quizzes/${quiz}/data.js`);
  const { WIKI } = await import(`../quizzes/${quiz}/wiki.js`);
  const entries = FIVE[quiz] = entriesFrom(PAGES, WIKI);
  if (entries.length !== size) problems.push(`${quiz}: ${entries.length} answers, expected ${size}`);
  for (const id of Object.keys(WIKI)) if (!entries.some(e => e.id === id)) problems.push(`${quiz}: wiki.js has ${id}, which isn't an answer`);
  checkEntries(quiz, entries);
}

for (const [quiz, questions] of Object.entries(FIVE)) for (const q of questions) {
  if (q.clues.length !== 5 || new Set(q.clues).size !== 5) problems.push(`${quiz}: ${q.title} needs five clues`);
  for (const clue of q.clues) {
    if (clue.length > 110) problems.push(`${quiz}: a clue for ${q.title} is long (${clue.length}): "${clue}"`);
    for (const f of q.forms) if (` ${normalise(clue)} `.includes(` ${normalise(f)} `)) problems.push(`${quiz}: a clue for ${q.title} gives away "${f}"`);
  }
}

console.log(`Rounds: ${ARTWORKS.length} artworks, ${Object.values(FIVE).flat().length} questions with five clues.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
