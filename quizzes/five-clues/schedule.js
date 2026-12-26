// Which question is the game on which day. One a day from FIRST_DAY, in this order, changing at midnight UK time.
// Only ever add to the end of ORDER: moving anything else would change games people have already played, and the
// changes made on the admin page, which are kept by day.
//
// Changes from the admin page (telemetry/admin) are kept in the database, not here, and win over these: see games.js.

import { londonDate } from '../quiz-of-the-month/when.js';
import { QUESTIONS } from './data.js';

export const FIRST_DAY = '2026-12-22';

export const ORDER = [
  'new-zealand', 'queen-victoria', 'gold', 'the-statue-of-liberty', 'platypus', 'alcatraz',
  'the-french-revolution', 'neil-armstrong', 'the-simpsons', 'florence-nightingale', 'giant-panda',
  'mount-everest', 'the-colosseum', 'the-olympic-games', 'chocolate', 'krakatoa', 'david-bowie',
  'the-rosetta-stone', 'marie-curie', 'the-dead-sea', 'the-great-wall-of-china', 'hummingbird',
  'leonardo-da-vinci', 'the-fall-of-the-berlin-wall', 'the-great-barrier-reef', 'halleys-comet', 'cleopatra',
  'coffee', 'the-sydney-opera-house', 'venice', 'blue-whale', 'the-boston-tea-party', 'charles-darwin',
  'harry-potter', 'the-bicycle', 'istanbul', 'nelson-mandela', 'the-eiffel-tower', 'antarctica', 'the-rubiks-cube',
  'vincent-van-gogh', 'the-leaning-tower-of-pisa', 'hollywood', 'dodo', 'joan-of-arc', 'the-great-fire-of-london',
  'giraffe', 'the-moon', 'champagne', 'chernobyl', 'william-shakespeare', 'machu-picchu', 'agatha-christie',
  'the-taj-mahal', 'the-black-death', 'the-titanic', 'albert-einstein', 'iceland', 'star-wars', 'the-telephone',
  'stonehenge', 'octopus', 'pompeii', 'muhammad-ali',
  // The second batch, from 24 February 2027
  'niagara-falls', 'wolfgang-amadeus-mozart', 'penicillin', 'the-sagrada-familia', 'the-battle-of-hastings',
  'the-lord-of-the-rings', 'elephant', 'charlie-chaplin', 'the-sahara', 'pizza', 'the-empire-state-building',
  'the-enigma-machine', 'penguin', 'frankenstein', 'the-amazon', 'amelia-earhart', 'the-gunpowder-plot',
  'tutankhamun', 'axolotl', 'petra', 'the-mona-lisa', 'julius-caesar', 'banana', 'jaws', 'easter-island',
  'the-parthenon', 'napoleon', 'monopoly', 'las-vegas', 'cat', 'pele', 'the-guillotine', 'potato', 'dracula',
  'woodstock', 'angkor-wat', 'loch-ness', 'mahatma-gandhi', 'the-bermuda-triangle', 'tardigrade', 'isaac-newton',
  'doctor-who', 'lego', 'greenland', 'the-tower-of-london', 'elvis-presley', 'honeybee',
  'the-california-gold-rush', 'vatican-city', 'the-bayeux-tapestry', 'tea', 'walt-disney',
  'alices-adventures-in-wonderland', 'big-ben', 'madagascar', 'sloth', 'frida-kahlo', 'diamond',
  'the-panama-canal', 'genghis-khan', 'casablanca', 'the-cuban-missile-crisis', 'guinness', 'the-white-house',
  'seahorse', 'timbuktu', 'magna-carta', 'ludwig-van-beethoven',
];

const DAY_MS = 86400000;
const pad = n => String(n).padStart(2, '0');

export const isDay = s => /^\d{4}-\d{2}-\d{2}$/.test(s ?? '') && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;

/** The day `n` days after (or, below zero, before) another: '2026-12-31', 1 → '2027-01-01'. */
export const addDays = (day, n) => new Date(Date.parse(day) + n * DAY_MS).toISOString().slice(0, 10);

/** Today in the UK, as '2026-12-26'. */
export function today(now = new Date()) {
  const { y, m, d } = londonDate(now);
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** '2026-12-26' → 'Saturday 26 December', or with `short` '26 December', with the year if it isn't this one. */
export function dayLabel(day, { short = false } = {}) {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', {
    ...(short ? {} : { weekday: 'long' }), day: 'numeric', month: 'long', timeZone: 'UTC',
    ...(day.slice(0, 4) === today().slice(0, 4) ? {} : { year: 'numeric' }),
  }).replace(',', '');
}

/** The games written in data.js, by day: { '2026-12-22': { kind, title, clues, forms, wiki } }. */
export function writtenGames() {
  const byId = new Map(QUESTIONS.map(q => [q.id, q]));
  return Object.fromEntries(ORDER.map((id, i) => {
    const { kind, title, clues, forms, wiki } = byId.get(id);
    return [addDays(FIRST_DAY, i), { kind, title, clues, forms, wiki }];
  }));
}
