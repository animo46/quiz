// Learn the classic novels: every one in a row by year, and what to know about it.
import { PAGES } from '../../quizzes/novels/data.js';
import { WIKI } from '../../quizzes/novels/wiki.js';
import { part, jumps } from '../../js/shared/learn.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { inRow } from '../../js/shared/learn-pictures.js';
import { NOVELS } from './data.js';

const items = itemsFrom(PAGES, NOVELS);
const year = n => n.sub.match(/\d{4}/)[0];
const author = n => n.sub.replace(/, \d.*/, '');
startTopic({
  quiz: 'novels', label: 'Every novel, in order', items,
  draw: inRow({ top: year }),
  under: n => n.sub, side: year,
  facts: n => [['Characters', n.who], ['Set in', n.where]],
  more: (n, go) => [part('Also by the same author', jumps(items.filter(o => o !== n && author(o) === author(n)), go))],
  wiki: n => WIKI[n.id],
});
