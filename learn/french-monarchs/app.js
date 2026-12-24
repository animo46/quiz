// Learn the Kings of France: each reign on a line from 987 to 1870, and what to know about it.
import { PAGES } from '../../quizzes/french-monarchs/data.js';
import { WIKI } from '../../quizzes/french-monarchs/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onLine } from '../../js/shared/learn-pictures.js';
import { REIGNS } from './data.js';

const items = itemsFrom(PAGES, REIGNS);
startTopic({
  quiz: 'french-monarchs', label: 'Where this reign sits', items,
  draw: onLine({ all: `All ${items.length} reigns`, dates: m => m.reign, short: m => m.name.replace(/ Augustus$/, '') }),
  under: m => m.reign, clue: m => `${m.clue}.`,
  facts: m => [['Family', m.family], ['Born', m.born], ['Married', m.married], ['Died', m.died]],
  wiki: m => WIKI[m.id],
});
