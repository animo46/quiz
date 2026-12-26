// Learn the Prime Ministers: each term of office on a line from 1721 to today, and what to know about it.
import { PAGES } from '../../quizzes/pms/data.js';
import { WIKI } from '../../quizzes/pms/wiki.js';
import { buildLearnPage } from '../../js/shared/learn-page.js';
import { startLearn, el, button, part, facts, texts, tales, jumps, wikiLink } from '../../js/shared/learn.js';
import { startLine } from '../../js/shared/learn-line.js';
import { PEOPLE, TERMS } from './data.js';
import { MONARCHS, PRESIDENTS } from './rulers.js';

const TITLE = 'Prime Ministers of Great Britain';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** A day such as "3 April 1721" as a number of years. */
const time = day => { const [d, month, year] = day.split(' '); return Number(year) + (MONTHS.indexOf(month) + (d - 1) / 31) / 12; };
const today = new Date();
const NOW = today.getFullYear() + today.getMonth() / 12;

const eras = PAGES.map(p => ({ ...p, from: time(TERMS[p.entries[0].id].from) }));
eras.forEach((era, i) => { era.to = eras[i + 1]?.from ?? NOW; });
const items = eras.flatMap(era => era.entries.map(e => {
  const term = TERMS[e.id];
  return { ...e, age: era, term, from: time(term.from), to: term.to ? time(term.to) : NOW };
}));

const picture = buildLearnPage({
  title: 'Prime Ministers', back: '../../quizzes/pms/', backLabel: 'Prime Ministers quiz', pictureLabel: 'Where this term sits',
});

// The surname or title, for a narrow box
const short = name => name.match(/Pitt|Lloyd George|[^ ]+$/)[0];

const drawLine = startLine(picture, {
  ages: eras, all: `All ${items.length} terms`,
  go: era => learn.go(items.find(t => t.age === era).id),
  cells: (era, now) => items.filter(t => t.age === era).map(t => {
    const cell = button('reign', () => learn.go(t.id), el('span', '', short(t.name)));
    cell.setAttribute('aria-label', `${t.name}, ${t.dates}`);
    if (t === now) cell.setAttribute('aria-current', 'true');
    return { cell, years: t.to - t.from };
  }),
});

/** Whoever in the list was there at some point in a term: "George V, Edward VIII, then George VI". */
function during(list, { from, to }) {
  const names = list.filter(([day], i) => time(day) < to && (i + 1 === list.length || time(list[i + 1][0]) > from)).map(([, name]) => name);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')}, then ${names.at(-1)}` : names[0];
}

const learn = startLearn({
  items, title: TITLE, ends: true,
  groups: eras.map(era => ({ title: `${era.title}, ${era.years}`, items: items.filter(t => t.age === era).map(t => ({ id: t.id, name: t.name, side: t.dates })) })),
  show(t) {
    drawLine(t);
    const { term } = t;
    const person = PEOPLE[t.person];
    const others = items.filter(o => o.person === t.person && o !== t).map(o => ({ id: o.id, name: o.dates }));
    return [
      el('div', 'title', el('h2', '', t.name), el('p', 'under', `${t.dates} · ${t.party}`), el('p', '', t.clue)),
      el('p', 'summary', term.text),
      facts([['In office', term.to ? `${term.from} to ${term.to}` : `Since ${term.from}`], ['Party', t.party], ['Before', term.before]]),
      part('The stories', tales(term.stories)),
      part('Where it fits in', el('p', '', term.fits)),
      part('Key dates', facts(term.events)),
      part('At the same time', facts([['Monarch', during(MONARCHS, t)], ['US president', during(PRESIDENTS, t)]])),
      part('Life', facts([['Born', person.born], ['Died', person.died]])),
      part('Worth knowing', texts(person.know)),
      part(others.length > 1 ? 'Other terms' : 'Other term', jumps(others, id => learn.go(id))),
      el('p', 'source', wikiLink(WIKI[t.person], t.name)),
    ];
  },
});
