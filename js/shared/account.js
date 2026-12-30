// The account button at the top right of the home page, the category pages and every quiz's start screen (#account), and
// the menu it brings up from the bottom of the screen: Achievements, Your Scores and Settings, then About, Contact Us and Privacy. There's no signing in:
// it's all kept in this browser.

import { ICONS } from './icons.js';
import { checkAchievements } from './achievements.js';
import { setUpSearch } from './search.js';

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
  const links = el('p', 'muted account-links');
  links.append(...[['about.html', 'About'], ['feedback.html', 'Contact Us'], ['privacy.html', 'Privacy']]
    .map(([href, text]) => Object.assign(el('a', '', text), { href: new URL(href, ROOT).href })));
  dialog.append(head, nav, note, links);
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // a tap outside it
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}

/** Sets up the bar's two buttons: search (js/shared/search.js), and the account button, with a red square on it while
    there's an achievement the player hasn't seen. */
export function setUpAccount() {
  setUpSearch();
  const button = document.getElementById('account');
  if (!button) return;
  const mark = () => {
    const n = checkAchievements().filter(a => a.earned && !a.earned.seen).length;
    button.classList.toggle('has-new', n > 0);
    button.setAttribute('aria-label', n ? `Your account, ${n} new ${n === 1 ? 'achievement' : 'achievements'}` : 'Your account');
  };
  mark();
  button.onclick = openMenu;
  // Back on a quiz's start screen after a game, which may have earned one
  new MutationObserver(() => { if (document.body.dataset.screen === 'setup') mark(); })
    .observe(document.body, { attributeFilter: ['data-screen'] });
  window.addEventListener('pageshow', e => {
    if (!e.persisted) return;
    document.getElementById('account-menu')?.close(); // back from one of its pages
    mark();
  });
}

/** Puts the wordmark (a link home) and the search and account buttons at the top of a quiz's start screen, under its colour strip
    (so call it after applyTheme). The same bar moves to the results screen when that's showing, so it's there too; the game
    itself doesn't have it. With { setup: false }, for a mode of another quiz that has no start screen, it's only on the results. */
export function addTopBar({ setup: onSetup = true } = {}) {
  const setup = onSetup ? document.getElementById('setup') : null;
  const first = setup || document.getElementById('results');
  if (!first || document.getElementById('account')) return;
  const bar = el('div', 'home-top');
  bar.innerHTML = `
  <a class="home-link" href="${ROOT.href}">
    <svg class="wordmark" viewBox="10 -760 2563 772" role="img" aria-label="Triv-ia">
      <path fill="currentColor" d="M268 12Q175 12 130 -32Q85 -76 85 -158V-350H10V-500H85V-656H265V-500H368V-350H265V-207Q265 -179 273 -167Q281 -155 300 -155Q308 -155 320 -160Q332 -165 339 -170L400 -40Q377 -20 340 -4Q303 12 268 12ZM435 0V-500H615V-406Q647 -453 694.5 -477.5Q742 -502 792 -502V-326Q745 -326 704.5 -317.5Q664 -309 639.5 -292Q615 -275 615 -251V0ZM827 0V-500H1007V0ZM1233 0 1032 -500H1218L1322 -205L1426 -500H1612L1411 0ZM1867 0V-500H2047V0ZM2271 12Q2184 12 2135.5 -27.5Q2087 -67 2087 -141Q2087 -219 2135.5 -256.5Q2184 -294 2271 -294H2397Q2394 -327 2379 -347.5Q2364 -368 2323 -368Q2298 -368 2282 -356Q2266 -344 2255 -328L2098 -378Q2119 -419 2150.5 -449Q2182 -479 2224.5 -495.5Q2267 -512 2319 -512Q2399 -512 2456 -483Q2513 -454 2543 -402Q2573 -350 2573 -281V0H2404L2402 -44Q2380 -16 2346.5 -2Q2313 12 2271 12ZM2318 -114Q2343 -114 2361 -123Q2379 -132 2389 -149Q2399 -166 2399 -188V-191H2342Q2307 -191 2288 -179Q2269 -167 2269 -145Q2269 -130 2282 -122Q2295 -114 2318 -114Z"/>
      <rect x="1602" y="-373" width="190" height="150" fill="currentColor"/>
      <rect x="817" y="-760" width="200" height="200" fill="#0abbee"/><rect x="1857" y="-760" width="200" height="200" fill="#ff614a"/>
    </svg>
  </a>
  <div class="top-btns">
  <button class="account-btn" type="button" id="search" aria-label="Search quizzes" aria-haspopup="dialog"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="6"/><path d="M14.7 14.7 20.5 20.5"/></svg></button>
  <button class="account-btn" type="button" id="account" aria-label="Your account" aria-haspopup="dialog"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false"><circle cx="12" cy="7.5" r="4.25"/><path d="M3.5 21c0-4.4 3.2-6.8 8.5-6.8s8.5 2.4 8.5 6.8"/></svg></button>
  </div>`;
  const place = screen => {
    if (!screen || bar.parentElement === screen) return;
    const strip = screen.querySelector(':scope > .page-strip');
    if (strip) strip.after(bar); else screen.prepend(bar);
  };
  place(first);
  // One bar, moved rather than copied, so the buttons keep their ids and what they do
  new MutationObserver(() => place(document.body.dataset.screen === 'results' ? document.getElementById('results') : first))
    .observe(document.body, { attributeFilter: ['data-screen'] });
  setUpAccount();
}
