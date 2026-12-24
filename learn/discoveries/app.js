// Learn the great discoveries: each in a row by year, with the quiz's drawing and its story.
import { DISCOVERIES } from '../../quizzes/discoveries/data.js';
import { drawing } from '../../quizzes/discoveries/drawings.js';
import { el, part } from '../../js/shared/learn.js';
import { startTopic } from '../../js/shared/learn-topic.js';
import { inRow } from '../../js/shared/learn-pictures.js';
import { STORIES } from './data.js';

const year = d => Number(d.when.match(/\d{4}/)[0]);
const items = DISCOVERIES.map(d => {
  const [how, why, when] = d.clues;
  return { ...d, ...STORIES[d.id], name: d.title, how, why, when };
}).sort((a, b) => year(a) - year(b));
const CENTURIES = [[1500, 'The 1500s and 1600s'], [1700, 'The 1700s'], [1800, 'The 1800s'], [1900, '1900 to 1949'], [1950, '1950 to today']].map(([from, title]) => ({ from, title }));
for (const d of items) d.group = CENTURIES.findLast(c => c.from <= year(d));

startTopic({
  quiz: 'discoveries', title: 'Great Discoveries', label: 'Every discovery, in order', items,
  draw: inRow({ top: d => String(year(d)) }),
  under: d => d.when, side: d => String(year(d)),
  facts: d => [['How it was found', d.how], ['Why it mattered', d.why], ['Where', d.where]],
  more(d) {
    const box = el('div', 'discovery');
    box.innerHTML = drawing(d.id);
    return [part('What they saw', box)];
  },
  wiki: d => d.wiki,
});
