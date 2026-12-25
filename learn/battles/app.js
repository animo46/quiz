// Learn the Famous Battles: each one on its map and on the line of dates, and what to know about it.
import { MAP as EUROPE } from '../../quizzes/map/maps/europe.js';
import { MAP as WORLD } from '../../quizzes/map/maps/world.js';
import { GAMES } from '../../quizzes/battles/games.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, button, part, facts, texts, tales, jumps, wikiLink } from '../../js/shared/learn.js';
import { startMap } from '../../js/shared/learn-map.js';
import { BATTLES } from './data.js';

const TITLE = 'Famous Battles';
const MAPS = { europe: EUROPE, world: WORLD };
const yearOf = text => Number(text.match(/\d+/)[0]) * (/BC/.test(text) ? -1 : 1);

// Each map's battles in order of date: Europe, then the rest of the world
const fields = GAMES.map(g => ({ title: g.title, map: MAPS[g.map] }));
fields.forEach((field, i) => {
  field.items = GAMES[i].items.map(b => ({ ...b, ...BATTLES[b.code], id: b.code, field, n: yearOf(b.year) }));
});
const items = fields.flatMap(f => f.items);

const picture = buildLearnPage({
  title: TITLE, back: '../../quizzes/battles/', backLabel: 'Famous Battles quiz', pictureLabel: 'Where and when it was',
});
const mapBox = el('div', 'map-box');
const dates = el('div', 'dates');
dates.setAttribute('aria-hidden', 'true'); // the same battles are in the See all list
picture.append(mapBox, dates);
const map = startMap(mapBox, { go: id => learn.go(id) });

function drawDates(b) {
  const { items: all } = b.field;
  const row = el('div', 'date-row', all.map(other => {
    const cell = button('date', () => learn.go(other.id));
    cell.tabIndex = -1;
    if (other === b) cell.classList.add('on');
    return cell;
  }));
  dates.replaceChildren(el('p', 'scale', el('span', '', all[0].year), el('span', 'now', b.year), el('span', '', all.at(-1).year)), row);
}

/** The four nearest in time, on either map, up to 25 years away, in order. */
const sameTime = b => items.filter(o => o !== b && Math.abs(o.n - b.n) <= 25)
  .sort((x, y) => Math.abs(x.n - b.n) - Math.abs(y.n - b.n)).slice(0, 4)
  .sort((x, y) => x.n - y.n).map(o => ({ id: o.id, name: `${o.name}, ${o.year}` }));

const learn = startLearn({
  items, title: TITLE, ends: true,
  groups: fields.map(f => ({ title: f.title, items: f.items.map(b => ({ id: b.id, name: b.name, side: b.year })) })),
  show(b) {
    map.use(b.field.map, { dots: b.field.items });
    map.show({ id: b.id, at: b.at, label: b.name, about: `Map of ${b.field.map === EUROPE ? 'Europe' : 'the world'} with ${b.name} picked out in yellow` });
    drawDates(b);
    return [
      el('div', 'title', el('h2', '', b.name), el('p', 'under', b.year)),
      el('p', 'summary', b.text),
      facts([['When', b.when], ['Where', b.where], ['Who', b.who], ['Won by', b.won]]),
      part('What happened', tales(b.stories)),
      part('Where it fits in', el('p', '', b.fits)),
      part('Worth knowing', texts(b.know)),
      part('Around the same time', jumps(sameTime(b), id => learn.go(id))),
      el('p', 'source', wikiLink(b.wiki, b.name)),
    ];
  },
});
