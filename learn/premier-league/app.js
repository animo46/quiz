// Learn the Premier League Clubs: each club on a map, and what to know about it.
import { PAGES } from '../../quizzes/premier-league/data.js';
import { WIKI } from '../../quizzes/premier-league/wiki.js';
import { MAP } from '../../quizzes/map/maps/uk-nations.js';
import { part, jumps } from '../../js/shared/learn.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onMap } from '../../js/shared/learn-pictures.js';
import { CLUBS } from './data.js';

const items = itemsFrom(PAGES, CLUBS);
startTopic({
  quiz: 'premier-league', label: 'Map of the clubs', items, ends: false,
  draw: onMap({ map: MAP, fit: true, close: 7, about: t => `Map of the clubs, with ${t.name} marked` }),
  under: t => t.group.title, side: t => t.home.replace(/, [^,]+$/, '').replace(/^.*?, /, ''),
  facts: t => [['Home', t.home], ['Began', t.began], ['League titles', t.titles]],
  more: (t, go) => [part(`Others in ${t.group.title}`, jumps(items.filter(o => o.group === t.group && o !== t), go))],
  wiki: t => WIKI[t.id],
});
