// Checks the Wiki Guesser data built by tools/build-wiki.mjs, in each list's folder (data/hard, data/science, data/sport, data/news):
//   - every file is there and holds the titles index.js lists, in order
//   - every page has a snippet and enough categories, and no category names the page or one of its answers
//   - no page accepts another page's name as an answer
// Run: npm run check-wiki

import { readdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { giveawayNames, isGuessable, keyOf, namesPage } from '../quizzes/wiki-guesser/categories.js';

const DATA = fileURLToPath(new URL('../quizzes/wiki-guesser/data/', import.meta.url));
const LISTS = ['hard', 'science', 'sport', 'news'];

const problems = [];
let list = '';
const problem = msg => { if (problems.length < 200) problems.push(`${list}: ${msg}`); };

const present = new Set((await readdir(DATA, { withFileTypes: true })).filter(d => d.isDirectory()).map(d => d.name));
for (list of LISTS) {
  if (!present.has(list)) { console.log(`${list}: not built yet`); continue; }
  const DIR = `${DATA}${list}/`;

  const { TITLES, PER_FILE } = await import(pathToFileURL(`${DIR}index.js`));
  const files = (await readdir(DIR)).filter(f => /^\d+\.js$/.test(f));
  const expected = Math.ceil(TITLES.length / PER_FILE);
  if (files.length !== expected) problem(`${files.length} data files, expected ${expected}`);
  if (new Set(TITLES).size !== TITLES.length) problem('A title is listed twice');

  const stripped = t => keyOf(t.replace(/\s*\([^)]*\)\s*$/, ''));
  const titleKeys = new Set(TITLES.map(stripped));

  let pages = 0;
  let categories = 0;
  let forms = 0;
  for (let i = 0; i < expected; i++) {
    const { default: entries } = await import(pathToFileURL(`${DIR}${i}.js`));
    entries.forEach((e, j) => {
      pages++;
      const at = i * PER_FILE + j;
      if (e.t !== TITLES[at]) problem(`${i}.js entry ${j} is "${e.t}", index.js has "${TITLES[at]}"`);
      if (!e.s) problem(`${e.t}: no snippet`);
      if (!Array.isArray(e.c) || !isGuessable(e.c)) problem(`${e.t}: too few categories`);
      const all = e.c.flat();
      categories += all.length;
      const names = giveawayNames(e.t, e.a);
      for (const c of all) if (namesPage(c, names)) problem(`${e.t}: "${c}" gives the answer away`);
      forms += e.a.length;
      for (const a of e.a) {
        if (stripped(a) !== stripped(e.t) && titleKeys.has(stripped(a))) problem(`${e.t}: accepts "${a}", another page's name`);
      }
    });
  }
  if (pages !== TITLES.length) problem(`${pages} pages in the files, ${TITLES.length} in index.js`);

  console.log(`${list}: ${pages} pages, ${categories} categories, ${forms} other accepted names`);
}
if (problems.length) {
  console.log(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
