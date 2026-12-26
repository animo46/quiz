// The Countries learning page: what to say about each country in the quizzes (quizzes/map/data.js), by its code. Each
// continent has a file of its own.
//
//   text      a short summary, in our own words
//   stories   its history told in parts, each with a title: [title, text]
//   fits      where it sits among its neighbours and in the wider story
//   people    how many live there, rounded, from its Wikipedia article in December 2026
//   language  its official or main languages
//   money     its currency
//   know      facts worth knowing that the stories leave out (optional)
//   wiki      its Wikipedia article, if js/shared/place-titles.js doesn't have the right one
//   remember  a way to remember where it is or what its capital is, if there's a good one
//
// After a change: npm run check-learn

import { BORDERS } from '../../quizzes/overland/borders.js';
import { EUROPE } from './europe.js';
import { ASIA } from './asia.js';
import { AFRICA } from './africa.js';
import { NORTH_AMERICA } from './north-america.js';
import { SOUTH_AMERICA } from './south-america.js';
import { OCEANIA } from './oceania.js';

export const COUNTRIES = { ...EUROPE, ...ASIA, ...AFRICA, ...NORTH_AMERICA, ...SOUTH_AMERICA, ...OCEANIA };

// The borders that aren't in Overland, which has no maps of the Americas or Oceania and keeps to one continent at a
// time. Each pair is listed once.
const MORE_BORDERS = {
  ca: 'us dk', // Hans Island, by Greenland
  mx: 'us gt bz',
  gt: 'bz sv hn',
  hn: 'sv ni',
  cr: 'ni pa',
  ht: 'do',
  co: 'pa ve br pe ec',
  br: 've gy sr fr uy py ar bo pe', // France by way of French Guiana
  gy: 've sr',
  sr: 'fr',
  pe: 'ec bo cl',
  cl: 'bo ar',
  ar: 'bo py uy',
  bo: 'py',
  dk: 'se', // the bridge
  es: 'gb ma', // Gibraltar, and Ceuta and Melilla
  eg: 'il ps',
  ru: 'az ge kz cn mn kp',
  id: 'pg',
};

/** The codes of the countries each one has a land border with. */
export const NEAR = Object.fromEntries(Object.keys(COUNTRIES).map(id => [id, new Set()]));
for (const borders of [...Object.values(BORDERS), MORE_BORDERS]) {
  for (const [a, list] of Object.entries(borders)) {
    for (const b of list.split(' ')) { NEAR[a].add(b); NEAR[b].add(a); }
  }
}
