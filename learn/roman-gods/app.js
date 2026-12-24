// Learn the Roman Gods: everyone on one board, with those linked to each other, and what to know about each.
import { PAGES } from '../../quizzes/roman-gods/data.js';
import { WIKI } from '../../quizzes/roman-gods/wiki.js';
import { part, jumps } from '../../js/shared/learn.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onBoard } from '../../js/shared/learn-pictures.js';
import { GODS } from './data.js';

const items = itemsFrom(PAGES, GODS);
startTopic({
  quiz: 'roman-gods', label: 'Everyone at once, in groups', items, ends: false,
  draw: onBoard({ kin: g => g.kin }),
  under: g => g.clue, side: () => '',
  facts: g => [['Family', g.family], ['Shown with', g.signs], ['Greek name', g.sub.replace(/^Greek: |^No Greek equivalent$/, '')]],
  more: (g, go) => [part('Linked with', jumps(items.filter(o => g.kin?.includes(o.id)), go))],
  wiki: g => WIKI[g.id],
});
