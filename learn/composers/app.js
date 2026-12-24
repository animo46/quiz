// Learn the composers: everyone in a row by when they were born, and what to know about them.
import { PAGES } from '../../quizzes/composers/data.js';
import { WIKI } from '../../quizzes/composers/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { inRow } from '../../js/shared/learn-pictures.js';
import { COMPOSERS } from './data.js';

const items = itemsFrom(PAGES, COMPOSERS);
startTopic({
  quiz: 'composers', label: 'Every composer, by when they were born', items,
  draw: inRow({ top: c => c.sub.match(/\d{4}/)[0], name: c => c.forms[1]?.length < 14 ? c.forms[1] : c.name.split(' ').at(-1) }),
  under: c => c.sub, side: c => c.sub.replace(/^[^\d]*?(?=(about |born )?\d)/, '').replace(' to ', '–'),
  facts: c => [['Born', c.born], ['Listen to', c.works]],
  wiki: c => WIKI[c.id],
});
