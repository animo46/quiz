// A learning page for a quiz's list (js/shared/learn-page.js, learn.js): the heading, a summary, facts, what's worth
// knowing and a way to remember it, for each item, with a bigger picture from js/shared/learn-pictures.js on top.

import { ALL_QUIZZES } from '../registry.js';
import { buildLearnPage } from './learn-page.js';
import { startLearn, el, part, facts as factList, texts, tales, wikiLink } from './learn.js';

/** A quiz's pages (data.js) with what the learning page says about each entry, as one list: { ...entry, ...page, group }. */
export const itemsFrom = (pages, about) => pages.flatMap(group => group.entries.filter(e => !e.gap).map(e => ({ ...e, ...about[e.id], group })));

/**
 * Runs the page.
 *   quiz     the quiz's id (or leave it out, and give `title` and `back`)
 *   title    the page's title, if it isn't the quiz's
 *   back     where the back button goes, if it isn't the quiz: [address, name]
 *   label    what the bigger picture shows, for a screen reader
 *   items    in order: { id, name, group: { title }, text, know, remember }, image for a small picture in the list, and
 *            stories [[title, text], …] and fits, where it comes in the wider story
 *   ends     false when the list goes round (it has no first and last)
 *   draw     (picture, items, go) => show: draws the bigger picture; `show(item, first)` picks one out
 *   under    item => the line under its name
 *   clue     item => the line under that, if there is one
 *   side     item => the small type beside its name in the list, if it isn't `under`
 *   facts    item => [[label, value], …]
 *   stories  the heading over an item's stories
 *   more     (item, go) => more parts, after those
 *   wiki     item => its Wikipedia article, if it has one
 *   note     small print for the foot of the page: text, or parts with links
 */
export function startTopic({ quiz, title, back, label, items, ends = true, draw, under, clue, side = under, facts, more, stories = 'The stories', wiki, note }) {
  const from = ALL_QUIZZES.find(q => q.id === quiz);
  const name = title || from.title;
  const [address, quizName] = back || [`../../${from.href}`, `${from.title} quiz`];
  const picture = buildLearnPage({ title: name, back: address, backLabel: quizName, pictureLabel: label });
  const go = id => learn.go(id);
  const show = draw(picture, items, go);
  const learn = startLearn({
    items, title: name, ends,
    groups: [...new Set(items.map(i => i.group))].map(group => ({
      title: [group.group, group.title].filter(Boolean).join(': '),
      items: items.filter(i => i.group === group).map(i => ({ id: i.id, name: i.name, side: side?.(i) || '', image: i.image })),
    })),
    show(item, first) {
      show(item, first);
      const line = under?.(item), known = clue?.(item), pairs = facts?.(item).filter(([, value]) => value) || [];
      return [
        el('div', 'title', el('h2', '', item.name), line && el('p', 'under', line), known && el('p', '', known)),
        el('p', 'summary', item.text),
        pairs.length > 0 && factList(pairs),
        part(stories, tales(item.stories)),
        part('Where it fits in', item.fits && el('p', '', item.fits)),
        ...(more?.(item, go) || []),
        part('Worth knowing', texts(item.know)),
        part('How to remember it', item.remember && el('p', '', item.remember)),
        wiki(item) && el('p', 'source', wikiLink(wiki(item), item.name)),
        note && el('p', 'fine', note),
      ];
    },
  });
  return learn;
}
