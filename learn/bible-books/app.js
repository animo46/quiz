// Learn the Books of the Bible: all 66 on one board, in order, and what to know about each.
import { PAGES } from '../../quizzes/bible-books/data.js';
import { WIKI } from '../../quizzes/bible-books/wiki.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onBoard } from '../../js/shared/learn-pictures.js';
import { BOOKS } from './data.js';

const items = itemsFrom(PAGES, BOOKS);
startTopic({
  quiz: 'bible-books', label: 'All 66 books, in order', items,
  draw: onBoard(),
  under: b => `Book ${items.indexOf(b) + 1} of ${items.length} · ${b.group.title}`, side: b => String(items.indexOf(b) + 1),
  facts: b => [['Written by', b.by], ['Chapters', b.chapters]],
  stories: 'What’s in it',
  wiki: b => WIKI[b.id],
});
