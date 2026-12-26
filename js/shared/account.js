// The account button at the top right of the home page, the category pages, Flags and World Geography (#account), and the menu it brings up from the bottom of the
// screen: Achievements, Your Scores and Settings. There's no signing in: it's all kept in this browser.

import { ICONS } from './icons.js';
import { checkAchievements } from './achievements.js';

const ROOT = new URL('../../', import.meta.url);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

function row(name, href, title, tag) {
  const a = Object.assign(el('a', 'account-row'), { href: new URL(href, ROOT).href, innerHTML: ICONS[name] });
  a.append(el('span', '', title));
  if (tag) a.append(el('b', '', tag));
  return a;
}

function openMenu() {
  const list = checkAchievements();
  const dialog = Object.assign(el('dialog', 'sheet account-menu'), { id: 'account-menu' });
  dialog.setAttribute('aria-labelledby', 'account-title');
  const head = el('div', 'account-head');
  const close = Object.assign(el('button', 'icon-btn'), { type: 'button', innerHTML: ICONS.close });
  close.setAttribute('aria-label', 'Close');
  close.onclick = () => dialog.close();
  head.append(Object.assign(el('h2', '', 'You'), { id: 'account-title' }), close);
  const nav = el('nav');
  nav.setAttribute('aria-labelledby', 'account-title');
  nav.append(
    row('trophy', 'achievements.html', 'Achievements', `${list.filter(a => a.earned).length} of ${list.length}`),
    row('bars', 'your-scores.html', 'Your Scores'),
    row('sliders', 'settings.html', 'Settings'),
  );
  const note = el('p', 'muted', 'Saved in this browser. ');
  note.append(Object.assign(el('a', '', 'Move to another phone'), { href: new URL('move-scores.html', ROOT).href }));
  dialog.append(head, nav, note);
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // a tap outside it
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}

/** Sets up the button, with a red square on it while there's an achievement the player hasn't seen. */
export function setUpAccount() {
  const button = document.getElementById('account');
  if (!button) return;
  const mark = () => {
    const n = checkAchievements().filter(a => a.earned && !a.earned.seen).length;
    button.classList.toggle('has-new', n > 0);
    button.setAttribute('aria-label', n ? `Your account, ${n} new ${n === 1 ? 'achievement' : 'achievements'}` : 'Your account');
  };
  mark();
  button.onclick = openMenu;
  window.addEventListener('pageshow', e => {
    if (!e.persisted) return;
    document.getElementById('account-menu')?.close(); // back from one of its pages
    mark();
  });
}
