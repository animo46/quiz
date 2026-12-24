// The bigger picture for the learning pages with a map (countries, battles): the whole map, or close up on one place.
// The maps are quizzes/map/maps/, and `project` puts a latitude and longitude on them.

import { el, button } from './learn.js';

const SVG = 'http://www.w3.org/2000/svg';
const RAD = Math.PI / 180;
const svg = (tag, attributes) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attributes)) node.setAttribute(k, v);
  return node;
};
const clamp = (v, low, high) => Math.max(low, Math.min(high, v));

/** Where a latitude and longitude falls on a map: the same projections as tools/mapkit.mjs. */
export function project({ type, centre: [lon0, lat0], scale, minX, minY }, [lat, lon]) {
  let x, y;
  if (type === 'equal-earth') {
    const t = Math.asin((Math.sqrt(3) / 2) * Math.sin(lat * RAD));
    const t2 = t * t, t6 = t2 * t2 * t2;
    x = (2 * Math.sqrt(3) * lon * RAD * Math.cos(t)) / (3 * (9 * 0.003796 * t6 * t2 + 7 * 0.000893 * t6 + 3 * -0.081106 * t2 + 1.340264));
    y = -t * (1.340264 + -0.081106 * t2 + t6 * (0.000893 + 0.003796 * t2));
  } else {
    const l = (lon - lon0) * RAD, p = lat * RAD, p0 = lat0 * RAD;
    const k = Math.sqrt(2 / (1 + Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l)));
    x = k * Math.cos(p) * Math.sin(l);
    y = -k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l));
  }
  return [(x - minX) * scale, (y - minY) * scale];
}

const SMALL = 9; // a country narrower than this on the screen gets a dot, so that it can be seen and tapped

/**
 * Puts a map in `picture`.
 *   go     called with the id of a place that has been tapped
 *   close  for dots, how much closer the close-up is than the whole map
 *   from   'near' to start close up
 * Returns { use, show }:
 *   use(map, { areas, dots, fit, most })  which map to draw. `fit`: the whole map is only the part with the dots. `areas`: tapping a country goes to it, `dots` the places on it:
 *                              [{ id, name, at }], and `most` how much closer a tiny country's close-up can be
 *   show({ id, at, label, tint, about })  picks out a place: `at` [lat, lon] and `label` for its dot, `tint` the ids of areas
 *                                         to colour lightly, and `about` what the map shows, for a screen reader
 */
export function startMap(picture, { go, close = 2.6, from = 'far' }) {
  const map = svg('svg', { class: 'learn-map still', role: 'img' });
  const move = svg('g', { class: 'move' });
  const spots = svg('g', { class: 'spots' }); // dots and names, which stay the same size however close the map is
  map.append(move, spots);
  let near = from === 'near';
  const views = [['Whole map', false], ['Close up', true]].map(([text, value]) => button('', () => { near = value; draw(); }, text));
  picture.append(map, el('div', 'views', ...views));

  let MAP, options, frame, shapes, boxes, now;

  function use(next, wanted) {
    if (next === MAP) return;
    MAP = next;
    options = { areas: false, dots: [], fit: false, most: 9, ...wanted };
    const points = options.dots.map(d => project(MAP.projection, d.at));
    const [xs, ys] = [0, 1].map(i => points.map(p => p[i]));
    const [left, right, top, bottom] = options.fit ? [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)] : [0, MAP.width, 0, MAP.height];
    frame = { width: right - left, height: bottom - top, middle: [(left + right) / 2, (top + bottom) / 2] };
    shapes = new Map(Object.entries(MAP.areas).map(([id, d]) => {
      const path = svg('path', { class: 'land', d: [d].flat().join('') }); // a bone can be in several pieces
      if (options.areas) path.onclick = () => go(id);
      return [id, path];
    }));
    move.replaceChildren(svg('path', { class: 'other', d: MAP.other || '' }), ...shapes.values());
    views[0].textContent = MAP.projection ? 'Whole map' : 'Whole drawing';
    boxes = new Map([...shapes].map(([id, path]) => [id, path.getBBox()]));
    map.classList.add('still'); // no slide from one map to the other
  }

  function draw() {
    const W = map.clientWidth, H = map.clientHeight;
    if (!W || !H || !now) return;
    views.forEach((btn, i) => btn.setAttribute('aria-pressed', String(near === Boolean(i))));
    map.setAttribute('viewBox', `0 0 ${W} ${H}`);
    map.setAttribute('aria-label', now.about);

    const box = options.areas && boxes.get(now.id);
    // A drawing (the bones) has no latitudes: its places are the middles of their shapes
    const at = place => (place ? project(MAP.projection, place) : [box.x + box.width / 2, box.y + box.height / 2]);
    const point = at(now.at);
    const contain = Math.min(W / MAP.width, H / MAP.height);
    const whole = !MAP.projection ? contain : options.fit ? Math.max(contain, Math.min((W - 60) / frame.width, (H - 80) / frame.height))
      : Math.min(Math.max(W / MAP.width, H / MAP.height), contain * 1.5);
    let k = whole, middle = options.fit && !near ? frame.middle : point;
    if (near && box?.width) {
      k = clamp(Math.min(W * 0.62 / box.width, (H - 60) * 0.8 / box.height), whole * 1.2, whole * options.most);
      middle = [box.x + box.width / 2, box.y + box.height / 2];
      // With far-off islands, or land at both edges of the world, its middle can be nowhere near the capital: go there instead
      const both = MAP.projection?.type === 'equal-earth' && box.width > MAP.width * 0.6;
      if (both || Math.abs(middle[0] - point[0]) * k > W * 0.42 || Math.abs(middle[1] - point[1]) * k > (H - 60) * 0.42) {
        k = Math.max(k, whole * 4);
        middle = point;
      }
    } else if (near) k = whole * (box ? options.most : close);
    // Keep to the map's edges where it's bigger than the space, with room for the buttons under the lowest places
    const toggle = picture.querySelector('.views');
    const foot = H - toggle.offsetTop;
    const shift = (centre, size, space, spare = 0) => (size * k < space + 1 ? (space - size * k) / 2 : clamp((space - spare) / 2 - centre * k, space - spare - size * k, 0));
    const tx = shift(middle[0], MAP.width, W), ty = shift(middle[1], MAP.height, H, foot);
    move.style.transform = `translate(${tx}px, ${ty}px) scale(${k})`;
    const put = place => { const [x, y] = at(place); return [x * k + tx, y * k + ty]; };

    const [x, y] = put(now.at);
    const marks = [];
    const tapped = (node, id) => { node.onclick = () => go(id); return node; };
    if (options.areas) {
      for (const [id, path] of shapes) {
        path.setAttribute('class', `land${id === now.id ? ' on' : now.tint?.includes(id) ? ' tint' : ''}`);
        if (id === now.id) move.append(path); // over its neighbours, so that the whole edge shows
      }
    }
    for (const dot of options.dots) {
      const area = options.areas && boxes.get(dot.id);
      if (area && Math.max(area.width, area.height) * k >= SMALL) continue; // the shape is enough
      const [cx, cy] = put(dot.at);
      const chosen = dot.id === now.id;
      if (!options.areas && chosen) continue;
      const kind = options.areas ? `tiny${chosen ? ' on' : now.tint?.includes(dot.id) ? ' tint' : ''}` : 'dot';
      marks.push(tapped(svg('circle', { class: 'touch', cx, cy, r: 13 }), dot.id),
        svg('circle', { class: kind, cx, cy, r: chosen ? 7 : options.areas ? 3.5 : 4.5 }));
    }
    if (now.at) marks.push(options.areas ? svg('circle', { class: 'capital', cx: x, cy: y, r: 3.5 }) : svg('circle', { class: 'here', cx: x, cy: y, r: 8 }));
    spots.replaceChildren(...marks);

    // Names: the one shown always, and close up the others where there's room
    const taken = [];
    const buttons = [toggle.offsetLeft - 4, toggle.offsetTop - 4, toggle.offsetLeft + toggle.offsetWidth + 4, H];
    function name(text, px, py, must) {
      const node = svg('text', { class: must ? 'main' : '' });
      node.textContent = text;
      spots.append(node);
      const w = node.getComputedTextLength(), h = parseFloat(getComputedStyle(node).fontSize);
      const gap = must && !options.areas ? 13 : 9;
      const inside = clamp(px, w / 2 + 6, W - w / 2 - 6);
      for (const [left, base] of [[inside - w / 2, py - gap], [inside - w / 2, py + gap + h * 0.75], [px + gap, py + h * 0.35], [px - gap - w, py + h * 0.35]]) {
        const area = [left - 2, base - h * 0.85, left + w + 2, base + h * 0.25];
        if (area[0] < 2 || area[1] < 2 || area[2] > W - 2 || area[3] > H - 2) continue;
        if ([buttons, ...taken].some(t => area[0] < t[2] && area[2] > t[0] && area[1] < t[3] && area[3] > t[1])) continue;
        node.setAttribute('x', left);
        node.setAttribute('y', base);
        taken.push(area);
        return;
      }
      node.remove();
    }
    // On a drawing the name goes above the bone, so as not to cover it
    name(now.label, x, now.at ? y : Math.max(box.y * k + ty, 30), true);
    if (near && !options.areas) {
      taken.push([x - 9, y - 9, x + 9, y + 9]);
      const others = options.dots.filter(d => d.id !== now.id).map(d => ({ ...d, p: put(d.at) }))
        .filter(({ p }) => p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H);
      taken.push(...others.map(({ p }) => [p[0] - 5, p[1] - 5, p[0] + 5, p[1] + 5]));
      for (const { name: text, p } of others) name(text, ...p, false);
    }
  }

  new ResizeObserver(draw).observe(map);
  document.fonts.ready.then(draw); // names are measured, so measure them again in the right font
  return {
    use,
    show(place) {
      now = place;
      draw();
      if (map.classList.contains('still')) requestAnimationFrame(() => requestAnimationFrame(() => map.classList.remove('still')));
    },
  };
}
