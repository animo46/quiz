// "You beat 71% of players" on the results screen, with the hardest answer you got and the easiest you missed.
// The totals come from the play counts (telemetry/ingest/compare.js). Shown only once enough people have finished the
// game; until then, or offline, or when nothing may be sent (telemetry.js), there's simply nothing there.

import { fetchComparison } from './telemetry.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const percent = (n, of) => Math.round((n / of) * 100);

let latest = 0; // the round on screen: a slow answer for an earlier one is dropped

function line(label, name, share) {
  const li = el('li');
  const text = el('span', '', `${label}: `);
  text.append(el('strong', '', name));
  li.append(text, el('b', '', `${share}% get it`));
  return li;
}

/**
 * Adds the comparison under the score. `items` is how each question went, as in the play counts:
 * [[name, outcome], ...]. Call without a game to clear it (practice rounds).
 */
export async function showComparison({ game, found, total, items } = {}) {
  const round = ++latest;
  document.getElementById('compare')?.remove();
  if (!game || !found) return;
  const data = await fetchComparison(game);
  if (round !== latest || !data?.scores) return;

  const scores = data.scores.filter(([, of]) => of === total); // the same questions, if the quiz has changed since
  const players = scores.reduce((n, [, , count]) => n + count, 0);
  if (players < 20) return;
  const beaten = Math.min(99, percent(scores.reduce((n, [score, , count]) => n + (score < found ? count : 0), 0), players));

  const box = el('section', 'compare');
  box.id = 'compare';
  box.append(el('h2', '', beaten >= 10 ? `You beat ${beaten}% of players` : 'You and other players'));
  const bar = el('div', 'compare-bar');
  bar.setAttribute('role', 'img');
  bar.setAttribute('aria-label', `Your score is higher than ${beaten}% of players’ best scores`);
  const fill = el('i');
  fill.style.width = `${beaten}%`;
  bar.append(fill);
  const ends = el('div', 'compare-ends');
  ends.append(el('span', '', 'Lowest score'), el('span', '', 'Highest'));
  box.append(bar, ends);

  // How often each answer is got right. A name that comes up twice (Gladstone) counts as got if any was.
  const share = new Map((data.items || []).map(([name, seen, got]) => [name, percent(got, seen)]));
  const got = new Set(items.filter(([, outcome]) => outcome === 'r').map(([name]) => name));
  const by = names => [...names].filter(name => share.has(name)).sort((a, b) => share.get(a) - share.get(b));
  const hardest = by(got)[0];
  const easiest = by(new Set(items.map(([name]) => name).filter(name => !got.has(name)))).at(-1);
  if (hardest || easiest) {
    const list = el('ul', 'compare-list');
    if (hardest) list.append(line('Hardest one you got', hardest, share.get(hardest)));
    if (easiest) list.append(line('Easiest one you missed', easiest, share.get(easiest)));
    box.append(list);
  }
  document.querySelector('#results .stats').after(box);
}
