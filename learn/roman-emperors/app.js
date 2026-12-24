// Learn the Roman Emperors: each reign on a line from Augustus to AD 235, and what to know about it.
import { PAGES } from '../../quizzes/roman-emperors/data.js';
import { WIKI } from '../../quizzes/roman-emperors/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onLine } from '../../js/shared/learn-pictures.js';
import { EMPERORS } from './data.js';

const items = itemsFrom(PAGES, EMPERORS);
startTopic({
  quiz: 'roman-emperors', label: 'Where this reign sits', items,
  draw: onLine({ all: `All ${items.length} emperors`, dates: e => e.dates, short: e => e.name.replace(/ (Pius|Aurelius|Julianus)$/, '') }),
  under: e => (/AD|BC/.test(e.dates) ? e.dates : `AD ${e.dates}`), clue: e => `${e.clue}.`,
  facts: e => [['How he took power', e.how], ['How he died', e.end], ['Born', e.born], ['Died', e.died]],
  wiki: e => WIKI[e.id],
});
