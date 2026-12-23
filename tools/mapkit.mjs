// Shared map-building steps for tools/build-map.mjs: projection, clipping, simplification and SVG paths.
//
// Steps for areas: project (Lambert azimuthal equal-area), round to a fine grid, clip to a frame a little
// larger than the visible map, then simplify. Borders are simplified once per shared stretch (as TopoJSON
// does), so two neighbours always get exactly the same line and no gaps open between them. Pieces given
// the same owner are merged and the borders between them dropped.
//
// Lines (rivers) are projected, clipped and simplified on their own.

const RAD = Math.PI / 180;
export const Q = 200; // grid steps per map unit: work in integers so shared points match exactly

function azimuthal([lon0, lat0]) {
  const sin0 = Math.sin(lat0 * RAD);
  const cos0 = Math.cos(lat0 * RAD);
  /** Lambert azimuthal equal-area on a unit sphere; y points down, as in SVG. */
  const project = ([lon, lat]) => {
    let d = lon - lon0;
    if (d > 180) d -= 360; else if (d < -180) d += 360; // either side of the antimeridian lands in the same place
    const l = d * RAD;
    const p = lat * RAD;
    const k = Math.sqrt(2 / (1 + sin0 * Math.sin(p) + cos0 * Math.cos(p) * Math.cos(l)));
    return [k * Math.cos(p) * Math.sin(l), -k * (cos0 * Math.sin(p) - sin0 * Math.cos(p) * Math.cos(l))];
  };
  // Angular distance from the projection centre, in degrees.
  const angle = ([lon, lat]) => Math.acos(Math.min(1, sin0 * Math.sin(lat * RAD) + cos0 * Math.cos(lat * RAD) * Math.cos((lon - lon0) * RAD))) / RAD;
  return { project, angle };
}

// Equal Earth (Šavrič, Patterson and Jenny, 2018), for the whole world: an equal-area projection whose
// meridians curve gently, as on a wall map. Same units as azimuthal() (a unit sphere), y down.
const EE = { A1: 1.340264, A2: -0.081106, A3: 0.000893, A4: 0.003796, M: Math.sqrt(3) / 2 };
export function equalEarth([lon, lat]) {
  const t = Math.asin(EE.M * Math.sin(lat * RAD));
  const t2 = t * t, t6 = t2 * t2 * t2;
  const x = (2 * Math.sqrt(3) * lon * RAD * Math.cos(t)) / (3 * (9 * EE.A4 * t6 * t2 + 7 * EE.A3 * t6 + 3 * EE.A2 * t2 + EE.A1));
  const y = t * (EE.A1 + EE.A2 * t2 + t6 * (EE.A3 + EE.A4 * t2));
  return [x, -y];
}

function bounds(points, margin) {
  let minX = Math.min(...points.map(p => p[0]));
  let maxX = Math.max(...points.map(p => p[0]));
  let minY = Math.min(...points.map(p => p[1]));
  let maxY = Math.max(...points.map(p => p[1]));
  const pad = (maxX - minX) * margin;
  minX -= pad; maxX += pad; minY -= pad; maxY += pad;
  return { minX, maxX, minY, maxY };
}

/**
 * The map's frame: its size and projection, from the places that must be on it.
 * frame: { centre: [lon, lat], include: [[lon, lat], …], margin, width, tolerance, insets? }
 * An inset (Alaska and Hawaii on the US map) has its own centre and places to include, and is drawn
 * `width` map units wide with its top-left corner at `at`.
 */
export function createFrame(frame) {
  // The world map uses Equal Earth centred on Greenwich; every other map is azimuthal around its centre.
  const main = frame.projection === 'equal-earth'
    ? { project: equalEarth, angle: () => 0 }
    : azimuthal(frame.centre);
  const b = bounds(frame.include.map(main.project), frame.margin);
  const scale = frame.width / (b.maxX - b.minX);
  const WIDTH = frame.width;
  const HEIGHT = Math.round((b.maxY - b.minY) * scale);
  const reach = Math.max(...frame.include.map(main.angle)) + 25;

  const views = [{
    toGrid: lonlat => {
      const [x, y] = main.project(lonlat);
      return [Math.round((x - b.minX) * scale * Q), Math.round((y - b.minY) * scale * Q)];
    },
    near: p => main.angle(p) < reach,
    // Clipping box a little bigger than the map, so its cut edges stay out of sight
    clip: { x0: -0.05 * WIDTH * Q, y0: -0.05 * HEIGHT * Q, x1: 1.05 * WIDTH * Q, y1: 1.05 * HEIGHT * Q },
    box: { x0: 0, y0: 0, x1: WIDTH * Q, y1: HEIGHT * Q },
  }];
  const insetBoxes = [];
  for (const inset of frame.insets || []) {
    const az = azimuthal(inset.centre);
    const ib = bounds(inset.include.map(az.project), inset.margin ?? 0.03);
    const s = inset.width / (ib.maxX - ib.minX);
    const h = (ib.maxY - ib.minY) * s;
    // `at` is the top-left corner; a negative y counts up from the bottom of the map.
    const ax = inset.at[0];
    const ay = inset.at[1] < 0 ? HEIGHT + inset.at[1] - h : inset.at[1];
    const ireach = Math.max(...inset.include.map(az.angle)) + 10;
    const box = { x0: ax * Q, y0: ay * Q, x1: (ax + inset.width) * Q, y1: (ay + h) * Q };
    views.push({
      toGrid: lonlat => {
        const [x, y] = az.project(lonlat);
        return [Math.round(((x - ib.minX) * s + ax) * Q), Math.round(((y - ib.minY) * s + ay) * Q)];
      },
      near: p => az.angle(p) < ireach,
      clip: box,
      box,
    });
    insetBoxes.push([ax, Math.round(ay * 10) / 10, inset.width, Math.round(h * 10) / 10]);
  }

  // Where dots may go: the map, less a small margin
  const m = 0.02 * Math.min(WIDTH, HEIGHT) * Q;
  const labelBox = { x0: m, y0: m, x1: WIDTH * Q - m, y1: HEIGHT * Q - m };

  return {
    WIDTH,
    HEIGHT,
    labelBox,
    tolerance: frame.tolerance,
    projection: { ...(frame.projection && { type: frame.projection }), centre: frame.centre, scale, minX: b.minX, minY: b.minY },
    views,
    insetBoxes,
  };
}

/* ---------- Clipping ---------- */

function clipRing(ring, CLIP) {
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

const key = p => `${p[0]},${p[1]}`;
const cmp = (a, b) => a[0] - b[0] || a[1] - b[1];
const polygonsOf = g => (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []);
const linesOf = g => (g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : []);
const insideBox = (box, [x, y]) => x > box.x0 && x < box.x1 && y > box.y0 && y < box.y1;

/* ---------- Areas ---------- */

/**
 * Every ring, projected and clipped, labelled with its owner (a quiz code, or "other").
 * pieces: [{ owner, geometry, view? }], view being the index of an inset (1, 2…) or 0 for the main map.
 */
export function collectRings(ctx, pieces) {
  const rings = [];
  for (const { owner, geometry, view = 0 } of pieces) {
    const v = ctx.views[view];
    for (const poly of polygonsOf(geometry)) {
      for (const ring of poly) {
        // Skip rings nowhere near the frame before doing any work on them (and far from the projection's
        // blind spot on the other side of the world).
        if (!ring.some(p => v.near(p))) continue;
        let r = ring.map(v.toGrid);
        r = clipRing(r, v.clip);
        r = r.filter((p, i) => i === 0 || key(p) !== key(r[i - 1]));
        if (r.length > 1 && key(r[0]) === key(r[r.length - 1])) r.pop();
        if (r.length < 3) continue;
        if (!r.some(p => insideBox(v.box, p))) continue; // fully outside the map
        rings.push({ owner, points: r });
      }
    }
  }
  return rings;
}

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

const ringArea = r => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;

/**
 * Simplifies the rings, sharing borders between neighbours. Returns a Map of owner → rings (grid points).
 * With merge (the default), borders between pieces with the same owner are dropped; pass merge: false
 * when each owner's outline is already whole (two shores of a narrow inlet can touch on the grid).
 * specks: islands smaller than this (in square map units) are dropped from every shape, keeping each
 * shape's biggest piece (the land outside the quiz always drops islands too small to see).
 */
export function buildShapes(ctx, rings, { merge = true, specks = 0 } = {}) {
  const usedBy = new Map(); // point → set of ring indices
  rings.forEach((r, i) => r.points.forEach(p => {
    const k = key(p);
    if (!usedBy.has(k)) usedBy.set(k, new Set());
    usedBy.get(k).add(i);
  }));
  const signature = p => [...usedBy.get(key(p))].sort((a, b) => a - b).join(' ');

  // Small arcs keep more of their detail, so tiny countries (Vatican City, Monaco) keep a shape.
  function arcTolerance(points) {
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const size = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    return Math.min(ctx.tolerance * Q, size / 8);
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

  const shapes = new Map(); // owner → simplified rings
  const addRing = (owner, ring) => {
    if (!shapes.has(owner)) shapes.set(owner, []);
    shapes.get(owner).push(ring);
  };
  // Borders between two pieces of the same owner (Cyprus and Northern Cyprus, the wards of a council)
  // are dropped, and what is left of those rings is stitched back together.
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
      // An enclave merged into the shape around it (Baikonur in Kazakhstan) and the hole it leaves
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
      const internal = merge && r.owner !== 'other' && shared.length === 2 && shared.every(k => rings[k].owner === r.owner);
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
  if (specks) {
    for (const [owner, list] of shapes) {
      if (owner === 'other' || list.length < 2) continue;
      const areas = list.map(r => Math.abs(ringArea(r)));
      const biggest = Math.max(...areas);
      shapes.set(owner, list.filter((r, i) => areas[i] === biggest || areas[i] >= specks * Q * Q));
    }
  }
  return shapes;
}

/* ---------- Lines ---------- */

// Liang–Barsky: the part of segment a→b inside the box, or null.
function clipSegment(a, b, box) {
  let t0 = 0, t1 = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  for (const [p, q] of [[-dx, a[0] - box.x0], [dx, box.x1 - a[0]], [-dy, a[1] - box.y0], [dy, box.y1 - a[1]]]) {
    if (p === 0) { if (q < 0) return null; continue; }
    const t = q / p;
    if (p < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; }
  }
  const at = t => [Math.round(a[0] + t * dx), Math.round(a[1] + t * dy)];
  return [t0 === 0 ? a : at(t0), t1 === 1 ? b : at(t1)];
}

/** Lines for each owner, projected, clipped, joined end to end and simplified. Returns owner → lines. */
export function buildLines(ctx, pieces) {
  const v = ctx.views[0];
  const byOwner = new Map();
  for (const { owner, geometry } of pieces) {
    for (const line of linesOf(geometry)) {
      if (!line.some(p => v.near(p))) continue;
      const pts = line.map(v.toGrid);
      let cur = null;
      for (let i = 1; i < pts.length; i++) {
        const seg = clipSegment(pts[i - 1], pts[i], v.clip);
        if (!seg) { cur = null; continue; }
        if (!cur || key(cur[cur.length - 1]) !== key(seg[0])) {
          cur = [seg[0]];
          if (!byOwner.has(owner)) byOwner.set(owner, []);
          byOwner.get(owner).push(cur);
        }
        if (key(seg[1]) !== key(cur[cur.length - 1])) cur.push(seg[1]);
      }
    }
  }
  const out = new Map();
  for (const [owner, lines] of byOwner) {
    const joined = joinLines(lines.filter(l => l.length > 1));
    const simple = joined
      .filter(l => l.some(p => insideBox(v.box, p)))
      .map(l => simplifyLine(l, ctx.tolerance * Q));
    if (simple.length) out.set(owner, simple);
  }
  return out;
}

// Joins lines that meet end to end (a river's reaches come as separate pieces).
function joinLines(lines) {
  const pool = lines.map(l => [...l]);
  let merged = true;
  while (merged) {
    merged = false;
    outer: for (let i = 0; i < pool.length; i++) {
      for (let j = 0; j < pool.length; j++) {
        if (i === j) continue;
        const a = pool[i], b = pool[j];
        let joined = null;
        if (key(a[a.length - 1]) === key(b[0])) joined = [...a, ...b.slice(1)];
        else if (key(a[a.length - 1]) === key(b[b.length - 1])) joined = [...a, ...[...b].reverse().slice(1)];
        else if (key(a[0]) === key(b[0])) joined = [...[...a].reverse(), ...b.slice(1)];
        if (joined) {
          pool[i] = joined;
          pool.splice(j, 1);
          merged = true;
          break outer;
        }
      }
    }
  }
  return pool;
}

/**
 * A river's main course as one line, from all the pieces mapped under its name (OpenStreetMap has every side channel
 * and mill stream too). Gaps, where it runs through a lake or a piece has another name, are bridged with a straight
 * line; then it's the way along the pieces between the two points furthest apart.
 */
export function mainCourse(geometries) {
  const nodes = new Map(); // point → { p, links: Map of node → km }
  const node = p => {
    if (!nodes.has(key(p))) nodes.set(key(p), { p, links: new Map() });
    return nodes.get(key(p));
  };
  const km = (a, b) => Math.hypot((a.p[0] - b.p[0]) * Math.cos(((a.p[1] + b.p[1]) / 2) * RAD), a.p[1] - b.p[1]) * 111.2;
  const link = (a, b) => { if (a !== b) { a.links.set(b, km(a, b)); b.links.set(a, km(a, b)); } };
  for (const line of geometries.flatMap(linesOf)) for (let i = 1; i < line.length; i++) link(node(line[i - 1]), node(line[i]));

  // The way from `from` to everywhere it's joined to, shortest first
  const walk = from => {
    const reached = new Map([[from, { d: 0, back: null }]]);
    const queue = [[0, from]];
    let last = from;
    while (queue.length) {
      queue.sort((a, b) => b[0] - a[0]); // short: a river has few branches open at once
      const [d, n] = queue.pop();
      if (d > reached.get(n).d) continue;
      last = n;
      for (const [to, step] of n.links) {
        if (reached.has(to) && reached.get(to).d <= d + step) continue;
        reached.set(to, { d: d + step, back: n });
        queue.push([d + step, to]);
      }
    }
    return { reached, last };
  };

  // Join the separate parts, nearest first, onto the first
  const parts = [];
  const left = new Set(nodes.values());
  while (left.size) {
    const part = [...walk(left.values().next().value).reached.keys()];
    part.forEach(n => left.delete(n));
    parts.push(part);
  }
  const joined = parts.shift();
  const nearest = parts.map(part => ({ part, d: Infinity }));
  let added = joined;
  while (nearest.length) {
    for (const o of nearest) for (const a of added) for (const b of o.part) {
      const d = km(a, b);
      if (d < o.d) Object.assign(o, { d, a, b });
    }
    nearest.sort((x, y) => y.d - x.d);
    const { a, b, d, part } = nearest.pop();
    if (d > 30) throw new Error(`a gap of ${d.toFixed(0)} km near ${a.p}`);
    link(a, b);
    added = part;
  }

  const start = walk(nodes.values().next().value).last;
  const { reached, last } = walk(start);
  const course = [];
  for (let n = last; n; n = reached.get(n).back) course.push(n.p);
  return { type: 'LineString', coordinates: course };
}

/* ---------- Label points ---------- */

const distToSegment = (px, py, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy);
};
const insideRings = (rs, px, py) => rs.reduce((n, r) => {
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) n++;
  }
  return n;
}, 0) % 2 === 1;

/**
 * A point well inside a shape, for its dot: the point furthest from any edge on its biggest piece
 * (searched on a grid, then refined), within `box` (grid units) if given. Returns [x, y] in map units.
 */
export function labelPoint(rings, box) {
  // Only the part on the map counts (a range running off the edge gets its dot on the visible part).
  const visible = rings.map(r => (box ? clipRing(r, box) : r));
  let at = -1;
  visible.forEach((r, i) => { if (r.length >= 3 && (at < 0 || Math.abs(ringArea(r)) > Math.abs(ringArea(visible[at])))) at = i; });
  if (at < 0) at = 0;
  const big = visible[at].length >= 3 ? visible[at] : rings[at];
  // Holes in the biggest piece count as edges too.
  const xs = big.map(p => p[0]), ys = big.map(p => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const holes = rings.filter((r, i) => i !== at && r.every(([x, y]) => x >= x0 && x <= x1 && y >= y0 && y <= y1));
  const edges = [big, ...holes];
  const score = (x, y) => {
    if (!insideRings(edges, x, y)) return -1;
    let d = Infinity;
    for (const r of edges) for (let i = 0; i < r.length; i++) d = Math.min(d, distToSegment(x, y, r[i], r[(i + 1) % r.length]));
    return d;
  };
  let best = [(x0 + x1) / 2, (y0 + y1) / 2], bestScore = score(...best);
  let step = Math.max(x1 - x0, y1 - y0) / 24;
  let cx = best[0], cy = best[1], span = 12;
  for (let round = 0; round < 4; round++) {
    for (let i = -span; i <= span; i++) {
      for (let j = -span; j <= span; j++) {
        const x = cx + i * step, y = cy + j * step;
        const s = score(x, y);
        if (s > bestScore) { bestScore = s; best = [x, y]; }
      }
    }
    [cx, cy] = best;
    step /= 4;
    span = 6;
  }
  if (bestScore < 0) best = big[0]; // degenerate sliver: fall back to a vertex
  return best.map(v => Math.round((v / Q) * 10) / 10);
}

/** The point halfway along a shape's longest line (its part inside `box`, if given), in map units. */
export function lineLabel(lines, box) {
  const len = l => l.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
  let pieces = lines;
  if (box) {
    pieces = [];
    for (const l of lines) {
      let cur = null;
      for (let i = 1; i < l.length; i++) {
        const seg = clipSegment(l[i - 1], l[i], box);
        if (!seg) { cur = null; continue; }
        if (!cur || key(cur[cur.length - 1]) !== key(seg[0])) { cur = [seg[0]]; pieces.push(cur); }
        cur.push(seg[1]);
      }
    }
    if (!pieces.length) pieces = lines;
  }
  const line = pieces.reduce((a, b) => (len(b) > len(a) ? b : a));
  let half = len(line) / 2;
  for (let i = 1; i < line.length; i++) {
    const d = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
    if (half <= d) {
      const t = d ? half / d : 0;
      return [line[i - 1][0] + t * (line[i][0] - line[i - 1][0]), line[i - 1][1] + t * (line[i][1] - line[i - 1][1])]
        .map(v => Math.round((v / Q) * 10) / 10);
    }
    half -= d;
  }
  return line[0].map(v => Math.round((v / Q) * 10) / 10);
}

/* ---------- SVG path data ---------- */

const fmt = v => String(Math.round(v * 1000) / 1000).replace(/^(-?)0\./, '$1.');
const pair = (a, b) => (b.startsWith('-') ? `${a}${b}` : `${a} ${b}`);

// Relative path commands, rounded to 0.1 units (0.01 for small shapes, 0.001 for the tiniest, such as
// Vatican City on the world map):
// compact, and still exact enough to zoom into. `close` ends each ring with z (areas, not lines).
export function pathData(ringsOfShape, close = true) {
  let d = '';
  let start = null; // where the last ring began: a relative "m" after "z" is measured from there
  let last = null;  // where the last line ended, for a relative "m" when not closing
  for (const ring of ringsOfShape) {
    const xs = ring.map(p => p[0]), ys = ring.map(p => p[1]);
    const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / Q;
    const step = size < 0.3 ? 1000 : size < 3 ? 100 : 10; // per map unit
    const q = ring.map(([x, y]) => [Math.round((x / Q) * step), Math.round((y / Q) * step)]);
    const pts = q.filter((p, i) => i === 0 || p[0] !== q[i - 1][0] || p[1] !== q[i - 1][1]);
    if (pts.length < (close ? 3 : 2)) continue;
    const f = v => fmt(v / step);
    let prev = null;
    pts.forEach(([x, y], i) => {
      const abs = [x / step, y / step];
      if (i === 0) {
        const from = close ? start : last;
        d += from ? `m${pair(fmt(abs[0] - from[0]), fmt(abs[1] - from[1]))}` : `M${pair(fmt(abs[0]), fmt(abs[1]))}`;
        start = abs;
      } else {
        const text = pair(f(x - prev[0]), f(y - prev[1]));
        d += i === 1 ? `l${text}` : (text.startsWith('-') ? text : ` ${text}`);
      }
      prev = [x, y];
    });
    if (close) d += 'z';
    else last = [prev[0] / step, prev[1] / step];
  }
  return d;
}
