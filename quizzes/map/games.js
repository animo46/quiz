// Every World Geography game, listed under its region's tab in the order shown on the setup screen.
//
// A game:
//   id        stable key for saved scores
//   region    the tab it's listed under (a region id from data.js)
//   title, noun, nouns    for the setup screen, the question and the results
//   kind      what's on the map: 'area' (countries, states, lakes, ranges: tap the shape or its dot),
//             'line' (rivers) or 'point' (heritage sites: a dot only)
//   layer     for areas, how they're drawn: 'country', 'lakes', 'ranges' or 'seas'
//   map       the map file in maps/ to draw: its countries are the quiz (countries, states) or just the
//             background (rivers and the rest)
//   features  for rivers, ranges, lakes and seas, the file in maps/ with their lines and outlines
//   frame     open zoomed to the game's own places rather than the whole map
//   topic     for rivers, ranges and lakes, which it is: the first part of its keys in topics/wiki.js (otherwise the
//             id after the region)
//   group     which part of the tab it's listed in: a key of GROUPS
//   outline   Country Shapes: one country's outline at a time (maps/outlines.js), on its own instead of on the map
//   items     what to find: { code, name, forms, detail?, at?, callout?, ask? }
//             `at` is [lat, lon] for a dot (capitals, heritage sites); otherwise dots go where the map says

import { REGIONS, WORLD } from './data.js';
import { RIVERS, UK_RIVERS } from './topics/rivers.js';
import { RANGES } from './topics/ranges.js';
import { LAKES } from './topics/lakes.js';
import { HERITAGE } from './topics/heritage.js';
import { SUBDIVISIONS } from './topics/subdivisions.js';
import { SEAS } from './topics/seas.js';

// "Capital of the United Kingdom", not "Capital of United Kingdom".
const NEEDS_THE = new Set(['gb', 'nl', 'us', 'bs', 'do', 'ae', 'ph', 'mv', 'mh', 'sb', 'cf', 'cd', 'cg', 'gm', 'km', 'sc']);
const inSentence = c => (NEEDS_THE.has(c.code) ? `the ${c.name}` : c.name);

// Each tab's list is in these parts, in this order, each with a small label.
export const GROUPS = [
  { id: 'countries', title: 'Countries' },
  { id: 'regions', title: 'Regions' },
  { id: 'nature', title: 'Nature and Landmarks' },
];

// The World tab first, then the regions.
const AREAS = [WORLD, ...REGIONS];
// Tabs in three rows (three, two, two): the two Americas share the last row. See .tabs in map.css.
const TAB_ORDER = ['world', 'europe', 'africa', 'asia', 'oceania', 'north-america', 'south-america'];
export const TABS = TAB_ORDER.map(id => AREAS.find(r => r.id === id)).filter(Boolean)
  .map(r => ({ id: r.id, title: r.title, short: r.short || r.title }));

// Left out of Country Shapes: under 2,500 km², where the outline is little more than a dot or a ring of islets.
// (tools/build-map.mjs leaves the same ones out of maps/outlines.js; npm run check-map checks they match.)
const NO_SHAPE = new Set(['ad', 'ag', 'bh', 'bb', 'km', 'dm', 'gd', 'ki', 'li', 'mv', 'mt', 'mh', 'mu', 'fm', 'mc', 'nr', 'pw', 'sm', 'st', 'sc', 'sg', 'kn', 'lc', 'vc', 'to', 'tv', 'va']);

export const GAMES = AREAS.flatMap(r => {
  const base = { region: r.id, map: r.map, regionTitle: r.title, group: 'nature' };
  // The World tab's rivers, ranges and lakes used to be short lists of their own. Now that they have every place in
  // the regions' games they're saved under new ids, so an old best (27 of 27 rivers) isn't set against 135.
  const every = r.id === 'world' ? 'world-every' : r.id;
  const games = [
    {
      ...base, group: 'countries', id: `${r.id}-countries`, title: 'Countries', noun: 'country', nouns: 'countries', kind: 'area', layer: 'country',
      items: r.countries.map(c => ({ code: c.code, name: c.name, forms: c.forms, detail: `Capital: ${c.capital}`, at: c.at, callout: c.callout })),
    },
    {
      ...base, group: 'countries', id: `${r.id}-capitals`, title: 'Capitals', noun: 'capital', nouns: 'capitals', kind: 'area', layer: 'country',
      items: r.countries.map(c => ({
        code: c.code, name: c.capital, forms: c.capitalForms, detail: c.name, at: c.at, callout: c.callout,
        ask: `Capital of ${inSentence(c)}`,
      })),
    },
    {
      ...base, group: 'countries', id: `${r.id}-shapes`, title: 'Country Shapes', noun: 'country shape', nouns: 'country shapes', kind: 'area', layer: 'country', outline: true,
      items: r.countries.filter(c => !NO_SHAPE.has(c.code)).map(c => ({ code: c.code, name: c.name, forms: c.forms, at: c.at, callout: c.callout })),
    },
    ...SUBDIVISIONS.filter(s => s.region === r.id).map(s => ({
      ...base, group: 'regions', id: s.id, map: s.map, frame: s.frame, title: s.title, noun: s.noun, nouns: s.nouns, kind: 'area', layer: 'country',
      items: s.items, regionTitle: null,
    })),
    { ...base, id: `${r.id}-seas`, title: 'Oceans and Seas', noun: 'ocean or sea', nouns: 'oceans and seas', kind: 'area', layer: 'seas', features: `${r.id}-features`, items: SEAS[r.id] },
    { ...base, id: `${every}-rivers`, topic: 'rivers', title: 'Rivers', noun: 'river', nouns: 'rivers', kind: 'line', layer: 'rivers', features: `${r.id}-features`, items: RIVERS[r.id] },
    // On a map of its own, and saved under an id without the region
    ...(r.id === 'europe' ? [{
      ...base, id: 'uk-rivers', topic: 'uk-rivers', map: 'uk-nations', frame: true, title: 'Rivers of the UK', noun: 'river', nouns: 'rivers', kind: 'line', layer: 'rivers',
      features: 'uk-features', items: UK_RIVERS, regionTitle: null,
    }] : []),
    { ...base, id: `${every}-ranges`, topic: 'ranges', title: 'Mountain Ranges', noun: 'mountain range', nouns: 'mountain ranges', kind: 'area', layer: 'ranges', features: `${r.id}-features`, items: RANGES[r.id] },
    { ...base, id: `${every}-lakes`, topic: 'lakes', title: 'Lakes', noun: 'lake', nouns: 'lakes', kind: 'area', layer: 'lakes', features: `${r.id}-features`, items: LAKES[r.id] },
    { ...base, id: `${r.id}-heritage`, title: 'World Heritage Sites', noun: 'World Heritage site', nouns: 'World Heritage sites', kind: 'point', items: HERITAGE[r.id] },
  ];
  return games.filter(g => g.items && g.items.length);
});
