// Learn the units: all of them on one board, and what to know about each.
import { PAGES } from '../../quizzes/units/data.js';
import { WIKI } from '../../quizzes/units/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onBoard } from '../../js/shared/learn-pictures.js';
import { UNITS } from './data.js';

const items = itemsFrom(PAGES, UNITS);
startTopic({
  quiz: 'units', label: 'Every unit, in groups', items, ends: false,
  draw: onBoard(),
  under: u => u.sub, side: () => '', clue: u => `${u.clue}.`,
  facts: u => [['The same as', u.equals], ['Think of', u.about]],
  wiki: u => WIKI[u.id],
});
