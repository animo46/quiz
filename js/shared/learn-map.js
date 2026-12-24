// The bigger picture for the learning pages with a map (countries, rivers, battles): the whole map, or close up on one place.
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
 *   use(map, { areas, features, dots, fit, frame, most })  which map to draw:
 *       areas     tapping a country goes to it
 *       features  what's on the map to tap instead of its countries: { kind: 'river', 'lake', 'range' or 'sea',
 *                 shapes: { id: path }, lakes: path }, with `lakes` drawn behind and not tappable
 *       dots      places on it: [{ id, name, at }]. With areas or features, a dot stands in for a shape too small to see
 *       fit       the whole map is only the part with the dots
 *       frame     the whole map is only the part with these areas or features (ids)
 *       most      how much closer a tiny place's close-up can be
 *   show({ id, at, point, label, tint, about })  picks out a place: `at` [lat, lon] and `label` for its dot (or `point` [x, y] on
 *                                         the map, which a dot can have as well), `tint` the ids of areas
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
  let layer = null; // what holds the shapes that can be tapped
  const where = place => place.point || project(MAP.projection, place.at);

  function use(next, wanted) {
    if (next === MAP) return;
    MAP = next;
    options = { areas: false, features: null, dots: [], fit: false, frame: null, most: 9, ...wanted };
    const { features } = options;
    const land = d => svg('path', { class: 'land', d: [d].flat().join('') }); // a bone can be in several pieces
    shapes = new Map(Object.entries(features ? features.shapes : MAP.areas).map(([id, d]) => {
      let shape = land(d);
      if (features?.kind === 'river') {
        shape = svg('g', { class: 'river' });
        shape.append(...['line', 'edge', 'top', 'touch'].map(name => svg('path', { class: name, d })));
      } else if (features) shape.setAttribute('class', features.kind);
      if (options.areas || features) shape.onclick = () => go(id);
      return [id, shape];
    }));
    layer = svg('g', {});
    layer.append(...shapes.values());
    const behind = features ? [land(Object.values(MAP.areas).flat()), svg('path', { class: 'water', d: features.lakes || '' })] : [];
    if (features?.kind === 'sea') behind.unshift(layer); else behind.push(layer); // seas run under the land
    const insets = (MAP.insets || []).map(([x, y, width, height]) => svg('rect', { class: 'inset-sea', x, y, width, height })); // Alaska and Hawaii
    move.replaceChildren(svg('path', { class: 'other', d: MAP.other || '' }), ...insets, ...behind);
    boxes = new Map([...shapes].map(([id, shape]) => [id, shape.getBBox()]));

    // The part of the map that counts as the whole of it
    const ends = options.frame ? options.frame.map(id => boxes.get(id)).flatMap(b => [[b.x, b.y], [b.x + b.width, b.y + b.height]])
      : options.fit ? options.dots.map(where) : [[0, 0], [MAP.width, MAP.height]];
    const [xs, ys] = [0, 1].map(i => ends.map(p => p[i]));
    const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    frame = { width: right - left, height: bottom - top, middle: [(left + right) / 2, (top + bottom) / 2] };
    views[0].textContent = MAP.projection ? 'Whole map' : 'Whole drawing';
    map.classList.add('still'); // no slide from one map to the other
  }

  function draw() {
    const W = map.clientWidth, H = map.clientHeight;
    if (!W || !H || !now) return;
    views.forEach((btn, i) => btn.setAttribute('aria-pressed', String(near === Boolean(i))));
    map.setAttribute('viewBox', `0 0 ${W} ${H}`);
    map.setAttribute('aria-label', now.about);

    const { features } = options;
    const tappable = options.areas || features;
    const partly = options.fit || options.frame;
    const box = tappable && boxes.get(now.id);
    // A drawing (the bones) has no latitudes: its places are the middles of their shapes
    const point = now.at || now.point ? where(now) : [box.x + box.width / 2, box.y + box.height / 2];
    const contain = Math.min(W / MAP.width, H / MAP.height);
    const whole = !MAP.projection ? contain : partly ? Math.max(contain, Math.min((W - 60) / frame.width, (H - 80) / frame.height))
      : Math.min(Math.max(W / MAP.width, H / MAP.height), contain * 1.5);
    let k = whole, middle = partly && !near ? frame.middle : point;
    if (near && box && (box.width || box.height)) {
      k = clamp(Math.min(W * 0.62 / box.width, (H - 60) * 0.8 / box.height), whole * 1.2, whole * options.most);
      middle = [box.x + box.width / 2, box.y + box.height / 2];
      // With far-off islands, or land at both edges of the world, its middle can be nowhere near the capital: go there instead
      const both = MAP.projection?.type === 'equal-earth' && box.width > MAP.width * 0.6;
      if (features) {
        if (both || Math.abs(middle[0] - point[0]) * k > W * 0.42) middle = point;
      } else if (both || Math.abs(middle[0] - point[0]) * k > W * 0.42 || Math.abs(middle[1] - point[1]) * k > (H - 60) * 0.42) {
        k = Math.max(k, whole * 4);
        middle = point;
      }
    } else if (near) k = whole * (box ? options.most : close);
    // Keep to the map's edges where it's bigger than the space, with room for the buttons under the lowest places
    const toggle = picture.querySelector('.views');
    const foot = H - toggle.offsetTop;
    const shift = (centre, size, space, spare = 0) => (size * k < space + 1 ? (space - size * k) / 2 : clamp((space - spare) / 2 - centre * k, space - spare - size * k, 0));
    const tx = shift(middle[0], MAP.width, W);
    let ty = shift(middle[1], MAP.height, H, foot);
    // Hawaii would be under the buttons: move up enough to see it
    if (tappable && !near && point[0] * k + tx < toggle.offsetLeft + toggle.offsetWidth + 14) ty = Math.min(ty, H - foot - 16 - point[1] * k);
    move.style.transform = `translate(${tx}px, ${ty}px) scale(${k})`;
    const put = ([x, y]) => [x * k + tx, y * k + ty];

    const [x, y] = put(point);
    const marks = [];
    const tapped = (node, id) => { node.onclick = () => go(id); return node; };
    if (tappable) {
      const kind = features?.kind || 'land';
      for (const [id, shape] of shapes) {
        shape.setAttribute('class', `${kind}${id === now.id ? ' on' : now.tint?.includes(id) ? ' tint' : ''}`);
        if (id === now.id) layer.append(shape); // over its neighbours, so that the whole edge shows
      }
    }
    for (const dot of options.dots) {
      const area = tappable && boxes.get(dot.id);
      if (area && Math.max(area.width, area.height) * k >= SMALL) continue; // the shape is enough
      const [cx, cy] = put(where(dot));
      const chosen = dot.id === now.id;
      if (!tappable && chosen) continue;
      const kind = tappable ? `tiny${chosen ? ' on' : now.tint?.includes(dot.id) ? ' tint' : ''}` : 'dot';
      marks.push(tapped(svg('circle', { class: 'touch', cx, cy, r: 13 }), dot.id),
        svg('circle', { class: kind, cx, cy, r: chosen ? 7 : tappable ? 3.5 : 4.5 }));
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
      let w = node.getComputedTextLength(), h = parseFloat(getComputedStyle(node).fontSize);
      if (must && w > W - 12) { // a long name on a small screen with large text
        h *= (W - 12) / w;
        node.style.fontSize = `${h}px`;
        w = W - 12;
      }
      const gap = must && !tappable ? 13 : 9;
      const inside = clamp(px, w / 2 + 6, W - w / 2 - 6);
      for (const [left, base] of [[inside - w / 2, py - gap], [inside - w / 2, py + gap + h * 0.75], [px + gap, py + h * 0.35], [px - gap - w, py + h * 0.35],
        ...(must ? [[inside - w / 2, Math.min(py - gap, buttons[1] - h * 0.3)], [W - w - 6, H - h * 0.4]] : [])]) {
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
    // On a drawing the name goes above the bone, so as not to cover it, and the same for lakes, ranges and states
    const above = !now.at && features?.kind !== 'river' && features?.kind !== 'sea';
    name(now.label, above ? (box.x + box.width / 2) * k + tx : x, above ? Math.max(box.y * k + ty, 30) : y, true);
    if (near && (!tappable || !now.at)) {
      taken.push([x - 9, y - 9, x + 9, y + 9]);
      const others = options.dots.filter(d => d.id !== now.id).map(d => ({ ...d, p: put(where(d)) }))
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
