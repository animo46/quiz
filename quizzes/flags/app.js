import { CATEGORIES, flagUrl } from './data.js';
import { MATCH, matchAnswer, acceptedForms, isExact } from '../../js/shared/text.js';
import { shuffle } from '../../js/shared/random.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'quiz:flags:settings';
const COUNT_STOPS = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200];

/* ---------- Settings (remembered between visits) ---------- */

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.sets)) return saved;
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
}

function leaveTo(screen) {
  if (pushed) { pushed = false; pendingScreen = screen; history.back(); }
  else show(screen);
}

window.addEventListener('popstate', () => {
  if (pendingScreen) { const s = pendingScreen; pendingScreen = null; show(s); return; }
  if (!pushed) return;
  if (current === 'quiz') { history.pushState({ quiz: true }, ''); openQuitDialog(); return; }
  pushed = false;
  show('setup');
});

/* ---------- Setup screen ---------- */

const selectedCategories = () =>
  CATEGORIES.filter(c => document.querySelector(`#sets input[value="${c.id}"]`).checked);

$('sets').replaceChildren(...CATEGORIES.map(c => {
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
}));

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
  updateCountControl();
}

$('sets').addEventListener('change', onSelectionChange);
$('select-all').onclick = () => {
  document.querySelectorAll('#sets input').forEach(i => { i.checked = true; });
  onSelectionChange();
};
$('select-none').onclick = () => {
  document.querySelectorAll('#sets input').forEach(i => { i.checked = false; });
  onSelectionChange();
};
$('count').addEventListener('input', () => {
  const index = Number($('count').value);
  settings.count = stops[index];
  settings.all = index === stops.length - 1;
  saveSettings();
  renderCount();
});

updateCountControl();

/* ---------- Quiz ---------- */

let queue = [];
let position = 0;
let score = 0;
let missed = [];
let skippedImages = [];
let locked = false;
let accepted = new Set();   // normalised accepted answers for the current flag
let advanceTimer = 0;

const ADVANCE_MS = 700;        // pause after an exact answer, so the feedback is seen
const ADVANCE_CLOSE_MS = 1400; // longer when the answer was a near miss, so the spelling is read

const cancelAdvance = () => { clearTimeout(advanceTimer); advanceTimer = 0; };

function startQuiz(pool) {
  queue = pool;
  position = 0;
  score = 0;
  missed = [];
  skippedImages = [];
  enterQuiz();
  showQuestion();
}

$('start').onclick = () => {
  const all = shuffle(selectedCategories().flatMap(c => c.items));
  const wanted = Number($('count').value) === stops.length - 1 ? all.length : stops[Number($('count').value)];
  startQuiz(all.slice(0, wanted));
};

function showQuestion() {
  cancelAdvance();
  locked = false;
  const q = queue[position];
  accepted = acceptedForms(q.forms);
  $('stage').classList.remove('correct');
  $('answer').classList.remove('is-correct');
  $('answer').readOnly = false;
  $('flag').src = flagUrl(q.code);
  $('answer').value = '';
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';
  $('submit').textContent = 'Check';
  $('skip').style.visibility = '';
  $('pos').textContent = `${position + 1} / ${queue.length}`;
  const pct = Math.round((position / queue.length) * 100);
  $('prog-fill').style.width = `${pct}%`;
  $('prog').setAttribute('aria-valuenow', String(pct));
  $('answer').focus();
  const upcoming = queue[position + 1];
  if (upcoming) new Image().src = flagUrl(upcoming.code);
}

// A missing or broken image should skip the question, not break the quiz.
$('flag').addEventListener('error', () => {
  if (locked || current !== 'quiz') return;
  const [removed] = queue.splice(position, 1);
  skippedImages.push(removed.code);
  console.warn(`Flag image failed to load: ${flagUrl(removed.code)}`);
  queue.length > position ? showQuestion() : finish();
});

function reveal(correct, wasClose) {
  locked = true;
  const q = queue[position];
  if (correct) score++; else missed.push(q);
  const feedback = $('feedback');
  feedback.className = `feedback ${correct ? 'good' : 'bad'}`;
  feedback.textContent = correct ? `Correct! ${q.name}` : `It’s ${q.name}`;
  $('submit').textContent = position + 1 >= queue.length ? 'See results' : 'Next flag';
  $('skip').style.visibility = 'hidden'; // keeps its space so nothing moves
  if (correct) celebrate(wasClose ? ADVANCE_CLOSE_MS : ADVANCE_MS);
}

// Correct answer: CSS-only feedback (compositor-friendly opacity/transform), then one timer to move on.
function celebrate(delay) {
  $('stage').classList.add('correct');
  $('answer').classList.add('is-correct');
  $('answer').readOnly = true; // not disabled, so the mobile keyboard stays open for the next flag
  navigator.vibrate?.(25);
  cancelAdvance();
  advanceTimer = setTimeout(() => {
    advanceTimer = 0;
    if (current === 'quiz' && !quitDialog.open) advance();
  }, delay);
}

function advance() {
  cancelAdvance();
  position++;
  position >= queue.length ? finish() : showQuestion();
}

$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (locked) return advance();
  const input = $('answer').value;
  if (!input.trim()) return;
  const result = matchAnswer(queue[position].forms, input);
  reveal(result !== MATCH.NONE, result === MATCH.CLOSE);
});

// Auto-submit: as soon as what's typed is an accepted answer, mark it correct.
// Exact matches only; near-miss spellings still need Enter/Check, otherwise a
// half-typed "Austri" could be accepted as Austria.
$('answer').addEventListener('input', e => {
  if (!locked && isExact(accepted, e.target.value)) reveal(true, false);
});

$('skip').onclick = () => {
  if (locked) return;
  reveal(false, false);
  $('answer').focus();
};

/* ---------- Quit dialog ---------- */

const quitDialog = $('quit-dialog');
function openQuitDialog() { if (!quitDialog.open) quitDialog.showModal(); }
$('quit').onclick = openQuitDialog;
quitDialog.addEventListener('close', () => {
  if (quitDialog.returnValue === 'quit') leaveTo('setup');
  else if (current === 'quiz') $('answer').focus();
  quitDialog.returnValue = '';
});

/* ---------- Results ---------- */

function finish() {
  cancelAdvance();
  show('results');
  const total = queue.length;
  $('score').textContent = total ? `${score} / ${total} (${Math.round((score / total) * 100)}%)` : 'No flags loaded';

  let note = '';
  if (skippedImages.length) {
    const n = skippedImages.length;
    note = `${n} flag image${n > 1 ? 's' : ''} couldn’t be loaded and ${n > 1 ? 'were' : 'was'} skipped (${skippedImages.join(', ')}). `;
  }
  note += missed.length ? 'Flags you missed:' : (total ? 'Perfect round.' : '');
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

$('retry').onclick = () => startQuiz(shuffle(missed.slice()));
$('again').onclick = () => leaveTo('setup');

registerServiceWorker();
