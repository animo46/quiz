// What the search finds, and in what order (js/shared/search.js is the button and the panel). Everything on the home
// page and in its categories, then the games inside Flags and World Geography. npm run check-search checks it.

import { QUIZZES } from '../registry.js';
import { shade } from './theme.js';
import { distance } from './names.js';

// Other words people might type for a quiz, by its id, the likeliest first. Its title and its category's are there already.
export const WORDS = {
  flags: 'countries nations vexillology',
  map: 'maps countries places atlas world',
  monarchs: 'english british royal royals royalty monarchs rulers henry elizabeth charles tudors stuarts',
  pms: 'pms uk british politics government churchill thatcher',
  'us-presidents': 'american politics white house washington lincoln',
  'scottish-monarchs': 'scottish royal royals royalty monarchs rulers stuarts',
  'french-monarchs': 'french royal royals royalty monarchs rulers louis napoleon',
  'roman-emperors': 'rome caesar augustus nero ancient',
  'chinese-dynasties': 'china ming qing tang emperors',
  battles: 'wars war military hastings waterloo',
  nfl: 'american football',
  'premier-league': 'football soccer english teams',
  nba: 'basketball',
  nhl: 'ice hockey',
  mlb: 'baseball major league',
  'world-cup': 'football soccer fifa champions',
  'greek-gods': 'greece ancient zeus goddesses olympians',
  'roman-gods': 'rome ancient jupiter goddesses',
  'greek-myths': 'myths greece ancient heroes monsters hercules',
  'bible-books': 'christian christianity testament',
  'norse-gods': 'gods myths viking vikings thor odin',
  'egyptian-gods': 'egypt ancient goddesses ra osiris',
  'periodic-table': 'elements chemistry chemical',
  'planets-and-moons': 'space solar system astronomy',
  bones: 'anatomy skeleton skull hand foot human',
  birds: 'birds animals wildlife photos',
  fish: 'fishes animals sea wildlife photos',
  plants: 'plants flowers trees garden wildlife photos',
  discoveries: 'inventions inventors scientists physics',
  'space-missions': 'nasa apollo astronauts rockets moon',
  units: 'measures metric physics si',
  shakespeare: 'theatre hamlet macbeth',
  artworks: 'paintings painters artists pictures museum',
  'best-pictures': 'oscars films movies cinema academy awards',
  novels: 'books literature authors reading',
  composers: 'classical music mozart beethoven',
  films: 'movies cinema clues',
  'tv-shows': 'television tv series sitcoms programmes clues',
  directors: 'film movies cinema hitchcock spielberg',
  roles: 'actors actresses film movies television characters stars',
  'bond-films': 'james bond 007 movies spy',
  albums: 'records pop rock bands singers lp',
  instruments: 'orchestral violin piano strings brass woodwind percussion',
  tunes: 'classical music listen audio songs pieces',
  operas: 'opera classical singing verdi puccini mozart wagner',
  'first-lines': 'books novels poems poetry literature opening quotes',
  'collective-nouns': 'animals groups words english language',
  ologies: 'words subjects science study english language',
  'latin-phrases': 'latin words sayings mottoes language',
  'word-origins': 'etymology words english language history',
  philosophers: 'philosophy thinkers ideas plato kant',
  economists: 'economics money keynes adam smith',
  'political-thinkers': 'politics philosophy government marx locke',
  isms: 'ideologies beliefs art movements politics philosophy',
  overland: 'countries borders routes travel',
  'five-clues': 'clues daily today',
  'quiz-of-the-year': 'news current affairs events',
  'quiz-of-the-month': 'news current affairs events monthly',
  'wiki-guesser': 'wikipedia articles news',
  history: 'historical',
  sport: 'sports teams',
  religion: 'gods myths',
  science: 'animals space',
  entertainment: 'films movies cinema television tv screen',
  arts: 'art books',
  music: 'classical songs',
  words: 'language philosophy ideas thinkers',
};

// And for a word in any title
const SAME = { us: 'usa united states america american', uk: 'britain british', world: 'global' };

const fold = text => text.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const split = text => fold(text).split(' ').filter(Boolean);

/** One thing to find: `place` is where it is, for small type under the title, if that isn't the home page. */
function entry({ title, href, colour, place = '', words = '' }) {
  const own = split(title);
  return { title, href, colour, place, own, more: split(`${place} ${words} ${own.map(w => SAME[w] || '').join(' ')}`) };
}

/** What's on the home page, before anything is typed. */
export const START = QUIZZES.filter(q => !q.banner)
  .map(q => entry({ ...q, href: q.quizzes ? `./?c=${q.id}` : q.href, words: WORDS[q.id] }));

/** Every quiz and category. */
export const MAIN = QUIZZES.flatMap(q => [
  entry({ ...q, href: q.quizzes ? `./?c=${q.id}` : q.href, words: WORDS[q.id] }),
  ...(q.quizzes || []).map((x, i) => entry({ ...x, colour: shade(q.colour, i), place: q.title, words: `${WORDS[x.id]}${x.hard ? ' hard mode' : ''}` })),
]);

/** The games inside Flags and World Geography. Their lists are only fetched once someone opens the search. */
export async function loadGames() {
  const [{ CATEGORIES }, { SECTIONS, gamesIn }] = await Promise.all([
    import('../../quizzes/flags/data.js'), import('../../quizzes/map/games.js'),
  ]);
  const flags = QUIZZES.find(q => q.id === 'flags');
  const map = QUIZZES.find(q => q.id === 'map');
  return [
    ...CATEGORIES.map(c => entry({ title: c.label, href: `${flags.href}?g=${c.id}`, colour: flags.colour, place: flags.title, words: { sov: 'countries', org: 'un nato eu olympics united nations european union' }[c.id] || '' })),
    ...SECTIONS.flatMap((s, i) => {
      const own = { colour: shade(map.colour, i), place: map.title };
      const href = `${map.href}?s=${s.id}`;
      return [
        entry({ ...own, title: s.title, href, words: s.id === 'states' ? 'provinces regions' : '' }),
        ...gamesIn(s).map(g => entry({ ...own, title: g.name || g.title, href: `${map.href}?g=${g.id}`, words: `${g.nouns} map` })),
      ];
    }),
  ];
}

const LITTLE = new Set(['the', 'of', 'and', 'a', 'an', 'in', 'on', 'quiz', 'quizzes']);

/** The words typed, without the little ones, unless that's all there is so far. */
function wordsIn(typed) {
  const all = split(typed).join(' ').replace(/\bunited k[a-z]*/, 'uk').split(' ').filter(Boolean);
  const main = all.filter(w => !LITTLE.has(w));
  return main.length ? main : all;
}

// How well a typed word fits an entry, lower being better: the start of a word in the title, then of one of its other
// words, then either with a slip or two in the spelling. Infinity if it doesn't.
function fit(word, item, slips) {
  if (item.own.includes(word)) return 0;
  if (item.own.some(w => w.startsWith(word))) return 1;
  const at = item.more.findIndex(w => w.startsWith(word));
  if (at >= 0) return 4 + at / 100; // so that a quiz's likelier words can go first
  const allowed = !slips || word.length < 5 ? 0 : word.length < 8 ? 1 : 2;
  const near = w => [-1, 0, 1].some(n => distance(w.slice(0, word.length + n), word) <= allowed);
  if (!allowed) return Infinity;
  return item.own.some(near) ? 8 : item.more.some(near) ? 12 : Infinity;
}

/** The entries for what's been typed so far, best first. Misspellings only count when nothing fits as typed. */
export function search(entries, typed) {
  const words = wordsIn(typed);
  if (!words.length) return [];
  const whole = fold(typed);
  const find = slips => entries
    .map(item => {
      const title = item.own.join(' ');
      const start = title === whole ? -4 : title.startsWith(whole) ? -2 : 0;
      return { item, score: words.reduce((sum, w) => sum + fit(w, item, slips), start) };
    })
    .filter(x => x.score < Infinity)
    .sort((a, b) => a.score - b.score) // the same score: the order they're in on the site
    .map(x => x.item);
  const found = find(false);
  return found.length ? found : find(true);
}

/** A title in pieces, [text, whether it was typed], to show which parts match. */
export function pieces(title, typed) {
  const words = wordsIn(typed);
  return title.split(/(\s+)/).flatMap(part => {
    const word = words.filter(w => fold(part).startsWith(w)).sort((a, b) => b.length - a.length)[0];
    if (!word) return [[part, false]];
    let n = 0;
    while (fold(part.slice(0, n)).length < word.length) n += 1;
    return [[part.slice(0, n), true], [part.slice(n), false]];
  }).filter(([text]) => text);
}
