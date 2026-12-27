// Checks the learning pages (learn/): everything in their quizzes has a page, with all its parts; stops lie on their
// river, links between pages lead somewhere, dates are in order, and portraits and small pictures are there.
//
//   npm run check-learn

import { existsSync } from 'node:fs';
import { REGIONS, WORLD } from '../quizzes/map/data.js';
import { GAMES as BATTLE_GAMES } from '../quizzes/battles/games.js';
import { PAGES as PM_PAGES } from '../quizzes/pms/data.js';
import { PAGES as PLANET_PAGES } from '../quizzes/planets-and-moons/data.js';
import { PAGES as ELEMENT_PAGES } from '../quizzes/periodic-table/data.js';
import { PAGES as GOD_PAGES } from '../quizzes/greek-gods/data.js';
import { PAGES as PLAY_PAGES } from '../quizzes/shakespeare/data.js';
import { ARTWORKS as ART_QUIZ } from '../quizzes/artworks/data.js';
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
import { CATEGORIES } from '../quizzes/flags/data.js';
import { COUNTRIES } from '../learn/countries/data.js';
import { BATTLES } from '../learn/battles/data.js';
import { PEOPLE, TERMS } from '../learn/pms/data.js';
import { MONARCHS as THRONE, PRESIDENTS } from '../learn/pms/rulers.js';
import { WORLDS } from '../learn/planets-and-moons/data.js';
import { ELEMENTS } from '../learn/periodic-table/data.js';
import { GODS, ROWS } from '../learn/greek-gods/data.js';
import { PLAYS } from '../learn/shakespeare/data.js';
import { ARTWORKS } from '../learn/artworks/data.js';
import { SIZES } from '../images/art/sizes.js';
import { pictureSize } from './picture-size.mjs';
import { DISCOVERIES } from '../quizzes/discoveries/data.js';
import { STORIES } from '../learn/discoveries/data.js';
import { GAMES as MAP_GAMES } from '../quizzes/map/games.js';
import { RIVERS as WORLD_RIVERS } from '../learn/places/rivers.js';
import { RANGES } from '../learn/places/ranges.js';
import { LAKES } from '../learn/places/lakes.js';
import { SEAS } from '../learn/places/seas.js';
import { HERITAGE } from '../learn/places/heritage.js';
import { STATES } from '../learn/places/states.js';
import { GAMES as BONE_GAMES } from '../quizzes/bones/games.js';
import { BONES } from '../learn/bones/data.js';

// The other quizzes with a list of answers: each has learn/<quiz>/data.js, with one export, and these parts
const TOPICS = {
  'us-presidents': ['text', 'before', 'vice', 'born', 'stories', 'fits'],
  'scottish-monarchs': ['text', 'family', 'died', 'stories', 'fits'],
  'french-monarchs': ['text', 'family', 'born', 'died', 'stories', 'fits'],
  'roman-emperors': ['text', 'born', 'died', 'how', 'end', 'stories', 'fits'],
  'chinese-dynasties': ['text', 'capital', 'founder', 'stories', 'fits'],
  nfl: ['text', 'home', 'began', 'titles', 'at', 'stories', 'fits'],
  nba: ['text', 'home', 'began', 'titles', 'at', 'stories', 'fits'],
  nhl: ['text', 'home', 'began', 'titles', 'at', 'stories', 'fits'],
  mlb: ['text', 'home', 'began', 'titles', 'at', 'stories', 'fits'],
  'premier-league': ['text', 'home', 'began', 'titles', 'at', 'stories', 'fits'],
  'world-cup': ['text', 'place', 'day', 'final', 'scorer', 'stories', 'fits'],
  'roman-gods': ['text', 'family', 'signs', 'stories', 'fits'],
  'norse-gods': ['text', 'stories', 'fits'],
  'egyptian-gods': ['text', 'family', 'stories', 'fits'],
  'greek-myths': ['text', 'family', 'stories', 'fits'],
  'bible-books': ['chapters', 'by', 'text', 'stories', 'fits'],
  units: ['text', 'equals', 'stories', 'fits'],
  'space-missions': ['text', 'launched', 'ended', 'stories', 'fits'],
  'best-pictures': ['text', 'stars', 'oscars', 'stories', 'fits'],
  novels: ['text', 'who', 'where', 'stories', 'fits'],
  composers: ['text', 'born', 'works', 'stories', 'fits'],
};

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
  need(r.stories?.length && r.fits, `${id}: no stories, or not where it fits in`);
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
  need(m.stories?.length >= 2 && m.stories.every(s => s.length === 2), `${id}: needs two stories or more, each with a title`);
  for (const key of ['born', 'married', 'text', 'fits', 'before', ...(last ? [] : ['len', 'died', 'buried', 'after'])]) need(m[key], `${id}: no ${key}`);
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
  need(existsSync(`images/portraits/${id}.webp`), `${id}: no portrait`);
}

/** Every item of a quiz has a page with these parts, and no stray quotes in its words. */
function pages(what, data, ids, parts) {
  same(Object.keys(data), ids, what);
  for (const [id, page] of Object.entries(data)) {
    for (const key of parts) need(page[key]?.length, `${what} ${id}: no ${key}`);
    for (const story of page.stories || []) need(story.length === 2 && story.every(Boolean), `${what} ${id}: a story without its title or its words`);
    words(`${what} ${id}`, Object.entries(page).filter(([key]) => key !== 'wiki').map(([, value]) => value));
  }
}
const ids = groups => groups.flatMap(p => p.entries.map(e => e.id));

pages('Country', COUNTRIES, WORLD.countries.map(c => c.code), ['text', 'stories', 'fits', 'people', 'language', 'money']);
for (const r of [WORLD, ...REGIONS]) {
  const { MAP } = await import(`../quizzes/map/maps/${r.map}.js`);
  for (const c of r.countries) need(MAP.areas[c.code], `Country ${c.code}: not on the map of ${r.title}`);
}

pages('Battle', BATTLES, BATTLE_GAMES.flatMap(g => g.items.map(b => b.code)), ['when', 'where', 'who', 'won', 'text', 'stories', 'fits']);
for (const b of BATTLE_GAMES.flatMap(g => g.items)) {
  const year = b.year.match(/\d+/)[0];
  need(BATTLES[b.code]?.when.includes(year), `Battle ${b.code}: ${BATTLES[b.code]?.when} isn't in ${b.year}`);
}

pages('Prime minister', PEOPLE, [...new Set(PM_PAGES.flatMap(p => p.entries.map(e => e.person)))], ['born']);
pages('Term', TERMS, ids(PM_PAGES), ['from', 'before', 'text', 'stories', 'fits', 'events']);
const day = text => { const time = Date.parse(`${text} UTC`); need(!Number.isNaN(time), `${text} isn't a date`); return time; };
const inOrder = (list, what) => list.slice(1).forEach((d, i) => need(day(d) > day(list[i]), `${what}: ${d} is out of order`));
inOrder(THRONE.map(([d]) => d), 'Monarchs');
inOrder(PRESIDENTS.map(([d]) => d), 'Presidents');
const terms = PM_PAGES.flatMap(p => p.entries);
terms.forEach((e, i) => {
  const t = TERMS[e.id], next = TERMS[terms[i + 1]?.id];
  const [first, last] = [t.from.slice(-4), t.to?.slice(-4)];
  need(e.dates.startsWith(first) && (!last || e.dates.endsWith(last)), `Term ${e.id}: ${t.from} to ${t.to}, but the quiz says ${e.dates}`);
  need(t.to || !next, `Term ${e.id}: no last day`);
  if (t.to) need(day(t.to) > day(t.from) && (!next || day(next.from) >= day(t.to)), `Term ${e.id}: overlaps the next one`);
  need(t.events.every(([year], k) => Number(year) >= Number(first) && Number(year) <= Number(last || 9999) && (!k || Number(year) >= Number(t.events[k - 1][0]))), `Term ${e.id}: a key date is out of order, or not in it`);
});

const planets = ids(PLANET_PAGES);
pages('World', WORLDS, ids(PLANET_PAGES.filter(p => /planets$/.test(p.id))), ['order', 'moons', 'across', 'day', 'year', 'type', 'sun', 'text', 'stories', 'fits']);
const listed = Object.values(WORLDS).flatMap(w => w.known);
for (const id of planets) need(WORLDS[id] || listed.includes(id), `Moon ${id}: not on any planet's page`);
for (const [id, w] of Object.entries(WORLDS)) {
  for (const moon of w.known) need(planets.includes(moon), `World ${id}: no moon ${moon} in the quiz`);
  need(w.moons === 'None' ? !w.known.length : parseInt(w.moons, 10) >= w.known.length, `World ${id}: ${w.moons} moons, but it lists ${w.known.length}`);
}

pages('Element', ELEMENTS, ids(ELEMENT_PAGES), ['type', 'found', 'text', 'stories', 'fits']);

pages('God', GODS, ids(GOD_PAGES), ['of', 'parents', 'text', 'stories', 'fits']);
same(ROWS.flatMap(r => r.ids), ids(GOD_PAGES), 'Family tree');
const rowOf = id => ROWS.findIndex(r => r.ids.includes(id));
for (const [id, g] of Object.entries(GODS)) for (const parent of g.from) need(GODS[parent] && rowOf(parent) <= rowOf(id), `God ${id}: ${parent} should be in a row above`);

pages('Play', PLAYS, ids(PLAY_PAGES), ['set', 'from', 'text', 'who', 'lines', 'stories', 'fits']);

pages('Artwork', ARTWORKS, ART_QUIZ.map(a => a.id), ['text', 'look', 'stories', 'fits']);
for (const { id } of ART_QUIZ) need(existsSync(`images/art/${id}-small.webp`), `Artwork ${id}: no small picture (tools/build-art.mjs)`);
for (const { id } of ART_QUIZ) need(String(SIZES[id]) === String(pictureSize(`images/art/${id}.webp`)), `Artwork ${id}: its size is missing or wrong in images/art/sizes.js (tools/build-art.mjs)`);

let others = 0;
for (const [quiz, parts] of Object.entries(TOPICS)) {
  const [data] = Object.values(await import(`../learn/${quiz}/data.js`));
  const { PAGES } = await import(`../quizzes/${quiz}/data.js`);
  pages(quiz, data, PAGES.flatMap(p => p.entries.filter(e => !e.gap).map(e => e.id)), parts);
  others += Object.keys(data).length;
  for (const [id, { kin = [] }] of Object.entries(data)) for (const other of kin) need(data[other] && other !== id, `${quiz} ${id}: linked with ${other}, which isn’t there`);
}
pages('Discovery', STORIES, DISCOVERIES.map(d => d.id), ['text', 'where', 'stories', 'fits']);
pages('Bone', BONES, [...new Set(BONE_GAMES.flatMap(g => g.items.map(b => b.code)))], ['text', 'count', 'means', 'meets', 'stories', 'fits']);
others += Object.keys(STORIES).length + Object.keys(BONES).length;

// World Geography's other places: learn/places/. A river or range with the same code in two regions has the region after it
let geography = 0;
const placesOf = test => MAP_GAMES.filter(test).flatMap(g => g.items.map(i => i.code));
const both = codes => [...new Set(codes)].filter(code => !codes.some(c => REGIONS.some(r => c === `${code}-${r.id}`)));
for (const [what, data, codes, parts] of [
  ['River', WORLD_RIVERS, both(placesOf(g => g.topic === 'rivers')), ['rises', 'ends', 'through', 'places', 'text', 'stories', 'fits']],
  ['Range', RANGES, both(placesOf(g => g.topic === 'ranges')), ['top', 'countries', 'text', 'stories', 'fits']],
  ['Lake', LAKES, both(placesOf(g => g.topic === 'lakes')), ['countries', 'text', 'stories', 'fits']],
  ['Sea', SEAS, placesOf(g => g.id === 'world-seas'), ['shores', 'text', 'stories', 'fits']],
  ['Heritage site', HERITAGE, placesOf(g => g.section === 'heritage'), ['text', 'stories', 'fits']],
  ...Object.entries(STATES).map(([id, data]) => [id, data, placesOf(g => g.id === id), ['text', 'stories', 'fits', /-(states|provinces)$/.test(id) ? 'capital' : 'places']]),
]) {
  pages(what, data, codes, parts);
  geography += codes.length;
}
same(Object.keys(STATES), MAP_GAMES.filter(g => g.section === 'states').map(g => g.id), 'States');
for (const [id, r] of Object.entries(WORLD_RIVERS)) need(r.km > 0, `River ${id}: no length`);
for (const [id, h] of Object.entries(HERITAGE)) need(h.listed >= 1978, `Heritage site ${id}: no year`);

// Flags: learn/flags/, a file for each set
let flags = 0;
for (const set of CATEGORIES) {
  const { FLAGS } = await import(`../learn/flags/${set.id}.js`);
  pages(`Flag (${set.id})`, FLAGS, set.items.map(f => f.code), ['text', 'stories', 'fits']);
  for (const [code, { like = {} }] of Object.entries(FLAGS)) {
    for (const [other, how] of Object.entries(like)) need(FLAGS[other] && other !== code && how, `Flag ${code}: confused with ${other}, which isn’t in the set`);
  }
  flags += set.items.length;
}

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`Learning pages: ${Object.keys(RIVERS).length} rivers, ${monarchs.length} monarchs, ${WIVES.length} wives, ${Object.keys(COUNTRIES).length} countries, ${Object.keys(BATTLES).length} battles, ${terms.length} terms of office, ${Object.keys(WORLDS).length} planets, ${Object.keys(ELEMENTS).length} elements, ${Object.keys(GODS).length} gods, ${Object.keys(PLAYS).length} plays, ${ART_QUIZ.length} artworks, ${geography} other places, ${flags} flags and ${others} in the other quizzes OK`);
