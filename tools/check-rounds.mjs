// Checks the quizzes played in rounds (js/shared/rounds.js): Famous Artworks. Every answer is accepted for itself
// and for nothing else in its game, everything a question needs is there, and the pictures exist and are credited.
// Run: npm run check-rounds
import { existsSync, readFileSync } from 'node:fs';
import { MATCH, prepare, matchName } from '../js/shared/names.js';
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

console.log(`Rounds: ${ARTWORKS.length} artworks.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
