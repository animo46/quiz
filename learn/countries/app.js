// Learn the Countries of Europe: each country picked out on the map with its neighbours, and what to know about it.
import { MAP } from '../../quizzes/map/maps/europe.js';
import { REGIONS } from '../../quizzes/map/data.js';
import { flagUrl } from '../../quizzes/flags/data.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, part, facts, texts, jumps, wikiLink } from '../../js/shared/learn.js';
import { startMap } from '../../js/shared/learn-map.js';
import { COUNTRIES } from './data.js';

const TITLE = 'Countries of Europe';
const items = REGIONS.find(r => r.id === 'europe').countries.map(c => ({ ...c, ...COUNTRIES[c.code], id: c.code }));
const byId = new Map(items.map(c => [c.id, c]));

const picture = buildLearnPage({
  title: TITLE, back: '../../quizzes/map/?s=countries', backLabel: 'Countries and Capitals quizzes', pictureLabel: 'Where it is',
});
const map = startMap(picture, { go: id => learn.go(id) });
map.use(MAP, { areas: true, dots: items });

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
    map.show({ id: c.id, at: c.at, label: c.capital, tint: c.near, about: `Map of Europe with ${c.name} picked out in yellow` });
    const neighbours = c.near.filter(id => byId.has(id)).map(id => byId.get(id));
    const others = c.near.filter(id => !byId.has(id)); // named in full, as they aren't in the quiz
    return [
      el('div', 'person', el('div', 'title', el('h2', '', c.name), el('p', 'under', `Capital: ${c.capital}`)), flag(c)),
      el('p', 'summary', c.text),
      facts([['People', /^\d/.test(c.people) ? `About ${c.people}` : c.people], ['Language', c.language], ['Money', c.money]]),
      part('Borders', jumps(neighbours, id => learn.go(id)),
        others.length > 0 && el('p', 'muted', `${neighbours.length ? 'Also' : 'It has a border with'} ${others.join(' and ')}.`),
        !c.near.length && el('p', '', 'None. There’s sea all round it.')),
      part('Worth knowing', texts(c.know)),
      part('How to remember it', c.remember && el('p', '', c.remember)),
      el('p', 'source', wikiLink(c.wiki || c.name, c.name)),
    ];
  },
});
