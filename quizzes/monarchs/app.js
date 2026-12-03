import { PAGES } from './data.js';
import { MATCH, prepare, matchMonarch } from './match.js';
import { formatDuration } from '../../js/shared/time.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { getRecord, hasResults, saveResult, clearResults } from './results.js';

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? '' });

/* ---------- Games ---------- */

// The full line is the main game; each house can also be played on its own.
// `id` is stable: use it as the key when saving scores.
const monarchsOn = page => page.entries.filter(e => !e.gap);
const TOTAL = PAGES.reduce((n, p) => n + monarchsOn(p).length, 0);

const GAMES = [
  { id: 'all', title: `Play all ${TOTAL}`, detail: 'The full game', name: 'The full line', pages: PAGES, main: true },
  ...PAGES.map(p => ({ id: p.id, title: p.title, detail: p.years, name: p.title, pages: [p], colour: p.colour })),
];

const PREPARED = new Map(PAGES.flatMap(p => monarchsOn(p).map(m => [m.id, prepare(m.forms)])));

let game = null;

/* ---------- Screens and history ---------- */

let current = 'setup';
let pushed = false;      // true while we hold an extra history entry for the quiz
let pendingScreen = null;

function show(screen) {
  current = screen;
  document.body.dataset.screen = screen;
  for (const id of ['setup', 'quiz', 'results']) $(id).hidden = id !== screen;
  if (screen === 'setup') renderGames();
  window.scrollTo(0, 0);
}

// The phone's Back button/gesture should step out of the quiz, not leave the app.
function enterQuiz() {
  if (!pushed) { history.pushState({ quiz: true }, ''); pushed = true; }
  show('quiz');
  fitToVisibleArea();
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

/* ---------- Setup screen ---------- */

// "Best 52/59 · 17:05"; a perfect round is just "Best 17:05".
function bestText(record) {
  if (!record || !record.best) return '';
  const { found, total, ms } = record.best;
  return found === total ? `Best ${formatDuration(ms)}` : `Best ${found}/${total} · ${formatDuration(ms)}`;
}

function gameButton(g, className) {
  const btn = el('button', className);
  btn.type = 'button';
  const best = bestText(getRecord(g.id));
  const isMode = className.startsWith('mode');
  if (g.colour) btn.append(Object.assign(el('span', `chip c-${g.colour}`), { ariaHidden: 'true' }));
  const text = el('span', 'game-text');
  text.append(el('span', 'game-title', g.title));
  if (isMode) text.append(el('span', 'game-detail', g.detail));
  if (best) text.append(el('span', 'game-best', best));
  btn.append(text);
  if (!isMode) btn.append(el('span', 'game-detail', g.detail));
  btn.append(Object.assign(el('span', 'arrow', '→'), { ariaHidden: 'true' }));
  if (!isMode) {
    const n = monarchsOn(g.pages[0]).length;
    btn.setAttribute('aria-label', `${g.title}, ${g.detail}, ${n} monarch${n === 1 ? '' : 's'}${best ? `. ${best}` : ''}`);
  }
  btn.onclick = () => startGame(g);
  return btn;
}

// Rebuilt whenever the setup screen is shown, so best scores are current.
function renderGames() {
  $('feature-count').textContent = `${TOTAL} monarchs, from Alfred the Great in 871 to today.`;
  $('feature-modes').replaceChildren(...GAMES.filter(g => g.main).map(g => gameButton(g, 'mode mode-main')));
  $('games').replaceChildren(...GAMES.filter(g => !g.main).map(g => gameButton(g, 'game')));
  $('clear-results').hidden = !hasResults();
}
renderGames();

function startGame(g) {
  game = g;
  startQuiz();
}

/* ---------- Quiz ---------- */

// Each monarch gets one guess. A wrong guess is shown struck through next to the right name.
let answers = new Map();  // monarch id → { status: 'open' | 'right' | 'wrong', guess }
let pageIndex = 0;        // the page on screen, within game.pages
let selected = null;      // id of the selected box
let locked = false;       // true while feedback is showing
let advanceTimer = 0;
let revealTimer = 0;
let gaveUp = false;

const RIGHT_MS = 800;   // pause after a right answer, so the feedback is seen
const WRONG_MS = 2000;  // longer after a wrong one, so the right name can be read
const REVEAL_MS = 650;  // how long the wrong guess stays in the answer box before the right name replaces it
const SWIPE_PX = 48;

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const cancelTimers = () => { clearTimeout(advanceTimer); clearTimeout(revealTimer); advanceTimer = revealTimer = 0; };
const page = () => game.pages[pageIndex];
const findEntry = id => game.pages.flatMap(monarchsOn).find(m => m.id === id);
const isOpen = id => answers.get(id).status === 'open';
const openOn = p => monarchsOn(p).filter(m => isOpen(m.id));
const openCount = () => [...answers.values()].filter(a => a.status === 'open').length;

/* Clock: one cheap interval, which only touches the page when the displayed text changes. */
let elapsedBefore = 0;
let runningSince = 0;
let tick = 0;

const elapsed = () => elapsedBefore + (runningSince ? performance.now() - runningSince : 0);

function renderClock() {
  const text = formatDuration(elapsed());
  if ($('clock').textContent !== text) $('clock').textContent = text;
}
function resumeClock() {
  if (runningSince) return;
  runningSince = performance.now();
  clearInterval(tick);
  tick = setInterval(renderClock, 500);
  renderClock();
}
function pauseClock() {
  if (!runningSince) return;
  elapsedBefore += performance.now() - runningSince;
  runningSince = 0;
  clearInterval(tick);
  tick = 0;
  renderClock();
}
function startClock() { pauseClock(); elapsedBefore = 0; resumeClock(); }

function startQuiz() {
  cancelTimers();
  answers = new Map(game.pages.flatMap(monarchsOn).map(m => [m.id, { status: 'open', guess: '' }]));
  pageIndex = 0;
  locked = false;
  gaveUp = false;
  $('quiz').classList.toggle('single', game.pages.length === 1);
  enterQuiz();
  startClock();
  showPage(0);
}

/* Rendering a page of boxes */

function boxContent(box, m) {
  const a = answers.get(m.id);
  box.className = `box is-${a.status}${m.id === selected ? ' is-selected' : ''}`;
  if (a.status === 'open') {
    box.replaceChildren(el('span', 'box-q', '?'));
    box.setAttribute('aria-label', `${m.reign}, not answered yet`);
    box.setAttribute('aria-pressed', String(m.id === selected));
    return;
  }
  box.removeAttribute('aria-pressed');
  const name = el('span', 'box-name', m.name);
  const parts = [name];
  if (a.status === 'wrong') {
    const guess = el('s', 'box-guess', a.guess);
    parts.push(guess);
  }
  parts.push(Object.assign(el('span', 'badge', a.status === 'right' ? '✓' : '✕'), { ariaHidden: 'true' }));
  box.replaceChildren(...parts);
  box.setAttribute('aria-label', a.status === 'right'
    ? `${m.reign}: ${m.name}, answered correctly`
    : `${m.reign}: ${m.name}. Your guess, ${a.guess}, was wrong`);
}

function slotItem(entry, p) {
  if (entry.gap) {
    const li = el('li', 'gap');
    const text = el('div', 'gap-text');
    text.append(el('strong', '', entry.title), el('span', '', entry.text));
    li.append(el('span', 'dates', entry.reign), text);
    return li;
  }
  const li = el('li', 'slot');
  li.dataset.id = entry.id;
  const dates = el('span', 'dates', entry.reign);
  if (entry.house) dates.append(el('small', '', entry.house));
  const box = el('button', 'box');
  box.type = 'button';
  box.onclick = () => { if (!locked && isOpen(entry.id)) select(entry.id); };
  boxContent(box, entry);
  li.append(dates, box);
  return li;
}

const slotBox = id => $('slots').querySelector(`[data-id="${id}"] .box`);

function renderStrip() {
  $('strip').replaceChildren(...game.pages.map((p, k) => {
    const all = monarchsOn(p).length;
    const open = openOn(p).length;
    const seg = el('i', open === 0 ? 'done' : open < all ? 'part' : '');
    if (open > 0 && open < all) seg.style.setProperty('--fill', `${((all - open) / all) * 100}%`);
    if (k === pageIndex) seg.classList.add('cur');
    seg.classList.add(`c-${p.colour}`);
    return seg;
  }));
}

function updateStatus() {
  $('remaining').textContent = `${openCount()} left`;
  $('prev').disabled = locked || pageIndex === 0;
  $('next').disabled = locked || pageIndex === game.pages.length - 1;
  renderStrip();
}

function showPage(dir = 0, selectId = null) {
  const p = page();
  $('house-title').textContent = p.title;
  const n = monarchsOn(p).length;
  $('house-detail').textContent = game.pages.length > 1
    ? `${p.years} · house ${pageIndex + 1} of ${game.pages.length}`
    : `${p.years} · ${n} monarch${n === 1 ? '' : 's'}`;
  $('house-nav').className = `house-nav c-${p.colour}`;
  $('slots').replaceChildren(...p.entries.map(e => slotItem(e, p)));
  $('slots').scrollTop = 0;
  selected = null;
  const first = selectId || openOn(p)[0]?.id;
  if (first) select(first);
  else setAnswerFor(null);
  updateStatus();
  if (dir && !prefersReducedMotion()) {
    $('slots').animate(
      [{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 160, easing: 'ease-out' },
    );
  }
}

function setAnswerFor(m) {
  $('answer-for').textContent = m
    ? `Answering ${m.reign} · ${m.house || page().title}`
    : 'Every monarch in this house is done';
}

function select(id) {
  const old = selected && slotBox(selected);
  selected = id;
  if (old) boxContent(old, findEntry(old.closest('.slot').dataset.id));
  const box = slotBox(id);
  const m = findEntry(id);
  boxContent(box, m);
  setAnswerFor(m);
  resetAnswer();
  box.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  $('answer').focus({ preventScroll: true });
}

function resetAnswer() {
  $('answer').classList.remove('is-correct', 'is-wrong');
  $('answer').readOnly = false;
  $('answer').value = '';
  $('feedback').textContent = '';
}

/* Moving between houses */

function go(dir) {
  if (locked) return;
  const i = pageIndex + dir;
  if (i < 0 || i >= game.pages.length) return;
  pageIndex = i;
  showPage(dir);
  $('answer').focus({ preventScroll: true });
}

// After an answer: the next open box in this house, then the next house with one (wrapping round).
function advance() {
  locked = false;
  const p = page();
  const ids = monarchsOn(p).map(m => m.id);
  const from = ids.indexOf(selected);
  const here = [...ids.slice(from + 1), ...ids.slice(0, from)].find(isOpen);
  if (here) { updateStatus(); select(here); return; }
  for (let k = 1; k < game.pages.length; k++) {
    const i = (pageIndex + k) % game.pages.length;
    if (openOn(game.pages[i]).length) {
      const dir = i > pageIndex ? 1 : -1;
      pageIndex = i;
      showPage(dir);
      return;
    }
  }
  finish();
}

/* Answering */

$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (locked || !selected || !isOpen(selected)) return;
  const value = $('answer').value.trim();
  if (!value) { $('answer').focus(); return; }
  const m = findEntry(selected);
  const result = matchMonarch(PREPARED.get(m.id), value);
  answer(m, result === MATCH.NONE ? 'wrong' : 'right', value);
});

function answer(m, status, guess) {
  locked = true;
  answers.set(m.id, { status, guess });
  const box = slotBox(m.id);
  boxContent(box, m);
  box.classList.add('just');
  const done = openCount() === 0;
  if (done) pauseClock(); // the clock stops on the final answer, not after the pause
  updateStatus();
  const input = $('answer');
  input.readOnly = true; // not disabled, so the mobile keyboard stays open
  if (status === 'right') {
    input.value = m.name; // the proper name, e.g. after typing "edward 1" or a near miss
    input.classList.add('is-correct');
    $('feedback').textContent = `Correct! ${m.name}`;
    navigator.vibrate?.(25);
  } else {
    input.classList.add('is-wrong');
    $('feedback').textContent = `Not quite. It was ${m.name}.`;
    navigator.vibrate?.([20, 40, 20]);
    if (!prefersReducedMotion()) {
      input.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }],
        { duration: 220 },
      );
    }
    revealTimer = setTimeout(() => { input.value = m.name; }, REVEAL_MS); // the right name replaces the guess
  }
  const move = () => {
    advanceTimer = 0;
    if (current !== 'quiz') return;
    if (dialog.open) { advanceTimer = setTimeout(move, 250); return; } // wait until the dialog is closed
    if (done) return finish();
    advance();
  };
  advanceTimer = setTimeout(move, status === 'right' ? RIGHT_MS : WRONG_MS);
}

$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);

// Swipe the list left/right to change house. Taps on boxes and buttons must not steal focus,
// or the mobile keyboard closes.
const slots = $('slots');
let swipe = null;
slots.addEventListener('pointerdown', e => { swipe = { x: e.clientX, y: e.clientY }; });
slots.addEventListener('pointercancel', () => { swipe = null; });
slots.addEventListener('pointerup', e => {
  if (!swipe) return;
  const dx = e.clientX - swipe.x;
  const dy = e.clientY - swipe.y;
  swipe = null;
  if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
});
for (const node of [slots, $('prev'), $('next'), $('giveup'), $('submit')]) {
  node.addEventListener('mousedown', e => e.preventDefault());
}

/* ---------- Keep the quiz above the on-screen keyboard (as in the flag quiz) ---------- */

const viewport = window.visualViewport;
const SUGGESTION_BAR_PX = 44;
let keyboardLayoutHeight = 0; // 0 = keyboard closed

function fitToVisibleArea() {
  if (!viewport || viewport.scale > 1) return; // pinch-zoomed: leave the layout alone
  const quiz = $('quiz');
  const keyboard = window.innerHeight - viewport.height > 120;
  let height = viewport.height;
  if (keyboard) {
    keyboardLayoutHeight = keyboardLayoutHeight
      ? Math.min(keyboardLayoutHeight, viewport.height)
      : viewport.height - SUGGESTION_BAR_PX;
    height = keyboardLayoutHeight;
  } else {
    keyboardLayoutHeight = 0;
  }
  quiz.style.height = `${height}px`;
  quiz.style.top = `${viewport.offsetTop}px`;
  quiz.classList.toggle('keyboard', keyboard);
  if (selected && current === 'quiz') slotBox(selected)?.scrollIntoView({ block: 'nearest' });
}
viewport?.addEventListener('resize', fitToVisibleArea);
viewport?.addEventListener('scroll', fitToVisibleArea);
fitToVisibleArea();

/* ---------- Quit and give-up dialog ---------- */

const dialog = $('quit-dialog');
const DIALOGS = {
  quit: { title: 'Quit this quiz?', text: 'Your progress will be lost.', confirm: 'Quit' },
  giveup: { title: 'Give up?', text: 'You’ll see your results now. Monarchs you haven’t answered count as missed.', confirm: 'Give up' },
  clear: { title: 'Clear saved results?', text: 'Your best scores for every game will be deleted from this browser.', confirm: 'Clear' },
};
let dialogMode = 'quit';

function openDialog(mode) {
  if (dialog.open) return;
  dialogMode = mode;
  $('dialog-title').textContent = DIALOGS[mode].title;
  $('dialog-text').textContent = DIALOGS[mode].text;
  $('dialog-confirm').textContent = DIALOGS[mode].confirm;
  pauseClock();
  dialog.showModal();
}
$('giveup').onclick = () => openDialog('giveup');
$('clear-results').onclick = () => openDialog('clear');

dialog.addEventListener('close', () => {
  const confirmed = dialog.returnValue === 'confirm';
  dialog.returnValue = '';
  if (confirmed) {
    if (dialogMode === 'giveup') { gaveUp = true; finish(); }
    else if (dialogMode === 'clear') { clearResults(); renderGames(); }
    else { cancelTimers(); leaveTo('setup'); }
    return;
  }
  if (current !== 'quiz') return;
  if (openCount()) resumeClock();
  $('answer').focus({ preventScroll: true });
});

/* ---------- Results ---------- */

function finish() {
  cancelTimers();
  pauseClock();
  locked = false;
  show('results');
  $('game-name').textContent = game.name;
  const all = game.pages.flatMap(monarchsOn);
  const total = all.length;
  const found = all.filter(m => answers.get(m.id).status === 'right').length;
  const wrong = all.filter(m => answers.get(m.id).status === 'wrong').length;
  const unanswered = total - found - wrong;
  renderRecord(found, wrong, total);
  $('time').textContent = formatDuration(elapsed());
  $('score').textContent = `${found}/${total}`;
  const detail = [`${wrong} wrong`];
  if (unanswered) detail.push(`${unanswered} not answered`);
  $('score-detail').textContent = detail.join(' · ');
  $('note').textContent = found === total ? 'Every monarch right first time.' : 'Monarchs you missed:';

  $('missed').replaceChildren(...game.pages.flatMap(p => monarchsOn(p)
    .filter(m => answers.get(m.id).status !== 'right')
    .map(m => {
      const a = answers.get(m.id);
      const li = el('li', '');
      li.append(el('span', 'missed-dates', m.reign));
      const body = el('span', 'missed-body');
      body.append(el('strong', '', m.name), el('span', 'muted', ` · ${m.house || p.title}`));
      const said = el('small', 'missed-said');
      if (a.status === 'wrong') said.append('You said ', el('s', '', a.guess));
      else said.textContent = 'Not answered';
      body.append(said);
      li.append(body);
      return li;
    })));
}

// Save the round and say how it compares with the player's best.
function renderRecord(found, wrong, total) {
  const box = $('record');
  box.className = 'record';
  const { record, isBest, previousBest, saved } = saveResult(game.id, { found, wrong, total, ms: elapsed(), gaveUp });
  if (!saved) { box.textContent = 'Results can’t be saved in this browser (it may be in private mode).'; return; }
  const plays = `Played ${record.plays} time${record.plays === 1 ? '' : 's'}`;
  if (isBest && previousBest) {
    box.classList.add('is-best');
    box.textContent = `New personal best! Previous: ${bestText({ best: previousBest }).replace('Best ', '')}. ${plays}.`;
  } else if (isBest) {
    box.textContent = `First result saved for this game. ${plays}.`;
  } else if (record.best) {
    box.textContent = `Your best: ${bestText(record).replace('Best ', '')}. ${plays}.`;
  } else {
    box.textContent = `${plays}.`;
  }
}

$('again').onclick = () => startGame(game);
$('choose').onclick = () => leaveTo('setup');

registerServiceWorker();
