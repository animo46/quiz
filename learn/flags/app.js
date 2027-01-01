// Learn the flags in the Flags quiz, a set at a time: ?of= is the set (?of=us), or the sovereign states if it doesn't
// say. The flag is on top, over a strip of the whole set, and what's said about each one is in this folder, a file
// for each set.
import { CATEGORIES, flagUrl } from '../../quizzes/flags/data.js';
import { REGIONS } from '../../quizzes/map/data.js';
import { startTopic } from '../../js/shared/learn-topic.js';
import { el, button, part } from '../../js/shared/learn.js';

const of = new URLSearchParams(location.search).get('of');
const set = CATEGORIES.find(c => c.id === of) || CATEGORIES.find(c => c.id === 'sov');
const { FLAGS } = await import(`./${set.id}.js`);

/* ---------- The set, in parts: countries by continent, and territories by the country they belong to ---------- */

// How each territory belongs to its country, by code: what it’s called there isn’t the same everywhere
const OWNERS = [
  ['Britain', {
    'The United Kingdom (Overseas Territory)': 'ai bm io vg ky fk gi ms pn gs tc',
    'The United Kingdom (Overseas Territory of Saint Helena, Ascension and Tristan da Cunha)': 'sh ac ta',
    'The British Crown (Crown Dependency, not part of the United Kingdom)': 'im je gg',
  }],
  ['France', {
    'France (overseas department and region)': 'mq',
    'France (overseas, with a special status)': 'nc',
    'France (overseas collectivity)': 'pf',
  }],
  ['The United States', { 'The United States (unincorporated territory)': 'pr gu vi as mp' }],
  ['The Netherlands', { 'The Kingdom of the Netherlands (self-governing country within it)': 'aw cw sx' }],
  ['Denmark', { 'The Kingdom of Denmark (self-governing)': 'gl fo' }],
  ['New Zealand', {
    'New Zealand (self-governing, in free association)': 'ck nu',
    'New Zealand (dependent territory)': 'tk',
  }],
  ['Australia', { 'Australia (external territory)': 'nf cx cc' }],
  ['China', { 'China (special administrative region)': 'hk mo' }],
].map(([title, kinds]) => {
  const owner = new Map(Object.entries(kinds).flatMap(([text, codes]) => codes.split(' ').map(code => [code, text])));
  return { title, owner, codes: [...owner.keys()] };
});
const everyone = { title: `${set.items.length} flags` };
// International organisations, by what they do
const KINDS = [
  ['Political and regional', 'un eu nato commonwealth au arab-league asean caricom oas gcc mercosur francophonie oic cis osce nordic-council ecowas'],
  ['World bodies', 'unesco icc'],
  ['Sport', 'olympics paralympics fifa commonwealth-games'],
  ['Humanitarian', 'red-cross red-crescent'],
  ['Former organisations', 'league-of-nations oau seato comecon'],
].map(([title, codes]) => ({ title, codes: codes.split(' ').map(c => `org-${c}`) }));
const groups = {
  sov: REGIONS.map(r => ({ title: r.title, codes: r.countries.map(c => c.code) })),
  terr: OWNERS,
  org: KINDS,
}[set.id];
const groupOf = code => (groups ? groups.find(g => g.codes.includes(code)) : everyone);

const list = set.items.map(flag => ({ ...flag, ...FLAGS[flag.code], id: flag.code, group: groupOf(flag.code), image: flagUrl(flag.code) }))
  .sort((a, b) => a.name.localeCompare(b.name));
const items = (groups || [everyone]).flatMap(group => list.filter(f => f.group === group));
const byCode = new Map(items.map(f => [f.id, f]));

/* ---------- The flag, and the whole set in a strip ---------- */

function draw(picture, all, go) {
  picture.classList.add('flag-picture');
  const large = el('img', 'large-flag');
  const strip = el('div', 'gallery');
  const small = new Map(all.map(f => {
    const img = el('img');
    Object.assign(img, { src: f.image, alt: '', loading: 'lazy' });
    const btn = button('small-flag', () => go(f.id), img);
    btn.setAttribute('aria-label', f.name);
    return [f, btn];
  }));
  strip.append(...small.values());
  picture.append(large, strip);
  return (item, first) => {
    large.src = item.image;
    large.alt = `Flag of ${item.name}`;
    for (const [other, btn] of small) if (other === item) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
    const btn = small.get(item);
    const still = first || matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: btn.offsetLeft - (strip.clientWidth - btn.offsetWidth) / 2, behavior: still ? 'instant' : 'smooth' });
  };
}

/** The flags that look like this one, and how each is different. */
function alike(item, go) {
  const rows = Object.entries(item.like || {}).map(([code, how]) => {
    const other = byCode.get(code);
    const img = el('img');
    Object.assign(img, { src: other.image, alt: '' });
    return button('alike', () => go(code), img, el('span', '', el('strong', '', other.name), el('span', 'how', how[0].toUpperCase() + how.slice(1))));
  });
  return [part('Easily confused with', rows)];
}

startTopic({
  title: { terr: 'Territories’ Flags', org: 'International Organisations’ Flags' }[set.id] || `Flags: ${set.label}`, back: ['../../quizzes/flags/', 'Flags quiz'], label: 'The flag, and the rest of the set',
  items, ends: false, draw, more: alike,
  facts: f => [
    [['ck', 'nu'].includes(f.id) ? 'Linked to' : 'Belongs to', f.group.owner?.get(f.id)],
    ['Founded', f.founded],
    ['Headquarters', f.based],
    ['Members', f.members],
    ['Ended', f.ended],
    ['Adopted', f.adopted],
  ],
  wiki: f => f.wiki || `Flag of ${f.name}`,
  note: groups && set.id !== 'org' && 'The flags are nearly all drawn to the same shape here. Real ones vary in length.',
});
