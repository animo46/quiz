// Learn the Periodic Table: each element in its place in the table, and what to know about it.
import { PAGES, placeOf } from '../../quizzes/periodic-table/data.js';
import { WIKI } from '../../quizzes/periodic-table/wiki.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, button, part, facts, tales, texts, jumps, wikiLink } from '../../js/shared/learn.js';
import { ELEMENTS } from './data.js';

const TITLE = 'Periodic Table';
const items = PAGES.flatMap(p => p.entries.map(e => {
  const [row, column] = placeOf(e.z);
  return { ...e, ...ELEMENTS[e.id], page: p, row, column, bottom: row > 7 };
})).sort((a, b) => a.z - b.z);

const picture = buildLearnPage({
  title: TITLE, back: '../../quizzes/periodic-table/', backLabel: 'Periodic Table quiz', pictureLabel: 'Where it is in the table',
});
const cells = new Map(items.map(e => {
  const cell = button(`cell in-${e.page.id}`, () => learn.go(e.id), e.symbol);
  cell.style.gridArea = `${e.bottom ? e.row + 1 : e.row} / ${e.column}`; // the bottom two rows sit below a gap
  cell.setAttribute('aria-label', `${e.symbol}, ${e.name}, ${e.z}`);
  return [e, cell];
}));
const key = el('ul', 'cell-key', PAGES.map(p => el('li', '', el('i', `in-${p.id}`), p.title)));
picture.append(el('div', 'cells', key, ...cells.values()));

const sameColumn = (e, other) => other.column === e.column && other.bottom === e.bottom;

const learn = startLearn({
  items, title: TITLE, ends: true,
  groups: [[1, 20], [21, 40], [41, 60], [61, 80], [81, 100], [101, 118]].map(([from, to]) => ({
    title: `${from} to ${to}`, items: items.slice(from - 1, to).map(e => ({ id: e.id, name: e.name, side: `${e.symbol}, ${e.z}` })),
  })),
  show(e) {
    for (const [other, cell] of cells) {
      cell.classList.toggle('same', sameColumn(e, other));
      if (other === e) cell.setAttribute('aria-current', 'true'); else cell.removeAttribute('aria-current');
    }
    return [
      el('div', 'title', el('h2', '', e.name), el('p', 'under', `${e.symbol}, number ${e.z}`), el('p', '', `${e.fact}.`)),
      el('p', 'summary', e.text),
      facts([['Type', e.type], ['Found', e.found], ['Melts at', e.melts]]),
      part('The stories', tales(e.stories)),
      part('Where it fits in', el('p', '', e.fits)),
      part('Worth knowing', texts(e.know)),
      part('Same column', jumps(items.filter(o => o !== e && sameColumn(e, o)), id => learn.go(id))),
      el('p', 'source', wikiLink(WIKI[e.id], e.name)),
    ];
  },
});
