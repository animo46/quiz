// Learn the Rivers of the UK: each river picked out on the map, and what to know about it.
import { MAP } from '../../quizzes/map/maps/uk-nations.js';
import { FEATURES } from '../../quizzes/map/maps/uk-features.js';
import { UK_RIVERS } from '../../quizzes/map/topics/rivers.js';
import { WIKI } from '../../quizzes/map/topics/wiki.js';
import { startLearn, el, button, part, facts, texts, tales, wikiLink } from '../../js/shared/learn.js';
import { RIVERS } from './data.js';
import { points, stopOn } from './map.js';

const $ = id => document.getElementById(id);
const SVG = 'http://www.w3.org/2000/svg';
const TITLE = 'Rivers of the UK';
// The first river of each part of the quiz's list
const PARTS = { severn: 'England and the borders', 'dee-wales': 'Wales', tay: 'Scotland', bann: 'Northern Ireland' };

const items = UK_RIVERS.map(r => {
  const line = points(FEATURES.rivers[r.code].d);
  const info = RIVERS[r.code];
  const stops = info.stops.map(([name, county, lat, lon, main]) => ({ name, county, main, at: stopOn(line, lat, lon) }));
  const all = [...line, ...stops.map(s => s.at)]; // a source or mouth can be beyond the end of the line
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
  return {
    id: r.code, plain: r.name, detail: r.detail, info, line, stops,
    name: r.detail ? `${r.name} (${r.detail})` : r.name,
    d: FEATURES.rivers[r.code].d,
    box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)],
  };
});
const byId = new Map(items.map(r => [r.id, r]));

const groups = [];
for (const r of items) {
  if (PARTS[r.id]) groups.push({ title: PARTS[r.id], items: [] });
  groups.at(-1).items.push({ id: r.id, name: r.plain, side: r.detail || `${r.info.miles} miles` });
}

/* ---------- The map ---------- */

const picture = $('picture');
const map = $('map');
let river = null;  // the one shown
let whole = false; // the whole of the UK, or close up on the river

const svg = (tag, attributes) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attributes)) node.setAttribute(k, v);
  return node;
};

const land = Object.values(MAP.areas).join('');
$('map-other').setAttribute('d', MAP.other);
$('map-land').setAttribute('d', land);
$('inset-land').setAttribute('d', land);
$('map-lakes').setAttribute('d', Object.values(FEATURES.lakes).flatMap(l => l.d).join(''));
for (const r of items) {
  const g = svg('g', { class: 'river' });
  g.append(svg('path', { class: 'line', d: r.d }), svg('path', { class: 'touch', d: r.d }));
  g.onclick = () => learn.go(r.id);
  $('map-rivers').append(g);
}

const context = document.createElement('canvas').getContext('2d');
const widthOf = text => context.measureText(text).width;

/** Where each name can go without covering another one: [{ x, y, anchor }], or nothing for a name with no room. */
function labels(dots, line, blocked, W, H, size) {
  const taken = [...blocked, ...dots.map(d => [d.x - 6, d.y - 6, d.x + 6, d.y + 6])];
  // The best known place first, then the two ends, then the rest
  const order = [...new Set([dots.findIndex(d => d.main), 0, dots.length - 1, ...dots.keys()])].filter(i => dots[i]);
  for (const i of order) {
    const { x, y, name } = dots[i];
    const w = widthOf(name) + 4;
    const mid = size * 0.35;
    const choices = [
      { x: x + 10, y: y + mid, anchor: 'start', box: [x + 8, y - size * 0.6, x + 10 + w, y + size * 0.6] },
      { x: x - 10, y: y + mid, anchor: 'end', box: [x - 10 - w, y - size * 0.6, x - 8, y + size * 0.6] },
      { x, y: y - 11, anchor: 'middle', box: [x - w / 2, y - 11 - size, x + w / 2, y - 7] },
      { x, y: y + 11 + size * 0.75, anchor: 'middle', box: [x - w / 2, y + 8, x + w / 2, y + 12 + size] },
    ];
    let best = null;
    for (const choice of choices) {
      const [a, b, c, d] = choice.box;
      if (a < 6 || b < 4 || c > W - 6 || d > H - 4) continue;
      if (taken.some((t, k) => k !== blocked.length + i && a < t[2] && c > t[0] && b < t[3] && d > t[1])) continue;
      const over = line.filter(p => p[0] > a && p[0] < c && p[1] > b && p[1] < d).length; // how much river it hides
      if (!best || over < best.over) best = { ...choice, over };
    }
    if (!best) continue;
    dots[i].label = best;
    taken.push(best.box);
  }
}

function draw() {
  picture.classList.toggle('whole', whole);
  $('view-close').setAttribute('aria-pressed', String(!whole));
  $('view-whole').setAttribute('aria-pressed', String(whole));
  $('inset').hidden = whole;
  const W = map.clientWidth, H = map.clientHeight;
  if (!W || !H) return;
  map.setAttribute('viewBox', `0 0 ${W} ${H}`);
  map.setAttribute('aria-label', `Map of the UK with the River ${river.name} picked out in yellow`);

  // Close up, the river fills the space left of the small map and above the buttons
  const [x0, y0, x1, y1] = river.box;
  const inset = whole ? 0 : $('inset').offsetWidth + 20;
  const foot = whole ? 0 : 36;
  const k = whole ? Math.min(W / MAP.width, H / MAP.height) * 0.98
    : Math.min(Math.max(2.8, W / 200), Math.max(150, W - inset - 130) / Math.max(1, x1 - x0), (H - foot - 48) / Math.max(1, y1 - y0));
  const middle = whole ? [MAP.width / 2, MAP.height / 2] : [(x0 + x1) / 2, (y0 + y1) / 2];
  const tx = (whole ? W * 0.55 : (W - inset) / 2) - middle[0] * k;
  const ty = (H - foot) / 2 - middle[1] * k;
  $('map-move').style.transform = `translate(${tx}px, ${ty}px) scale(${k})`;
  $('picked').setAttribute('d', river.d);
  $('picked-edge').setAttribute('d', river.d);
  const put = ([x, y]) => [x * k + tx, y * k + ty];

  // The small map: where the close-up is
  const inside = (v, max) => Math.max(14, Math.min(max - 14, v));
  const [left, top, right, bottom] = [inside(-tx / k, MAP.width), inside(-ty / k, MAP.height), inside((W - tx) / k, MAP.width), inside((H - ty) / k, MAP.height)];
  $('inset-river').setAttribute('d', river.d);
  for (const [name, value] of Object.entries({ x: left, y: top, width: right - left, height: bottom - top })) $('inset-box').setAttribute(name, value);

  // The places along it
  const line = river.line.map(put);
  const size = parseFloat(getComputedStyle($('map-places')).fontSize);
  context.font = `800 ${size}px Figtree, sans-serif`;
  const dots = whole ? [] : river.stops.map(s => { const [x, y] = put(s.at); return { name: s.name, main: s.main, x, y }; });
  const views = document.querySelector('.views');
  const boxOf = node => [node.offsetLeft - 4, node.offsetTop - 4, node.offsetLeft + node.offsetWidth + 4, node.offsetTop + node.offsetHeight + 4];
  labels(dots, line, whole ? [] : [boxOf($('inset')), boxOf(views)], W, H, size);
  $('map-places').replaceChildren(...dots.flatMap(({ x, y, name, label }) => {
    const dot = svg('circle', { cx: x, cy: y, r: 4.5 });
    if (!label) return [dot];
    const text = svg('text', { x: label.x, y: label.y, 'text-anchor': label.anchor });
    text.textContent = name;
    return [dot, text];
  }));
}

const see = all => { whole = all; draw(); };
$('inset').onclick = () => { see(true); $('view-close').focus({ preventScroll: true }); };
$('view-close').onclick = () => see(false);
$('view-whole').onclick = () => see(true);
new ResizeObserver(draw).observe(map);
document.fonts.ready.then(draw); // names are measured, so measure them again in the right font

/* ---------- The details ---------- */

const miles = n => `${n} miles (${Math.round(n * 1.609344)} km)`;

const learn = startLearn({
  items, title: TITLE, groups,
  show(item, first) {
    river = item;
    if (first) map.classList.add('still'); // no slide across from nowhere
    draw();
    if (first) requestAnimationFrame(() => requestAnimationFrame(() => map.classList.remove('still')));
    const { info } = item;
    return [
      el('div', 'title', el('h2', '', `River ${item.plain}`), el('p', 'under', info.line)),
      el('p', 'summary', info.text),
      facts([['Length', miles(info.miles)], ['Rises', info.rises], ['Ends', info.ends]]),
      part('Where it goes', el('ol', 'stops', item.stops.map(s => el('li', '', el('strong', '', s.name), el('span', '', s.county))))),
      part('The stories', tales(info.stories)),
      part('Where it fits in', el('p', '', info.fits)),
      part('Worth knowing', texts(info.know)),
      part('Connected rivers',
        info.joins.length && el('div', 'jumps', info.joins.map(id => button('jump', () => learn.go(id), byId.get(id).name))),
        info.others && el('p', 'muted', `${info.joins.length ? 'Also joined by' : 'Joined by'} the ${info.others}.`)),
      el('p', 'source', wikiLink(WIKI[`uk-rivers:${item.id}`], `the River ${item.name}`)),
      el('p', 'fine', 'River lines © OpenStreetMap contributors'),
    ];
  },
});
