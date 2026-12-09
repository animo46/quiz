// Wiki Guesser: ten Wikipedia pages a round. Each shows the categories the page is in, and the player has
// one guess, submitted with Enter (no auto-submit, as a guess can't be taken back). After each guess the answer is shown with the page's opening and a link to it.
// The pages come from Wikipedia's Vital Articles, built by tools/build-wiki.mjs into data/: index.js lists
// every title, and data/<n>.js holds ten pages each, so a round downloads only the pages it uses.

import { acceptedForms, normalise } from '../../js/shared/text.js';
import { distance } from '../../js/shared/names.js';
import { createResults } from '../../js/shared/results.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { trackVisit, trackStart } from '../../js/shared/telemetry.js';
import { applyTheme } from '../../js/shared/theme.js';
import { hintMoreBelow } from '../../js/shared/more-below.js';

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

const ROUND = 10;
// A phone or tablet: the keyboard stays shut until the answer box is tapped, leaving room to read the categories
const TOUCH = window.matchMedia('(pointer: coarse)').matches;
const GAME_ID = 'round-10';
const results = createResults('quiz:wiki-guesser:results');

/** The address of a page on English Wikipedia. */
export const wikiUrl = title =>
  `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_')).replace(/%2F/g, '/').replace(/%3A/g, ':')}`;

/* ---------- Data ---------- */

let index = null; // { TITLES, PER_FILE }
let titleKeys = null; // every title, normalised, for near-miss checks
const loadIndex = async () => {
  if (!index) {
    index = await import('./data/index.js');
    titleKeys = [...new Set(index.TITLES.map(t => normalise(t.replace(/\s*\([^)]*\)\s*$/, ''))))];
  }
  return index;
};

/** Ten different pages at random, loaded from their files. */
async function drawRound() {
  const { TITLES, PER_FILE } = await loadIndex();
  const picks = new Set();
  while (picks.size < Math.min(ROUND, TITLES.length)) picks.add(Math.floor(Math.random() * TITLES.length));
  const files = new Map();
  for (const i of picks) files.set(Math.floor(i / PER_FILE), null);
  await Promise.all([...files.keys()].map(async f => files.set(f, (await import(`./data/${f}.js`)).default)));
  return [...picks].map(i => files.get(Math.floor(i / PER_FILE))[i % PER_FILE]);
}

/* ---------- Screens and history ---------- */

let current = 'setup';
let pushed = false; // true while we hold an extra history entry for the quiz
let pendingScreen = null;

function show(screen) {
  current = screen;
  document.body.dataset.screen = screen;
  for (const id of ['setup', 'quiz', 'results']) $(id).hidden = id !== screen;
  if (screen === 'setup') renderSetup();
  window.scrollTo(0, 0);
  if (screen === 'quiz') fitToVisibleArea();
}

// The phone's Back button/gesture should step out of the quiz, not leave the app.
function enterQuiz() {
  if (!pushed) { history.pushState({ quiz: true }, ''); pushed = true; }
  show('quiz');
}

function leaveTo(screen) {
  if (pushed) { pushed = false; pendingScreen = screen; history.back(); }
  else show(screen);
}

window.addEventListener('popstate', () => {
  if (pendingScreen) { const s = pendingScreen; pendingScreen = null; show(s); return; }
  if (!pushed) return;
  if (current === 'quiz') { history.pushState({ quiz: true }, ''); openDialog('quit'); return; }
  pushed = false;
  show('setup');
});

/* ---------- Setup ---------- */

const bestText = record => (record?.best ? `Best ${points(record.best.found)}/${record.best.total}` : '');

function renderSetup() {
  const best = bestText(results.getRecord(GAME_ID));
  $('best').textContent = best;
  $('best').hidden = !best;
  $('clear-results').hidden = !results.hasResults();
  $('play').setAttribute('aria-label', `Play ten pages${best ? `. ${best}` : ''}`);
}

loadIndex().then(({ TITLES }) => {
  $('feature-count').textContent = `Drawn at random from ${TITLES.length.toLocaleString('en-GB')} of Wikipedia’s vital articles.`;
}).catch(() => {});

let starting = false;
async function startRound() {
  if (starting) return;
  starting = true;
  $('play').setAttribute('aria-busy', 'true');
  $('load-error').hidden = true;
  try {
    const pages = await drawRound();
    rounds = pages.map(page => ({ page, guess: '', correct: false, skipped: false, close: false }));
    at = 0;
    startedAt = performance.now();
    trackStart(GAME_ID);
    enterQuiz();
    showPage();
  } catch (err) {
    console.warn('Wiki Guesser pages failed to load', err);
    $('load-error').hidden = false;
  } finally {
    starting = false;
    $('play').removeAttribute('aria-busy');
  }
}
$('play').onclick = startRound;

/* ---------- Quiz ---------- */

let rounds = [];   // [{ page: { t, a, c, s }, guess, correct, skipped, close }]; close = "Close enough", half a point
let at = 0;        // the page on screen
let answered = false;
let accepted = new Set();
let startedAt = 0;

const score = () => rounds.reduce((n, r) => n + (r.correct ? 1 : r.close ? 0.5 : 0), 0);

/** 7 → "7", 7.5 → "7½", 0.5 → "½" */
export const points = n => {
  const whole = Math.floor(n);
  const half = n - whole >= 0.5;
  return half ? `${whole || ''}½` : String(whole);
};
const pointsLabel = n => (Number.isInteger(n) ? String(n) : `${Math.floor(n)} and a half`);

function updateBar() {
  $('progress').textContent = `${at + 1} of ${rounds.length}`;
  $('progress').setAttribute('aria-label', `Page ${at + 1} of ${rounds.length}`);
  $('score-now').textContent = `Score ${points(score())}`;
  $('score-now').setAttribute('aria-label', `Score ${pointsLabel(score())}`);
}

/**
 * The categories as one run of text, "Acoustics • Digital signal processing • …", ending with a button that
 * shows the very similar categories grouped under them. Each one appears after the category it's like.
 */
function renderCategories(groups) {
  const box = $('cats');
  box.replaceChildren();
  const hidden = [];
  groups.forEach((group, i) => {
    if (i) box.append(el('span', 'dot', ' • '));
    box.append(el('span', 'cat', group[0]));
    for (const c of group.slice(1)) {
      const dot = el('span', 'dot similar', ' • ');
      const cat = el('span', 'cat similar', c);
      dot.hidden = cat.hidden = true;
      hidden.push(dot, cat);
      box.append(dot, cat);
    }
  });
  const count = hidden.length / 2;
  if (!count) return;
  const label = `${count} similar ${count === 1 ? 'category' : 'categories'}`;
  const btn = el('button', 'cat-more', `Show ${label}`);
  btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false');
  btn.onclick = () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    for (const node of hidden) node.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? `Hide ${label}` : `Show ${label}`;
  };
  // Tapping it mustn't take focus from the answer box, or the keyboard closes
  btn.addEventListener('mousedown', e => e.preventDefault());
  box.append(' ', btn);
}

function showPage() {
  answered = false;
  const { page } = rounds[at];
  accepted = acceptedForms([page.t, ...page.a]);
  renderCategories(page.c);
  $('clues').hidden = false;
  $('clues').scrollTop = 0;
  $('reveal').hidden = true;
  $('answer-area').hidden = false;
  $('next-area').hidden = true;
  $('answer').value = '';
  $('answer').readOnly = false;
  $('answer').classList.remove('is-correct', 'is-wrong');
  $('feedback').textContent = '';
  updateBar();
  if (!TOUCH) $('answer').focus();
}

// How many slips a typed answer may have: none in a short name, one from five letters, two from twelve.
// A swap of two neighbouring letters counts as one slip ("Dubiln").
const tolerance = form => (form.length >= 12 ? 2 : form.length >= 5 ? 1 : 0);

/**
 * True if what was typed is one of the page's names, or a small slip away from one, and isn't closer to
 * (or exactly) another page's name: "Iceland" never counts for Ireland.
 */
function isRight(accepted, typed) {
  const t = normalise(typed);
  if (!t) return false;
  if (accepted.has(t)) return true;
  let best = Infinity;
  for (const f of accepted) {
    if (Math.abs(f.length - t.length) > 2) continue;
    const d = distance(f, t);
    if (d <= tolerance(f) && d < best) best = d;
  }
  if (best === Infinity) return false;
  return !titleKeys.some(k => !accepted.has(k) && Math.abs(k.length - t.length) <= 2 && distance(k, t) <= best);
}

function answer(kind) {
  if (answered) return;
  answered = true;
  const r = rounds[at];
  r.guess = $('answer').value.trim();
  r.correct = kind === 'correct';
  r.skipped = kind === 'skip';
  const last = at === rounds.length - 1;

  renderVerdict();
  $('reveal-title').textContent = r.page.t;
  $('snippet').textContent = r.page.s;
  $('wiki-link').href = wikiUrl(r.page.t);
  $('clues').hidden = true;
  $('reveal').hidden = false;
  $('reveal').scrollTop = 0;
  $('answer-area').hidden = true;
  $('next-area').hidden = false;
  $('next').textContent = last ? 'See results' : 'Next page';
  // A wrong guess can be counted as close enough, for half a point, if the player thinks they had it
  $('close').hidden = r.correct || r.skipped;
  updateClose();
  updateBar();
  navigator.vibrate?.(r.correct ? 25 : [20, 40, 20]);
  // The keyboard closes so the answer can be read; Next takes focus for Enter
  $('answer').blur();
  $('next').focus({ preventScroll: true });
}

function renderVerdict() {
  const r = rounds[at];
  $('verdict').className = `verdict ${r.correct ? 'is-correct' : r.close ? 'is-close' : 'is-wrong'}`;
  $('verdict').textContent = r.correct ? `Correct. Score ${points(score())}`
    : r.skipped ? 'Skipped'
    : r.close ? `Close enough: half a point. You guessed “${r.guess}”`
    : `Not quite. You guessed “${r.guess}”`;
}

function updateClose() {
  const on = rounds[at].close;
  $('close').setAttribute('aria-pressed', String(on));
  $('close-text').textContent = on ? '½ point added' : 'Close enough';
  $('close').setAttribute('aria-label', on ? 'Close enough: half a point added. Tap to take it back' : 'Close enough: add half a point');
}

$('close').onclick = () => {
  const r = rounds[at];
  if (!answered || r.correct || r.skipped) return;
  r.close = !r.close;
  renderVerdict();
  updateClose();
  updateBar();
  navigator.vibrate?.(r.close ? 15 : 0);
};

// Enter (the key or the button) is the one guess: nothing is submitted until then. A small slip in the spelling counts, another page's name doesn't.
$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (answered) return;
  const value = $('answer').value;
  if (!value.trim()) return;
  answer(isRight(accepted, value) ? 'correct' : 'wrong');
});

$('skip').onclick = () => answer('skip');
for (const id of ['skip', 'enter']) $(id).addEventListener('mousedown', e => e.preventDefault());

$('next').onclick = () => {
  if (at === rounds.length - 1) return finish();
  at++;
  showPage();
};

/* ---------- Keep the quiz above the on-screen keyboard ---------- */

// As in the flag quiz: size the quiz to the visible area, reserving room for the iPhone's suggestion bar.
const viewport = window.visualViewport;
const SUGGESTION_BAR_PX = 44;
let keyboardLayoutHeight = 0;

function fitToVisibleArea() {
  if (!viewport || viewport.scale > 1) return;
  const quiz = $('quiz');
  if (quiz.hidden) return;
  const keyboard = window.innerHeight - viewport.height > 120;
  let height = viewport.height;
  if (keyboard) {
    keyboardLayoutHeight = keyboardLayoutHeight ? Math.min(keyboardLayoutHeight, viewport.height) : viewport.height - SUGGESTION_BAR_PX;
    height = keyboardLayoutHeight;
  } else {
    keyboardLayoutHeight = 0;
  }
  quiz.style.height = `${height}px`;
  quiz.style.top = `${viewport.offsetTop}px`;
  quiz.classList.toggle('keyboard', keyboard);
}
viewport?.addEventListener('resize', fitToVisibleArea);
viewport?.addEventListener('scroll', fitToVisibleArea);

/* ---------- No phantom scrolling or zooming ---------- */

// The quiz fills the screen, so the page behind it must never move. On iPhone a drag on the bars, or past
// the end of the categories, would otherwise scroll the page behind the keyboard (the quiz drifts and the
// text seems to zoom), and a pinch would zoom the page. Only the categories and the answer text scroll,
// and only when they're longer than the space they have.
const scrollerOf = target => target.closest?.('.clues, .reveal');
let touchY = 0;
$('quiz').addEventListener('touchstart', e => {
  touchY = e.touches[0].clientY;
  // Keep a scrollable list just off its ends, so a drag there scrolls the list rather than the page
  const box = scrollerOf(e.target);
  if (box && box.scrollHeight > box.clientHeight) {
    if (box.scrollTop <= 0) box.scrollTop = 1;
    else if (box.scrollTop + box.clientHeight >= box.scrollHeight) box.scrollTop = box.scrollHeight - box.clientHeight - 1;
  }
}, { passive: true });
$('quiz').addEventListener('touchmove', e => {
  if (!e.cancelable) return;
  if (e.touches.length > 1) return e.preventDefault(); // no pinch-zoom while playing
  const box = scrollerOf(e.target);
  if (!box || box.scrollHeight <= box.clientHeight) return e.preventDefault();
  const dy = e.touches[0].clientY - touchY;
  const atTop = box.scrollTop <= 0 && dy > 0;
  const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight && dy < 0;
  if (atTop || atEnd) e.preventDefault();
}, { passive: false });
// Safari's own pinch gesture
document.addEventListener('gesturestart', e => { if (current === 'quiz') e.preventDefault(); });
// If the page has moved anyway (iOS scrolls it to show the answer box), put it back
viewport?.addEventListener('scroll', () => { if (current === 'quiz' && window.scrollY) window.scrollTo(0, 0); });

// Tapping the categories closes the keyboard, so there's more room to read them. Nothing is selected.
$('clues').addEventListener('click', e => {
  if (e.target.closest('.cat-more')) return;
  if (document.activeElement === $('answer')) $('answer').blur();
});

/* ---------- Quit and clear dialog ---------- */

const dialog = $('quit-dialog');
const DIALOGS = {
  quit: { title: 'Quit this round?', text: 'Your progress will be lost.', confirm: 'Quit' },
  clear: { title: 'Clear saved results?', text: 'Your best score will be deleted from this browser.', confirm: 'Clear' },
};
let dialogMode = 'quit';

function openDialog(mode) {
  if (dialog.open) return;
  dialogMode = mode;
  $('dialog-title').textContent = DIALOGS[mode].title;
  $('dialog-text').textContent = DIALOGS[mode].text;
  $('dialog-confirm').textContent = DIALOGS[mode].confirm;
  dialog.showModal();
}
$('quit').onclick = () => openDialog('quit');
$('quit').addEventListener('mousedown', e => e.preventDefault());
$('clear-results').onclick = () => openDialog('clear');

dialog.addEventListener('close', () => {
  const confirmed = dialog.returnValue === 'confirm';
  dialog.returnValue = '';
  if (confirmed) {
    if (dialogMode === 'clear') { results.clearResults(); renderSetup(); } else leaveTo('setup');
    return;
  }
  if (current === 'quiz') (answered ? $('next') : TOUCH ? null : $('answer'))?.focus();
});

// Escape during a round offers to quit (in the dialog, Escape closes it as usual)
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || current !== 'quiz' || dialog.open) return;
  e.preventDefault();
  openDialog('quit');
});

/* ---------- Results ---------- */

function finish() {
  const found = score();
  const total = rounds.length;
  const wrong = rounds.filter(r => !r.correct && !r.skipped && !r.close).length;
  show('results');
  $('score').textContent = `${points(found)}/${total}`;

  const box = $('record');
  box.className = 'record';
  const { record, isBest, previousBest, saved } = results.saveResult(GAME_ID, { found, wrong, total, ms: performance.now() - startedAt });
  // This round's line: only a new best, or a warning if nothing can be saved
  box.hidden = false;
  if (!saved) box.textContent = 'Results can’t be saved in this browser (it may be in private mode).';
  else if (isBest && previousBest) { box.classList.add('is-best'); box.textContent = `New top score. Previous: ${points(previousBest.found)}/${previousBest.total}.`; }
  else box.hidden = true;

  // Every round so far
  const fmt = n => (Math.round(n * 10) / 10).toLocaleString('en-GB');
  $('top-score').textContent = record.best ? `${points(record.best.found)}/${record.best.total}` : '–';
  $('average').textContent = record.sum?.total ? `${fmt((record.sum.found / record.sum.total) * ROUND)}/${ROUND}` : '–';
  $('played').textContent = record.plays.toLocaleString('en-GB');

  $('summary').replaceChildren(...rounds.map(r => {
    const li = el('li', r.correct ? 'is-correct' : r.close ? 'is-close' : 'is-wrong');
    const mark = el('span', 'mark', r.correct ? '✓' : r.close ? '½' : '✗');
    mark.setAttribute('aria-label', r.correct ? 'Correct' : r.close ? 'Close enough, half a point' : 'Missed');
    const text = el('span', 'summary-text');
    const link = el('a', 'summary-link', r.page.t);
    link.href = wikiUrl(r.page.t);
    link.target = '_blank';
    link.rel = 'noopener';
    text.append(link);
    if (!r.correct) text.append(el('span', 'summary-guess muted', r.skipped ? 'Skipped' : `You guessed “${r.guess}”`));
    li.append(mark, text);
    return li;
  }));
}

$('again').onclick = startRound;

renderSetup();
applyTheme('wiki-guesser');
hintMoreBelow(document.getElementById('results'));
registerServiceWorker();
trackVisit();
