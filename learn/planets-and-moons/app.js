// Learn the Planets and Moons: each planet and dwarf planet in its place from the Sun, with its moons, and what to know
// about it.
import { PAGES } from '../../quizzes/planets-and-moons/data.js';
import { WIKI } from '../../quizzes/planets-and-moons/wiki.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, part, facts, tales, texts, wikiLink } from '../../js/shared/learn.js';
import { WORLDS } from './data.js';

const TITLE = 'Planets and Moons';
const entries = new Map(PAGES.flatMap(p => p.entries.map(e => [e.id, e])));
const pages = PAGES.filter(p => p.entries.some(e => WORLDS[e.id])); // the planets, and the dwarf planets
const items = pages.flatMap(p => p.entries.map(e => ({ ...e, ...WORLDS[e.id], known: WORLDS[e.id].known.map(id => entries.get(id)) })));

/* ---------- The line of planets ---------- */

const picture = buildLearnPage({
  title: TITLE, back: '../../quizzes/planets-and-moons/', backLabel: 'Planets and Moons quiz', pictureLabel: 'Where it is in the solar system',
});
const SVG = 'http://www.w3.org/2000/svg';
const svg = (tag, attributes, ...children) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attributes)) node.setAttribute(k, v);
  node.append(...children);
  return node;
};
const MIDDLE = 58;
const ring = (w, extra) => svg('ellipse', { cx: WORLDS.saturn.x, cy: MIDDLE, rx: 37, ry: 9, fill: 'none', 'stroke-width': w, transform: `rotate(-12 ${WORLDS.saturn.x} ${MIDDLE})`, ...extra });
const chosen = svg('circle', { class: 'chosen', cy: MIDDLE });
const pointer = svg('path', { class: 'pointer' });
const label = svg('text', { y: 18, 'text-anchor': 'middle' });

const spots = items.map(w => {
  const g = svg('g', { class: 'world' }, svg('circle', { cx: w.x, cy: MIDDLE, r: w.size, fill: w.colour }));
  const wide = Math.max(w.size * 2, w.size > 3 ? 18 : 10); // the part that can be tapped
  g.append(svg('rect', { x: w.x - wide / 2, y: 20, width: wide, height: 76, fill: 'transparent' }));
  g.onclick = () => learn.go(w.id);
  return g;
});
const line = svg('svg', { class: 'planets', viewBox: '0 0 390 104', role: 'img' },
  svg('circle', { cx: -58, cy: MIDDLE, r: 90, fill: '#ffb21a' }),
  svg('path', { d: `M32 ${MIDDLE}H390`, stroke: '#4a4a4a', 'stroke-width': 1 }),
  ...spots);
// Saturn's rings go behind it and in front of it
const saturn = spots[items.findIndex(w => w.id === 'saturn')];
saturn.prepend(ring(4, { stroke: '#b99f65' }));
saturn.lastChild.before(ring(4, { stroke: '#e3c98d', 'stroke-dasharray': '37 100', pathLength: 74 }));
line.append(chosen, pointer, label);
const moons = el('div', 'moon-row');
picture.append(line, moons);

function drawPlanets(w) {
  const r = w.id === 'saturn' ? 30 : w.size + 5;
  chosen.setAttribute('cx', w.x);
  chosen.setAttribute('r', r);
  pointer.setAttribute('d', `M${w.x - 7} 104L${w.x} 92L${w.x + 7} 104z`);
  label.textContent = w.name;
  label.setAttribute('x', Math.min(w.x, 345));
  line.setAttribute('aria-label', `The Sun and the planets in order, with ${w.name} picked out in yellow`);
  const count = w.known.length;
  const caption = w.moons === 'None' ? 'It has no moons'
    : !count ? `Moons: ${w.moons}`
    : count === 1 && w.moons === '1' ? 'Its only moon' : count === 1 ? 'Its biggest moon' : Number(w.moons) === count ? 'Its moons' : 'Its best-known moons';
  moons.replaceChildren(el('p', '', caption),
    count > 0 && el('ul', '', w.known.map(m => {
      const dot = el('i');
      dot.style.setProperty('--size', `${BIG[m.id] || 12}px`);
      return el('li', '', dot, m.name);
    })) || '');
}
// How big the bigger moons are drawn
const BIG = { 'the-moon': 22, io: 22, europa: 20, ganymede: 26, callisto: 25, titan: 26, triton: 20, titania: 14, oberon: 14, rhea: 14, iapetus: 14, charon: 14, phobos: 8, deimos: 7 };

/* ---------- The details ---------- */

const learn = startLearn({
  items, title: TITLE, ends: true,
  groups: pages.map(p => ({ title: p.title, items: p.entries.map(e => ({ id: e.id, name: e.name, side: moonsOf(WORLDS[e.id].moons) })) })),
  show(w) {
    drawPlanets(w);
    return [
      el('div', 'title', el('h2', '', w.name), el('p', 'under', w.order)),
      el('p', 'summary', w.text),
      facts([['Moons', w.moons], ['Across', w.across], ['Day', w.day], ['Year', w.year], ['From the Sun', w.sun.replace(/ away/, '')], ['Type', w.type]]),
      part('The stories', tales(w.stories)),
      part('Where it fits in', el('p', '', w.fits)),
      part('Worth knowing', texts(w.know)),
      part(w.known.length > 1 ? 'Moons to know' : 'Its moon', w.known.length > 0 && facts(w.known.map(m => [m.name, about(m)]))),
      part('Who has been', w.visits.length > 0 && facts(w.visits)),
      el('p', 'source', wikiLink(WIKI[w.id], w.name)),
    ];
  },
});

/** A moon's two clues from the quiz, without the planet it goes round, as this is that planet's page. */
function about({ clue, sub }) {
  const more = sub.replace(/^Orbits \w+(; )?/, '');
  return `${clue}.${more ? ` ${more[0].toUpperCase()}${more.slice(1)}.` : ''}`;
}

function moonsOf(text) {
  const n = text.match(/^\d+/)?.[0];
  return n ? `${n} ${n === '1' ? 'moon' : 'moons'}` : 'No moons';
}
