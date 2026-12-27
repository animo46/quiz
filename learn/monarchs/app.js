// Learn the Kings and Queens of England: each reign on a line from 871 to today, and what to know about it.
import { PAGES } from '../../quizzes/monarchs/data.js';
import { WIKI } from '../../quizzes/monarchs/wiki.js';
import { startLearn, el, button, part, facts, texts, tales, link, wikiLink } from '../../js/shared/learn.js';
import { startLine } from '../../js/shared/learn-line.js';
import { LIVES } from './data.js';
import { WIVES } from './wives.js';
import { PORTRAITS } from './portraits.js';

const $ = id => document.getElementById(id);
const THIS_YEAR = new Date().getFullYear();
const firstYear = reign => Number(reign.match(/\d+/)[0]);
const lastYear = reign => Number(reign.match(/\d+(?=\D*$)/)?.[0]) || THIS_YEAR;

// Each house (a page of the quiz) with its reigns, and when each began
const houses = PAGES.map(p => ({ ...p, from: firstYear(p.entries[0].reign) }));
const items = houses.flatMap(house => house.entries.filter(e => !e.gap).map(e => ({ ...e, age: house, from: firstYear(e.reign) })));
items.forEach((m, i) => {
  m.to = Math.max(m.from, items.slice(i + 1).find(n => n.from > m.from || n.age !== m.age)?.from ?? THIS_YEAR);
  if (m.id === 'charles-3') m.to = THIS_YEAR;
});
houses.forEach((h, i) => { h.to = houses[i + 1]?.from ?? THIS_YEAR; });
const byId = new Map(items.map(m => [m.id, m]));

/* ---------- The line of reigns ---------- */

// The name without its byname, for a narrow box
const short = name => name.replace(/ (the|Forkbeard|Harefoot|Ironside|\().*| II Ironside$/, '').replace(/^Lady Jane Grey$/, 'Jane');

function reignButton(m, now) {
  const btn = button('reign', () => learn.go(m.id), el('span', '', short(m.name)));
  btn.setAttribute('aria-label', `${m.name}, ${m.reign}`);
  if (m === now) btn.setAttribute('aria-current', 'true');
  return btn;
}

function cells(house, now) {
  const boxes = [];
  const mates = house.entries.map(e => byId.get(e.id) || e);
  for (let i = 0; i < mates.length; i++) {
    const e = mates[i];
    if (e.gap) {
      const cell = el('div', 'reign no-reign');
      cell.title = `No monarch, ${e.reign}`;
      boxes.push({ cell, years: lastYear(e.reign) - firstYear(e.reign) });
      continue;
    }
    const next = mates[i + 1];
    let cell = reignButton(e, now);
    // A joint reign (William and Mary): one above the other
    if (next && !next.gap && next.from === e.from && Math.min(lastYear(e.reign), lastYear(next.reign)) > e.from) {
      cell = el('div', 'joint', cell, reignButton(next, now));
      i++;
    }
    boxes.push({ cell, years: (next?.gap ? firstYear(next.reign) : e.to) - e.from });
  }
  return boxes;
}

const drawLine = startLine($('picture'), {
  ages: houses, all: `All ${items.length} reigns`, cells,
  go: house => learn.go(items.find(m => m.age === house).id),
});

/* ---------- The details ---------- */

function portrait(id, name) {
  if (!PORTRAITS[id]) return null;
  const img = el('img', 'portrait');
  img.src = `../../images/portraits/${id}.webp`;
  img.alt = `Portrait of ${name}`;
  img.width = 112;
  img.height = 140;
  img.decoding = 'async';
  return img;
}

// Where the pictures came from. The author and licence are named for any that aren't in the public domain.
function credits(people) {
  const shown = people.filter(p => PORTRAITS[p.id]);
  if (!shown.length) return null;
  const list = shown.flatMap((p, i) => {
    const { by, licence, source } = PORTRAITS[p.id];
    const free = /public domain|^cc0|^pd/i.test(licence);
    return [i ? ', ' : '', link(source, `${shown.length > 1 ? p.name : 'Wikimedia Commons'}${free ? '' : ` (${by}, ${licence})`}`, 'plain-link')];
  });
  return el('p', 'fine', shown.length > 1 ? 'Pictures from Wikimedia Commons: ' : 'Picture: ', ...list);
}

function crown(m, life) {
  const i = items.indexOf(m);
  const side = (label, other, how) => {
    const words = [el('span', 'small', label), other && el('strong', '', other.name), how && el('span', other ? 'how' : 'how only', how)];
    if (other) return button('passed', () => learn.go(other.id), ...words);
    return how ? el('div', 'passed', ...words) : null;
  };
  const from = byId.get(life.from) || items[i - 1];
  const to = byId.get(life.to) || items[i + 1];
  return part('How the crown passed', el('div', 'crown', side('From', from, life.before), side('To', to, life.after)));
}

const wife = w => el('li', '', portrait(w.id, w.name), el('div', '',
  el('strong', '', w.name), el('p', 'small', `${w.married} · ${w.fate}`), el('p', '', w.text),
  w.children && el('p', 'mother', w.children), wikiLink(w.wiki, w.name)));

const learn = startLearn({
  items,
  title: 'Kings and Queens of England',
  ends: true,
  groups: houses.map(h => ({ title: h.title, items: items.filter(m => m.age === h).map(m => ({ id: m.id, name: m.name, side: m.reign })) })),
  show(m) {
    drawLine(m);
    const life = LIVES[m.id];
    const wives = m.id === 'henry-8' ? WIVES : [];
    return [
      el('div', 'person',
        el('div', 'title', el('h2', '', m.name),
          el('p', 'under', m === items.at(-1) ? life.len : `${m.reign} · ${life.len}`),
          m.house && el('p', 'under', `House: ${m.house}`),
          el('p', '', m.clue)),
        portrait(m.id, m.name)),
      el('p', 'summary', life.text),
      wives.length > 0 && part('His six wives', el('ol', 'wives', wives.map(wife))),
      part('The stories', tales(life.stories)),
      part('Where it fits in', el('p', '', life.fits)),
      crown(m, life),
      part('Key dates', facts(life.events)),
      part('Worth knowing', texts(life.know)),
      part('Life', facts([['Born', life.born], ['Married', life.married], ['Died', life.died], ['Buried', life.buried]])),
      el('p', 'source', wikiLink(WIKI[m.id], m.name)),
      credits([m, ...wives]),
    ];
  },
});
