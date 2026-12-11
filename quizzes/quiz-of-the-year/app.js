// Quiz of the Year: forty clues on the year's news, month by month (data.js). One question at a time, one guess
// each, sent with Enter as in Wiki Guesser (no auto-submit, as a guess can't be taken back). A close spelling or
// another name for the answer counts (match.js), and a wrong guess the player thinks they had can be marked
// "Close enough" for half a point. After each guess the answer is shown with the story's Wikipedia page.

import { prepareAll, isRight } from './match.js';
import { QUESTIONS, YEAR } from './data.js';
import { createResults } from '../../js/shared/results.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { trackVisit, trackStart } from '../../js/shared/telemetry.js';
import { applyTheme } from '../../js/shared/theme.js';
import { fitAboveKeyboard, watchViewport, holdPageStill } from '../../js/shared/keyboard.js';
import { hintMoreBelow } from '../../js/shared/more-below.js';
import { wikiUrl } from '../../js/shared/wiki.js';
import { icon } from '../../js/shared/icons.js';

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

// A phone or tablet: the keyboard stays shut until the answer box is tapped, leaving room to read the question
const TOUCH = window.matchMedia('(pointer: coarse)').matches;
const GAME = `year-${YEAR}`;
const TITLE = `${YEAR} in the News`;
const results = createResults('quiz:quiz-of-the-year:results');
const prepared = prepareAll(QUESTIONS);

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

/** 7 → "7", 7.5 → "7½", 0.5 → "½" */
const points = n => {
  const whole = Math.floor(n);
  return n - whole >= 0.5 ? `${whole || ''}½` : String(whole);
};
const pointsLabel = n => (Number.isInteger(n) ? String(n) : `${Math.floor(n)} and a half`);
const bestText = record => (record?.best ? `Best ${points(record.best.found)}/${record.best.total}` : '');


// Rebuilt whenever the setup screen is shown, so the best score is current
function renderSetup() {
  const best = bestText(results.getRecord(GAME));
  const btn = el('button', 'mode mode-main');
  btn.type = 'button';
  const text = el('span', 'game-text');
  text.append(el('span', 'game-title', 'Play'));
  if (best) text.append(el('span', 'game-best', best));
  const count = el('span', 'game-detail', String(QUESTIONS.length));
  count.setAttribute('aria-hidden', 'true');
  btn.append(text, count, icon('arrow', 'arrow'));
  btn.setAttribute('aria-label', `Play, ${QUESTIONS.length} questions${best ? `. ${best}` : ''}`);
  btn.onclick = start;
  $('feature-modes').replaceChildren(btn);
  $('clear-results').hidden = !results.hasResults();
}

function start() {
  rounds = QUESTIONS.map((q, i) => ({ q, i, guess: '', correct: false, skipped: false, close: false }));
  at = 0;
  startedAt = performance.now();
  trackStart(GAME);
  enterQuiz();
  showQuestion();
}

/* ---------- Quiz ---------- */

let rounds = [];   // [{ q, i, guess, correct, skipped, close }]; close = "Close enough", half a point
let at = 0;        // the question on screen
let answered = false;
let startedAt = 0;

const score = () => rounds.reduce((n, r) => n + (r.correct ? 1 : r.close ? 0.5 : 0), 0);

/** "2026-03" → "March" */
const monthName = ym => new Date(`${ym}-01T12:00:00Z`).toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' });

function updateBar() {
  $('progress').textContent = `${at + 1} of ${rounds.length}`;
  $('progress').setAttribute('aria-label', `Question ${at + 1} of ${rounds.length}`);
  $('score-now').textContent = `Score ${points(score())}`;
  $('score-now').setAttribute('aria-label', `Score ${pointsLabel(score())}`);
}

function showQuestion() {
  answered = false;
  const { q } = rounds[at];
  $('clues-title').textContent = monthName(q.d);
  $('question').textContent = q.q;
  $('clues').hidden = false;
  $('clues').scrollTop = 0;
  $('reveal').hidden = true;
  $('answer-area').hidden = false;
  $('next-area').hidden = true;
  $('answer').value = '';
  $('answer').readOnly = false;
  $('feedback').textContent = '';
  updateBar();
  if (!TOUCH) $('answer').focus();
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
  $('reveal-title').textContent = r.q.answer;
  $('asked').textContent = r.q.q;
  $('snippet').textContent = r.q.s;
  $('wiki-link').href = wikiUrl(r.q.page);
  $('clues').hidden = true;
  $('reveal').hidden = false;
  $('reveal').scrollTop = 0;
  $('answer-area').hidden = true;
  $('next-area').hidden = false;
  $('next').textContent = last ? 'See results' : 'Next question';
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

// Enter (the key or the button) is the one guess: nothing is submitted until then
$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (answered) return;
  const value = $('answer').value;
  if (!value.trim()) return;
  answer(isRight(prepared, rounds[at].i, value) ? 'correct' : 'wrong');
});

$('skip').onclick = () => answer('skip');
for (const id of ['skip', 'enter']) $(id).addEventListener('mousedown', e => e.preventDefault());

$('next').onclick = () => {
  if (at === rounds.length - 1) return finish();
  at++;
  showQuestion();
};

/* ---------- Keep the quiz above the on-screen keyboard ---------- */

function fitToVisibleArea() { fitAboveKeyboard($('quiz')); }
watchViewport(fitToVisibleArea);

// The quiz fills the screen, so the page behind it must never move; only the question and the answer text scroll
holdPageStill($('quiz'), { scrollers: '.clues, .reveal', active: () => current === 'quiz' });

// Tapping the question closes the keyboard, so there's more room to read it
$('clues').addEventListener('click', () => {
  if (document.activeElement === $('answer')) $('answer').blur();
});

/* ---------- Quit and clear dialog ---------- */

const dialog = $('quit-dialog');
const DIALOGS = {
  quit: { title: 'Quit the quiz?', text: 'Your progress will be lost.', confirm: 'Quit' },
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

// Escape during the quiz offers to quit (in the dialog, Escape closes it as usual)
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
  const { record, isBest, previousBest, saved } = results.saveResult(GAME, { found, wrong, total, ms: performance.now() - startedAt });
  box.hidden = false;
  if (!saved) box.textContent = 'Results can’t be saved in this browser (it may be in private mode).';
  else if (isBest && previousBest) { box.classList.add('is-best'); box.textContent = `New top score. Previous: ${points(previousBest.found)}/${previousBest.total}.`; }
  else box.hidden = true;

  const fmt = n => (Math.round(n * 10) / 10).toLocaleString('en-GB');
  $('top-score').textContent = record.best ? `${points(record.best.found)}/${record.best.total}` : '–';
  $('average').textContent = record.sum?.total ? `${fmt((record.sum.found / record.sum.total) * total)}/${total}` : '–';
  $('played').textContent = record.plays.toLocaleString('en-GB');

  // Every question, with the answer linking to its story on Wikipedia
  $('summary').replaceChildren(...rounds.map(r => {
    const li = el('li', r.correct ? 'is-correct' : r.close ? 'is-close' : 'is-wrong');
    const mark = el('span', 'mark', r.correct ? '✓' : r.close ? '½' : '✗');
    mark.setAttribute('aria-label', r.correct ? 'Correct' : r.close ? 'Close enough, half a point' : 'Missed');
    const text = el('span', 'summary-text');
    const link = el('a', 'summary-link', r.q.answer);
    link.href = wikiUrl(r.q.page);
    link.target = '_blank';
    link.rel = 'noopener';
    text.append(el('span', 'summary-month muted', monthName(r.q.d)), link);
    if (!r.correct) text.append(el('span', 'summary-guess muted', r.skipped ? 'Skipped' : `You guessed “${r.guess}”`));
    li.append(mark, text);
    return li;
  }));
}

$('again').onclick = start;

renderSetup();
applyTheme('quiz-of-the-year');
hintMoreBelow(document.getElementById('results'));
registerServiceWorker();
trackVisit();
