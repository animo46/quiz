// Learn the Famous Artworks: each picture among the others in order of date, and what to know about it.
import { ARTWORKS as QUIZ } from '../../quizzes/artworks/data.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, button, part, facts, tales, texts, jumps, wikiLink } from '../../js/shared/learn.js';
import { SIZES } from '../../images/art/sizes.js';
import { ARTWORKS } from './data.js';

const TITLE = 'Famous Artworks';
const items = QUIZ.map(a => ({ ...a, ...ARTWORKS[a.id], name: a.title, year: a.date.match(/\d{4}/)[0] }));
// "Leonardo da Vinci, probably" and "After Pieter Bruegel the Elder" go with the artist's others
const artist = a => a.artist.replace(/^After |, probably$/g, '');

/* ---------- Every picture, small, from the oldest to the newest ---------- */

const picture = buildLearnPage({
  title: TITLE, back: '../../quizzes/artworks/', backLabel: 'Famous Artworks quiz', pictureLabel: 'Where it comes in time',
});
const small = new Map(items.map(a => {
  const img = el('img');
  img.src = `../../images/art/${a.id}-small.webp`;
  img.alt = '';
  img.width = 60;
  img.height = 80;
  img.loading = 'lazy';
  const btn = button('small-art', () => learn.go(a.id), img, el('span', '', a.year));
  btn.setAttribute('aria-label', `${a.year}, ${a.title}`);
  return [a, btn];
}));
const strip = el('div', 'gallery', ...small.values());
picture.append(strip);

function drawStrip(a, first) {
  for (const [other, btn] of small) if (other === a) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
  const btn = small.get(a);
  const still = first || matchMedia('(prefers-reduced-motion: reduce)').matches;
  strip.scrollTo({ left: btn.offsetLeft - (strip.clientWidth - btn.offsetWidth) / 2, behavior: still ? 'instant' : 'smooth' });
}

/* ---------- The details ---------- */

function whole(a) {
  const img = el('img', 'artwork');
  img.onerror = () => img.replaceWith(el('p', 'muted', 'This picture couldn’t be loaded. Check your connection.'));
  [img.width, img.height] = SIZES[a.id]; // so the text under it doesn't move when it arrives
  img.fetchPriority = 'high';
  img.src = `../../images/art/${a.id}.webp`;
  img.alt = `${a.title}, by ${a.artist}`;
  return img;
}

const century = a => Math.floor(a.year / 100);
const centuries = [...new Set(items.map(century))];
const learn = startLearn({
  items, title: TITLE, ends: true,
  groups: centuries.map(c => ({
    title: `${c}00s`, items: items.filter(a => century(a) === c).map(a => ({ id: a.id, name: a.title, side: a.artist })),
  })),
  show(a, first) {
    drawStrip(a, first);
    const others = items.filter(o => o !== a && artist(o) === artist(a));
    return [
      el('div', 'title', el('h2', '', a.title), el('p', 'under', `${a.artist}, ${a.date.replace(/^(About|From) /, m => m.toLowerCase())}`)),
      whole(a),
      el('p', 'summary', a.text),
      facts([['Made with', a.medium], ['Where it is', a.place]]),
      part('Look for', texts(a.look)),
      part('The stories', tales(a.stories)),
      part('Where it fits in', el('p', '', a.fits)),
      part('Worth knowing', texts(a.know)),
      part(`More by ${artist(a)}`, jumps(others, id => learn.go(id))),
      el('p', 'source', wikiLink(a.wiki, a.title)),
      el('p', 'fine', 'Picture from Wikimedia Commons, in the public domain'),
    ];
  },
});
