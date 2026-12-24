// The bigger picture for the history learning pages: every reign or term on one line, in ages (a house, an era), with
// the age being looked at opened out underneath so that each name has room.

import { el, button } from './learn.js';

const SVG = 'http://www.w3.org/2000/svg';
const percent = n => `${(n * 100).toFixed(2)}%`;

/**
 * Draws the line in `picture`.
 *   ages   in order: { title, years, about, from, to }, in years
 *   all    the words over the middle of the line ("All 59 reigns")
 *   ends   the words at each end of the line, if they aren't the first year and "Today"
 *   go     called with an age that has been tapped
 *   cells  the boxes for an age opened out: [{ cell, years }], with the item shown marked aria-current
 * Returns show(item), where the item has its `age` and the years it runs `from` and `to`.
 */
export function startLine(picture, { ages, all, go, cells, ends }) {
  const start = ages[0].from, end = ages.at(-1).to;
  picture.classList.add('reigns');
  const [first, last] = ends || [String(Math.floor(start)), 'Today'];
  const scale = el('p', 'scale', el('span', '', first), el('span', '', all), el('span', '', last));
  scale.setAttribute('aria-hidden', 'true');

  const bars = new Map(ages.map(age => {
    const btn = button('house', () => go(age), el('span', 'mark'));
    btn.style.flexGrow = age.to - age.from;
    btn.setAttribute('aria-label', `${age.title}, ${age.years}`);
    return [age, btn];
  }));

  const fan = document.createElementNS(SVG, 'svg');
  for (const [k, v] of Object.entries({ class: 'fan', viewBox: '0 0 1000 16', preserveAspectRatio: 'none', 'aria-hidden': 'true' })) fan.setAttribute(k, v);
  const shape = document.createElementNS(SVG, 'path');
  shape.setAttribute('vector-effect', 'non-scaling-stroke');
  fan.append(shape);

  const open = el('div', 'house-reigns');
  const title = el('strong'), about = el('span');
  picture.replaceChildren(scale, el('div', 'houses', ...bars.values()), fan, open, el('p', 'house-text', title, ' ', about));

  // A name shows only where its box has room for it
  function fitNames() {
    for (const btn of open.querySelectorAll('button')) {
      const name = btn.firstChild;
      name.hidden = false;
      name.hidden = name.scrollWidth > btn.clientWidth - 6;
    }
  }
  new ResizeObserver(fitNames).observe(open);
  document.fonts.ready.then(fitNames);

  return item => {
    const { age } = item;
    for (const [other, btn] of bars) btn.toggleAttribute('data-on', other === age);
    const mark = bars.get(age).firstChild;
    const length = age.to - age.from;
    mark.style.left = percent(Math.min(0.97, (item.from - age.from) / length));
    mark.style.width = percent(Math.min(1, (item.to - item.from) / length));
    const at = year => (year - start) / (end - start) * 1000;
    shape.setAttribute('d', `M${at(age.from)} 0L${at(age.to)} 0L998 16L2 16z`);
    open.replaceChildren(...cells(age, item).map(({ cell, years }) => {
      cell.style.flexGrow = Math.max(0.5, years);
      return cell;
    }));
    fitNames();
    title.textContent = `${age.title}, ${age.years}.`;
    about.textContent = age.about || '';
  };
}
