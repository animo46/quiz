// Builds the map files for the World Geography quiz (quizzes/map/maps/).
//
//   node tools/build-map.mjs <map> [<map> …]     or     node tools/build-map.mjs all
//
// The kinds of map:
//   europe, north-america, …    countries of a region, from Natural Earth admin-0
//   world                       every country, on a map of the whole world
//   europe-features, …          that region's rivers, lakes and mountain ranges (same projection);
//                               world-features also has the oceans and seas
//   uk-nations, uk-features      the UK's four nations, and its rivers with the lakes they run through
//   uk, us, canada, germany, australia    counties, states and provinces
//   outlines                    each country on its own, for the Country Outlines games
//
// Sources (all public domain or open data; see LICENCES.txt), expected in ne/ and uk/ unless given with
// --ne <dir> and --uk <dir>:
//   ne/  Natural Earth's geojson folder, from https://github.com/nvkelso/natural-earth-vector:
//        ne_10m_admin_0_countries, ne_10m_admin_0_countries_gbr (outlines), ne_10m_admin_1_states_provinces, ne_10m_rivers_lake_centerlines,
//        ne_10m_lakes, ne_10m_geography_regions_polys, ne_10m_geography_marine_polys
//   uk/  https://github.com/evansd/uk-ceremonial-counties: uk-ceremonial-counties.geojson (counties
//        dissolved from ONS wards; Northern Ireland and Ireland from townlands.ie) and
//        source-geojson/gb-wards.geojson (for Scotland's council areas)
//        and rivers.geojson, from OpenStreetMap, which tools/fetch-uk-rivers.py puts there
// See the README for the commands that fetch them.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { REGIONS, WORLD } from '../quizzes/map/data.js';
import { SEAS } from '../quizzes/map/topics/seas.js';
import { RIVERS, UK_RIVERS, UK_LAKES } from '../quizzes/map/topics/rivers.js';
import { LAKES } from '../quizzes/map/topics/lakes.js';
import { RANGES } from '../quizzes/map/topics/ranges.js';
import { SUBDIVISIONS } from '../quizzes/map/topics/subdivisions.js';
import { createFrame, collectRings, buildShapes, buildLines, mainCourse, labelPoint, lineLabel, pathData } from './mapkit.mjs';

/* ---------- Frames: what each map shows ---------- */

// For each map: the projection centre [longitude, latitude], places that must be inside the map,
// a margin (of the width) around them, the width in map units and the simplification in map units.
const FRAMES = {
  world: {
    projection: 'equal-earth',
    centre: [0, 0],
    // All the way round, from northern Greenland down to the edge of the Southern Ocean
    include: [[-180, 0], [180, 0], [0, 83.7], [0, -64]],
    margin: 0.005,
    width: 1000,
    tolerance: 0.3,             // coarser than the regions: for close-ups there are the regional maps
    featureTolerance: 0.1,      // finer: small rivers and lakes (the Thames, Lake Geneva) are seen zoomed right in
  },
  europe: {
    centre: [10, 52],
    // Iceland, North Cape, Portugal, Gibraltar, Crete, Cyprus, Ankara, Moscow
    include: [[-24.6, 63.3], [-24.6, 66.6], [27, 71.3], [-9.6, 38.7], [-6, 35.9], [24, 34.7], [34.7, 35], [38, 39.5], [45, 57]],
    margin: 0.02,
    width: 1000,
    tolerance: 0.35,
  },
  africa: {
    centre: [17, 2],
    // Cape Spartel, Cap Blanc (Tunisia), Sinai, Cape Verde, Dakar, the Horn, Seychelles, Mauritius, Cape Agulhas
    include: [[-5.9, 35.8], [9.9, 37.4], [34.9, 31.5], [-25.4, 17.2], [-17.5, 14.7], [51.4, 11.8], [55.6, -4.3], [57.8, -20.5], [20, -34.9], [-25.4, 14.8]],
    margin: 0.02,
    width: 1000,
    tolerance: 0.35,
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
  uk: {
    centre: [-3, 55],
    // Scilly, Lowestoft, Shetland, the Butt of Lewis and Barra, Fermanagh
    include: [[-6.45, 49.86], [1.77, 52.48], [-0.73, 60.86], [-6.26, 58.52], [-7.65, 56.8], [-8.18, 54.4]],
    margin: 0.03,
    width: 1000,
    tolerance: 0.45,
  },
  germany: {
    centre: [10.4, 51.2],
    include: [[5.87, 47.27], [15.04, 54.91], [5.87, 54.91], [15.04, 47.27]],
    margin: 0.04,
    width: 1000,
    tolerance: 0.3,
  },
  us: {
    centre: [-96, 38],
    // The lower 48: Cape Flattery, Cape Mendocino, San Diego, Brownsville, the Keys, Maine, Lake of the Woods
    include: [[-124.7, 48.4], [-124.4, 40.4], [-117.1, 32.5], [-97.4, 25.8], [-81.8, 24.5], [-67, 44.8], [-69.2, 47.5], [-95.2, 49.4]],
    margin: 0.02,
    width: 1000,
    tolerance: 0.3,
    // Alaska and Hawaii, drawn smaller in boxes in the bottom left (in the Pacific, off Mexico)
    insets: [
      { states: ['ak'], centre: [-152, 62], include: [[-168, 53.8], [-130, 55], [-141, 70.2], [-168.2, 66], [-141, 60]], width: 250, at: [6, -6] },
      { states: ['hi'], centre: [-157, 20.5], include: [[-160.3, 22.3], [-154.8, 18.9]], width: 160, at: [264, -6] },
    ],
  },
  canada: {
    centre: [-96, 62],
    // Yukon, Ellesmere Island, Cape Spear, Nova Scotia, Point Pelee, Victoria, Haida Gwaii
    include: [[-141, 60], [-141, 69.7], [-70, 83.1], [-52.6, 47.5], [-65.7, 43.4], [-82.5, 41.7], [-123.4, 48.3], [-133.1, 54]],
    margin: 0.02,
    width: 1000,
    tolerance: 0.3,
  },
  australia: {
    centre: [134, -27],
    // Steep Point, North West Cape, Cape York, Cape Byron, South East Cape, Cape Leeuwin
    include: [[113.1, -26.2], [113.4, -21.8], [142.5, -10.7], [153.6, -28.6], [146.8, -43.7], [115, -34.4]],
    margin: 0.03,
    width: 1000,
    tolerance: 0.3,
  },
};

const SUBDIVISION_COUNTRY = { uk: 'GBR', germany: 'DEU', us: 'USA', canada: 'CAN', australia: 'AUS' };

const MAPPED = [WORLD, ...REGIONS]; // everything with a countries map and a features map

/* ---------- Sources ---------- */

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : fallback; };
const NE = opt('--ne', 'ne').replace(/\/$/, '');
const UK = opt('--uk', 'uk').replace(/\/$/, '');
const cacheGeo = new Map();
const load = path => {
  if (!cacheGeo.has(path)) cacheGeo.set(path, JSON.parse(readFileSync(path, 'utf8')));
  return cacheGeo.get(path);
};
const ne = name => load(`${NE}/ne_10m_${name}.geojson`).features;

const withinBox = (geometry, [w, s, e, n]) => JSON.stringify(geometry.coordinates).match(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g)
  .some(pair => { const [x, y] = pair.split(',').map(Number); return x >= w && x <= e && y >= s && y <= n; });
const lower = s => (s || '').normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase();

/** The Natural Earth features for an entry: any of its `ne` names, inside its `within` box if it has one. */
function findFeatures(features, entry, nameKeys) {
  const names = new Set(entry.ne.map(lower));
  return features.filter(f => nameKeys.some(k => names.has(lower(f.properties[k])))
    && (!entry.within || withinBox(f.geometry, entry.within)));
}

/* ---------- Writing ---------- */

const header = (what, ctx) => `// Generated by tools/build-map.mjs from ${what}. Don't edit by hand.
// Map units: ${ctx.WIDTH} × ${ctx.HEIGHT}. Projection: ${ctx.projection.type === 'equal-earth' ? 'Equal Earth' : `Lambert azimuthal equal-area centred on ${ctx.projection.centre[0]}°, ${ctx.projection.centre[1]}°`}.
`;
const projectionText = ctx => `{ ${ctx.projection.type ? `type: '${ctx.projection.type}', ` : ''}centre: [${ctx.projection.centre.join(', ')}], scale: ${ctx.projection.scale}, minX: ${ctx.projection.minX}, minY: ${ctx.projection.minY} }`;
const prop = k => (/^[a-z_$][\w$]*$/i.test(k) ? k : `'${k}'`);

function write(name, text, summary) {
  mkdirSync(new URL('../quizzes/map/maps/', import.meta.url), { recursive: true });
  const file = new URL(`../quizzes/map/maps/${name}.js`, import.meta.url);
  writeFileSync(file, text);
  console.log(`Wrote maps/${name}.js: ${(text.length / 1024).toFixed(0)} KB, ${summary}.`);
}

/* ---------- Countries of a region ---------- */

function buildCountries(name) {
  const region = MAPPED.find(r => r.map === name);
  const ctx = createFrame(FRAMES[name]);
  const geo = ne('admin_0_countries');
  const byIso = new Map(geo.map(f => [f.properties.ADM0_A3, f]));
  const quizIso = new Map(region.countries.map(c => [c.iso3, c.code]));
  const merged = new Map(Object.entries(region.merge || {}).flatMap(([to, from]) => from.map(f => [f, to])));
  for (const c of region.countries) if (!byIso.has(c.iso3)) throw new Error(`No outline for ${c.code} (${c.iso3})`);

  let pieces = geo.map(f => {
    const iso = merged.get(f.properties.ADM0_A3) || f.properties.ADM0_A3;
    return { owner: quizIso.get(iso) || 'other', geometry: f.geometry };
  });
  // On the world map the grid is coarse enough for an island to touch its neighbour, which the merge in
  // buildShapes would take for a border. So there the merged territories are joined first, before
  // projecting, and buildShapes leaves outlines alone.
  const world = name === 'world';
  if (world) {
    const joined = new Set(Object.keys(region.merge || {}).map(iso => quizIso.get(iso)));
    pieces = [
      ...pieces.filter(p => !joined.has(p.owner)),
      ...[...joined].map(owner => ({ owner, geometry: dissolve(pieces.filter(p => p.owner === owner).map(p => p.geometry)) })),
    ];
  }
  const shapes = buildShapes(ctx, collectRings(ctx, pieces), { merge: !world });
  const areas = {};
  for (const c of region.countries) {
    if (!shapes.has(c.code)) throw new Error(`${c.code}: outline lost in simplification`);
    areas[c.code] = pathData(shapes.get(c.code));
    if (!areas[c.code]) throw new Error(`${c.code}: outline too small to draw`);
  }
  const other = pathData(shapes.get('other') || []);
  write(name, `${header('Natural Earth admin-0 countries (public domain)', ctx)}
export const MAP = {
  width: ${ctx.WIDTH},
  height: ${ctx.HEIGHT},
  projection: ${projectionText(ctx)},
  // Land outside the quiz (neighbouring countries and territories)
  other: '${other}',
  areas: {
${Object.entries(areas).map(([k, d]) => `    ${prop(k)}: '${d}',`).join('\n')}
  },
};
`, `${Object.keys(areas).length} countries`);
}

/* ---------- Rivers, lakes and ranges of a region ---------- */

function buildFeatures(name) {
  const regionId = name.replace(/-features$/, '');
  const region = MAPPED.find(r => r.id === regionId);
  if (!region) throw new Error(`Unknown region ${regionId}`);
  const frame = FRAMES[region.map];
  const ctx = createFrame({ ...frame, tolerance: frame.featureTolerance ?? frame.tolerance });
  const missing = [];
  const out = { rivers: {}, lakes: {}, ranges: {}, seas: {} };

  // Rivers
  const riverGeo = ne('rivers_lake_centerlines');
  const riverPieces = [];
  for (const river of RIVERS[regionId] || []) {
    const found = findFeatures(riverGeo, river, ['name', 'name_en', 'name_alt']);
    if (!found.length) missing.push(`river ${river.code} (${river.ne.join(', ')})`);
    for (const f of found) riverPieces.push({ owner: river.code, geometry: f.geometry });
  }
  const lines = buildLines(ctx, riverPieces);
  for (const river of RIVERS[regionId] || []) {
    if (!lines.has(river.code)) { missing.push(`river ${river.code}: nothing on the map`); continue; }
    out.rivers[river.code] = { d: pathData(lines.get(river.code), false), at: lineLabel(lines.get(river.code), ctx.labelBox) };
  }

  // Lakes and ranges: areas, each set built separately (they may overlap land and each other)
  const areaLayer = (entries, features, nameKeys, layer) => {
    // Each Natural Earth piece is its own shape (a lake's bays, a range's spurs can overlap), joined
    // up again per feature afterwards.
    const pieces = [];
    for (const entry of entries || []) {
      const source = typeof features === 'function' ? features(entry) : features;
      const found = findFeatures(source, entry, nameKeys);
      if (!found.length) missing.push(`${layer} ${entry.code} (${entry.ne.join(', ')})`);
      const polys = found.flatMap(f => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates));
      polys.forEach((coordinates, i) => pieces.push({ owner: `${entry.code}#${i}`, geometry: { type: 'Polygon', coordinates } }));
    }
    const shapes = buildShapes(ctx, collectRings(ctx, pieces), { merge: false });
    // Pieces stay separate paths: a lake's bays can sit in holes left for them in the main outline,
    // which one even-odd path would punch out.
    const ringArea = r => Math.abs(r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
    for (const entry of entries || []) {
      const own = [...shapes].filter(([owner, rs]) => owner.split('#')[0] === entry.code && rs.length).map(([, rs]) => rs);
      const ds = own.map(rs => pathData(rs)).filter(Boolean);
      if (!ds.length) { missing.push(`${layer} ${entry.code}: nothing on the map`); continue; }
      const biggest = own.reduce((a, b) => (Math.max(...b.map(ringArea)) > Math.max(...a.map(ringArea)) ? b : a));
      out[layer][entry.code] = { d: ds, at: labelPoint(biggest, ctx.labelBox) };
    }
  };
  const lakes = ne('lakes'), marine = ne('geography_marine_polys');
  areaLayer(LAKES[regionId], e => (e.marine ? marine : lakes), ['name', 'name_en'], 'lakes');
  const ranges = ne('geography_regions_polys').filter(f => f.properties.FEATURECLA === 'Range/mtn');
  areaLayer(RANGES[regionId], ranges, ['NAME', 'NAME_EN', 'LABEL'], 'ranges');
  areaLayer(SEAS[regionId], marine, ['name'], 'seas');

  if (missing.length) throw new Error(`${name}:\n  ${missing.join('\n  ')}`);
  const block = layer => Object.entries(out[layer])
    .map(([k, { d, at }]) => `    ${prop(k)}: { at: [${at.join(', ')}], d: ${Array.isArray(d) ? `[${d.map(x => `'${x}'`).join(', ')}]` : `'${d}'`} },`).join('\n');
  write(name, `${header('Natural Earth rivers, lakes and geography regions (public domain)', ctx)}// Same projection as maps/${region.map}.js. Each feature: \`at\`, a point on it for its dot, and \`d\`, its line
// (rivers) or its outline as a list of pieces (lakes, ranges), each drawn as its own path.

export const FEATURES = {
  rivers: {
${block('rivers')}
  },
  lakes: {
${block('lakes')}
  },
  ranges: {
${block('ranges')}
  },${Object.keys(out.seas).length ? `
  seas: {
${block('seas')}
  },` : ''}
};
`, `${Object.keys(out.rivers).length} rivers, ${Object.keys(out.lakes).length} lakes, ${Object.keys(out.ranges).length} ranges${Object.keys(out.seas).length ? `, ${Object.keys(out.seas).length} oceans and seas` : ''}`);
}

/* ---------- Counties, states and provinces ---------- */

function buildSubdivisions(name) {
  // Every game drawn on this map (the UK's four nations share one), as one list of places
  const games = SUBDIVISIONS.filter(g => g.map === name);
  const game = { nouns: games.length > 1 ? 'areas' : games[0].nouns, items: games.flatMap(g => g.items) };
  const frame = FRAMES[name];
  const ctx = createFrame(frame);
  const iso = SUBDIVISION_COUNTRY[name];
  const bySrc = new Map(game.items.map(item => [item.src, item.code]));
  const viewOf = code => 1 + (frame.insets || []).findIndex(inset => inset.states.includes(code));
  const pieces = [];
  const found = new Set();
  const add = (src, geometry) => {
    const owner = bySrc.get(src);
    if (!owner) return false;
    found.add(owner);
    pieces.push({ owner, geometry, view: viewOf(owner) });
    return true;
  };

  // Neighbouring land from admin-0 (the country itself comes from the detailed source instead)
  const skip = new Set([iso, ...(name === 'uk' ? ['IRL'] : [])]);
  for (const f of ne('admin_0_countries')) {
    if (!skip.has(f.properties.ADM0_A3)) pieces.push({ owner: 'other', geometry: f.geometry });
  }

  if (name === 'uk') {
    // Scotland: council areas, merged from their wards (the same ward data the counties were made from,
    // so the border with England matches exactly).
    const councils = new Map();
    for (const f of load(`${UK}/source-geojson/gb-wards.geojson`).features) {
      if (!f.properties.lad15cd.startsWith('S')) continue;
      const lad = f.properties.lad15nm;
      if (!councils.has(lad)) councils.set(lad, []);
      councils.get(lad).push(f.geometry);
    }
    for (const [lad, geometries] of councils) add(lad, dissolve(geometries));
    // England, Wales and Northern Ireland: the dissolved counties. Scotland in this file is in its old
    // regions (some named like council areas: Fife, Highland), so it's skipped. Ireland comes from the
    // same source, so its border with Northern Ireland matches.
    const scottish = new Set(['Grampian', 'Tayside', 'Strathclyde', 'Central', 'Lothian', 'Eilean Siar', ...councils.keys()]);
    for (const f of load(`${UK}/uk-ceremonial-counties.geojson`).features) {
      const county = f.properties.county;
      if (!county) pieces.push({ owner: 'other', geometry: f.geometry });
      else if (!scottish.has(county) && !add(county, f.geometry)) throw new Error(`uk: ${county} isn't in the quiz`);
    }
  } else {
    for (const f of ne('admin_1_states_provinces')) {
      if (f.properties.adm0_a3 !== iso) continue;
      // Anything not in the quiz (Washington DC, the Jervis Bay Territory) is drawn as other land.
      if (!add(f.properties.iso_3166_2, f.geometry)) pieces.push({ owner: 'other', geometry: f.geometry });
    }
  }
  const missing = game.items.filter(item => !found.has(item.code)).map(item => `${item.code} (${item.src})`);
  if (missing.length) throw new Error(`${name}: no outline for ${missing.join(', ')}`);

  // Islets under about 0.3 × 0.3 map units (a few hundred metres across on the UK map) are dropped.
  const shapes = buildShapes(ctx, collectRings(ctx, pieces), { merge: false, specks: 0.1 });
  const areas = {}, labels = {};
  for (const item of game.items) {
    if (!shapes.get(item.code)?.length) throw new Error(`${item.code}: outline lost in simplification`);
    areas[item.code] = pathData(shapes.get(item.code));
    labels[item.code] = labelPoint(shapes.get(item.code));
  }
  const other = pathData(shapes.get('other') || []);
  const sources = name === 'uk'
    ? 'ONS ward boundaries (Open Government Licence), townlands.ie (ODbL) and Natural Earth (public domain)'
    : 'Natural Earth admin-0 and admin-1 (public domain)';
  write(name, `${header(sources, ctx)}
export const MAP = {
  width: ${ctx.WIDTH},
  height: ${ctx.HEIGHT},
  projection: ${projectionText(ctx)},
  // Boxes for places drawn as insets: [x, y, width, height]
  insets: ${JSON.stringify(ctx.insetBoxes)},
  // Land outside the quiz
  other: '${other}',
  // Where each one's dot goes
  labels: {
${Object.entries(labels).map(([k, at]) => `    ${prop(k)}: [${at.join(', ')}],`).join('\n')}
  },
  areas: {
${Object.entries(areas).map(([k, d]) => `    ${prop(k)}: '${d}',`).join('\n')}
  },
};
`, `${Object.keys(areas).length} ${game.nouns}`);
}

/**
 * Merges polygons that share borders into one outline: every edge used twice (once by each of two
 * neighbours) is inside and dropped; what's left is chained back into rings. Needs neighbours to share
 * exact points, as the ward data does.
 */
function dissolve(geometries) {
  const k = p => `${p[0]},${p[1]}`;
  const uses = new Map(); // undirected edge → count
  const edges = [];
  for (const g of geometries) {
    for (const poly of g.type === 'Polygon' ? [g.coordinates] : g.coordinates) {
      for (const ring of poly) {
        for (let i = 1; i < ring.length; i++) {
          const a = ring[i - 1], b = ring[i];
          const id = k(a) < k(b) ? `${k(a)}|${k(b)}` : `${k(b)}|${k(a)}`;
          uses.set(id, (uses.get(id) || 0) + 1);
          edges.push({ a, b, id });
        }
      }
    }
  }
  const outer = edges.filter(e => uses.get(e.id) === 1);
  const from = new Map(); // point → edges that touch it
  for (const e of outer) for (const p of [e.a, e.b]) {
    if (!from.has(k(p))) from.set(k(p), []);
    from.get(k(p)).push(e);
  }
  const used = new Set();
  const rings = [];
  for (const e of outer) {
    if (used.has(e)) continue;
    used.add(e);
    const ring = [e.a, e.b];
    for (;;) {
      const end = ring[ring.length - 1];
      if (k(end) === k(ring[0])) break;
      const next = from.get(k(end)).find(x => !used.has(x));
      if (!next) throw new Error('dissolve: an outline does not close');
      used.add(next);
      ring.push(k(next.a) === k(end) ? next.b : next.a);
    }
    rings.push([ring]);
  }
  return { type: 'MultiPolygon', coordinates: rings };
}

/* ---------- The UK's nations and rivers ---------- */

function buildUkNations() {
  const ctx = createFrame(FRAMES.uk);
  const pieces = ne('admin_0_countries').filter(f => !['GBR', 'IRL'].includes(f.properties.ADM0_A3))
    .map(f => ({ owner: 'other', geometry: f.geometry }));
  // Great Britain: each nation's wards joined up, so the borders between nations match exactly
  const NATION = { E: 'england', W: 'wales', S: 'scotland' };
  const wards = { england: [], wales: [], scotland: [] };
  for (const f of load(`${UK}/source-geojson/gb-wards.geojson`).features) wards[NATION[f.properties.lad15cd[0]]].push(f.geometry);
  for (const [nation, geometries] of Object.entries(wards)) pieces.push({ owner: nation, geometry: dissolve(geometries) });
  // Northern Ireland's counties joined up, and Ireland, from the same source
  const northern = new Set(SUBDIVISIONS.find(g => g.id === 'ni-counties').items.map(item => item.src));
  const counties = load(`${UK}/uk-ceremonial-counties.geojson`).features;
  pieces.push({ owner: 'northern-ireland', geometry: dissolve(counties.filter(f => northern.has(f.properties.county)).map(f => f.geometry)) });
  for (const f of counties) if (!f.properties.county) pieces.push({ owner: 'other', geometry: f.geometry });

  const shapes = buildShapes(ctx, collectRings(ctx, pieces), { merge: false, specks: 0.1 });
  const areas = ['england', 'wales', 'scotland', 'northern-ireland'].map(code => [code, pathData(shapes.get(code))]);
  write('uk-nations', `${header('ONS ward boundaries (Open Government Licence), townlands.ie (ODbL) and Natural Earth (public domain)', ctx)}
export const MAP = {
  width: ${ctx.WIDTH},
  height: ${ctx.HEIGHT},
  projection: ${projectionText(ctx)},
  // Land outside the UK
  other: '${pathData(shapes.get('other') || [])}',
  areas: {
${areas.map(([k, d]) => `    ${prop(k)}: '${d}',`).join('\n')}
  },
};
`, '4 nations');
}

function buildUkFeatures() {
  const ctx = createFrame({ ...FRAMES.uk, tolerance: 0.3 });
  const source = load(`${UK}/rivers.geojson`).features;
  const named = entry => {
    const names = new Set(entry.osm);
    return source.filter(f => names.has(f.properties.name) && (!entry.within || withinBox(f.geometry, entry.within)));
  };
  const lines = [], water = [];
  for (const river of UK_RIVERS) {
    const found = named(river).filter(f => f.geometry.type.endsWith('LineString')).map(f => f.geometry);
    if (!found.length) throw new Error(`uk-features: no line for ${river.code}`);
    lines.push({ owner: river.code, geometry: mainCourse(found) });
  }
  for (const lake of UK_LAKES) {
    const found = named(lake).filter(f => f.geometry.type.endsWith('Polygon'));
    if (!found.length) throw new Error(`uk-features: no outline for ${lake.code}`);
    for (const f of found) water.push({ owner: lake.code, geometry: f.geometry });
  }
  const courses = buildLines(ctx, lines);
  const lakes = buildShapes(ctx, collectRings(ctx, water), { merge: false });
  write('uk-features', `${header('OpenStreetMap (© OpenStreetMap contributors, ODbL)', ctx)}// Same projection as maps/uk-nations.js. Rivers: \`at\`, a point halfway along, and \`d\`, the line. Lakes: outlines.

export const FEATURES = {
  rivers: {
${UK_RIVERS.map(({ code }) => `    ${prop(code)}: { at: [${lineLabel(courses.get(code), ctx.labelBox).join(', ')}], d: '${pathData(courses.get(code), false)}' },`).join('\n')}
  },
  lakes: {
${UK_LAKES.map(({ code }) => `    ${prop(code)}: { at: [${labelPoint(lakes.get(code), ctx.labelBox).join(', ')}], d: ['${pathData(lakes.get(code))}'] },`).join('\n')}
  },
};
`, `${UK_RIVERS.length} rivers`);
}

/* ---------- Each country on its own (Country Outlines) ---------- */

// Countries smaller than this are left out: their outlines are a dot, a square or a ring of atolls.
const MIN_KM2 = 2500;
const EARTH_KM = 6371;
// Islands further from the rest than this share of the biggest piece's length are left off, so that a distant
// island (Easter Island, the Canaries, Svalbard) doesn't shrink the shape everyone knows. The lower 48
// states stand alone. Some need more reach: Malaysia's two halves, Bioko, Bornholm, the Andaman Islands and the scattered island countries.
const REACH = 0.35;
const REACH_OF = { us: 0.05, no: 0.2, my: 1.2, gq: 1.5, dk: 1.2, in: 0.6, fj: 2, vu: 2, sb: 2, cv: 3, ws: 2, tl: 0.6 };

// A polygon's outer ring with its area in km² and a sample of its points as unit vectors
function measurePiece(polygon) {
  const ring = polygon[0];
  const R = Math.PI / 180;
  let sum = 0;
  for (let i = 1; i < ring.length; i++) {
    let d = ring[i][0] - ring[i - 1][0];
    if (d > 180) d -= 360; else if (d < -180) d += 360;
    sum += d * R * (2 + Math.sin(ring[i - 1][1] * R) + Math.sin(ring[i][1] * R));
  }
  const step = Math.max(1, Math.floor(ring.length / 300));
  const points = ring.filter((_, i) => i % step === 0)
    .map(([lon, lat]) => [Math.cos(lat * R) * Math.cos(lon * R), Math.cos(lat * R) * Math.sin(lon * R), Math.sin(lat * R)]);
  return { polygon, area: Math.abs(sum / 2) * EARTH_KM ** 2, points };
}
const apart = (a, b) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) * EARTH_KM;

function buildOutlines() {
  // Natural Earth's usual file draws who controls what on the ground. For these it's the borders most countries
  // recognise instead: Crimea in Ukraine, the Golan Heights in Syria, and Morocco without Western Sahara.
  const RECOGNISED = new Set(['UKR', 'RUS', 'ISR', 'SYR', 'MAR']);
  const geo = [
    ...ne('admin_0_countries').filter(f => !RECOGNISED.has(f.properties.ADM0_A3)),
    ...ne('admin_0_countries_gbr').filter(f => RECOGNISED.has(f.properties.ADM0_A3)),
  ];
  const merge = WORLD.merge;
  const outlines = {};
  for (const c of WORLD.countries) {
    const isos = [c.iso3, ...(merge[c.iso3] || [])];
    const own = geo.filter(f => isos.includes(f.properties.ADM0_A3)).map(f => f.geometry);
    const geometry = own.length > 1 ? dissolve(own) : own[0];
    const pieces = (geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates)
      .map(measurePiece).sort((a, b) => b.area - a.area);
    if (pieces.reduce((n, p) => n + p.area, 0) < MIN_KM2) continue;
    // Start with the biggest piece, and add the ones near what's there already
    const [main] = pieces;
    const length = Math.max(...main.points.map(p => Math.max(...main.points.map(q => apart(p, q)))));
    const reach = (REACH_OF[c.code] ?? REACH) * length;
    const kept = [main];
    let rest = pieces.slice(1).filter(p => p.area > main.area / 20000);
    for (let found = true; found;) {
      const near = rest.filter(p => kept.some(k => k.points.some(a => p.points.some(b => apart(a, b) < reach))));
      found = near.length > 0;
      kept.push(...near);
      rest = rest.filter(p => !near.includes(p));
    }
    // North at the top, on a projection centred on the country, so nothing leans or stretches
    const include = kept.flatMap(k => k.polygon[0]);
    const near180 = include.some(([lon]) => lon > 170) && include.some(([lon]) => lon < -170);
    const middle = values => (Math.min(...values) + Math.max(...values)) / 2;
    const centre = [middle(include.map(([lon]) => (near180 && lon < 0 ? lon + 360 : lon))), middle(include.map(p => p[1]))];
    const frame = width => createFrame({ centre, include, margin: 0, width, tolerance: 2.5 });
    let ctx = frame(1000);
    if (ctx.HEIGHT > 1000) ctx = frame(1000 * (1000 / ctx.HEIGHT));
    const rings = collectRings(ctx, [{ owner: c.code, geometry: { type: 'MultiPolygon', coordinates: kept.map(k => k.polygon) } }]);
    outlines[c.code] = { w: Math.round(ctx.WIDTH), h: ctx.HEIGHT, d: pathData(buildShapes(ctx, rings, { merge: false, specks: 16 }).get(c.code)) };
  }
  write('outlines', `// Generated by tools/build-map.mjs from Natural Earth admin-0 countries (public domain). Don't edit by hand.
// Each country on its own for Country Outlines: north at the top, its longer side 1000 units, on a projection
// centred on it. Countries under ${MIN_KM2.toLocaleString('en-GB')} km² and far-off islands are left out.

export const OUTLINES = {
${Object.entries(outlines).map(([k, o]) => `  ${prop(k)}: { w: ${o.w}, h: ${o.h}, d: '${o.d}' },`).join('\n')}
};
`, `${Object.keys(outlines).length} countries`);
}

/* ---------- Main ---------- */

const ALL = [
  ...MAPPED.map(r => r.map),
  ...MAPPED.map(r => `${r.id}-features`),
  ...new Set(SUBDIVISIONS.map(g => g.map)),
  'uk-nations',
  'uk-features',
  'outlines',
];
const names = args[0] === 'all' ? ALL : args;
if (!names.length || names.some(n => !ALL.includes(n))) {
  console.error(`Usage: node tools/build-map.mjs [--ne <dir>] [--uk <dir>] <map>… | all\nMaps: ${ALL.join(', ')}`);
  process.exit(1);
}
for (const name of names) {
  if (name === 'outlines') buildOutlines();
  else if (name === 'uk-nations') buildUkNations();
  else if (name === 'uk-features') buildUkFeatures();
  else if (name.endsWith('-features')) buildFeatures(name);
  else if (SUBDIVISION_COUNTRY[name]) buildSubdivisions(name);
  else buildCountries(name);
}
