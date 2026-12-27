// The search button beside the account button, and the panel it opens: a box to type in, with the quizzes that fit
// listed underneath as you type. What it finds, and how, is in search-index.js.

import { ICONS, icon } from './icons.js';
import { fitAboveKeyboard, holdPageStill, reopenOnTap, watchViewport } from './keyboard.js';
import { MAIN, START, loadGames, pieces, search } from './search-index.js';

const ROOT = new URL('../../', import.meta.url);
const MOST = 20; // as many as anyone would scroll through
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

let panel = null;
let entries = MAIN;
let gamesAsked = false;

function row(item, i, typed) {
  const a = Object.assign(el('a', 'search-row'), { href: new URL(item.href, ROOT).href, id: `search-${i}`, tabIndex: -1 });
  a.setAttribute('role', 'option');
  a.setAttribute('aria-selected', 'false');
  a.style.setProperty('--edge', item.colour);
  const text = el('span', 'search-text');
  const title = el('span', 'search-title');
  title.append(...pieces(item.title, typed).map(([part, match]) => (match ? el('mark', '', part) : part)));
  text.append(title);
  if (item.place) text.append(el('span', 'sr-only', ', '), el('span', 'search-place', item.place));
  a.append(text, icon('arrow', 'card-arrow'));
  return a;
}

function build() {
  const dialog = Object.assign(el('dialog', 'search-panel'), { id: 'search-panel' });
  dialog.setAttribute('aria-label', 'Search quizzes');
  const head = el('div', 'search-head');
  const box = el('label', 'search-box');
  const input = Object.assign(el('input'), { type: 'text', placeholder: 'Search quizzes', autocomplete: 'off', spellcheck: false, enterKeyHint: 'go' });
  for (const [name, value] of Object.entries({
    role: 'combobox', 'aria-label': 'Search quizzes', 'aria-expanded': 'true', 'aria-controls': 'search-list', 'aria-autocomplete': 'list',
    autocorrect: 'off', autocapitalize: 'sentences', 'data-lpignore': 'true', 'data-1p-ignore': '', 'data-form-type': 'other',
  })) input.setAttribute(name, value);
  box.append(icon('search'), input);
  const close = Object.assign(el('button', 'icon-btn'), { type: 'button', innerHTML: ICONS.close });
  close.setAttribute('aria-label', 'Close');
  close.onclick = () => dialog.close();
  head.append(box, close);

  const list = Object.assign(el('div', 'search-list'), { id: 'search-list' });
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', 'Quizzes');
  const none = Object.assign(el('p', 'search-none'), { hidden: true });
  const status = el('p', 'sr-only');
  status.setAttribute('role', 'status');
  const results = el('div', 'search-results');
  results.append(list, none);
  dialog.append(head, results, status);

  let chosen = -1;
  const choose = i => {
    list.children[chosen]?.setAttribute('aria-selected', 'false');
    chosen = i;
    const a = list.children[i];
    if (!a) { input.removeAttribute('aria-activedescendant'); return; }
    a.setAttribute('aria-selected', 'true');
    a.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', a.id);
  };
  const show = () => {
    const typed = input.value.trim();
    const found = typed ? search(entries, typed).slice(0, MOST) : START;
    list.replaceChildren(...found.map((item, i) => row(item, i, typed)));
    results.scrollTop = 0;
    none.hidden = found.length > 0;
    none.textContent = found.length ? '' : `Nothing found for “${typed}”. Try a subject, such as rivers or football.`;
    status.textContent = !typed ? '' : found.length ? `${found.length} found` : none.textContent;
    choose(typed && found.length ? 0 : -1); // Enter opens the best match
  };
  input.addEventListener('input', show);
  input.addEventListener('keydown', e => {
    if (e.isComposing) return;
    const n = list.children.length;
    if (e.key === 'Enter') {
      e.preventDefault();
      list.children[chosen]?.click();
    } else if (n && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      choose(e.key === 'ArrowDown' ? (chosen + 1) % n : (Math.max(chosen, 0) - 1 + n) % n);
    }
  });
  reopenOnTap(input);

  let scrolled = 0; // fitting it above the keyboard moves the page behind to its top
  const fit = () => { if (dialog.open) fitAboveKeyboard(dialog); };
  watchViewport(fit);
  holdPageStill(dialog, { scrollers: '.search-results', active: () => dialog.open });
  dialog.addEventListener('close', () => window.scrollTo(0, scrolled));
  document.body.append(dialog);

  return {
    dialog,
    show,
    open() {
      scrolled = window.scrollY;
      input.value = '';
      show();
      dialog.showModal();
      fit();
      input.focus({ preventScroll: true });
    },
  };
}

function openSearch() {
  panel ||= build();
  panel.open();
  if (gamesAsked) return;
  gamesAsked = true;
  loadGames().then(games => {
    entries = [...MAIN, ...games];
    panel.show();
  }, () => { gamesAsked = false; }); // offline: the quizzes themselves can still be found
}

/** Sets up the button (#search). */
export function setUpSearch() {
  const button = document.getElementById('search');
  if (!button) return;
  button.onclick = openSearch;
  window.addEventListener('pageshow', e => { if (e.persisted) panel?.dialog.close(); }); // back from a quiz it found
}
