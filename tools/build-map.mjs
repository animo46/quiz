// Builds a map file for the map quiz from Natural Earth's admin-0 countries (public domain).
//
//   node tools/build-map.mjs <region> <path to ne_10m_admin_0_countries.geojson>
//
// Get the GeoJSON from https://github.com/nvkelso/natural-earth-vector (geojson/ folder).
// Writes quizzes/map/maps/<region>.js: one SVG path per quiz country, one for the surrounding land,
// and the projection, so the quiz can place capitals.
//
// Steps: project (Lambert azimuthal equal-area), round to a fine grid, clip to a frame a little larger
// than the visible map, then simplify. Borders are simplified once per shared stretch (as TopoJSON
// does), so two neighbours always get exactly the same line and no gaps open between them.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { REGIONS } from '../quizzes/map/data.js';

const FRAMES = {
  europe: {
    centre: [10, 52],              // [longitude, latitude] of the projection centre
    // Places that must be inside the map: Iceland, North Cape, Portugal, Gibraltar, Crete, Cyprus, Ankara, Moscow
    include: [[-24.6, 63.3], [-24.6, 66.6], [27, 71.3], [-9.6, 38.7], [-6, 35.9], [24, 34.7], [34.7, 35], [38, 39.5], [45, 57]],
    margin: 0.02,                  // of the width, around the places above
    width: 1000,                   // map units across
    tolerance: 0.35,               // simplification, in map units
  },
  'north-america': {
    centre: [-96, 45],
    // Bering Strait, Ellesmere Island, Newfoundland, Barbados, Trinidad, Panama, Hawaii
    include: [[-171.8, 63.4], [-168.1, 65.6], [-70, 83.1], [-52.6, 47.5], [-59.4, 13.1], [-61, 10], [-77.2, 7.2], [-160.3, 22.2], [-154.8, 18.9]],
    margin: 0.02,
    width: 1000,
    tolerance: 0.25,
  },
  'south-america': {
    centre: [-62, -20],
    // Galápagos, Cape Horn, Fernando de Noronha, Venezuela's north coast, Trinidad
    include: [[-92, -1.4], [-92, 1.7], [-67.3, -56], [-32.4, -3.9], [-34.8, -7.2], [-71.7, 12.6], [-60.5, 11.3]],
    margin: 0.02,
    width: 1000,
    tolerance: 0.35,
  },
  asia: {
    centre: [88, 28],
    // Cyprus, Thrace, Socotra, the Maldives, Java and Timor, New Guinea, Hokkaido, northern Kazakhstan
    include: [[32.2, 34.6], [26, 42.1], [42.6, 12.3], [54.5, 12.2], [73, -0.8], [105, -8.8], [123, -11], [141, -9.2], [145.9, 44.5], [69, 55.5], [26, 39]],
    margin: 0.02,
    width: 1000,
    tolerance: 0.35,
  },
  oceania: {
    centre: [168, -15],
    // Palau, the northern Marshall Islands, Kiritimati and the Line Islands, Samoa, Tonga, the Chathams,
    // Stewart Island, Tasmania, Western Australia
    include: [[131.1, 2.9], [134.7, 8.2], [169.6, 14.7], [-157.2, 2.1], [-150.2, -10.1], [-171.4, -14.1], [-176.2, -44.4], [166.4, -47.4], [146.8, -43.7], [113.1, -22], [113.4, -26.2]],
    margin: 0.02,
    width: 1000,
    tolerance: 0.12,               // finer: its islands are seen zoomed right in
  },
};

const [region, source] = process.argv.slice(2);
const frame = FRAMES[region];
const regionData = REGIONS.find(r => r.map === region);
if (!frame || !regionData || !source) {
  console.error('Usage: node tools/build-map.mjs <region> <ne_10m_admin_0_countries.geojson>');
  process.exit(1);
}

/* ---------- Projection ---------- */

const RAD = Math.PI / 180;
const [lon0, lat0] = frame.centre;
const sin0 = Math.sin(lat0 * RAD);
const cos0 = Math.cos(lat0 * RAD);

/** Lambert azimuthal equal-area on a unit sphere; y points down, as in SVG. */
function laea([lon, lat]) {
  let d = lon - lon0;
  if (d > 180) d -= 360; else if (d < -180) d += 360; // either side of the antimeridian lands in the same place
  const l = d * RAD;
  const p = lat * RAD;
  const k = Math.sqrt(2 / (1 + sin0 * Math.sin(p) + cos0 * Math.cos(p) * Math.cos(l)));
  return [k * Math.cos(p) * Math.sin(l), -k * (cos0 * Math.sin(p) - sin0 * Math.cos(p) * Math.cos(l))];
}

// Angular distance from the projection centre, in degrees.
const angle = ([lon, lat]) => Math.acos(Math.min(1, sin0 * Math.sin(lat * RAD) + cos0 * Math.cos(lat * RAD) * Math.cos((lon - lon0) * RAD))) / RAD;
const reach = Math.max(...frame.include.map(angle)) + 25;
const nearCentre = p => angle(p) < reach;

const pts = frame.include.map(laea);
let minX = Math.min(...pts.map(p => p[0]));
let maxX = Math.max(...pts.map(p => p[0]));
let minY = Math.min(...pts.map(p => p[1]));
let maxY = Math.max(...pts.map(p => p[1]));
const pad = (maxX - minX) * frame.margin;
minX -= pad; maxX += pad; minY -= pad; maxY += pad;
const scale = frame.width / (maxX - minX);
const WIDTH = frame.width;
const HEIGHT = Math.round((maxY - minY) * scale);

// Work in integers (1/Q of a map unit) so shared points match exactly.
const Q = 200;
const toGrid = lonlat => {
  const [x, y] = laea(lonlat);
  return [Math.round((x - minX) * scale * Q), Math.round((y - minY) * scale * Q)];
};

/* ---------- Clipping to a box a little bigger than the map (its cut edges stay out of sight) ---------- */

const CLIP = { x0: -0.05 * WIDTH * Q, y0: -0.05 * HEIGHT * Q, x1: 1.05 * WIDTH * Q, y1: 1.05 * HEIGHT * Q };

function clipRing(ring) {
  const edges = [
    [p => p[0] >= CLIP.x0, (a, b) => cut(a, b, 0, CLIP.x0)],
    [p => p[0] <= CLIP.x1, (a, b) => cut(a, b, 0, CLIP.x1)],
    [p => p[1] >= CLIP.y0, (a, b) => cut(a, b, 1, CLIP.y0)],
    [p => p[1] <= CLIP.y1, (a, b) => cut(a, b, 1, CLIP.y1)],
  ];
  let out = ring;
  for (const [inside, cross] of edges) {
    const input = out;
    out = [];
    for (let i = 0; i < input.length; i++) {
      const cur = input[i];
      const prev = input[(i + input.length - 1) % input.length];
      if (inside(cur)) {
        if (!inside(prev)) out.push(cross(prev, cur));
        out.push(cur);
      } else if (inside(prev)) {
        out.push(cross(prev, cur));
      }
    }
    if (!out.length) return [];
  }
  return out;
}

// Where segment a→b crosses the line axis = v; computed the same way whichever way round the segment is.
function cut(a, b, axis, v) {
  const [p, q] = a[axis] < b[axis] || (a[axis] === b[axis] && a[1 - axis] < b[1 - axis]) ? [a, b] : [b, a];
  const t = (v - p[axis]) / (q[axis] - p[axis]);
  const o = Math.round(p[1 - axis] + t * (q[1 - axis] - p[1 - axis]));
  return axis === 0 ? [v, o] : [o, v];
}

/* ---------- Load and project ---------- */

const geo = JSON.parse(readFileSync(source, 'utf8'));
const byIso = new Map(geo.features.map(f => [f.properties.ADM0_A3, f]));
const quizIso = new Map(regionData.countries.map(c => [c.iso3, c.code]));
const merged = new Map(Object.entries(regionData.merge || {}).flatMap(([to, from]) => from.map(f => [f, to])));

for (const c of regionData.countries) if (!byIso.has(c.iso3)) throw new Error(`No outline for ${c.code} (${c.iso3})`);

const polygonsOf = f => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates);
const key = p => `${p[0]},${p[1]}`;

// Every ring, projected and clipped, labelled with the shape it belongs to (a quiz code, or "other").
const rings = [];
for (const f of geo.features) {
  const iso = merged.get(f.properties.ADM0_A3) || f.properties.ADM0_A3;
  const owner = quizIso.get(iso) || 'other';
  for (const poly of polygonsOf(f)) {
    for (const ring of poly) {
      // Skip rings nowhere near the frame before doing any work on them (and far from the projection's
      // blind spot on the other side of the world).
      if (!ring.some(p => nearCentre(p))) continue;
      let r = ring.map(toGrid);
      r = clipRing(r);
      r = r.filter((p, i) => i === 0 || key(p) !== key(r[i - 1]));
      if (r.length > 1 && key(r[0]) === key(r[r.length - 1])) r.pop();
      if (r.length < 3) continue;
      if (!r.some(([x, y]) => x > 0 && x < WIDTH * Q && y > 0 && y < HEIGHT * Q)) continue; // fully outside the map
      rings.push({ owner, points: r });
    }
  }
}

/* ---------- Shared borders: split rings into arcs at the points where neighbours change ---------- */

const usedBy = new Map(); // point → set of ring indices
rings.forEach((r, i) => r.points.forEach(p => {
  const k = key(p);
  if (!usedBy.has(k)) usedBy.set(k, new Set());
  usedBy.get(k).add(i);
}));
const signature = p => [...usedBy.get(key(p))].sort((a, b) => a - b).join(' ');

const cmp = (a, b) => a[0] - b[0] || a[1] - b[1];

// Douglas–Peucker, keeping both ends.
function simplifyLine(points, tol) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop();
    const [ax, ay] = points[s];
    const [bx, by] = points[e];
    const dx = bx - ax, dy = by - ay;
    const len = Math.hypot(dx, dy);
    let max = -1, at = -1;
    for (let i = s + 1; i < e; i++) {
      const [px, py] = points[i];
      const d = len ? Math.abs(dy * px - dx * py + bx * ay - by * ax) / len : Math.hypot(px - ax, py - ay);
      if (d > max) { max = d; at = i; }
    }
    if (max > tol) { keep[at] = 1; stack.push([s, at], [at, e]); }
  }
  return points.filter((_, i) => keep[i]);
}

// Small arcs keep more of their detail, so tiny countries (Vatican City, Monaco) keep a shape.
function arcTolerance(points) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const size = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  return Math.min(frame.tolerance * Q, size / 8);
}

const cache = new Map();
// Simplifies an arc the same way whichever ring (and direction) it is reached from.
function simplifyArc(points, closed) {
  let seq = points;
  if (closed) {
    // A ring with no neighbours changing (an island, or an enclave and its hole): start at its
    // lowest point and go the same way round, so both sides of an enclave match.
    let start = 0;
    for (let i = 1; i < seq.length; i++) if (cmp(seq[i], seq[start]) < 0) start = i;
    seq = [...seq.slice(start), ...seq.slice(0, start)];
    const forward = seq;
    const backward = [seq[0], ...seq.slice(1).reverse()];
    const reversed = cmp(backward[1], forward[1]) < 0;
    seq = reversed ? backward : forward;
    const id = 'c' + seq.map(key).join(';');
    if (!cache.has(id)) {
      const ring = [...seq, seq[0]];
      const mid = Math.floor(ring.length / 2);
      const tol = arcTolerance(ring);
      const a = simplifyLine(ring.slice(0, mid + 1), tol);
      const b = simplifyLine(ring.slice(mid), tol);
      cache.set(id, [...a, ...b.slice(1, -1)]);
    }
    const out = cache.get(id);
    return reversed ? [out[0], ...out.slice(1).reverse()] : out;
  }
  const rev = [...points].reverse();
  const reversed = cmp(rev[0], points[0]) < 0 || (cmp(rev[0], points[0]) === 0 && cmp(rev[1], points[1]) < 0);
  seq = reversed ? rev : points;
  const id = seq.map(key).join(';');
  if (!cache.has(id)) cache.set(id, simplifyLine(seq, arcTolerance(seq)));
  const out = cache.get(id);
  return reversed ? [...out].reverse() : out;
}

const ringArea = r => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;

const shapes = new Map(); // owner → simplified rings
const addRing = (owner, ring) => {
  if (!shapes.has(owner)) shapes.set(owner, []);
  shapes.get(owner).push(ring);
};
// Borders between two pieces of the same quiz country (Cyprus and Northern Cyprus) are dropped,
// and what is left of those rings is stitched back together.
const loose = new Map(); // owner → arcs to stitch
const enclaves = new Map(); // closed rings seen so far, to spot an enclave and its hole
const ringsOn = arc => {
  let set = null;
  for (const p of arc) {
    const s = usedBy.get(key(p));
    set = set ? new Set([...set].filter(x => s.has(x))) : new Set(s);
  }
  return [...set];
};

for (const r of rings) {
  const pts = r.points;
  const sig = pts.map(signature);
  const n = pts.length;
  const junctions = [];
  for (let i = 0; i < n; i++) {
    if (sig[i] !== sig[(i + n - 1) % n] || sig[i] !== sig[(i + 1) % n]) junctions.push(i);
  }
  if (!junctions.length) {
    const out = simplifyArc(pts, true);
    if (out.length < 3) continue;
    // Drop specks of islands too small to see even zoomed in.
    if (Math.abs(ringArea(out)) < (0.12 * Q) ** 2 && r.owner === 'other') continue;
    // An enclave merged into the country around it (Baikonur in Kazakhstan) and the hole it leaves
    // are the same ring: drop both, so no border is drawn round it.
    const id = `${r.owner} ${[...out].sort(cmp).map(key).join(';')}`;
    if (r.owner !== 'other' && enclaves.has(id)) {
      const list = shapes.get(r.owner);
      list.splice(list.indexOf(enclaves.get(id)), 1);
      enclaves.delete(id);
      continue;
    }
    enclaves.set(id, out);
    addRing(r.owner, out);
    continue;
  }
  const arcs = [];
  for (let j = 0; j < junctions.length; j++) {
    const s = junctions[j];
    const e = junctions[(j + 1) % junctions.length];
    const arc = [];
    for (let i = s; ; i = (i + 1) % n) { arc.push(pts[i]); if (i === e && arc.length > 1) break; }
    const shared = ringsOn(arc);
    const internal = r.owner !== 'other' && shared.length === 2 && shared.every(k => rings[k].owner === r.owner);
    arcs.push({ points: simplifyArc(arc, false), internal });
  }
  if (arcs.some(a => a.internal)) {
    if (!loose.has(r.owner)) loose.set(r.owner, []);
    loose.get(r.owner).push(...arcs.filter(a => !a.internal).map(a => a.points));
    continue;
  }
  const out = arcs.flatMap(a => a.points.slice(0, -1));
  if (out.length >= 3) addRing(r.owner, out);
}

for (const [owner, arcs] of loose) {
  const from = new Map();
  for (const a of arcs) {
    const k = key(a[0]);
    if (!from.has(k)) from.set(k, []);
    from.get(k).push(a);
  }
  const used = new Set();
  for (const a of arcs) {
    if (used.has(a)) continue;
    used.add(a);
    const ring = [...a];
    while (key(ring[ring.length - 1]) !== key(ring[0])) {
      const next = (from.get(key(ring[ring.length - 1])) || []).find(x => !used.has(x));
      if (!next) throw new Error(`${owner}: couldn't join its outline back up`);
      used.add(next);
      ring.push(...next.slice(1));
    }
    ring.pop();
    if (ring.length >= 3) addRing(owner, ring);
  }
}

/* ---------- Write ---------- */

// Relative path commands, rounded to 0.1 units (0.01 for tiny shapes such as Vatican City):
// compact, and still exact enough to zoom into.
function pathData(ringsOfShape) {
  let d = '';
  let start = null; // where the last ring began: a relative "m" after "z" is measured from there
  for (const ring of ringsOfShape) {
    const xs = ring.map(p => p[0]), ys = ring.map(p => p[1]);
    const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / Q;
    const step = size < 3 ? 100 : 10; // per map unit
    const q = ring.map(([x, y]) => [Math.round((x / Q) * step), Math.round((y / Q) * step)]);
    const pts = q.filter((p, i) => i === 0 || p[0] !== q[i - 1][0] || p[1] !== q[i - 1][1]);
    if (pts.length < 3) continue;
    const f = v => fmt(v / step);
    let prev = null;
    pts.forEach(([x, y], i) => {
      const abs = [x / step, y / step];
      if (i === 0) {
        d += start ? `m${pair(fmt(abs[0] - start[0]), fmt(abs[1] - start[1]))}` : `M${pair(fmt(abs[0]), fmt(abs[1]))}`;
        start = abs;
      } else {
        const text = pair(f(x - prev[0]), f(y - prev[1]));
        d += i === 1 ? `l${text}` : (text.startsWith('-') ? text : ` ${text}`);
      }
      prev = [x, y];
    });
    d += 'z';
  }
  return d;
}
const fmt = v => String(Math.round(v * 100) / 100).replace(/^(-?)0\./, '$1.');
const pair = (a, b) => (b.startsWith('-') ? `${a}${b}` : `${a} ${b}`);

const countries = {};
for (const c of regionData.countries) {
  if (!shapes.has(c.code)) throw new Error(`${c.code}: outline lost in simplification`);
  countries[c.code] = pathData(shapes.get(c.code));
  if (!countries[c.code]) throw new Error(`${c.code}: outline too small to draw`);
}
const other = pathData(shapes.get('other') || []);

const out = `// Generated by tools/build-map.mjs from Natural Earth admin-0 countries (public domain). Don't edit by hand.
// Map units: ${WIDTH} × ${HEIGHT}. Projection: Lambert azimuthal equal-area centred on ${lon0}°, ${lat0}°.

export const MAP = {
  width: ${WIDTH},
  height: ${HEIGHT},
  projection: { centre: [${lon0}, ${lat0}], scale: ${scale}, minX: ${minX}, minY: ${minY} },
  // Land outside the quiz (neighbouring countries and territories)
  other: '${other}',
  countries: {
${Object.entries(countries).map(([k, d]) => `    ${k}: '${d}',`).join('\n')}
  },
};
`;
mkdirSync(new URL('../quizzes/map/maps/', import.meta.url), { recursive: true });
const file = new URL(`../quizzes/map/maps/${region}.js`, import.meta.url);
writeFileSync(file, out);
console.log(`Wrote ${file.pathname}: ${WIDTH}×${HEIGHT}, ${(out.length / 1024).toFixed(0)} KB, ${Object.keys(countries).length} countries.`);
