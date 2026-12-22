// Checks Overland's borders (quizzes/overland/borders.js): every code is on that map, each pair is listed once and
// no country borders itself, the two maps that share a country agree, the shapes of two neighbours come close on the
// drawn map, and there are plenty of journeys to set. Run: npm run check-overland
import { BORDERS } from '../quizzes/overland/borders.js';
import { MAPS, journeys, shortest } from '../quizzes/overland/routes.js';

const problems = [];
const points = d => {
  // The path's corners, from its relative steps (as written by tools/mapkit.mjs)
  const out = [];
  let x = 0, y = 0, sx = 0, sy = 0, cmd = '';
  const tokens = [].concat(d).join('').match(/[MmLlZz]|-?\.?\d+(?:\.\d+)?/g);
  for (let i = 0; i < tokens.length;) {
    if (/[A-Za-z]/.test(tokens[i])) { cmd = tokens[i++]; if (/z/i.test(cmd)) { x = sx; y = sy; } continue; }
    const a = Number(tokens[i++]), b = Number(tokens[i++]);
    [x, y] = /[ML]/.test(cmd) ? [a, b] : [x + a, y + b];
    if (/m/i.test(cmd)) { [sx, sy] = [x, y]; cmd = cmd === 'M' ? 'L' : 'l'; }
    out.push([x, y]);
  }
  return out;
};

for (const map of MAPS) {
  const { MAP } = await import(`../quizzes/map/maps/${map.map}.js`);
  const seen = new Set();
  const shapes = new Map(Object.entries(MAP.areas).map(([code, d]) => [code, points(d)]));
  for (const [a, list] of Object.entries(BORDERS[map.id])) {
    for (const b of list.split(' ')) {
      const pair = [a, b].sort().join('-');
      if (a === b || seen.has(pair)) problems.push(`${map.id}: ${pair} is there twice`);
      seen.add(pair);
      if (!map.countries.has(a) || !map.countries.has(b)) { problems.push(`${map.id}: ${pair} isn't on the map`); continue; }
      const gap = Math.min(...shapes.get(a).map(([x, y]) => Math.min(...shapes.get(b).map(([u, v]) => Math.hypot(x - u, y - v)))));
      if (gap > 4) problems.push(`${map.id}: ${pair} are ${gap.toFixed(1)} map units apart`);
    }
  }
  for (const other of MAPS) {
    for (const [code, near] of map.next) {
      for (const b of other === map ? [] : near) if (other.next.has(code) && other.next.has(b) && !other.next.get(code).has(b)) problems.push(`${code} borders ${b} on ${map.id} but not on ${other.id}`);
    }
  }
  const all = journeys(map);
  if (all.length < 200) problems.push(`${map.id}: only ${all.length} journeys`);
  console.log(`${map.title}: ${seen.size} borders, ${all.length} journeys, the longest ${Math.max(...all.map(([a, b]) => shortest(map, a, b).length - 2))} countries.`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
