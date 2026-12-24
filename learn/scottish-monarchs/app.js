// Learn the Kings and Queens of Scotland: each reign on a line from 843 to 1625, and what to know about it.
import { PAGES } from '../../quizzes/scottish-monarchs/data.js';
import { WIKI } from '../../quizzes/scottish-monarchs/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onLine } from '../../js/shared/learn-pictures.js';
import { REIGNS } from './data.js';

const items = itemsFrom(PAGES, REIGNS);
startTopic({
  quiz: 'scottish-monarchs', label: 'Where this reign sits', items,
  draw: onLine({ all: `All ${items.length} reigns`, dates: m => m.reign, short: m => m.name.replace(/,.*| \(.*/, '') }),
  under: m => m.reign, clue: m => `${m.clue}.`,
  facts: m => [['Family', m.family], ['Born', m.born], ['Married', m.married], ['Died', m.died]],
  wiki: m => WIKI[m.id],
});
