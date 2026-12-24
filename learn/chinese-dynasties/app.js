// Learn the Chinese Dynasties: each on a line from the Xia to today, and what to know about it.
import { PAGES } from '../../quizzes/chinese-dynasties/data.js';
import { WIKI } from '../../quizzes/chinese-dynasties/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onLine } from '../../js/shared/learn-pictures.js';
import { DYNASTIES } from './data.js';

const items = itemsFrom(PAGES, DYNASTIES);
startTopic({
  quiz: 'chinese-dynasties', label: 'Where this dynasty sits', items,
  draw: onLine({ all: 'About 4,000 years', dates: d => d.dates, short: d => d.name.replace(/ and Ten.*| dynasties/, ''), today: true }),
  under: d => d.dates, clue: d => `${d.clue}.`,
  facts: d => [['Capital', d.capital], ['Begun by', d.founder], ['Ended', d.ended]],
  wiki: d => WIKI[d.id],
});
