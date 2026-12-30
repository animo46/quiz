// Every World Geography game, and the sections of the page they're listed in.
//
// A game:
//   id        stable key for saved scores
//   region    the part of the world it covers (a region id from data.js)
//   section   the card it's listed under: a SECTIONS id
//   subject   for a section with a switch, which side of it: an id in the section's `subjects`
//   part      for a section with labelled lists, which one: an id in the section's `parts`
//   title, noun, nouns    for the setup screen, the question and the results
//   name      the title in full, if it needs more away from its own page
//   kind      what's on the map: 'area' (countries, states, lakes, ranges: tap the shape or its dot),
//             'line' (rivers) or 'point' (heritage sites: a dot only)
//   layer     for areas, how they're drawn: 'country', 'lakes', 'ranges' or 'seas'
//   map       the map file in maps/ to draw: its countries are the quiz (countries, states) or just the
//             background (rivers and the rest)
//   features  for rivers, ranges, lakes and seas, the file in maps/ with their lines and outlines
//   frame     open zoomed to the game's own places rather than the whole map
//   topic     for rivers, ranges and lakes, which it is: the first part of its keys in topics/wiki.js (otherwise the
//             id after the region)
//   folder    where the map file is, if it isn't World Geography's: the quiz whose maps/ it's in
//   whole     open on the whole map, however much room that leaves at the sides
//   noDots    no dots on the shapes; a tap beside a small one picks it instead
//   choose, place    for a drawing that isn't a map: what to say before anything is chosen, and what a place is called
//   outline   Country Outlines: one country's outline at a time (maps/outlines.js), on its own instead of on the map
//   learn     its learning page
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

// The cards on the World Geography page. Each opens a list of its games at ?s=<id>, in the order they come in GAMES.
//   subjects  a switch above the list, which shows one subject's games at a time
//   byRegion  with subjects: list the regions instead, and choose the subject on the region's page, as Normal or Hard is chosen
//   parts     the list in parts, each under a small label
const FIND = 'Tap a place on the map and type its name.';
export const SECTIONS = [
  {
    // A card for each region (World, Europe…); a region's page chooses Countries, Capitals or Outlines above Play
    id: 'countries', title: 'Countries and Capitals', byRegion: true,
    subjects: [
      { id: 'countries', title: 'Countries', intro: FIND },
      { id: 'capitals', title: 'Capitals', intro: 'Tap a country on the map and type its capital.' },
      { id: 'shapes', title: 'Outlines', intro: 'Name each country from its outline.' },
    ],
  },
  {
    id: 'states', title: 'States and Counties', intro: FIND,
    parts: [{ id: 'uk', title: 'United Kingdom' }, { id: 'rest', title: 'Rest of the world' }],
  },
  {
    id: 'water', title: 'Rivers, Lakes and Seas',
    subjects: [
      { id: 'rivers', title: 'Rivers', intro: 'Tap a river on the map and type its name.' },
      { id: 'lakes', title: 'Lakes', intro: 'Tap a lake on the map and type its name.' },
      { id: 'seas', title: 'Seas', intro: 'Tap an ocean or sea on the map and type its name.' },
    ],
  },
  { id: 'ranges', title: 'Mountain Ranges', intro: 'Tap a mountain range on the map and type its name.' },
  { id: 'heritage', title: 'World Heritage Sites', intro: 'Tap a dot on the map and type the site.' },
];

// The whole world first, then the continents
const AREAS = ['world', 'europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania']
  .map(id => [WORLD, ...REGIONS].find(r => r.id === id));

// Left out of Country Outlines: under 2,500 km², where the outline is little more than a dot or a ring of islets.
// (tools/build-map.mjs leaves the same ones out of maps/outlines.js; npm run check-map checks they match.)
const NO_SHAPE = new Set(['ad', 'ag', 'bh', 'bb', 'km', 'dm', 'gd', 'ki', 'li', 'mv', 'mt', 'mh', 'mu', 'fm', 'mc', 'nr', 'pw', 'sm', 'st', 'sc', 'sg', 'kn', 'lc', 'vc', 'to', 'tv', 'va']);

export const GAMES = AREAS.flatMap(r => {
  const base = { region: r.id, map: r.map };
  const of = r.id === 'world' ? 'of the World' : `of ${r.title}`;
  // The world's rivers, ranges and lakes used to be short lists of their own. Now that they have every place in
  // the regions' games they're saved under new ids, so an old best (27 of 27 rivers) isn't set against 135.
  const every = r.id === 'world' ? 'world-every' : r.id;
  const learn = `../../learn/countries/?of=${r.id}`;
  const games = [
    {
      ...base, section: 'countries', subject: 'countries', id: `${r.id}-countries`, title: `Countries ${of}`, noun: 'country', nouns: 'countries', kind: 'area', layer: 'country',
      items: r.countries.map(c => ({ code: c.code, name: c.name, forms: c.forms, detail: `Capital: ${c.capital}`, at: c.at, callout: c.callout })), learn,
    },
    {
      ...base, section: 'countries', subject: 'capitals', id: `${r.id}-capitals`, title: `Capitals ${of}`, noun: 'capital', nouns: 'capitals', kind: 'area', layer: 'country',
      items: r.countries.map(c => ({
        code: c.code, name: c.capital, forms: c.capitalForms, detail: c.name, at: c.at, callout: c.callout,
        ask: `Capital of ${inSentence(c)}`,
      })), learn,
    },
    {
      ...base, section: 'countries', subject: 'shapes', id: `${r.id}-shapes`, title: `Outlines ${of}`, name: `Country Outlines ${of}`, noun: 'country outline', nouns: 'country outlines',
      kind: 'area', layer: 'country', outline: true,
      items: r.countries.filter(c => !NO_SHAPE.has(c.code)).map(c => ({ code: c.code, name: c.name, forms: c.forms, at: c.at, callout: c.callout })), learn,
    },
    ...SUBDIVISIONS.filter(s => s.region === r.id).map(s => ({
      ...base, section: 'states', part: s.map === 'uk' ? 'uk' : 'rest', id: s.id, map: s.map, frame: s.frame, title: s.title, noun: s.noun, nouns: s.nouns, kind: 'area', layer: 'country',
      items: s.items,
    })),
    { ...base, section: 'water', subject: 'seas', id: `${r.id}-seas`, title: `Oceans and Seas ${of}`, noun: 'ocean or sea', nouns: 'oceans and seas', kind: 'area', layer: 'seas', features: `${r.id}-features`, items: SEAS[r.id] },
    { ...base, section: 'water', subject: 'rivers', id: `${every}-rivers`, topic: 'rivers', title: `Rivers ${of}`, noun: 'river', nouns: 'rivers', kind: 'line', layer: 'rivers', features: `${r.id}-features`, items: RIVERS[r.id] },
    // On a map of its own, and saved under an id without the region
    ...(r.id === 'europe' ? [{
      ...base, section: 'water', subject: 'rivers', id: 'uk-rivers', topic: 'uk-rivers', map: 'uk-nations', frame: true, title: 'Rivers of the UK', noun: 'river', nouns: 'rivers', kind: 'line', layer: 'rivers',
      features: 'uk-features', items: UK_RIVERS, learn: '../../learn/uk-rivers/',
    }] : []),
    { ...base, section: 'ranges', id: `${every}-ranges`, topic: 'ranges', title: `Mountain Ranges ${of}`, noun: 'mountain range', nouns: 'mountain ranges', kind: 'area', layer: 'ranges', features: `${r.id}-features`, items: RANGES[r.id] },
    { ...base, section: 'water', subject: 'lakes', id: `${every}-lakes`, topic: 'lakes', title: `Lakes ${of}`, noun: 'lake', nouns: 'lakes', kind: 'area', layer: 'lakes', features: `${r.id}-features`, items: LAKES[r.id] },
    { ...base, section: 'heritage', id: `${r.id}-heritage`, title: `Heritage Sites ${of}`, name: `World Heritage Sites ${of}`, noun: 'World Heritage site', nouns: 'World Heritage sites', kind: 'point', items: HERITAGE[r.id] },
  ];
  return games.filter(g => g.items && g.items.length).map(g => ({ learn: `../../learn/places/?of=${g.id}`, ...g }));
});

/** A section's games as its page shows them, subject by subject. */
export const gamesIn = section => (section.subjects || section.parts || [{}])
  .flatMap(x => GAMES.filter(g => g.section === section.id && (!x.id || [g.subject, g.part].includes(x.id))));
