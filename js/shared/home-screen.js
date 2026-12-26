// "Keep Triv-ia on your Home Screen": a sheet offered once on a phone or tablet, after the second finished game, and
// from a row in Settings at any time. Not in the Home Screen app itself, or where a page can't be added.
//
// iPhone and iPad: a page can't add itself, so the sheet says how. The Home Screen app doesn't share Safari's saved
// scores (WebKit keeps the two apart), so it also offers a code to bring them over (move.js). Android: the browser can
// be asked to add it, and the scores are shared.

import { ICONS } from './icons.js';
import { allResults } from './scores.js';
import { getCode, spaced } from './move.js';

const KEY = 'quiz:home-screen'; // 'shown' once it has been offered
const AFTER_GAMES = 2;
const WAIT_MS = 1500; // the score is seen first

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

export const isHomeScreenApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

const ua = navigator.userAgent;
// iPads say they're Macs, but Macs have no touch screen
const APPLE = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const IN_APP = /FBAN|FBAV|Instagram|Twitter|Snapchat|Pinterest|LinkedInApp|GSA\//.test(ua) // a browser inside another app
  || (APPLE && !/Safari\//.test(ua));
const IPHONE_SAFARI = Number(/iPhone/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua) && ua.match(/Version\/(\d+)/)?.[1]) || 0;

// Android browsers offer the install when they're ready: keep it for our own button
let install = null;
const ready = new Set();
window.addEventListener('beforeinstallprompt', e => {
  if (!matchMedia('(pointer: coarse)').matches) return; // computers keep their own way of installing
  e.preventDefault();
  install = e;
  ready.forEach(run => run());
});

/** True where this page can be added to the Home Screen. */
export const canAdd = () => !isHomeScreenApp() && !IN_APP && (APPLE || Boolean(install));

/** Runs `run` if an Android browser says later on that the page can be added. */
export const whenCanAdd = run => { ready.add(run); };

const gamesFinished = () => Object.values(allResults()).flatMap(games => Object.values(games)).reduce((n, r) => n + (r.plays || 0), 0);

function step(mark, ...text) {
  const li = el('li');
  const box = el('span', 'step-mark');
  box.setAttribute('aria-hidden', 'true');
  if (mark.startsWith('<')) box.innerHTML = mark; else box.textContent = mark;
  const words = el('span');
  words.append(...text);
  li.append(box, words);
  return li;
}
const LINES = ICONS.dash.replace(/<path[^>]*>/, '<path d="M4 6h16M4 12h16M4 18h16"/>');
const strong = text => el('strong', '', text);

function appleSteps(sheet) {
  const list = el('ol', 'steps');
  // From iOS 26 Safari keeps Share in a menu, unless the player has chosen one of its larger address bars: three dots
  // beside the bar in iOS 26, three lines in it from iOS 27
  if (IPHONE_SAFARI >= 27) list.append(step(LINES, 'If you can’t see Share, tap the three lines in the address bar'));
  else if (IPHONE_SAFARI === 26) list.append(step('•••', 'If you can’t see Share, tap the three dots by the address bar'));
  list.append(step(ICONS.share, 'Tap ', strong('Share')),
    step('+', 'Tap ', strong('Add to Home Screen'), ...(IPHONE_SAFARI >= 26 ? [' (it may be under View More)'] : [])));
  sheet.append(list);
  if (!gamesFinished()) return;

  // Their scores stay behind in Safari, unless they take a code with them
  const text = el('p', '', 'Your scores so far stay in this browser. To take them with you, get a code first.');
  const code = el('p', 'code');
  code.hidden = true;
  const btn = Object.assign(el('button', 'btn btn-block', 'Get a code'), { type: 'button' });
  btn.onclick = async () => {
    btn.disabled = true;
    const got = await getCode();
    btn.disabled = false;
    if (!got) { text.textContent = 'That didn’t work. Check you’re online and try again.'; return; }
    text.textContent = 'Within 24 hours, open Triv-ia from your Home Screen, tap the person at the top, then Move to another phone, and type:';
    code.textContent = spaced(got);
    code.setAttribute('aria-label', [...got].join(' '));
    code.hidden = false;
    btn.hidden = true;
  };
  const part = el('div', 'sheet-part');
  part.append(text, code, btn);
  sheet.append(part);
}

/** Opens the sheet. */
export function showHomeScreenSheet() {
  const dialog = Object.assign(el('dialog', 'sheet'), { id: 'home-screen' });
  dialog.setAttribute('aria-labelledby', 'home-screen-title');
  const head = el('div', 'sheet-head');
  const img = Object.assign(new Image(), { src: new URL('../../images/icons/apple-touch-icon.png', import.meta.url).href, alt: '' });
  head.append(img, Object.assign(el('h2', '', 'Keep Triv-ia on your Home Screen'), { id: 'home-screen-title' }));
  dialog.append(head);

  const close = Object.assign(el('button', 'btn btn-block', 'Got it'), { type: 'button', autofocus: true });
  close.onclick = () => dialog.close();
  if (install) {
    dialog.append(el('p', '', 'It opens full screen, straight to the quizzes, with your scores.'));
    const add = Object.assign(el('button', 'btn btn-primary btn-block', 'Add to Home Screen'), { type: 'button' });
    add.onclick = () => { const asking = install; install = null; dialog.close(); asking.prompt(); }; // it can only be asked once
    close.textContent = 'Not now';
    dialog.append(add, close);
  } else {
    dialog.append(el('p', '', 'It opens full screen and keeps your scores. Safari can clear them if you don’t visit for a week.'));
    appleSteps(dialog);
    close.classList.add('btn-primary');
    dialog.append(close);
  }
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // a tap outside it
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}

/** Called when a round has been saved: offers it, once ever, after the second finished game. */
export function offerHomeScreen() {
  setTimeout(() => {
    try { if (localStorage.getItem(KEY) || !canAdd() || gamesFinished() < AFTER_GAMES) return; } catch { return; }
    // Still looking at the results, with nothing else open
    if (document.getElementById('results')?.hidden !== false || document.querySelector('dialog[open]')) return;
    localStorage.setItem(KEY, 'shown');
    showHomeScreenSheet();
  }, WAIT_MS);
}
