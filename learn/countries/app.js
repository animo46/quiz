// Learn the countries of the world, or of one continent (?of=africa; Europe if it doesn't say): each country picked out
// on the map with its neighbours, and what to know about it. With &from=overland, the back button goes to Overland.
import { REGIONS, WORLD } from '../../quizzes/map/data.js';
import { flagUrl } from '../../quizzes/flags/data.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, part, facts, texts, jumps, tales, wikiLink } from '../../js/shared/learn.js';
import { startMap } from '../../js/shared/learn-map.js';
import { placeTitle } from '../../js/shared/place-titles.js';
import { COUNTRIES, NEAR } from './data.js';

const query = new URLSearchParams(location.search);
const of = query.get('of');
const overland = query.get('from') === 'overland';
const region = [WORLD, ...REGIONS].find(r => r.id === of) || REGIONS.find(r => r.id === 'europe');
const place = region === WORLD ? 'the World' : region.title;
const TITLE = `Countries of ${place}`;

const every = new Map(WORLD.countries.map(c => [c.code, { ...c, ...COUNTRIES[c.code], id: c.code }]));
const items = region.countries.map(c => every.get(c.code));
const here = new Set(items.map(c => c.id));

const picture = buildLearnPage({
  title: TITLE, pictureLabel: 'Where it is',
  back: overland ? '../../quizzes/overland/' : '../../quizzes/map/?s=countries',
  backLabel: overland ? 'Overland quiz' : 'Countries and Capitals quizzes',
});
const { MAP } = await import(`../../quizzes/map/maps/${region.map}.js`);
const map = startMap(picture, { go: id => learn.go(id) });
map.use(MAP, { areas: true, dots: items, most: region === WORLD ? 24 : 9 });

/** To a country here, or to the page for the continent it's on. */
function go(id) {
  if (here.has(id)) learn.go(id);
  else location.href = `?of=${REGIONS.find(r => r.countries.some(c => c.code === id)).id}#${id}`;
}

function flag(c) {
  const img = el('img', 'flag');
  img.src = flagUrl(c.id);
  img.alt = `Flag of ${c.name}`;
  return img;
}

const learn = startLearn({
  items, title: TITLE,
  groups: [...new Set(items.map(c => c.name[0]))].map(letter => ({
    title: letter, items: items.filter(c => c.name[0] === letter).map(c => ({ id: c.id, name: c.name, side: c.capital })),
  })),
  show(c) {
    const near = [...NEAR[c.id]];
    map.show({ id: c.id, at: c.at, label: c.capital, tint: near, about: `Map of ${place} with ${c.name} picked out in yellow` });
    const neighbours = near.map(id => every.get(id)).sort((a, b) => a.name.localeCompare(b.name));
    return [
      el('div', 'person', el('div', 'title', el('h2', '', c.name), el('p', 'under', `Capital: ${c.capital}`)), flag(c)),
      el('p', 'summary', c.text),
      facts([['People', /^\d/.test(c.people) ? `About ${c.people}` : c.people], ['Language', c.language], ['Money', c.money]]),
      part('Borders', near.length ? jumps(neighbours, go) : el('p', '', 'None. There’s sea all round it.')),
      part('The stories', tales(c.stories)),
      part('Where it fits in', el('p', '', c.fits)),
      part('Worth knowing', texts(c.know)),
      part('How to remember it', c.remember && el('p', '', c.remember)),
      el('p', 'source', wikiLink(c.wiki || placeTitle('country', c.name), c.name)),
    ];
  },
});
