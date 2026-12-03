import { CATEGORIES, RENAMED, flagUrl } from './data.js';
import { MATCH, matchAnswer, acceptedForms, isExact } from '../../js/shared/text.js';
import { shuffle } from '../../js/shared/random.js';
import { formatDuration } from '../../js/shared/time.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'quiz:flags:settings';
const COUNT_STOPS = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200];

/* ---------- Settings (remembered between visits) ---------- */

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.sets)) {
      saved.sets = [...new Set(saved.sets.map(id => RENAMED[id] || id))];
      return saved;
    }
  } catch { /* storage unavailable or corrupt */ }
  return { sets: ['sov'], count: 20, all: false };
}

function saveSettings() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch { /* ignore */ }
}

const settings = loadSettings();

/* ---------- Screens and history ---------- */

let current = 'setup';
let pushed = false;      // true while we hold an extra history entry for the quiz
let pendingScreen = null;

function show(screen) {
  current = screen;
  document.body.dataset.screen = screen;
  for (const id of ['setup', 'quiz', 'results']) $(id).hidden = id !== screen;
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

const selectedCategories = () =>
  CATEGORIES.filter(c => document.querySelector(`.sets input[value="${c.id}"]`).checked);

function setToggle(c) {
  const label = document.createElement('label');
  label.className = 'set';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.value = c.id;
  input.checked = settings.sets.includes(c.id);
  const tick = Object.assign(document.createElement('span'), { className: 'tick', textContent: '✓' });
  tick.setAttribute('aria-hidden', 'true');
  const name = Object.assign(document.createElement('span'), { className: 'name', textContent: c.label });
  const n = Object.assign(document.createElement('span'), { className: 'n', textContent: c.items.length });
  label.append(input, tick, name, n);
  return label;
}

// Main sets are always shown; state and regional sets sit behind "More".
$('sets').replaceChildren(...CATEGORIES.filter(c => !c.extra).map(setToggle));
$('more-sets').replaceChildren(...CATEGORIES.filter(c => c.extra).map(setToggle));

const extrasChosen = () =>
  CATEGORIES.filter(c => c.extra && settings.sets.includes(c.id)).length;

function setMoreOpen(open) {
  $('more-sets').hidden = !open;
  $('more').setAttribute('aria-expanded', String(open));
  renderMoreLabel();
}

// Collapsed with extra sets still ticked: say so, so the flag count isn't a surprise.
function renderMoreLabel() {
  const open = !$('more-sets').hidden;
  const n = extrasChosen();
  $('more-label').textContent = open ? 'Fewer flag sets' : 'More flag sets';
  $('more-hint').textContent = n ? `${n} selected` : 'States, provinces and counties';
  $('more-hint').classList.toggle('has-count', n > 0);
}

$('more').onclick = () => setMoreOpen($('more-sets').hidden);
setMoreOpen(extrasChosen() > 0);

let stops = [];

function updateCountControl() {
  const available = selectedCategories().reduce((sum, c) => sum + c.items.length, 0);
  const slider = $('count');
  const out = $('count-out');
  const start = $('start');

  if (!available) {
    stops = [];
    slider.max = 0; slider.value = 0; slider.disabled = true;
    out.textContent = '';
    $('avail').textContent = 'Choose at least one set of flags.';
    start.disabled = true;
    return;
  }

  stops = COUNT_STOPS.filter(s => s < available);
  stops.push(available);
  const last = stops.length - 1;

  let index = last;
  if (!settings.all) {
    index = stops.reduce((best, s, i) => (s <= settings.count ? i : best), 0);
  }
  slider.max = last;
  slider.value = index;
  slider.disabled = last === 0;
  renderCount();
  $('avail').textContent = `${available} flags in your selection.`;
  start.disabled = false;
}

function renderCount() {
  const index = Number($('count').value);
  const isAll = index === stops.length - 1;
  $('count-out').textContent = isAll ? `All ${stops[index]}` : stops[index];
  $('count').setAttribute('aria-valuetext', isAll ? `All ${stops[index]} flags` : `${stops[index]} flags`);
}

function onSelectionChange() {
  settings.sets = selectedCategories().map(c => c.id);
  saveSettings();
  renderMoreLabel();
  updateCountControl();
}

$('sets').addEventListener('change', onSelectionChange);
$('more-sets').addEventListener('change', onSelectionChange);
$('count').addEventListener('input', () => {
  const index = Number($('count').value);
  settings.count = stops[index];
  settings.all = index === stops.length - 1;
  saveSettings();
  renderCount();
});

updateCountControl();

/* ---------- Quiz ---------- */

// A timed round: the clock runs until every flag is found or the player gives up.
// Players can move forwards and backwards through the flags they haven't found yet.
let queue = [];           // [{ code, name, forms, done }]
let index = 0;            // the flag on screen
let locked = false;       // true while the "correct" feedback is showing
let accepted = new Set(); // normalised accepted answers for the current flag
let advanceTimer = 0;
let hintShown = false;    // the answer box is showing its red "not quite" state
let gaveUp = false;
let skippedImages = [];

const ADVANCE_MS = 700;        // pause after an exact answer, so the feedback is seen
const ADVANCE_CLOSE_MS = 1400; // longer for a near-miss spelling, so the name can be read
const SWIPE_PX = 48;

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const cancelAdvance = () => { clearTimeout(advanceTimer); advanceTimer = 0; };
const remaining = () => queue.filter(q => !q.done);

/* Clock: one cheap interval, which only touches the page when the displayed text changes. */
let elapsedBefore = 0;   // ms banked while stopped or paused
let runningSince = 0;    // performance.now() while running, else 0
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

/* Navigation between unfound flags (wraps around) */
function step(dir) {
  const n = queue.length;
  for (let k = 1; k <= n; k++) {
    const i = (((index + dir * k) % n) + n) % n;
    if (!queue[i].done) return i;
  }
  return -1;
}

function go(dir) {
  if (locked) return;
  const i = step(dir);
  if (i === -1 || i === index) return;
  index = i;
  showQuestion(dir);
}

function startQuiz(pool) {
  queue = pool.map(f => ({ ...f, done: false }));
  index = 0;
  gaveUp = false;
  skippedImages = [];
  enterQuiz();
  startClock();
  showQuestion(0);
}

$('start').onclick = () => {
  const all = shuffle(selectedCategories().flatMap(c => c.items));
  const wanted = Number($('count').value) === stops.length - 1 ? all.length : stops[Number($('count').value)];
  startQuiz(all.slice(0, wanted));
};

function updateStatus() {
  const left = remaining();
  $('remaining').textContent = `${left.length} remaining`;
  $('prev').disabled = $('next').disabled = left.length < 2;
}

function showQuestion(dir = 1) {
  cancelAdvance();
  locked = false;
  hintShown = false;
  const q = queue[index];
  accepted = acceptedForms(q.forms);
  $('stage').classList.remove('correct');
  $('answer').classList.remove('is-correct', 'is-wrong');
  $('answer').readOnly = false;
  $('flag').src = flagUrl(q.code);
  $('answer').value = '';
  $('feedback').textContent = '';
  updateStatus();
  $('answer').focus();
  const upcoming = step(1);
  if (upcoming !== -1 && upcoming !== index) new Image().src = flagUrl(queue[upcoming].code);
  if (dir && !prefersReducedMotion()) {
    $('flag').animate(
      [{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 160, easing: 'ease-out' },
    );
  }
}

// A missing or broken image is dropped from the round rather than breaking it.
$('flag').addEventListener('error', () => {
  if (locked || current !== 'quiz') return;
  const [removed] = queue.splice(index, 1);
  skippedImages.push(removed.code);
  console.warn(`Flag image failed to load: ${flagUrl(removed.code)}`);
  if (!queue.length || queue.every(q => q.done)) return finish();
  index = Math.min(index, queue.length - 1);
  if (queue[index].done) index = step(1);
  showQuestion(0);
});

function solve(wasClose) {
  locked = true;
  hintShown = false;
  const q = queue[index];
  q.done = true;
  const finished = queue.every(x => x.done);
  if (finished) pauseClock(); // the clock stops on the final answer, not after the pause
  updateStatus();
  $('feedback').textContent = `Correct! ${q.name}`; // read out by screen readers
  $('answer').value = q.name; // shows the proper name, e.g. after typing "usa" or a near miss
  celebrate(wasClose ? ADVANCE_CLOSE_MS : ADVANCE_MS, finished);
}

// Correct answer: CSS-only feedback (compositor-friendly opacity/transform), then one timer to move on.
function celebrate(delay, finished) {
  $('stage').classList.add('correct');
  $('answer').classList.add('is-correct');
  $('answer').readOnly = true; // not disabled, so the mobile keyboard stays open for the next flag
  navigator.vibrate?.(25);
  cancelAdvance();
  const move = () => {
    advanceTimer = 0;
    if (current !== 'quiz') return;
    if (dialog.open) { advanceTimer = setTimeout(move, 250); return; } // wait until the dialog is closed
    if (finished) return finish();
    index = step(1);
    showQuestion(1);
  };
  advanceTimer = setTimeout(move, delay);
}

// Enter on the keyboard: also accepts near-miss spellings, which auto-submit deliberately doesn't.
$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (locked) return;
  const value = $('answer').value;
  if (!value.trim()) return;
  const result = matchAnswer(queue[index].forms, value);
  if (result !== MATCH.NONE) return solve(result === MATCH.CLOSE);
  hintShown = true;
  $('answer').classList.add('is-wrong');
  $('feedback').textContent = 'Not quite. Keep trying or skip ahead.'; // read out by screen readers
  navigator.vibrate?.([20, 40, 20]);
  if (!prefersReducedMotion()) {
    $('answer').animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }],
      { duration: 220 },
    );
  }
});

// Auto-submit: as soon as what's typed is an accepted answer, mark it correct.
// Exact matches only, otherwise a half-typed "Austri" would be accepted as Austria.
$('answer').addEventListener('input', e => {
  if (locked) return;
  if (hintShown) {
    hintShown = false;
    $('answer').classList.remove('is-wrong');
    $('feedback').textContent = '';
  }
  if (isExact(accepted, e.target.value)) solve(false);
});

// Arrow keys flick between flags while the answer box is empty.
$('answer').addEventListener('keydown', e => {
  if ($('answer').value || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
  e.preventDefault();
  go(e.key === 'ArrowRight' ? 1 : -1);
});

$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);

// Swipe the flag left/right. Taps and buttons must not steal focus, or the mobile keyboard closes.
const stage = $('stage');
let swipe = null;
stage.addEventListener('pointerdown', e => { swipe = { x: e.clientX, y: e.clientY }; });
stage.addEventListener('pointercancel', () => { swipe = null; });
stage.addEventListener('pointerup', e => {
  if (!swipe) return;
  const dx = e.clientX - swipe.x;
  const dy = e.clientY - swipe.y;
  swipe = null;
  if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
});
for (const el of [stage, $('prev'), $('next'), $('giveup')]) {
  el.addEventListener('mousedown', e => e.preventDefault());
}

/* ---------- Keep the quiz above the on-screen keyboard ---------- */

// Fit the quiz to the visible area. When a mobile keyboard opens, the visual viewport
// shrinks (and on iOS can scroll); sizing to it keeps the flag and answer box in view.
const viewport = window.visualViewport;
//
// iPhones add a word-suggestion bar above the keyboard once you start typing, which would
// shrink the area mid-question and make the flag jump. So whenever a keyboard opens we
// reserve that bar's height up front and only ever shrink further, never grow, until the
// keyboard closes. The layout then stays put whether or not the bar appears.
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
}
viewport?.addEventListener('resize', fitToVisibleArea);
viewport?.addEventListener('scroll', fitToVisibleArea);
fitToVisibleArea();

/* ---------- Quit and give-up dialog ---------- */

const dialog = $('quit-dialog');
const DIALOGS = {
  quit: { title: 'Quit this quiz?', text: 'Your progress will be lost.', confirm: 'Quit' },
  giveup: { title: 'Give up?', text: 'You’ll see your results now. Flags you haven’t found count as missed.', confirm: 'Give up' },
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

dialog.addEventListener('close', () => {
  const confirmed = dialog.returnValue === 'confirm';
  dialog.returnValue = '';
  if (confirmed) {
    if (dialogMode === 'giveup') { gaveUp = true; finish(); } else leaveTo('setup');
    return;
  }
  if (current !== 'quiz') return;
  if (remaining().length) resumeClock();
  $('answer').focus();
});

/* ---------- Results ---------- */

function finish() {
  cancelAdvance();
  pauseClock();
  show('results');
  const total = queue.length;
  const missed = remaining();
  const found = total - missed.length;
  $('time').textContent = formatDuration(elapsed());
  $('score').textContent = total ? `${Math.round((found / total) * 100)}%` : '–';
  $('score-detail').textContent = total ? `${found} of ${total} flags` : 'No flags loaded';

  let note = '';
  if (skippedImages.length) {
    const n = skippedImages.length;
    note = `${n} flag image${n > 1 ? 's' : ''} couldn’t be loaded and ${n > 1 ? 'were' : 'was'} skipped (${skippedImages.join(', ')}). `;
  }
  if (missed.length) note += 'Flags you missed:';
  else if (total) note += 'You found every flag.';
  $('note').textContent = note;

  $('missed').replaceChildren(...missed.map(m => {
    const li = document.createElement('li');
    const img = document.createElement('img');
    img.src = flagUrl(m.code);
    img.alt = '';
    img.loading = 'lazy';
    const span = document.createElement('span');
    span.textContent = m.name;
    li.append(img, span);
    return li;
  }));
  $('retry').hidden = !missed.length;
}

$('retry').onclick = () => startQuiz(shuffle(remaining().map(({ done, ...flag }) => flag)));
$('again').onclick = () => leaveTo('setup');

registerServiceWorker();
