// Learn the Best Picture winners: every one in a row by year, and what to know about it.
import { PAGES } from '../../quizzes/best-pictures/data.js';
import { WIKI } from '../../quizzes/best-pictures/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { inRow } from '../../js/shared/learn-pictures.js';
import { FILMS } from './data.js';

const items = itemsFrom(PAGES, FILMS);
const year = f => f.sub.split(',')[0];
startTopic({
  quiz: 'best-pictures', label: 'Every winner, in order', items,
  draw: inRow({ top: year }),
  under: year, clue: f => `Directed by ${f.sub.split(', directed by ')[1]}.`,
  facts: f => [['Stars', f.stars], ['Oscars', f.oscars]],
  wiki: f => WIKI[f.id],
});
