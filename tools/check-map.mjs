// Checks the World Geography data against the generated maps:
// - every game's places have an outline, line or dot, and every outline in a map file is in a game
// - every capital dot lands inside (or within a whisker of) its own country, and every other dot
//   inside its own shape (states, lakes, ranges) or on the map (heritage sites)
// - Country Outlines has an outline for each of its countries, and no others
// - no two places in a game share a code or an accepted answer, and no place's answer is taken as a
//   near miss (Enter) for another place: "Iceland" for Ireland, "Ural Mountains" for the Jura
// - the world's rivers, ranges and lakes have every place in the regions' games
// - every river, lake, sea, range and heritage site has an entry in topics/wiki.js (its Wikipedia article, or null)
// - Famous Battles, on the same maps: the same checks, and no clue contains its answer
// - Bones of the Body, on drawings of its own: the same checks
// Run: npm run check-map
import { REGIONS, WORLD } from '../quizzes/map/data.js';
import { GAMES, SECTIONS, gamesIn } from '../quizzes/map/games.js';
import { GAMES as BATTLES } from '../quizzes/battles/games.js';
import { GAMES as BONES } from '../quizzes/bones/games.js';
import { WIKI } from '../quizzes/map/topics/wiki.js';
import { normalise, matchAnswer, rivalForms, MATCH } from '../js/shared/text.js';
import { equalEarth } from './mapkit.mjs';

const problems = [];

// Turns SVG path data (M/m, l, z with implicit repeats, as written by tools/mapkit.mjs) into rings.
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
      if (ring && ring.length > 1) out.push(ring); // an open line (rivers) ends at the next move
      x = cmd === 'M' ? a : x + a; y = cmd === 'M' ? b : y + b;
      start = [x, y]; ring = [[x, y]];
      cmd = cmd === 'M' ? 'L' : 'l';
    } else {
      x = cmd === 'L' ? a : x + a; y = cmd === 'L' ? b : y + b;
      ring.push([x, y]);
    }
  }
  if (ring && ring.length > 1) out.push(ring);
  return out;
}

const inside = (rs, [px, py]) => rs.reduce((n, r) => {
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) n++;
  }
  return n;
}, 0) % 2 === 1;

const distToEdge = (rs, [px, py], closed = true) => Math.min(...rs.flatMap(r => r.slice(0, closed ? r.length : -1).map((a, i) => {
  const b = r[(i + 1) % r.length];
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy);
})));

const RAD = Math.PI / 180;
const projector = ({ type, centre: [lon0, lat0], scale, minX, minY }) => ([lat, lon]) => {
  if (type === 'equal-earth') { const [x, y] = equalEarth([lon, lat]); return [(x - minX) * scale, (y - minY) * scale]; }
  let d = lon - lon0;
  if (d > 180) d -= 360; else if (d < -180) d += 360;
  const l = d * RAD, p = lat * RAD;
  const s0 = Math.sin(lat0 * RAD), c0 = Math.cos(lat0 * RAD);
  const k = Math.sqrt(2 / (1 + s0 * Math.sin(p) + c0 * Math.cos(p) * Math.cos(l)));
  return [(k * Math.cos(p) * Math.sin(l) - minX) * scale, (-k * (c0 * Math.sin(p) - s0 * Math.cos(p) * Math.cos(l)) - minY) * scale];
};

const files = new Map();
const load = async (name, key, folder = 'map') => {
  if (!files.has(name)) files.set(name, (await import(`../quizzes/${folder}/maps/${name}.js`))[key]);
  return files.get(name);
};

const OUTLINES = await load('outlines', 'OUTLINES');
// Two places with the same name in one game (the world's two Red Rivers) share it as an answer. Each needs
// small print to tell them apart on the results.
const namesakes = (a, b) => a.name === b.name && a.detail && b.detail && a.detail !== b.detail;
const usedAreas = new Map(); // map file → codes used as quiz areas
for (const g of [...GAMES, ...BATTLES, ...BONES]) {
  const MAP = await load(g.map, 'MAP', g.folder);
  const FEATURES = g.features ? await load(g.features, 'FEATURES') : null;
  const project = MAP.projection && projector(MAP.projection);
  const codes = new Set();
  const answers = new Map();
  for (const item of g.items) {
    const where = `${g.id}: ${item.code}`;
    if (codes.has(item.code)) problems.push(`${where}: duplicate code`);
    codes.add(item.code);
    if (!item.forms.length) problems.push(`${where}: no accepted answers`);
    for (const f of new Set(item.forms.map(normalise))) {
      const other = answers.get(f);
      if (other && other !== item && !namesakes(other, item)) problems.push(`${g.id}: "${f}" is accepted for both ${other.code} and ${item.code}`);
      answers.set(f, item);
    }

    if (g.kind === 'point') {
      const [x, y] = project(item.at);
      if (!(x > 0 && x < MAP.width && y > 0 && y < MAP.height)) problems.push(`${where}: ${item.name} (${item.at}) is off the map`);
      continue;
    }
    const d = g.layer === 'country' ? MAP.areas[item.code] : FEATURES[g.layer][item.code]?.d;
    if (!d) { problems.push(`${where}: no outline — rebuild the map`); continue; }
    if (g.layer === 'country') {
      if (!usedAreas.has(g.map)) usedAreas.set(g.map, new Set());
      usedAreas.get(g.map).add(item.code);
    }
    const pieces = (Array.isArray(d) ? d : [d]).map(rings);
    const rs = pieces.flat();
    const at = item.at ? project(item.at) : (g.layer === 'country' ? MAP.labels[item.code] : FEATURES[g.layer][item.code].at);
    if (g.kind === 'line') {
      if (distToEdge(rs, at, false) > 1) problems.push(`${where}: its dot isn't on the river`);
    } else if (!pieces.some(p => inside(p, at)) && distToEdge(rs, at) > 1.5) {
      problems.push(`${where}: dot for ${item.name} (${item.at || at}) is ${distToEdge(rs, at).toFixed(1)} map units outside it`);
    }
  }
  if (g.outline) for (const item of g.items) if (!OUTLINES[item.code]) problems.push(`${g.id}: no outline on its own for ${item.name}: rebuild outlines`);
  for (const item of g.items) {
    const rivals = rivalForms(g.items, item);
    for (const other of g.items) {
      if (other === item) continue;
      for (const f of other.forms) {
        if (namesakes(other, item) && item.forms.some(own => normalise(own) === normalise(f))) continue;
        if (matchAnswer(item.forms, f, rivals) !== MATCH.NONE) problems.push(`${g.id}: "${f}" (${other.code}) would be accepted for ${item.code}`);
      }
    }
  }
  if (FEATURES) {
    for (const code of Object.keys(FEATURES[g.layer] || {})) if (!codes.has(code)) problems.push(`${g.features}: ${g.layer} ${code} isn't in the quiz data`);
  }
  console.log(`${g.id}: ${g.items.length} checked.`);
}
for (const [map, used] of usedAreas) {
  for (const code of Object.keys(files.get(map).areas)) if (!used.has(code)) problems.push(`${map}: outline for ${code} isn't in the quiz data`);
}
for (const r of [WORLD, ...REGIONS]) if (!GAMES.some(g => g.id === `${r.id}-countries`)) problems.push(`${r.id}: no countries game`);

// Every game is listed once on the page
const listed = SECTIONS.flatMap(gamesIn).map(g => g.id);
for (const g of GAMES) if (listed.filter(id => id === g.id).length !== 1) problems.push(`${g.id}: listed ${listed.filter(id => id === g.id).length} times on the page`);

const worldShapes = new Set(GAMES.find(g => g.id === 'world-shapes').items.map(item => item.code));
for (const code of Object.keys(OUTLINES)) if (!worldShapes.has(code)) problems.push(`outlines: ${code} isn't in Country Outlines`);

for (const topic of ['rivers', 'ranges', 'lakes']) {
  const inWorld = GAMES.find(g => g.region === 'world' && g.topic === topic).items;
  for (const g of GAMES.filter(g => g.region !== 'world' && g.topic === topic)) for (const item of g.items) {
    if (!inWorld.some(w => w.name === item.name && [item.code, `${item.code}-${g.region}`].includes(w.code))) problems.push(`world ${topic}: ${item.name} is missing`);
  }
}

// The results screen of every game but countries and states links each place to Wikipedia.
for (const g of GAMES.filter(g => !['countries', 'states'].includes(g.section))) {
  const kind = g.topic || g.id.slice(g.region.length + 1);
  for (const item of g.items) {
    const key = `${kind}:${item.code}`;
    if (!(`${g.region}/${key}` in WIKI) && !(key in WIKI)) problems.push(`${g.id}: ${item.name} has no entry in topics/wiki.js`);
  }
}

for (const g of [...BATTLES, ...BONES]) for (const { code, clue = '', forms, wiki } of g.items) {
  if (!wiki) problems.push(`${g.id}: ${code} has no Wikipedia article`);
  for (const f of forms) if (` ${normalise(clue)} `.includes(` ${normalise(f)} `)) problems.push(`${g.id}: the clue for ${code} gives away "${f}"`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
