// Learn the space missions: all of them in a row, in groups, and what to know about each.
import { PAGES } from '../../quizzes/space-missions/data.js';
import { WIKI } from '../../quizzes/space-missions/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { inRow } from '../../js/shared/learn-pictures.js';
import { MISSIONS } from './data.js';

const items = itemsFrom(PAGES, MISSIONS);
startTopic({
  quiz: 'space-missions', label: 'Every mission, in groups', items,
  draw: inRow({ top: m => m.launched.match(/\d{4}/)[0] }),
  under: m => m.sub, side: m => m.launched.match(/\d{4}/)[0], clue: m => `${m.clue}.`,
  facts: m => [['Launched', m.launched], ['After that', m.ended]],
  wiki: m => WIKI[m.id],
});
