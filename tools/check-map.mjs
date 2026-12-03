// Checks the map quiz data against the generated maps: every country has an outline, every capital
// dot lands inside (or within a whisker of) its own country, and no two countries share a code.
// Run: npm run check-map
import { REGIONS } from '../quizzes/map/data.js';

const problems = [];

// Turns SVG path data (M/m, l, z with implicit repeats, as written by build-map.mjs) into rings.
function rings(d) {
  const out = [];
  const tokens = d.match(/[MmLlZz]|-?\.?\d+(?:\.\d+)?/g);
  let cmd = '', ring = null, x = 0, y = 0, start = [0, 0];
  for (let i = 0; i < tokens.length;) {
    const t = tokens[i];
    if (/[A-Za-z]/.test(t)) {
      cmd = t; i++;
      if (cmd === 'z' || cmd === 'Z') { if (ring) out.push(ring); ring = null; x = start[0]; y = start[1]; }
      continue;
    }
    const a = Number(tokens[i]), b = Number(tokens[i + 1]);
    i += 2;
    if (cmd === 'M' || cmd === 'm') {
      x = cmd === 'M' ? a : x + a; y = cmd === 'M' ? b : y + b;
      start = [x, y]; ring = [[x, y]];
      cmd = cmd === 'M' ? 'L' : 'l';
    } else {
      x = cmd === 'L' ? a : x + a; y = cmd === 'L' ? b : y + b;
      ring.push([x, y]);
    }
  }
  return out;
}

const inside = (rs, [px, py]) => rs.reduce((n, r) => {
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) n++;
  }
  return n;
}, 0) % 2 === 1;

const distToEdge = (rs, [px, py]) => Math.min(...rs.flatMap(r => r.map((a, i) => {
  const b = r[(i + 1) % r.length];
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy);
})));

for (const region of REGIONS) {
  const { MAP } = await import(`../quizzes/map/maps/${region.map}.js`);
  const RAD = Math.PI / 180;
  const { centre: [lon0, lat0], scale, minX, minY } = MAP.projection;
  const project = ([lat, lon]) => {
    const l = (lon - lon0) * RAD, p = lat * RAD;
    const s0 = Math.sin(lat0 * RAD), c0 = Math.cos(lat0 * RAD);
    const k = Math.sqrt(2 / (1 + s0 * Math.sin(p) + c0 * Math.cos(p) * Math.cos(l)));
    return [(k * Math.cos(p) * Math.sin(l) - minX) * scale, (-k * (c0 * Math.sin(p) - s0 * Math.cos(p) * Math.cos(l)) - minY) * scale];
  };
  const codes = new Set();
  for (const c of region.countries) {
    if (codes.has(c.code)) problems.push(`${region.id}: duplicate code ${c.code}`);
    codes.add(c.code);
    if (!c.forms.length || !c.capitalForms.length) problems.push(`${c.code}: no accepted answers`);
    const d = MAP.countries[c.code];
    if (!d) { problems.push(`${region.id}: no outline for ${c.code} — rebuild the map`); continue; }
    const rs = rings(d);
    const at = project(c.at);
    if (!inside(rs, at) && distToEdge(rs, at) > 1.5) {
      problems.push(`${c.code}: capital ${c.capital} (${c.at}) is ${distToEdge(rs, at).toFixed(1)} map units outside ${c.name}`);
    }
  }
  for (const code of Object.keys(MAP.countries)) if (!codes.has(code)) problems.push(`${region.map}: outline for ${code} isn't in the quiz data`);
  console.log(`${region.title}: ${region.countries.length} countries checked.`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
