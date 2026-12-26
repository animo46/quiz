// The periodic table: a list quiz on the shared timeline engine, on a board of its own. Each element drops into
// its place in the table as soon as it's typed, and the panel underneath says something about it.
import { WIKI } from './wiki.js';
import { PAGES, placeOf } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? '' });
const partOf = new Map(PAGES.flatMap(p => p.entries.map(e => [e.id, p])));

function drawBoard(board, { entries, isFound, last }) {
  const table = el('div', 'elements');
  table.setAttribute('role', 'img');
  table.setAttribute('aria-label', `The periodic table: ${entries.filter(isFound).length} of ${entries.length} named`);
  for (const e of entries) {
    const found = isFound(e);
    const cell = el('span', `element c-${partOf.get(e.id).colour}${found ? ' is-found' : ''}${e === last ? ' is-last' : ''}`, found ? e.symbol : '');
    const [row, column] = placeOf(e.z);
    cell.style.gridArea = `${row > 7 ? row + 1 : row} / ${column}`; // the bottom two rows sit below a gap
    table.append(cell);
  }
  // The key goes in the empty middle of the top three rows
  const key = el('ul', 'elements-key');
  key.append(...PAGES.map(p => {
    const li = el('li', `c-${p.colour}`);
    li.append(el('i'), el('span', '', p.title), el('b', '', `${p.entries.filter(isFound).length}/${p.entries.length}`));
    return li;
  }));
  table.append(key);

  const panel = el('div', 'element-panel');
  if (last) {
    const text = el('div', 'element-text');
    text.append(el('strong', '', last.name), el('span', '', last.fact));
    const tile = el('div', `element-tile c-${partOf.get(last.id).colour}`);
    tile.append(el('small', '', String(last.z)), el('b', '', last.symbol));
    panel.append(tile, text);
  } else {
    panel.append(el('p', 'element-start', 'Each element drops into its place in the table as you name it.'));
  }
  board.replaceChildren(table, panel);
}

startTimeline({
  wiki: e => WIKI[e.id],
  mode: 'list',
  layout: 'board',
  drawBoard,
  shell: {
    title: 'Periodic Table',
    intro: 'Name the elements in any order. Each one drops into its place in the table as soon as you type it. British and American spellings both work. Wrong guesses count against you.',
    back: '../../?c=science', backLabel: 'Science and Nature quizzes',
    featureTitle: 'All 118 elements', pageWord: 'part',
    learn: { href: '../../learn/periodic-table/', text: 'Learn the periodic table' },
  },
  pages: PAGES,
  prepare,
  match: matchName,
  MATCH,
  results: createResults('quiz:periodic-table:results'),
  words: { item: 'element', items: 'elements', page: 'part' },
  mainName: 'All 118 elements',
  featureCount: 'From hydrogen to oganesson.',
  miss: 'Not an element',
  dates: () => '',
  sub: () => '',
});
