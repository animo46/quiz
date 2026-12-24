// Learn the Greek Myths: everyone on one board, with those linked to each other, and what to know about each.
import { PAGES } from '../../quizzes/greek-myths/data.js';
import { WIKI } from '../../quizzes/greek-myths/wiki.js';
import { part, jumps } from '../../js/shared/learn.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onBoard } from '../../js/shared/learn-pictures.js';
import { MYTHS } from './data.js';

const items = itemsFrom(PAGES, MYTHS);
startTopic({
  quiz: 'greek-myths', label: 'Everyone at once, in groups', items, ends: false,
  draw: onBoard({ kin: g => g.kin }),
  under: g => g.clue, side: () => '',
  facts: g => [['Family', g.family]],
  more: (g, go) => [part('Linked with', jumps(items.filter(o => g.kin?.includes(o.id)), go))],
  wiki: g => WIKI[g.id],
});
