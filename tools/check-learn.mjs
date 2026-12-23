// Checks the learning pages (learn/): every river and monarch in the quizzes has a page, with all its parts; stops lie
// on their river, links between pages lead somewhere, and portraits are there.
//
//   npm run check-learn

import { existsSync } from 'node:fs';
import { UK_RIVERS } from '../quizzes/map/topics/rivers.js';
import { WIKI as WIKI_TITLES } from '../quizzes/map/topics/wiki.js';
import { FEATURES } from '../quizzes/map/maps/uk-features.js';
import { MONARCHS } from '../quizzes/monarchs/data.js';
import { WIKI } from '../quizzes/monarchs/wiki.js';
import { RIVERS } from '../learn/uk-rivers/data.js';
import { place, points, nearest, NEAR } from '../learn/uk-rivers/map.js';
import { LIVES } from '../learn/monarchs/data.js';
import { WIVES } from '../learn/monarchs/wives.js';
import { PORTRAITS } from '../learn/monarchs/portraits.js';

// Places on the river that the map's line doesn't reach: Killin is at the far end of Loch Tay
const OFF_LINE = new Set(['tay: Killin']);

const problems = [];
const need = (ok, message) => { if (!ok) problems.push(message); };
const same = (page, quiz, what) => {
  for (const id of quiz) need(page.includes(id), `${what} ${id}: no page`);
  for (const id of page) need(quiz.includes(id), `${what} ${id}: not in the quiz`);
};
// Words on the site: curly quotes, and "and" rather than "&"
const words = (id, value) => {
  for (const text of [value].flat(3)) {
    if (typeof text !== 'string') continue;
    need(!/['"&]/.test(text), `${id}: straight quote or & in "${text}"`);
    need(text === text.trim() && !/ {2}/.test(text), `${id}: stray space in "${text}"`);
  }
};

same(Object.keys(RIVERS), UK_RIVERS.map(r => r.code), 'River');
for (const [id, r] of Object.entries(RIVERS)) {
  const line = points(FEATURES.rivers[id]?.d || '');
  for (const key of ['line', 'miles', 'rises', 'ends', 'text']) need(r[key], `${id}: no ${key}`);
  need(r.know?.length, `${id}: nothing worth knowing`);
  need(r.stops?.length >= 2, `${id}: needs two stops or more`);
  need(WIKI_TITLES[`uk-rivers:${id}`], `${id}: no Wikipedia title`);
  words(id, Object.values(r));
  let before = -1;
  const from = nearest(line, place(...r.stops[0].slice(2, 4))).point;
  const flipped = line.indexOf(from) > line.length / 2; // the map's lines run either way
  for (const [name, , lat, lon] of r.stops) {
    const { point, gap } = nearest(line, place(lat, lon));
    // Sources and mouths can be beyond the end of the line: the Tay's starts at Loch Tay, not up on Ben Lui
    const end = name === r.stops[0][0] || name === r.stops.at(-1)[0];
    need(gap <= (end ? 80 : NEAR) || OFF_LINE.has(`${id}: ${name}`), `${id}: ${name} is ${gap.toFixed(1)} from the line`);
    if (gap > NEAR) continue;
    const along = flipped ? line.length - 1 - line.indexOf(point) : line.indexOf(point);
    need(along >= before, `${id}: ${name} comes before the stop above it`);
    before = along;
  }
  for (const other of r.joins) {
    need(RIVERS[other], `${id}: joins ${other}, which has no page`);
    need(RIVERS[other]?.joins.includes(id), `${id}: joins ${other}, but not the other way round`);
  }
}

const monarchs = MONARCHS.map(m => m.id);
same(Object.keys(LIVES), monarchs, 'Monarch');
monarchs.forEach((id, i) => {
  const m = LIVES[id];
  if (!m) return;
  const last = i === monarchs.length - 1;
  for (const key of ['born', 'married', 'text', 'before', ...(last ? [] : ['len', 'died', 'buried', 'after'])]) need(m[key], `${id}: no ${key}`);
  need(m.events?.length >= 2, `${id}: needs two dates or more`);
  need(m.events?.every(e => e.length === 2), `${id}: a date without its words`);
  for (const other of [m.from, m.to]) need(!other || LIVES[other], `${id}: no monarch ${other}`);
  need(WIKI[id], `${id}: no Wikipedia title`);
  words(id, Object.values(m));
});

need(WIVES.length === 6, `Henry VIII has ${WIVES.length} wives`);
for (const w of WIVES) {
  for (const key of ['name', 'wiki', 'married', 'fate', 'text']) need(w[key], `${w.id}: no ${key}`);
  words(w.id, Object.values(w));
}
for (const id of [...monarchs, ...WIVES.map(w => w.id)]) {
  need(PORTRAITS[id]?.source && PORTRAITS[id]?.licence, `${id}: no portrait credit (tools/build-portraits.mjs)`);
  need(existsSync(`images/portraits/${id}.jpg`), `${id}: no portrait`);
}

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`Learning pages: ${Object.keys(RIVERS).length} rivers, ${monarchs.length} monarchs and ${WIVES.length} wives OK`);
