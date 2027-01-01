// English Wikipedia article titles for the places in Flags and in World Geography's country, capital and region
// games, linked from their results screens. (Rivers, ranges and the rest have their own list: quizzes/map/topics/wiki.js.)
//
// A place's article is nearly always its name, so only the exceptions are listed, under a kind: 'country' covers
// sovereign states and territories, 'capital' their capitals, and the rest are a set of flags or a map game.
// tools/check-titles.mjs looks every title up on Wikipedia: run it after adding a place.

import { wikiUrl } from './wiki.js';

const TITLES = {
  country: {
    Bahamas: 'The Bahamas',
    'Côte d’Ivoire': 'Ivory Coast',
    Czechia: 'Czech Republic',
    'DR Congo': 'Democratic Republic of the Congo',
    Gambia: 'The Gambia',
    Georgia: 'Georgia (country)',
    Ireland: 'Republic of Ireland',
    Micronesia: 'Federated States of Micronesia',
    'St Kitts and Nevis': 'Saint Kitts and Nevis',
    'St Lucia': 'Saint Lucia',
    'St Vincent and the Grenadines': 'Saint Vincent and the Grenadines',
    Türkiye: 'Turkey',
    'US Virgin Islands': 'United States Virgin Islands',
  },
  capital: {
    Djibouti: 'Djibouti City',
    Georgetown: 'Georgetown, Guyana',
    Kingston: 'Kingston, Jamaica',
    Luxembourg: 'Luxembourg City',
    Moroni: 'Moroni, Comoros',
    Nassau: 'Nassau, Bahamas',
    'Nuku\'alofa': 'Nukuʻalofa',
    'San José': 'San José, Costa Rica',
    'San Marino': 'City of San Marino',
    'St George\'s': 'St. George\'s, Grenada',
    'St John\'s': 'St. John\'s, Antigua and Barbuda',
    Tripoli: 'Tripoli, Libya',
    Victoria: 'Victoria, Seychelles',
  },
  'us-states': { Georgia: 'Georgia (U.S. state)', 'New York': 'New York (state)', Washington: 'Washington (state)' },
  'au-states': { Victoria: 'Victoria (state)' },
  'de-states': { Bremen: 'Bremen (state)', 'Mecklenburg-Western Pomerania': 'Mecklenburg-Vorpommern' },
  'england-counties': { Durham: 'County Durham', 'West Midlands': 'West Midlands (county)' },
  'scotland-council-areas': {
    'Aberdeen City': 'Aberdeen',
    Angus: 'Angus, Scotland',
    'City of Edinburgh': 'Edinburgh',
    'Dundee City': 'Dundee',
    Falkirk: 'Falkirk (council area)',
    'Glasgow City': 'Glasgow',
    Highland: 'Highland (council area)',
    'Na h-Eileanan Siar': 'Outer Hebrides',
    Stirling: 'Stirling (council area)',
  },
  'wales-counties': { Gwent: 'Gwent (county)' },
  organisations: {
    'La Francophonie': 'Organisation internationale de la Francophonie',
    OSCE: 'Organization for Security and Co-operation in Europe',
    ECOWAS: 'Economic Community of West African States',
    CARICOM: 'Caribbean Community',
    Olympics: 'International Olympic Committee',
    Paralympics: 'International Paralympic Committee',
    'Red Cross': 'International Red Cross and Red Crescent Movement',
    'Red Crescent': 'International Red Cross and Red Crescent Movement',
    SEATO: 'Southeast Asia Treaty Organization',
  },
};

// The flag sets share the map games' kinds
const KIND = { sov: 'country', terr: 'country', eng: 'england-counties', us: 'us-states', ger: 'de-states', aus: 'au-states', org: 'organisations' };

/** The article title for a place. `kind` is 'country', 'capital', a flag set's id or a map game's id. */
export const placeTitle = (kind, name) => TITLES[KIND[kind] || kind]?.[name] ?? name;

/** The article's address. */
export const placeUrl = (kind, name) => wikiUrl(placeTitle(kind, name));
