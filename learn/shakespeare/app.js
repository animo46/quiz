// Learn Shakespeare's Plays: each play on a chart of when they were written, and what to know about it.
import { PAGES } from '../../quizzes/shakespeare/data.js';
import { WIKI } from '../../quizzes/shakespeare/wiki.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, button, part, facts, tales, texts, wikiLink } from '../../js/shared/learn.js';
import { PLAYS } from './data.js';

const TITLE = 'Shakespeare’s Plays';
const KIND = { comedies: 'Comedy', histories: 'History', tragedies: 'Tragedy' };
const items = PAGES.flatMap(p => p.entries.map(e => ({ ...e, ...PLAYS[e.id], page: p, year: Number(e.sub.match(/\d{4}/)[0]) })))
  .sort((a, b) => a.year - b.year); // those of the same year stay in the quiz's order

/* ---------- The chart: a column for each year, with a box for each play ---------- */

const picture = buildLearnPage({
  title: TITLE, back: '../../quizzes/shakespeare/', backLabel: 'Shakespeare’s Plays quiz', pictureLabel: 'When it was written',
});
const first = items[0].year, last = items.at(-1).year;
const boxes = new Map(items.map(p => {
  const box = button(`play in-${p.page.id}`, () => learn.go(p.id));
  box.setAttribute('aria-label', `${p.name}, ${p.sub.toLowerCase()}`);
  box.title = p.name;
  return [p, box];
}));
const columns = [];
for (let year = first; year <= last; year++) columns.push(el('div', 'year', items.filter(p => p.year === year).map(p => boxes.get(p))));
const year = el('span', 'now');
const scale = el('p', 'scale', el('span', '', String(first)), year, el('span', '', String(last)));
scale.setAttribute('aria-hidden', 'true');
picture.append(
  el('ul', 'chart-key', PAGES.map(p => el('li', '', el('i', `in-${p.id}`), p.title))),
  el('div', 'chart', columns), scale);

const learn = startLearn({
  items, title: TITLE, ends: true,
  groups: PAGES.map(p => ({ title: p.title, items: p.entries.map(e => ({ id: e.id, name: e.name, side: e.sub })) })),
  show(p) {
    for (const [other, box] of boxes) if (other === p) box.setAttribute('aria-current', 'true'); else box.removeAttribute('aria-current');
    year.textContent = p.sub;
    const names = facts(p.who);
    names.classList.add('names');
    return [
      el('div', 'title', el('h2', '', p.name), el('p', 'under', `${KIND[p.page.id]} · ${p.sub}`)),
      el('p', 'summary', p.text),
      facts([['Set in', p.set], ['Story from', p.from]]),
      part('Who’s who', names),
      part('What happens', tales(p.stories)),
      part('Lines you may know', texts(p.lines)),
      part('Where it fits in', el('p', '', p.fits)),
      part('Worth knowing', texts(p.know)),
      el('p', 'source', wikiLink(WIKI[p.id], p.name)),
    ];
  },
});
