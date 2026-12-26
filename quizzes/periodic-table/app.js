// The periodic table: a list quiz on the shared timeline engine, on a board of its own. Each element drops into
// its place in the table as soon as it's typed, and the panel underneath says something about it. The results show
// the table again with the missed ones in red; tapping any element says what it is.
import { WIKI } from './wiki.js';
import { PAGES, placeOf } from './data.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { startTimeline } from '../../js/shared/timeline.js';
import { wikiUrl } from '../../js/shared/wiki.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? '' });
const partOf = new Map(PAGES.flatMap(p => p.entries.map(e => [e.id, p])));

function place(cell, e) {
  const [row, column] = placeOf(e.z);
  cell.style.gridArea = `${row > 7 ? row + 1 : row} / ${column}`; // the bottom two rows sit below a gap
}

// The panel's square with the number and symbol, and the lines beside it
function about(e, className) {
  const tile = el('div', `element-tile ${className}`);
  tile.append(el('small', '', String(e.z)), el('b', '', e.symbol));
  const text = el('div', 'element-text');
  text.append(el('strong', '', e.name), el('span', '', e.fact));
  return [tile, text];
}

function drawBoard(board, { entries, isFound, last }) {
  const table = el('div', 'elements');
  table.setAttribute('role', 'img');
  table.setAttribute('aria-label', `The periodic table: ${entries.filter(isFound).length} of ${entries.length} named`);
  for (const e of entries) {
    const found = isFound(e);
    const cell = el('span', `element c-${partOf.get(e.id).colour}${found ? ' is-found' : ''}${e === last ? ' is-last' : ''}`, found ? e.symbol : '');
    place(cell, e);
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
    panel.append(...about(last, `c-${partOf.get(last.id).colour}`));
  } else {
    panel.append(el('p', 'element-start', 'Each element drops into its place in the table as you name it.'));
  }
  board.replaceChildren(table, panel);
}

// The results: every symbol in its place, the missed ones in red
function drawResults(box, { entries, isFound }) {
  const missed = entries.filter(e => !isFound(e));
  const table = el('div', 'elements');
  table.setAttribute('role', 'group');
  table.setAttribute('aria-label', 'The periodic table');
  const panel = el('div', 'element-panel');
  panel.setAttribute('aria-live', 'polite');
  panel.append(el('p', 'element-start', missed.length ? 'Tap a red square to see what you missed.' : 'Tap an element to read about it.'));

  const inOrder = [...entries].sort((a, b) => a.z - b.z);
  table.append(...inOrder.map(e => {
    const cell = Object.assign(el('button', `element ${isFound(e) ? 'is-named' : 'is-missed'}`, e.symbol), { type: 'button' });
    cell.setAttribute('aria-label', `${e.z}, ${e.name}, ${isFound(e) ? 'named' : 'missed'}`);
    place(cell, e);
    cell.onclick = () => {
      table.querySelector('[aria-current]')?.removeAttribute('aria-current');
      cell.setAttribute('aria-current', 'true');
      const [tile, text] = about(e, isFound(e) ? 'is-named' : 'is-missed');
      const link = Object.assign(el('a', 'element-link', 'Wikipedia'), { href: wikiUrl(WIKI[e.id]), target: '_blank', rel: 'noopener' });
      link.setAttribute('aria-label', `${e.name} on Wikipedia`);
      panel.replaceChildren(tile, text, link);
    };
    return cell;
  }));

  const key = el('ul', 'elements-key');
  key.append(...[['is-missed', 'Missed', missed.length], ['is-named', 'Named', entries.length - missed.length]].map(([className, label, n]) => {
    const li = el('li', className);
    li.append(el('i'), el('span', '', label), el('b', '', String(n)));
    return li;
  }));
  table.append(key);
  box.replaceChildren(table, panel);
}

startTimeline({
  wiki: e => WIKI[e.id],
  mode: 'list',
  layout: 'board',
  drawBoard,
  drawResults,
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
