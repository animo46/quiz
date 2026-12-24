// Learn the World Cup winners: each tournament in a row by year, and what to know about it.
import { PAGES } from '../../quizzes/world-cup/data.js';
import { WIKI } from '../../quizzes/world-cup/wiki.js';
import { part, jumps } from '../../js/shared/learn.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { inRow } from '../../js/shared/learn-pictures.js';
import { CUPS } from './data.js';

// Named with the year, as most of them have won more than once
const items = itemsFrom(PAGES, CUPS).map(c => ({ ...c, winner: c.name, name: `${c.name}, ${c.dates}` }));
startTopic({
  quiz: 'world-cup', label: 'Every World Cup, in order', items,
  draw: inRow({ top: c => c.dates, name: c => c.winner }),
  under: c => `Held in ${c.host.replace(/^USA/, 'the USA')}`, side: () => '',
  facts: c => [['The final', c.final], ['Where', c.place], ['When', c.day], ['Most goals', c.scorer]],
  more: (c, go) => [part('Their other wins', jumps(items.filter(o => o.winner === c.winner && o !== c).map(o => ({ id: o.id, name: o.dates })), go))],
  wiki: c => WIKI[c.id],
});
