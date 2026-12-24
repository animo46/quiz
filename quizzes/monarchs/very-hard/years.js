// Very Hard Mode's questions: a year, the monarchs who reigned in it, and what one of them is known for.
//
// Any monarch who reigned at some point in the year is right. Years with only one are used where there are any, so a
// year with two or three comes up only for the monarchs with no year to themselves (Harold II's 1066).

import { shuffle } from '../../../js/shared/random.js';
import { MONARCHS } from '../data.js';
import { MATCH, prepare, parse, matchMonarch } from '../match.js';
import { WIKI } from '../wiki.js';
import { FACTS, APART } from './facts.js';

// Years when it's disputed who was king, left out: Harold I held England for Harthacnut at first, and Eadwig lost the
// north to Edgar. In 871 Alfred's brother Æthelred, who isn't in the quiz, was king until April.
const DISPUTED = new Set([871, 957, 958, 1035, 1036, 1037]);

const thisYear = () => new Date().getFullYear();

/** '1461–1470, 1471–1483' → every year in either spell. A reign that hasn't ended runs to this year. */
export const yearsOf = m => m.reign.split(', ').flatMap(spell => {
  const [from, to] = spell.split('–');
  const last = to === undefined ? +from : +to || thisYear();
  return Array.from({ length: last - from + 1 }, (_, k) => +from + k);
}).filter((y, k, all) => !DISPUTED.has(y) && all.indexOf(y) === k);

const REIGNING = new Map(); // year → monarchs, in order
for (const m of MONARCHS) for (const y of yearsOf(m)) REIGNING.set(y, [...(REIGNING.get(y) || []), m]);
export const reigningIn = year => REIGNING.get(year) || [];

/** The years a monarch can be asked for: the ones they have to themselves, or all of them if there are none. */
export function askable(m) {
  const all = yearsOf(m);
  const alone = all.filter(y => reigningIn(y).length === 1);
  return alone.length ? alone : all;
}

const byId = new Map(MONARCHS.map(m => [m.id, m]));
const shortName = m => m.name.replace(/\s*\(.*\)$/, '');
const and = list => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`);

/** The question for a key such as 'harold-2/1066', or null if there's no such year for that monarch now. */
export function entry(key) {
  const [id, year] = key.split('/');
  const m = byId.get(id);
  if (!m || !yearsOf(m).includes(+year)) return null;
  return { id, key, year: +year, title: shortName(m), prefix: `${yearText(+year)}: ` };
}

export const yearText = year => (year < 1000 ? `AD ${year}` : String(year));

/** A round: `n` questions from the ids, in that order. No monarch who'd be right for one is right for another. */
export function pick(ids, n) {
  const used = new Set();
  const round = [];
  for (const id of ids) {
    if (round.length === n) break;
    const years = askable(byId.get(id)).filter(y => !reigningIn(y).some(m => used.has(m.id)));
    if (!years.length) continue;
    const year = shuffle(years)[0];
    reigningIn(year).forEach(m => used.add(m.id));
    round.push(entry(`${id}/${year}`));
  }
  return round;
}

/* Names. As in the main quiz, but a first name that several monarchs share isn't enough, even for the first of them */

const firstNames = MONARCHS.flatMap(m => [...new Set(prepare(m.forms).filter(f => f.number && !f.number.includes('+')).map(f => f.name))]);
const SHARED = [...new Set(firstNames.filter((name, k) => firstNames.indexOf(name) !== k))];
const isShared = f => !f.number && SHARED.includes(f.name);
const PREPARED = new Map(MONARCHS.map(m => [m.id, prepare(m.forms).filter(f => !isShared(f))]));
const COUPLE = ['William and Mary', 'William III and Mary II', 'Mary and William', 'Mary II and William III'].map(parse);

/** The monarch a guess names, out of the ones reigning in the year, or null. */
export function named(year, typed) {
  const reigning = reigningIn(year);
  const match = m => matchMonarch(PREPARED.get(m.id), typed);
  const exact = reigning.find(m => match(m) === MATCH.EXACT);
  if (exact) return exact;
  if (reigning.some(m => m.id === 'mary-2') && matchMonarch(COUPLE, typed)) return byId.get('william-3');
  if (MONARCHS.some(m => match(m) === MATCH.EXACT)) return null; // someone else's name, spelt right
  return reigning.find(m => match(m) === MATCH.CLOSE) || null;
}

/** 'Which Edward?' for a first name on its own that several monarchs share. */
export function which(typed) {
  const name = SHARED.find(s => matchMonarch([{ name: s, number: '' }], typed));
  return name ? `Which ${name[0].toUpperCase()}${name.slice(1)}?` : '';
}

/* What they're known for */

const apart = (a, b) => APART.some(pair => pair.includes(a) && pair.includes(b));
const NEAR = 8;

/** The monarchs whose facts can be wrong options for `m`: the nearest in time. */
export function neighbours(m) {
  const at = MONARCHS.findIndex(o => o.id === m.id);
  return MONARCHS.map((o, k) => ({ o, far: Math.abs(k - at) }))
    .filter(({ o, far }) => far && !apart(o.id, m.id))
    .sort((a, b) => a.far - b.far)
    .slice(0, NEAR)
    .map(({ o }) => o);
}

const oneOf = list => list[Math.floor(Math.random() * list.length)];

/** The second question, about the monarch the player named, or the year's own if they didn't name one. */
export function knownFor(e, typed) {
  const m = (typed && named(e.year, typed)) || byId.get(e.id);
  const name = shortName(m);
  const right = oneOf(FACTS[m.id]);
  const options = shuffle([right, ...shuffle(neighbours(m)).slice(0, 3).map(o => oneOf(FACTS[o.id]))]);
  const others = reigningIn(e.year).map(shortName);
  return {
    title: name,
    about: others.length > 1 ? `${and(others)} ${others.length === 2 ? 'both' : 'all'} reigned in ${yearText(e.year)}.` : `On the throne in ${yearText(e.year)}.`,
    heading: `What is ${name} known for?`,
    options,
    right: options.indexOf(right),
    note: `Reigned ${m.reign.endsWith('–') ? `from ${m.reign.slice(0, -1)}` : m.reign}. ${m.clue}.`,
    wiki: WIKI[m.id],
    missed: 'Missed what they’re known for',
  };
}
