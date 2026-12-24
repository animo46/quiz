// Learn the rivers, mountain ranges, lakes, seas, World Heritage sites, states and counties in the World Geography
// quizzes. One page does them all: ?of= is the quiz (?of=europe-rivers), and what's said about each place is in this
// folder, a file for each kind.
import { GAMES, SECTIONS } from '../../quizzes/map/games.js';
import { REGIONS } from '../../quizzes/map/data.js';
import { WIKI } from '../../quizzes/map/topics/wiki.js';
import { startTopic } from '../../js/shared/learn-topic.js';
import { startMap } from '../../js/shared/learn-map.js';
import { placeTitle } from '../../js/shared/place-titles.js';

const number = n => Math.round(n).toLocaleString('en-GB');
const large = n => (n < 1e5 ? number(n) : n < 1e6 ? number(Number(n.toPrecision(3))) : `${Number((n / 1e6).toPrecision(n < 1e7 ? 2 : 3))} million`);
const miles = km => `${number(km / 1.609344)} miles (${number(km)} km)`;
const area = km2 => km2 && `${large(km2 / 2.589988)} square miles (${large(km2)} km²)`;
const topIn = p => (p.height ? `${p.top}, ${number(p.height)} metres (${number(p.height / 0.3048)} feet)` : p.top);

// By kind of place: its file, the line under a place's name, the small type beside it in the list, and its facts
const KINDS = {
  rivers: {
    file: 'rivers', under: r => r.through, side: r => `${number(r.km / 1.609344)} miles`,
    facts: r => [['Length', miles(r.km)], ['Rises', r.rises], ['Ends', r.ends], ['Passes', r.places]],
  },
  ranges: { file: 'ranges', under: r => r.countries, side: r => r.top, facts: r => [['Highest', topIn(r)]] },
  lakes: { file: 'lakes', under: l => l.countries, side: l => l.countries, facts: l => [['Area', area(l.area)]] },
  seas: { file: 'seas', under: s => s.shores, side: () => '', facts: s => [['Area', area(s.area)], ['Deepest', s.deepest]] },
  heritage: { file: 'heritage', under: h => h.detail, side: h => h.detail, facts: h => [['Dates from', h.from], ['Listed', String(h.listed)]] },
  states: {
    file: 'states', under: s => (s.capital ? `Capital: ${s.capital}` : ''), side: s => s.capital || '',
    facts: s => [['Largest city', s.largest], ['Main towns', s.places], ['Joined', s.joined && String(s.joined)], ['Nickname', s.nickname]],
  },
};
const kindOf = g => (g.section === 'states' ? 'states' : g.topic || g.id.slice(g.region.length + 1));
const LAYERS = { rivers: 'river', ranges: 'range', lakes: 'lake', seas: 'sea' };

const games = GAMES.filter(g => KINDS[kindOf(g)]);
const of = new URLSearchParams(location.search).get('of');
const game = games.find(g => g.id === of) || games.find(g => g.id === 'world-every-rivers');
const kind = kindOf(game);
const { file, under, side, facts } = KINDS[kind];
const world = game.region === 'world';

const load = async (path, name) => (path ? (await import(path))[name] : null);
const [data, MAP, FEATURES] = await Promise.all([
  load(`./${file}.js`, file.toUpperCase()),
  load(`../../quizzes/map/maps/${game.map}.js`, 'MAP'),
  load(game.features && `../../quizzes/map/maps/${game.features}.js`, 'FEATURES'),
]);
const about = kind === 'states' ? data[game.id] : data;
const shapes = FEATURES?.[game.layer];

/* ---------- The places, in parts: the World's by continent ---------- */

const homeOf = item => REGIONS.find(r => games.some(g => g.region === r.id && kindOf(g) === kind
  && g.items.some(i => i.code === item.code || `${i.code}-${r.id}` === item.code))) || REGIONS.find(r => r.id === 'asia'); // Siberia's rivers are on no continent's map
const everywhere = { title: `${game.items.length} ${game.nouns}` };
const OCEANS = { title: 'Oceans' }, SEAS = { title: 'Seas, gulfs and bays' };
const groupOf = item => {
  if (kind === 'seas') return item.name.endsWith('Ocean') ? OCEANS : SEAS;
  return world ? homeOf(item) : everywhere;
};
const list = game.items.map(item => ({
  ...item, ...(about[`${item.code}-${game.region}`] || about[item.code]),
  id: item.code, group: groupOf(item),
  point: shapes ? shapes[item.code].at : kind === 'states' ? MAP.labels[item.code] : undefined,
}));
const items = [...new Set(list.map(i => i.group))].flatMap(group => list.filter(i => i.group === group));

/* ---------- The map ---------- */

const place = world ? 'the World' : (REGIONS.find(r => r.id === game.region)).title;
const section = SECTIONS.find(s => s.id === game.section);

function draw(picture, all, go) {
  picture.classList.add('map-box');
  const map = startMap(picture, { go, close: 3 });
  map.use(MAP, {
    areas: kind === 'states', most: world ? 40 : 12, dots: kind === 'rivers' ? [] : all,
    features: shapes && {
      kind: LAYERS[kind], lakes: kind === 'rivers' ? Object.values(FEATURES.lakes).flatMap(l => l.d).join('') : '',
      shapes: Object.fromEntries(all.map(i => [i.id, shapes[i.id].d])),
    },
    frame: kind === 'states' && all.map(i => i.id),
  });
  return item => map.show({
    id: item.id, at: item.at, point: item.point, label: item.name,
    about: `Map of ${game.section === 'states' ? game.title : place} with ${item.name} picked out in yellow`,
  });
}

startTopic({
  title: game.title, back: [`../../quizzes/map/?s=${section.id}`, `${section.title} quizzes`], label: 'Where it is',
  items, ends: false, draw, under, side, facts,
  wiki: item => (kind === 'states' ? placeTitle(game.id, item.name)
    : WIKI[`${game.region}/${kind}:${item.code}`] ?? WIKI[`${kind}:${item.code}`]),
});
