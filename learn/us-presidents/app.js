// Learn the US Presidents: each term of office on a line from 1789 to today, and what to know about it.
import { PAGES } from '../../quizzes/us-presidents/data.js';
import { WIKI } from '../../quizzes/us-presidents/wiki.js';
import { part, jumps } from '../../js/shared/learn.js';
import { startTopic, itemsFrom } from '../../js/shared/learn-topic.js';
import { onLine } from '../../js/shared/learn-pictures.js';
import { PRESIDENTS } from './data.js';

const items = itemsFrom(PAGES, PRESIDENTS);
startTopic({
  quiz: 'us-presidents', label: 'Where this term sits', items,
  draw: onLine({ all: `All ${items.length} terms`, dates: t => t.dates, short: t => t.name.replace(/^.* (?!Buren)(?=\S+$)/, '').replace(/^Martin Van/, 'Van'), today: true }),
  under: t => `${t.dates} · ${t.party}`, side: t => t.dates, clue: t => `${t.clue}.`,
  facts: t => [['Party', t.party], ['Before', t.before], [/, | then /.test(t.vice) ? 'Vice presidents' : 'Vice president', t.vice], ['Born', t.born], ['Died', t.died]],
  more(t, go) {
    const others = items.filter(o => o.person === t.person && o !== t).map(o => ({ id: o.id, name: o.dates }));
    return [part('Other term', jumps(others, go))];
  },
  wiki: t => WIKI[t.person],
});
