// Overland's maps and routes: who borders whom on each, the shortest way between two countries, and which journeys
// are worth setting.

import { REGIONS } from '../map/data.js';
import { BORDERS } from './borders.js';

// Too small, or too shut in, to make a good start or finish (they still count along the way)
const NOT_ENDS = new Set(['ad', 'li', 'mc', 'sm', 'va', 'ls']);
const LEAST = 3; // the fewest countries to name between the two

export const MAPS = Object.keys(BORDERS).map(id => {
  const region = REGIONS.find(r => r.id === id);
  const next = new Map(region.countries.map(c => [c.code, new Set()]));
  for (const [a, list] of Object.entries(BORDERS[id])) {
    for (const b of list.split(' ')) { next.get(a).add(b); next.get(b).add(a); }
  }
  return { id, title: region.title, map: region.map, countries: new Map(region.countries.map(c => [c.code, c])), next };
});

/** The shortest way from one country to another, both included, or null. Picks at random between equally short ones. */
export function shortest({ next }, from, to) {
  const before = new Map([[from, null]]);
  const queue = [from];
  while (queue.length) {
    const here = queue.shift();
    if (here === to) {
      const way = [];
      for (let c = to; c; c = before.get(c)) way.unshift(c);
      return way;
    }
    for (const c of [...next.get(here)].sort(() => Math.random() - 0.5)) {
      if (!before.has(c)) { before.set(c, here); queue.push(c); }
    }
  }
  return null;
}

/** Every journey worth setting on a map: [from, to] pairs with at least LEAST countries between them. */
export function journeys(map) {
  const ends = [...map.countries.keys()].filter(c => map.next.get(c).size && !NOT_ENDS.has(c));
  return ends.flatMap(a => ends.filter(b => b !== a && (shortest(map, a, b)?.length ?? 0) >= LEAST + 2).map(b => [a, b]));
}
