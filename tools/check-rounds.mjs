// Checks the quizzes played in rounds (js/shared/rounds.js): Famous Artworks, Name the Bird, Name the Fish, Name the Plant, Name the Tune, Great Discoveries and the ones with five clues. Every answer is accepted for itself
// Checks the quizzes played in rounds (js/shared/rounds.js): Famous Artworks, Name the Bird, Name the Fish, Name the Plant, Great Discoveries, First Lines and the ones with five clues. Every answer is accepted for itself
// and for nothing else in its game, everything a question needs is there, no clue contains its answer, and the pictures
// exist and are credited.
// Run: npm run check-rounds
import { existsSync, readFileSync } from 'node:fs';
import { MATCH, prepare, matchName } from '../js/shared/names.js';
import { normalise } from '../js/shared/text.js';
import { KINDS, QUESTIONS } from '../quizzes/five-clues/data.js';
import { ORDER } from '../quizzes/five-clues/schedule.js';
import { problemsWith } from '../quizzes/five-clues/rules.js';
import { entriesFrom } from '../js/shared/clues.js';
import { ARTWORKS } from '../quizzes/artworks/data.js';
import { BIRDS } from '../quizzes/birds/data.js';
import { FISH } from '../quizzes/fish/data.js';
import { PLANTS } from '../quizzes/plants/data.js';
import { DISCOVERIES } from '../quizzes/discoveries/data.js';
import { TUNES } from '../quizzes/tunes/data.js';
import { RECORDINGS } from '../quizzes/tunes/recordings.js';
import { DRAWINGS } from '../quizzes/discoveries/drawings.js';
import { WORKS } from '../quizzes/first-lines/data.js';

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
  for (const file of [`${a.id}.webp`, `${a.id}-detail.webp`]) {
    if (!existsSync(new URL(`images/art/${file}`, ROOT))) problems.push(`artworks: images/art/${file} is missing (tools/build-art.mjs)`);
  }
  if (!credits.includes(`${a.id}.webp\n`)) problems.push(`artworks: ${a.title} isn't in images/art/CREDITS.txt`);
}

for (const [quiz, list] of Object.entries({ birds: BIRDS, fish: FISH, plants: PLANTS })) {
  const { PHOTOS } = await import(`../quizzes/${quiz}/photos.js`);
  checkEntries(quiz, list);
  for (const b of list) {
    for (const key of ['where', 'look']) if (!b[key]) problems.push(`${quiz}: ${b.title} has no ${key}`);
    for (const f of b.forms) if (` ${normalise(b.where)} `.includes(` ${normalise(f)} `)) problems.push(`${quiz}: where ${b.title} is found gives away "${f}"`);
    const [x, y, w, h] = b.crop || [];
    if (!(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1.001 && y + h <= 1.001)) problems.push(`${quiz}: ${b.title}'s close-up isn't inside the photo`);
    for (const file of [`${b.id}.webp`, `${b.id}-detail.webp`]) {
      if (!existsSync(new URL(`images/${quiz}/${file}`, ROOT))) problems.push(`${quiz}: images/${quiz}/${file} is missing (tools/build-photos.mjs)`);
    }
    const { by, licence, link, source } = PHOTOS[b.id] || {};
    if (!by || !licence || !source || (/^CC BY/.test(licence) && !link)) problems.push(`${quiz}: the photo of ${b.title} isn't credited in photos.js`);
  }
}

checkEntries('five-clues', QUESTIONS);
for (const q of QUESTIONS) if (!KINDS[q.kind]) problems.push(`five-clues: ${q.title} is a "${q.kind}"?`);

// Every question is the game on one day
for (const { id, kind, title, clues, forms, wiki } of QUESTIONS) {
  const days = ORDER.filter(o => o === id).length;
  if (days !== 1) problems.push(`five-clues: ${title} is in schedule.js ${days} times, not once`);
  for (const p of problemsWith({ kind, title, clues, forms, wiki })) problems.push(`five-clues: ${title}: ${p}`);
}
for (const id of ORDER) if (!QUESTIONS.some(q => q.id === id)) problems.push(`five-clues: schedule.js has "${id}", which isn't a question`);

checkEntries('tunes', TUNES);
for (const t of TUNES) {
  for (const key of ['composer', 'what', 'note', 'file']) if (!t[key]) problems.push(`tunes: ${t.title} has no ${key}`);
  if (!(t.start >= 0)) problems.push(`tunes: ${t.title}'s start isn't a number of seconds`);
  for (const f of t.forms) if (` ${normalise(t.composer)} `.includes(` ${normalise(f)} `)) problems.push(`tunes: the composer of ${t.title} gives away "${f}"`);
  if (t.vague) for (const v of t.vague[0]) if (matchName(prepare(t.forms), v)) problems.push(`tunes: "${v}" is accepted for ${t.title}, so it can't be asked about`);
  if (!existsSync(new URL(`audio/tunes/${t.id}.mp3`, ROOT))) problems.push(`tunes: audio/tunes/${t.id}.mp3 is missing (tools/build-tunes.mjs)`);
  const { by, licence, link, source } = RECORDINGS[t.id] || {};
  if (!by || !licence || !source || (/^CC BY/.test(licence) && !link)) problems.push(`tunes: the recording of ${t.title} isn't credited in recordings.js`);
}

const FIVE = { 'five-clues': QUESTIONS };
for (const [quiz, size] of [['shakespeare', 38], ['best-pictures', 98], ['novels', 57], ['operas', 41], ['films', 86], ['tv-shows', 71]]) {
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

checkEntries('discoveries', DISCOVERIES);
for (const d of DISCOVERIES) {
  if (d.clues.length !== 3 || d.clues.some(c => !c)) problems.push(`discoveries: ${d.title} needs three clues`);
  if (!DRAWINGS[d.id]) { problems.push(`discoveries: ${d.title} has no drawing`); continue; }
  const [about, draw] = DRAWINGS[d.id];
  const words = [...draw().matchAll(/<text[^>]*>([^<]*)/g)].map(m => m[1]).join(' | ');
  if (/undefined|NaN/.test(draw())) problems.push(`discoveries: the drawing for ${d.title} has a number missing`);
  for (const clue of [...d.clues, about, words]) {
    if (clue.length > 125 && d.clues.includes(clue)) problems.push(`discoveries: a clue for ${d.title} is long (${clue.length}): "${clue}"`);
    for (const f of d.forms) if (` ${normalise(clue)} `.includes(` ${normalise(f)} `)) problems.push(`discoveries: a clue for ${d.title} gives away "${f}": "${clue}"`);
  }
}
checkEntries('first-lines', WORKS);
for (const w of WORKS) {
  if (w.clues.length !== 3 || w.clues.some(c => !c)) problems.push(`first-lines: ${w.title} needs three clues`);
  for (const clue of w.clues) {
    if (clue.length > 200) problems.push(`first-lines: a clue for ${w.title} is long (${clue.length}): "${clue}"`);
    for (const f of w.forms) if (` ${normalise(clue)} `.includes(` ${normalise(f)} `)) problems.push(`first-lines: a clue for ${w.title} gives away "${f}": "${clue}"`);
  }
}

for (const id of Object.keys(DRAWINGS)) if (!DISCOVERIES.some(d => d.id === id)) problems.push(`discoveries: a drawing for "${id}", which isn't there`);

console.log(`Rounds: ${ARTWORKS.length} artworks, ${BIRDS.length} birds, ${FISH.length} fish, ${PLANTS.length} plants, ${TUNES.length} tunes, ${Object.values(FIVE).flat().length} questions with five clues, ${DISCOVERIES.length} discoveries.`);
console.log(`Rounds: ${ARTWORKS.length} artworks, ${BIRDS.length} birds, ${FISH.length} fish, ${PLANTS.length} plants, ${Object.values(FIVE).flat().length} questions with five clues, ${DISCOVERIES.length} discoveries, ${WORKS.length} first lines.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
