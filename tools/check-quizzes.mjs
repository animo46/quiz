// Checks the data of the quizzes built on the shared timeline engine (other than the kings and queens
// and prime ministers, which have their own checks): ids are unique, every answer accepts its own
// shown name, no accepted answer for one entry would be marked right (or nearly right) for another
// in the same quiz, and the lists that should have a set size do.
// Run: npm run check-quizzes
import { MATCH as M1, prepare as prepareName, matchName } from '../js/shared/names.js';
import { prepare as prepareMonarch, matchMonarch } from '../quizzes/monarchs/match.js';
import { ALL_QUIZZES } from '../js/registry.js';
import { existsSync } from 'node:fs';

const NAME = { prepare: prepareName, match: matchName };
const MONARCH = { prepare: prepareMonarch, match: matchMonarch };

// quiz → matcher, expected size, names allowed to match more than one entry
const QUIZZES = {
  'us-presidents': { m: NAME, size: 47, sharedFrom: 'SHARED' },
  'scottish-monarchs': { m: MONARCH, size: 42 },
  'french-monarchs': { m: MONARCH, size: 38 },
  'roman-emperors': { m: NAME, size: 26 },
  'chinese-dynasties': { m: { ...NAME, prepare: forms => prepareName(forms.flatMap(f => [f, `${f} dynasty`])) }, size: 17 },
  'henry-viii': { m: NAME, size: 6 },
  nfl: { m: NAME, size: 32 },
  nba: { m: NAME, size: 30 },
  nhl: { m: NAME, size: 32 },
  mlb: { m: NAME, size: 30 },
  'premier-league': { m: NAME, size: 51 },
  'world-cup': { m: NAME, size: 23, sharedFrom: 'SHARED' },
  'greek-gods': { m: NAME },
  'roman-gods': { m: NAME },
  'greek-myths': { m: NAME },
  'bible-books': { m: NAME, size: 66 },
  'norse-gods': { m: NAME },
  'egyptian-gods': { m: NAME },
};

const problems = [];
const plain = f => f.replace(/^=/, '');
let quizzes = 0;
let answers = 0;

for (const [id, { m, size, sharedFrom }] of Object.entries(QUIZZES)) {
  if (!ALL_QUIZZES.some(q => q.id === id)) problems.push(`${id}: not in js/registry.js`);
  if (!existsSync(new URL(`../quizzes/${id}/index.html`, import.meta.url))) problems.push(`${id}: no index.html`);
  const data = await import(`../quizzes/${id}/data.js`);
  const shared = new Set((sharedFrom ? data[sharedFrom] : []) || []);
  const entries = data.PAGES.flatMap(p => p.entries.filter(e => !e.gap));
  quizzes++;
  answers += entries.length;
  if (size && entries.length !== size) problems.push(`${id}: ${entries.length} answers, expected ${size}`);

  const ids = new Set();
  for (const p of data.PAGES) {
    if (ids.has(p.id)) problems.push(`${id}: page id ${p.id} is also an answer or page id`);
    ids.add(p.id);
    for (const e of p.entries) {
      if (ids.has(e.id)) problems.push(`${id}: duplicate id ${e.id}`);
      ids.add(e.id);
    }
  }

  const prepared = new Map(entries.map(e => [e, m.prepare(e.forms)]));
  for (const e of entries) {
    if (m.match(prepared.get(e), e.name) !== M1.EXACT) problems.push(`${id}: ${e.id} doesn't accept its shown name "${e.name}"`);
    for (const other of entries) {
      if (other === e || other.name === e.name) continue; // the same person or team twice (Cleveland, Brazil)
      for (const form of e.forms) {
        const key = plain(form).toLowerCase().replace(/[^a-z0-9]/g, '');
        if (shared.has(key)) continue;
        const r = m.match(prepared.get(other), plain(form));
        if (r !== M1.NONE) problems.push(`${id}: "${plain(form)}" (${e.name}) would be ${r === M1.EXACT ? 'accepted' : 'nearly accepted'} for ${other.name}`);
      }
    }
  }
}

// Spot checks on the name matcher.
const expect = (forms, input, want) => {
  const got = matchName(prepareName(forms), input);
  if (got !== want) problems.push(`Spot check: "${input}" against ${forms[0]} gave ${got}, expected ${want}`);
};
expect(['1 Kings'], 'First Kings', M1.EXACT);
expect(['1 Kings'], 'I Kings', M1.EXACT);
expect(['1 Kings'], '2 Kings', M1.NONE);
expect(['2 Kings'], 'II Kings', M1.EXACT);
expect(['1 John'], 'John', M1.NONE);
expect(['Philadelphia 76ers'], '76ers', M1.NONE);
expect(['Philadelphia 76ers', '76ers'], '76ers', M1.EXACT);
expect(['Brighton & Hove Albion'], 'Brighton and Hove Albion', M1.EXACT);
expect(['AFC Bournemouth'], 'Bournemouth', M1.EXACT);
expect(['Poseidon'], 'Posiedon', M1.CLOSE);
expect(['=Freyr'], 'Freya', M1.NONE);
expect(['Anne of Cleves'], 'Anne Cleves', M1.EXACT);
expect(['St. Louis Blues'], 'Saint Louis Blues', M1.EXACT);

console.log(`${quizzes} quizzes, ${answers} answers.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
