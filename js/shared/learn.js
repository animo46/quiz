// The learning pages (learn/): one item at a time, with where it sits in the bigger picture fixed on top, its details
// scrolling underneath, and previous and next along the bottom. This has what they share: moving between items (the
// buttons, the list, swiping, the arrow keys and links), the item's id in the address (#severn), and small builders.
// The markup is in each page's index.html and the look in css/learn.css.

import { describePage } from './describe.js';
import { icon } from './icons.js';
import { registerServiceWorker } from './pwa.js';
import { trackVisit } from './telemetry.js';
import { wikiUrl } from './wiki.js';

const $ = id => document.getElementById(id);

/** An element with a class and children (text or elements; anything empty is left out). */
export function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children.flat().filter(c => c || c === 0));
  return node;
}

export function button(className, onClick, ...children) {
  const btn = el('button', className, ...children);
  btn.type = 'button';
  btn.onclick = onClick;
  return btn;
}

/** A part of the details with a small heading over it, or nothing when it's empty. */
export function part(title, ...children) {
  const body = children.flat().filter(Boolean);
  return body.length ? el('section', 'part', el('h3', '', title), ...body) : null;
}

/** Facts in two columns, from [label, value] pairs. Pairs without a value are left out. */
export const facts = pairs => el('dl', 'facts', pairs.filter(([, value]) => value)
  .map(([label, value]) => el('div', '', el('dt', '', label), el('dd', '', value))));

/** A paragraph for each piece of text. */
export const texts = list => (list || []).map(text => el('p', '', text));

/** Stories, from [title, text] pairs: a paragraph for each, under its title. */
export const tales = list => (list || []).map(([title, text]) => el('div', 'tale', el('h4', '', title), el('p', '', text)));

/** Buttons to other pages, for items { id, name }, or nothing when there are none. */
export const jumps = (items, go) => (items.length
  ? el('div', 'jumps', items.map(item => button('jump', () => go(item.id), item.name))) : null);

export function link(href, text, className = 'text-link') {
  const a = el('a', className, text, icon('external', 'out'));
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

export const wikiLink = (title, name) => {
  const a = link(wikiUrl(title), 'Read more on Wikipedia');
  a.setAttribute('aria-label', `Read more about ${name} on Wikipedia`);
  return a;
};

/**
 * Runs a learning page.
 *   items   in order: { id, name }, where the name is what the buttons call it
 *   title   the page's title, after the item's name in the browser tab
 *   groups  the "See all" list: [{ title, items: [{ id, name, side, image }] }], side in small type on the right, and
 *           image a small picture before the name, if there is one
 *   ends    true when the list has two ends (a line of kings); otherwise it goes round
 *   show    called with the item, and true for the first one, to draw the picture; returns the details' elements
 */
export function startLearn({ items, title, groups, ends = false, show }) {
  const index = new Map(items.map((item, i) => [item.id, i]));
  const details = $('details');
  const dialog = $('all');
  let current = -1;

  if (new URLSearchParams(location.search).has('of')) {
    describePage(`Learn: ${title}`, `${title}, one at a time: where each one fits in, what to know about it and the stories behind it.`);
  }
  const at = i => (ends ? items[i] : items[(i + items.length) % items.length]);
  const fromAddress = () => index.get(decodeURIComponent(location.hash.slice(1)));

  function go(id, first = false) {
    const i = index.get(id);
    if (i === undefined || i === current) return;
    current = i;
    const item = items[i];
    details.replaceChildren(...show(item, first).filter(Boolean));
    details.scrollTop = 0;
    // The page opens with its own title (or its list's, below), unless the address asks for one item
    if (!first || location.hash) document.title = `${item.name} – ${title} – Triv-ia`;
    if (!first) history.replaceState(null, '', `#${id}`); // Back leaves the page, however many were looked at
    $('count').textContent = `${i + 1} of ${items.length}`;
    for (const [btn, step, word] of [[$('prev'), -1, 'Previous'], [$('next'), 1, 'Next']]) {
      const other = at(i + step);
      btn.classList.toggle('none', !other); // keeps its space
      btn.disabled = !other;
      btn.querySelector('span:not([aria-hidden])').textContent = other?.name || '';
      btn.setAttribute('aria-label', other ? `${word}: ${other.name}` : word);
    }
  }
  const step = by => { const other = at(current + by); if (other) go(other.id); };
  // Moving with a button at the bottom or a link in the details: say the new name to a screen reader
  const announce = () => { $('said').textContent = items[current].name; };

  $('prev').onclick = () => { step(-1); announce(); };
  $('next').onclick = () => { step(1); announce(); };
  window.addEventListener('hashchange', () => { const i = fromAddress(); if (i !== undefined) go(items[i].id); });

  document.addEventListener('keydown', e => {
    if (dialog.open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else return;
    announce();
  });

  // A sideways swipe across the details
  let from = null;
  details.addEventListener('touchstart', e => {
    from = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
  }, { passive: true });
  details.addEventListener('touchend', e => {
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from[0];
    const dy = e.changedTouches[0].clientY - from[1];
    const edge = Math.min(from[0], innerWidth - from[0]) < 24; // the phone's own back gesture
    from = null;
    if (!edge && Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  $('see-all').onclick = () => {
    $('all-list').replaceChildren(...groups.map(group => el('section', '', el('h3', '', group.title), group.items.map(item => {
      const image = item.image && Object.assign(el('img'), { src: item.image, alt: '', loading: 'lazy' });
      const row = button('all-row', () => { dialog.close(); go(item.id); }, image, el('span', '', item.name), el('span', 'side', item.side));
      if (item.id === items[current].id) row.setAttribute('aria-current', 'true');
      return row;
    }))));
    dialog.showModal();
    const here = dialog.querySelector('[aria-current]');
    here?.scrollIntoView({ block: 'center' });
    here?.focus({ preventScroll: true });
  };
  $('all-close').onclick = () => dialog.close();

  go(items[fromAddress() ?? 0].id, true);
  registerServiceWorker();
  trackVisit();
  return { go: id => { go(id); announce(); } };
}
