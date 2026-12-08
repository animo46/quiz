// Results screens keep their buttons stuck to the bottom of the screen, and the list of answers carries on
// underneath them. On a phone the first screenful can look like the whole page, so a "More below" tab sits
// just above the buttons while there's more of the list to scroll to. Tapping it scrolls down.
import { icon } from './icons.js';

export function hintMoreBelow(screen) {
  const bar = screen?.querySelector('.startbar');
  if (!bar) return;
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'more-below';
  tab.hidden = true;
  tab.append('More below', icon('down'));
  bar.prepend(tab);

  // More to see while the end of what's above the buttons is still hidden behind them.
  const update = () => {
    const content = bar.previousElementSibling;
    if (screen.hidden || !content) { tab.hidden = true; return; }
    tab.hidden = content.getBoundingClientRect().bottom <= bar.getBoundingClientRect().top + 8;
  };
  tab.addEventListener('click', () => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollBy({ top: Math.round(window.innerHeight * 0.6), behavior: smooth ? 'smooth' : 'auto' });
  });
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  new ResizeObserver(update).observe(screen); // the list being filled in, the screen being shown
  new MutationObserver(update).observe(screen, { attributes: true, attributeFilter: ['hidden'] });
}
