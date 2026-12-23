// Learn the Greek Gods: each god in the family tree, with their parents and children, and what to know about them.
import { PAGES } from '../../quizzes/greek-gods/data.js';
import { WIKI } from '../../quizzes/greek-gods/wiki.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, button, part, facts, texts, jumps, wikiLink } from '../../js/shared/learn.js';
import { GODS, ROWS } from './data.js';

const TITLE = 'Greek Gods';
const entries = new Map(PAGES.flatMap(p => p.entries.map(e => [e.id, e])));
const items = ROWS.flatMap(row => row.ids.map(id => ({ ...entries.get(id), ...GODS[id] })));
const byId = new Map(items.map(g => [g.id, g]));
const childrenOf = g => items.filter(other => other.from.includes(g.id));

/* ---------- The family tree ---------- */

const picture = buildLearnPage({
  title: TITLE, back: '../../quizzes/greek-gods/', backLabel: 'Greek Gods quiz', pictureLabel: 'The family tree',
});
const SVG = 'http://www.w3.org/2000/svg';
const lines = document.createElementNS(SVG, 'svg');
lines.setAttribute('class', 'kin-lines');
lines.setAttribute('aria-hidden', 'true');
const chips = new Map(items.map(g => [g, button('god', () => learn.go(g.id), g.name)]));
const tree = el('div', 'tree', lines, ROWS.map(row => el('div', 'tree-row', row.ids.map(id => chips.get(byId.get(id))))));
picture.append(tree);
let god = null;

function drawTree() {
  if (!god) return;
  const parents = god.from.map(id => byId.get(id));
  const children = childrenOf(god);
  for (const [g, chip] of chips) {
    chip.classList.toggle('kin', parents.includes(g) || children.includes(g));
    if (g === god) chip.setAttribute('aria-current', 'true'); else chip.removeAttribute('aria-current');
  }
  // Down from each parent, along the gap between two rows, and down to the child. The boxes are drawn over the lines.
  const box = tree.getBoundingClientRect();
  const spot = g => {
    const r = chips.get(g).getBoundingClientRect();
    return { x: r.left - box.left + r.width / 2, top: r.top - box.top, bottom: r.bottom - box.top };
  };
  const join = (from, to) => {
    const a = spot(from), b = spot(to);
    const path = document.createElementNS(SVG, 'path');
    // Two in the same row, or a child in a row above its parent: straight across, behind the boxes
    path.setAttribute('d', b.top > a.bottom ? `M${a.x} ${a.bottom}V${b.top - 4}H${b.x}V${b.top}` : `M${a.x} ${a.top}V${a.top - 4}H${b.x}V${b.top}`);
    return path;
  };
  lines.replaceChildren(...parents.map(p => join(p, god)), ...children.map(c => join(god, c)));
}
new ResizeObserver(drawTree).observe(tree);
document.fonts.ready.then(drawTree);

/* ---------- The details ---------- */

const groups = [];
for (const row of ROWS) {
  if (groups.at(-1)?.title !== row.title) groups.push({ title: row.title, items: [] });
  groups.at(-1).items.push(...row.ids.map(id => ({ id, name: byId.get(id).name, side: byId.get(id).roman })));
}

const learn = startLearn({
  items, title: TITLE, groups,
  show(g) {
    god = g;
    drawTree();
    const go = id => learn.go(id);
    return [
      el('div', 'title', el('h2', '', g.name), el('p', 'under', g.of)),
      el('p', 'summary', g.text),
      facts([['Look for', g.sub], ['Roman name', g.roman], ['Parents', g.parents]]),
      part('Stories to know', texts(g.stories)),
      part(g.from.length > 1 ? 'Parents' : 'Parent', jumps(g.from.map(id => byId.get(id)), go)),
      part('Children', jumps(childrenOf(g), go)),
      el('p', 'source', wikiLink(WIKI[g.id], g.name)),
    ];
  },
});
