// The bigger pictures for js/shared/learn-topic.js. Each is given (picture, items, go), draws itself, and returns
// show(item, first), which picks out the one being looked at.

import { el, button } from './learn.js';
import { startLine } from './learn-line.js';
import { startMap } from './learn-map.js';

const mark = (buttons, item) => {
  for (const [other, btn] of buttons) if (other === item) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
};
const still = first => first || matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The first and last year in dates such as "27 BC – AD 14", "c. 1600–1046 BC", "1814–1815, 1815–1824" or "1949–". */
export function span(dates) {
  const now = new Date().getFullYear();
  const years = [...dates.matchAll(/(\d+)(?=(?:\s*(BC))?)/g)].map(m => ({ n: Number(m[1]), bc: Boolean(m[2]) }));
  // "1046–256 BC": both are BC; "206 BC – AD 220": only the first
  years.forEach((y, i) => { if (y.bc || (!/AD/.test(dates) && years.slice(i).some(o => o.bc))) y.n = -y.n; });
  const all = years.map(y => y.n);
  return { from: all[0], to: /–\s*$/.test(dates) ? now : all.at(-1) };
}
const yearName = n => (n < 0 ? `${-n} BC` : String(n));

/** Reigns, terms or dynasties on one line, in the quiz's pages. `dates` gives an item's years and `short` its name in a narrow box. */
export const onLine = ({ all, dates, short = i => i.name, today = false }) => (picture, items, go) => {
  const ages = [...new Set(items.map(i => i.group))].map(g => ({ ...g, group: g }));
  for (const item of items) {
    Object.assign(item, span(dates(item)), { age: ages.find(a => a.group === item.group) });
    item.age.from ??= item.from;
  }
  const end = Math.max(...items.map(i => i.to));
  ages.forEach((age, i) => { age.to = ages[i + 1]?.from ?? end; });
  const nextTo = item => { const next = items[items.indexOf(item) + 1]; return next?.age === item.age ? next : null; };
  // Up to the next one's start, so that two at once share the line
  const width = item => Math.min(item.to, Math.max(nextTo(item)?.from ?? item.to, item.from)) - item.from;
  return startLine(picture, {
    ages, all, ends: [yearName(ages[0].from), today ? 'Today' : yearName(end)],
    go: age => go(items.find(i => i.age === age).id),
    cells: (age, now) => items.filter(i => i.age === age).flatMap(i => {
      const cell = button('reign', () => go(i.id), el('span', '', short(i)));
      cell.setAttribute('aria-label', `${i.name}, ${dates(i)}`);
      if (i === now) cell.setAttribute('aria-current', 'true');
      const empty = (nextTo(i)?.from ?? i.to) - i.to; // years with nobody on the throne
      return [{ cell, years: width(i) }, ...(empty > 1 ? [{ cell: el('div', 'reign no-reign'), years: empty }] : [])];
    }),
  });
};

/** One row in order, to slide along: `top` in small type over each name. */
export const inRow = ({ top, name = i => i.name }) => (picture, items, go) => {
  picture.classList.add('row-picture');
  const boxes = new Map(items.map(i => [i, button('row-item', () => go(i.id), el('span', 'small', top(i)), el('strong', '', name(i)))]));
  const row = el('div', 'row', ...boxes.values());
  picture.append(row);
  return (item, first) => {
    mark(boxes, item);
    const box = boxes.get(item);
    row.scrollTo({ left: box.offsetLeft - (row.clientWidth - box.offsetWidth) / 2, behavior: still(first) ? 'instant' : 'smooth' });
  };
};

/** Everything at once, in the quiz's pages. `name` is what goes on each tile, and `kin` the ids of items to tint. */
export const onBoard = ({ name = i => i.name, kin } = {}) => (picture, items, go) => {
  picture.classList.add('board-picture');
  const tiles = new Map(items.map(i => {
    const tile = button('tile', () => go(i.id), name(i));
    if (name(i) !== i.name) tile.setAttribute('aria-label', i.name);
    return [i, tile];
  }));
  picture.append(...[...new Set(items.map(i => i.group))].map(g => el('section', 'tiles',
    el('h2', '', g.title), el('div', '', items.filter(i => i.group === g).map(i => tiles.get(i))))));
  return (item, first) => {
    mark(tiles, item);
    const others = kin?.(item) || [];
    for (const [other, tile] of tiles) tile.classList.toggle('kin', others.includes(other.id));
    const tile = tiles.get(item);
    // In the middle, or near it: with a heading or a whole row at the top, not one cut through
    const topOf = box => box.getBoundingClientRect().top - picture.getBoundingClientRect().top + picture.scrollTop;
    const middle = topOf(tile) - (picture.clientHeight - tile.offsetHeight) / 2;
    const rows = [...picture.querySelectorAll('h2, .tile')].map(box => topOf(box) - 4);
    picture.style.paddingBottom = '';
    const last = picture.scrollHeight - picture.clientHeight;
    let top = Math.max(0, ...rows.filter(row => row <= middle));
    if (top > last) { // near the end: a little more room under the last row
      top = last > 0 ? Math.min(...rows.filter(row => row >= last)) : 0;
      picture.style.paddingBottom = `${12 + top - Math.max(last, 0)}px`;
    }
    picture.scrollTo({ top, behavior: still(first) ? 'instant' : 'smooth' });
  };
};

/** Dots on a map: each item has `at` [lat, lon], and `place` for the words on its dot. `close` is how close the close-up is, and `fit` shows only the part of the map with dots. */
export const onMap = ({ map, about, close, fit, place = i => i.name }) => (picture, items, go) => {
  picture.classList.add('map-box');
  const drawn = startMap(picture, { go, close });
  drawn.use(map, { dots: items, fit });
  return item => drawn.show({ id: item.id, at: item.at, label: place(item), about: about(item) });
};
