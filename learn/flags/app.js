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

const OWNERS = [
  ['Britain', 'ai bm io vg ky fk gi ms pn sh gs tc ac ta im je gg'],
  ['France', 'mq nc pf'],
  ['The United States', 'pr gu vi as mp'],
  ['The Netherlands', 'aw cw sx'],
  ['Denmark', 'gl fo'],
  ['New Zealand', 'ck nu tk'],
  ['Australia', 'nf cx cc'],
  ['China', 'hk mo'],
].map(([title, codes]) => ({ title, codes: codes.split(' ') }));
const everyone = { title: `${set.items.length} flags` };
const groups = {
  sov: REGIONS.map(r => ({ title: r.title, codes: r.countries.map(c => c.code) })),
  terr: OWNERS,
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
  title: set.id === 'terr' ? 'Territories’ Flags' : `Flags: ${set.label}`, back: ['../../quizzes/flags/', 'Flags quiz'], label: 'The flag, and the rest of the set',
  items, ends: false, draw, more: alike,
  facts: f => [['Adopted', f.adopted]],
  wiki: f => f.wiki || `Flag of ${f.name}`,
  note: groups && 'The flags are nearly all drawn to the same shape here. Real ones vary in length.',
});
