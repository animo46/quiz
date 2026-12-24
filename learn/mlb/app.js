// Learn the MLB Teams: each team on a map, and what to know about it.
import { PAGES } from '../../quizzes/mlb/data.js';
import { WIKI } from '../../quizzes/mlb/wiki.js';
import { MAP } from '../../quizzes/map/maps/us.js';
import { part, jumps } from '../../js/shared/learn.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onMap } from '../../js/shared/learn-pictures.js';
import { MLB_TEAMS } from './data.js';

const items = itemsFrom(PAGES, MLB_TEAMS);
startTopic({
  quiz: 'mlb', label: 'Map of the teams', items, ends: false,
  draw: onMap({ map: MAP, fit: true, close: 4, about: t => `Map of the teams, with ${t.name} marked` }),
  under: t => t.group.title, side: t => t.home.replace(/, [^,]+$/, '').replace(/^.*?, /, ''),
  facts: t => [['Home', t.home], ['Began', t.began], ['World Series', t.titles]],
  more: (t, go) => [part(`The rest of the ${t.group.title}`, jumps(items.filter(o => o.group === t.group && o !== t), go))],
  wiki: t => WIKI[t.id],
});
