// The shapes and places on the Rivers of the UK learning page: reading the map's outlines, and putting a town on it.
import { MAP } from '../../quizzes/map/maps/uk-nations.js';

const RAD = Math.PI / 180;

/** Where a latitude and longitude falls on the map (Lambert azimuthal equal-area, as in tools/build-map.mjs). */
export function place(lat, lon) {
  const { centre, scale, minX, minY } = MAP.projection;
  const p0 = centre[1] * RAD, p = lat * RAD, l = (lon - centre[0]) * RAD;
  const k = Math.sqrt(2 / (1 + Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l)));
  const x = k * Math.cos(p) * Math.sin(l);
  const y = -k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l));
  return [(x - minX) * scale, (y - minY) * scale];
}

/** The points along a line made of m and l steps, as one list. */
export function points(d) {
  const all = [];
  let x = 0, y = 0, startX = 0, startY = 0;
  for (const [, command, rest] of d.matchAll(/([MmLlz])([^MmLlz]*)/g)) {
    if (command === 'z') { x = startX; y = startY; continue; }
    const numbers = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    for (let i = 0; i + 1 < numbers.length; i += 2) {
      const far = command === 'M' || command === 'L';
      x = far ? numbers[i] : x + numbers[i];
      y = far ? numbers[i + 1] : y + numbers[i + 1];
      if (i === 0 && (command === 'M' || command === 'm')) { startX = x; startY = y; }
      all.push([x, y]);
    }
  }
  return all;
}

export const nearest = (line, [x, y]) => {
  let best = null, gap = Infinity;
  for (const p of line) {
    const d = Math.hypot(p[0] - x, p[1] - y);
    if (d < gap) { gap = d; best = p; }
  }
  return { point: best, gap };
};

/** The place on the river's line, if it's close enough to be on the bank; otherwise where it really is. */
export const NEAR = 7; // map units: about 4.5 km
export function stopOn(line, lat, lon) {
  const at = place(lat, lon);
  const { point, gap } = nearest(line, at);
  return gap <= NEAR ? point : at;
}
