// Kings and Queens of England, Very Hard Mode: ten random years a round. Name who was on the throne, then pick what
// they're known for, a point each (js/shared/rounds.js). Started from the switch on the main quiz's page.
import { MONARCHS } from '../data.js';
import { WIKI } from '../wiki.js';
import { createResults } from '../../../js/shared/results.js';
import { startRounds } from '../../../js/shared/rounds.js';
import { entry, pick, named, which, knownFor, yearText } from './years.js';

startRounds({
  title: 'Kings and Queens of England',
  back: '../', backLabel: 'Choose another game',
  home: '../',
  game: 'very-hard', gameName: 'Very Hard Mode', named: true, round: 10,
  entries: MONARCHS.map(m => ({ id: m.id, title: m.name, forms: m.forms })),
  pick,
  entry,
  word: 'year', words: 'years',
  results: createResults('quiz:monarchs:results'),
  wiki: e => WIKI[e.id],
  stages: 1,
  worth: () => 1,
  heading: () => 'Who was on the throne?',
  question(box, e) {
    box.replaceChildren(Object.assign(document.createElement('p'), { className: 'year', textContent: yearText(e.year) }));
  },
  more: () => null,
  skip: true,
  ask: (e, typed) => which(typed),
  judge: (e, typed) => Boolean(named(e.year, typed)),
  second: knownFor,
});
