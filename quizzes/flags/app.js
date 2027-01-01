import { CATEGORIES, flagUrl, quizFlagUrl } from './data.js';
import { MATCH, matchAnswer, acceptedForms, isExact, maybeUnfinished, PAUSE_MS, rivalForms } from '../../js/shared/text.js';
import { shuffle } from '../../js/shared/random.js';
import { formatDuration } from '../../js/shared/time.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { addShare } from '../../js/shared/share.js';
import { addAdvert } from '../../js/shared/advert.js';
import { trackVisit, trackStart } from '../../js/shared/telemetry.js';
import { icon } from '../../js/shared/icons.js';
import { countItButton } from '../../js/shared/count-it.js';
import { showComparison } from '../../js/shared/compare.js';
import { createCarryOn, progressText, fillDialog, LEAVE } from '../../js/shared/carry-on.js';
import { placeUrl } from '../../js/shared/place-titles.js';
import { addTopBar } from '../../js/shared/account.js';
import { applyTheme, shade, themeFor } from '../../js/shared/theme.js';
import { describePage } from '../../js/shared/describe.js';
import { modePicker, labelPlay, rememberedMode, rememberMode } from '../../js/shared/mode-picker.js';
import { fitAboveKeyboard, focusWithKeyboard, reopenOnTap, watchViewport, holdPageStill } from '../../js/shared/keyboard.js';
import { getRecord, saveResult } from './results.js';
import { buzz } from '../../js/shared/settings.js';
import { offerHomeScreen } from '../../js/shared/home-screen.js';

const $ = id => document.getElementById(id);

/* ---------- Games ---------- */

// Each game is a fixed set of flags, so times and scores can be compared from one round to the next.
// `id` is stable: use it as the key when saving scores.
const QUICK_COUNT = 30;
const sovereign = CATEGORIES.find(c => c.id === 'sov');
// Every flag, so a near miss is never another flag's name, even one not in this round.
const ALL_FLAGS = CATEGORIES.flatMap(c => c.items);

const GAMES = [
  { id: 'sov-quick', title: `Quick ${QUICK_COUNT}`,
    name: `Sovereign States · Quick ${QUICK_COUNT}`, items: sovereign.items, count: QUICK_COUNT },
  { id: 'sov-all', title: 'Full',
    name: 'Sovereign States · All Flags', items: sovereign.items, main: true },
  ...CATEGORIES.filter(c => c !== sovereign).map(c => ({ id: c.id, title: c.label, name: c.label, items: c.items })),
];

// Which set a flag is in, for its Wikipedia article (Georgia the country or the state)
const kindOf = flag => CATEGORIES.find(c => c.items.some(f => f.code === flag.code))?.id;

let game = null;       // the game being played
let practice = false;  // a practice round of missed flags: not saved

try { localStorage.removeItem('quiz:flags:settings'); } catch { /* storage unavailable */ } // old setup screen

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
  if (screen === 'quiz') fitToVisibleArea(); // it skips work while the quiz is hidden, so size it now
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
  if (current === 'quiz') { history.pushState({ quiz: true }, ''); openDialog(kept() ? 'leave' : 'quit'); return; }
  pushed = false;
  show('setup');
});

/* ---------- Setup screen: tap a game to start it ---------- */

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? '' });

// "Best 3:12" when every flag was found, otherwise "Best 31/38 · 3:12".
function bestText(record) {
  if (!record || !record.best) return '';
  const { found, total, ms } = record.best;
  return found === total ? `Best ${formatDuration(ms)}` : `Best ${found}/${total} · ${formatDuration(ms)}`;
}

function gameButton(g, className, label, detail) {
  const btn = el('button', className);
  btn.type = 'button';
  const best = bestText(getRecord(g.id));
  const text = el('span', 'game-text');
  text.append(el('span', 'game-title', label));
  if (detail) text.append(el('span', 'game-detail', detail));
  if (best) text.append(el('span', 'game-best', best));
  btn.append(text, icon('arrow', 'arrow'));
  btn.onclick = () => startGame(g);
  return btn;
}

// Play, or for a game that's been started, "Carry on" where it was with "Start again" under it.
function modeButtons(g) {
  const saved = savedGame(g);
  if (!saved) return [gameButton(g, 'mode mode-main', 'Play')];
  const carry = gameButton(g, 'mode mode-main', 'Carry on', progressText(saved));
  carry.onclick = () => resumeGame(g);
  const again = gameButton(g, 'mode', 'Start again');
  again.querySelector('.game-best')?.remove(); // on the button above
  again.onclick = () => startGame(g);
  return [carry, again];
}

// The page opens on a card for each set of flags, as a category does; each set's own page is ?g=<id>, with Play and
// its learning page. Sovereign States has two lengths, chosen above Play.
const SET = CATEGORIES.find(c => c.id === new URLSearchParams(location.search).get('g')) || null;
const LENGTHS = [
  { id: 'all', title: 'Full', detail: `All ${sovereign.items.length} flags, against the clock`, game: GAMES.find(g => g.id === 'sov-all') },
  { id: 'quick', title: `Quick ${QUICK_COUNT}`, detail: `${QUICK_COUNT} at random, against the clock`, game: GAMES.find(g => g.id === 'sov-quick') },
];
const LENGTH_KEY = 'quiz:flags:length';
const LEARN = {
  sov: 'Learn the flags of the world', terr: 'Learn the territories’ flags', eng: 'Learn the county flags',
  us: 'Learn the state flags', can: 'Learn the provincial flags', ger: 'Learn the state flags', aus: 'Learn the state flags',
  org: 'Learn the organisations’ flags',
};
let length = rememberedMode(LENGTH_KEY, LENGTHS);
const gameOf = set => (set === sovereign ? length.game : GAMES.find(g => g.id === set.id));

function setCard(set, index) {
  const a = Object.assign(el('a', 'card'), { href: `?g=${set.id}` });
  a.style.setProperty('--edge', shade(themeFor('flags').colour, index));
  a.append(el('span', 'card-title', set.label), icon('arrow', 'card-arrow'));
  const li = el('li');
  li.append(a);
  return li;
}

// The page's title, back arrow, colour and learning page, for a set or the list of them
function setUpPage() {
  $('sets').hidden = Boolean(SET);
  $('intro').hidden = !SET;
  $('feature').hidden = !SET;
  if (!SET) { $('sets').replaceChildren(...CATEGORIES.map(setCard)); return; }
  describePage(`${SET.label} Flags`, `Can you name all ${SET.items.length} flags of the ${SET.label}? A timed flag quiz.`.replace('of the Sovereign States', 'of the world\u2019s sovereign states').replace('of the International Organisations', 'of international organisations'));
  if (SET.id === 'org') $('intro').textContent = 'Name the organisation for each flag. The timer runs until you get them all or you give up.';
  const h1 = document.querySelector('#setup h1');
  h1.dataset.share = `Flags · ${SET.label}`;
  h1.textContent = SET.label;
  const back = document.querySelector('#setup .icon-btn');
  back.href = './';
  back.setAttribute('aria-label', 'Flags');
  document.documentElement.style.setProperty('--strip', shade(themeFor('flags').colour, CATEGORIES.indexOf(SET)));
  $('feature-count').textContent = `${SET.items.length} flags`;
  $('learn').href = SET === sovereign ? '../../learn/flags/' : `../../learn/flags/?of=${SET.id}`;
  $('learn').textContent = LEARN[SET.id] || 'Learn the flags';
}

// Play and Carry on: rebuilt whenever the setup screen is shown, so best scores are current. The picker is left alone
// when the length changes, so it keeps its focus.
function renderModes() {
  const modes = $('feature-modes');
  modes.querySelectorAll('.mode').forEach(btn => btn.remove());
  modes.append(...modeButtons(gameOf(SET)));
  labelPlay(modes);
}

function renderGames() {
  if (!SET) return;
  $('feature-modes').replaceChildren(...(SET === sovereign ? [modePicker({
    label: 'Length', modes: LENGTHS, chosen: length,
    onChoose: m => { length = m; rememberMode(LENGTH_KEY, m); renderModes(); },
  })] : []));
  renderModes();
}

function startGame(g) {
  game = g;
  practice = false;
  carryOn.clear(g.id);
  trackStart(g.id);
  const pool = shuffle(g.items);
  startQuiz(g.count ? pool.slice(0, g.count) : pool);
}

function resumeGame(g) {
  const saved = savedGame(g);
  if (!saved) { startGame(g); return; }
  game = g;
  practice = false;
  startQuiz([], saved);
}

/* Unfinished games (js/shared/carry-on.js) */

const carryOn = createCarryOn('flags');

// The game as it was left, or null. Not if its flags have changed since.
function savedGame(g) {
  const saved = carryOn.get(g.id);
  return saved?.state.queue?.every(([code]) => g.items.some(f => f.code === code)) ? saved : null;
}

// Kept after every answer, and as the player leaves the page (for the clock). Not practice rounds.
function saveProgress() {
  if (current !== 'quiz' || practice || !game) return;
  const done = queue.filter(q => q.done).length;
  if (!done) return;
  carryOn.save(game.id, {
    ms: elapsed(), done, total: queue.length,
    state: { queue: queue.map(q => [q.code, q.done ? 1 : 0, q.said]), index },
  });
}

// True once this game is being kept (not before the first answer, or if the browser won't store it)
const kept = () => !practice && Boolean(carryOn.get(game.id));

/* ---------- Quiz ---------- */

// A timed round: the timer runs until every flag is found or the player gives up.
// Players can move forwards and backwards through the flags they haven't found yet.
let queue = [];           // [{ code, name, forms, done }]
let index = 0;            // the flag on screen
let locked = false;       // true while the "correct" feedback is showing
let accepted = new Set(); // normalised accepted answers for the current flag
let advanceTimer = 0;
let pauseTimer = 0;       // a short answer waiting to see if more is typed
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
function startClock(from = 0) { pauseClock(); elapsedBefore = from; resumeClock(); }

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

function startQuiz(pool, saved) {
  queue = pool.map(f => ({ ...f, done: false, said: [] })); // said: wrong and near-miss answers typed, for play counts
  index = 0;
  if (saved) {
    queue = saved.state.queue.map(([code, done, said]) => ({ ...game.items.find(f => f.code === code), done: Boolean(done), said: said || [] }));
    index = Math.min(saved.state.index || 0, queue.length - 1);
  }
  gaveUp = false;
  skippedImages = [];
  enterQuiz();
  startClock(saved?.ms);
  if (queue[index].done) index = step(1); // left in the moment after an answer
  if (index === -1) { finish(); return; } // it was the last one
  showQuestion(0);
}

function updateStatus() {
  const left = remaining();
  $('remaining').textContent = `${left.length} left`;
  $('prev').disabled = $('next').disabled = left.length < 2;
  saveProgress();
}

/* Flag pictures. The next few are loaded early and kept, and the loaded picture itself goes on screen.
   Asking for the file again when it's needed can take a second on a phone, with the last flag still showing. */
const LOAD_AHEAD = 6;
const pictures = new Map(); // code -> <img>, loading or loaded

function picture(code) {
  let img = pictures.get(code);
  if (img) return img;
  img = Object.assign(new Image(), { alt: 'Flag to identify', decoding: 'async' });
  pictures.set(code, img);
  img.addEventListener('error', () => {
    if (pictures.get(code) === img) pictures.delete(code); // so it's tried again if it was only being loaded early
    if (img.id === 'flag') dropFlag(code);
  });
  img.src = quizFlagUrl(code);
  return img;
}

function showFlag(code) {
  const img = picture(code);
  const old = $('flag');
  if (img === old) return;
  old.removeAttribute('id');
  img.id = 'flag';
  old.replaceWith(img);
}

// The next few flags still to find, and the one before (for the back arrow). The rest are let go.
function loadAhead() {
  const n = queue.length;
  const left = [];
  for (let k = 1; k < n; k++) {
    const q = queue[(index + k) % n];
    if (!q.done) left.push(q.code);
  }
  const wanted = new Set([queue[index].code, ...left.slice(0, LOAD_AHEAD), ...left.slice(-1)]);
  for (const code of pictures.keys()) if (!wanted.has(code)) pictures.delete(code);
  wanted.forEach(picture);
}

function showQuestion(dir = 1) {
  cancelAdvance();
  locked = false;
  hintShown = false;
  const q = queue[index];
  accepted = acceptedForms(q.forms);
  $('stage').classList.remove('correct');
  $('answer').classList.remove('is-correct', 'is-wrong');
  $('nudge').textContent = '';
  $('answer').readOnly = false;
  showFlag(q.code);
  $('answer').value = '';
  $('feedback').textContent = '';
  updateStatus();
  focusWithKeyboard($('answer'));
  loadAhead();
  if (dir && !prefersReducedMotion()) {
    $('flag').animate(
      [{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 160, easing: 'ease-out' },
    );
  }
}

// A missing or broken image is dropped from the round rather than breaking it.
function dropFlag(code) {
  if (locked || current !== 'quiz' || queue[index]?.code !== code) return;
  const [removed] = queue.splice(index, 1);
  skippedImages.push(removed.code);
  console.warn(`Flag image failed to load: ${quizFlagUrl(removed.code)}`);
  if (!queue.length || queue.every(q => q.done)) return finish();
  index = Math.min(index, queue.length - 1);
  if (queue[index].done) index = step(1);
  showQuestion(0);
}

function solve(wasClose) {
  locked = true;
  hintShown = false;
  const q = queue[index];
  q.done = true;
  const finished = queue.every(x => x.done);
  if (finished) pauseClock(); // the clock stops on the final answer, not after the pause
  updateStatus();
  $('feedback').textContent = `Correct: ${q.name}`; // read out by screen readers
  $('answer').value = q.name; // shows the proper name, e.g. after typing "usa" or a near miss
  celebrate(wasClose ? ADVANCE_CLOSE_MS : ADVANCE_MS, finished);
}

// Correct answer: CSS-only feedback (compositor-friendly opacity/transform), then one timer to move on.
function celebrate(delay, finished) {
  $('stage').classList.add('correct');
  $('answer').classList.add('is-correct');
  $('answer').readOnly = true; // not disabled, so the mobile keyboard stays open for the next flag
  buzz(25);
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
  // Not a near miss for another flag in the round ("Zambia" for Gambia)
  const result = matchAnswer(queue[index].forms, value, rivalForms(ALL_FLAGS, ALL_FLAGS.find(f => f.code === queue[index].code)));
  if (result !== MATCH.EXACT) queue[index].said.push(value);
  if (result !== MATCH.NONE) return solve(result === MATCH.CLOSE);
  hintShown = true;
  $('answer').classList.add('is-wrong');
  $('feedback').textContent = 'Not quite. Keep trying or skip.'; // read out by screen readers
  $('nudge').textContent = 'Not quite. Keep trying or skip.';
  buzz([20, 40, 20]);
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
  clearTimeout(pauseTimer);
  if (locked) return;
  if (hintShown) {
    hintShown = false;
    $('answer').classList.remove('is-wrong');
    $('feedback').textContent = '';
    $('nudge').textContent = '';
  }
  const { value } = e.target;
  if (!isExact(accepted, value)) return;
  const q = queue[index];
  if (!maybeUnfinished(accepted, value, q.name)) return solve(false);
  pauseTimer = setTimeout(() => {
    if (current === 'quiz' && !locked && !dialog.open && queue[index] === q && $('answer').value === value) solve(false);
  }, PAUSE_MS);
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
function fitToVisibleArea() { fitAboveKeyboard($('quiz')); }
watchViewport(fitToVisibleArea);
holdPageStill($('quiz'));
reopenOnTap($('answer'));

/* ---------- Quit and give-up dialog ---------- */

const dialog = $('quit-dialog');
const DIALOGS = {
  quit: { title: 'Quit this quiz?', text: 'Your progress will be lost.', confirm: 'Quit' },
  leave: LEAVE,
  giveup: { title: 'Give up?', text: 'You’ll see your results now, and the ones you missed.', confirm: 'Give up' },
};
let dialogMode = 'quit';

function openDialog(mode) {
  if (dialog.open) return;
  dialogMode = mode;
  fillDialog(dialog, DIALOGS[mode]);
  pauseClock();
  saveProgress();
  dialog.showModal();
}
$('giveup').onclick = () => openDialog(kept() ? 'leave' : 'giveup');

dialog.addEventListener('close', () => {
  const { returnValue } = dialog;
  const confirmed = returnValue === 'confirm';
  dialog.returnValue = '';
  if (confirmed) {
    if (dialogMode === 'giveup' || dialogMode === 'leave') { gaveUp = true; finish(); }
    else leaveTo('setup');
    return;
  }
  if (returnValue === 'save') { cancelAdvance(); leaveTo('setup'); return; }
  if (current !== 'quiz') return;
  if (remaining().length) resumeClock();
  focusWithKeyboard($('answer'));
});

/* ---------- Results ---------- */

function finish() {
  cancelAdvance();
  pauseClock();
  if (!practice) carryOn.clear(game.id);
  show('results');
  $('game-name').textContent = game ? (practice ? `${game.name} · practice` : game.name) : '';
  const total = queue.length;
  const missed = remaining();
  const found = total - missed.length;
  renderRecord(found, total);
  $('time').textContent = formatDuration(elapsed());
  // A count, as in the other quizzes: "182/197"
  $('score').textContent = total ? `${found}/${total}` : '–';
  $('score-detail').textContent = total ? '' : 'No flags loaded';

  let note = '';
  if (skippedImages.length) {
    const n = skippedImages.length;
    note = `${n} flag image${n > 1 ? 's' : ''} couldn’t be loaded and ${n > 1 ? 'were' : 'was'} skipped (${skippedImages.join(', ')}). `;
  }
  if (missed.length) note += 'Flags you missed. Tap one to read more on Wikipedia.';
  else if (total) note += 'You found every flag.';
  $('note').textContent = note;

  $('missed').replaceChildren(...missed.map(m => {
    const li = document.createElement('li');
    const img = document.createElement('img');
    img.src = flagUrl(m.code);
    img.alt = '';
    img.loading = 'lazy';
    const link = Object.assign(el('a', 'wiki-link'), { href: placeUrl(kindOf(m), m.name), target: '_blank', rel: 'noopener' });
    const text = el('span', 'missed-title');
    text.append(el('strong', '', m.name));
    // The last wrong guess, and a way to say it should have counted
    const typed = m.said?.at(-1);
    if (typed) {
      const small = el('small', 'missed-said', 'You said ');
      small.append(el('s', '', typed));
      text.append(small);
    }
    link.append(img, text, el('span', 'sr-only', '. Read more on Wikipedia'), icon('external', 'wiki-icon'));
    li.append(link);
    const count = countItButton({ game: game.id, name: m.name, typed });
    if (count) li.append(count);
    return li;
  }));
  $('retry').hidden = !missed.length;
}

// Save the round (not practice rounds) and say how it compares with the player's best.
function renderRecord(found, total) {
  const box = $('record');
  box.className = 'record';
  if (practice || !game || !total) {
    showComparison();
    box.textContent = practice ? 'Practice rounds aren’t saved.' : '';
    return;
  }
  // How each flag went, for play counts, A to Z (the round's own order is shuffled)
  const items = [...queue].sort((a, b) => a.name.localeCompare(b.name)).map(q => [q.name, q.done ? 'r' : 'm', q.said]);
  const { record, isBest, previousBest, saved } = saveResult(game.id, { found, total, ms: elapsed(), gaveUp, items });
  showComparison({ game: game.id, found, total, items });
  offerHomeScreen();
  if (!saved) { box.textContent = 'Results can’t be saved in this browser (it may be in private mode).'; return; }
  const plays = `Played ${record.plays} time${record.plays === 1 ? '' : 's'}`;
  if (isBest && previousBest) {
    box.classList.add('is-best');
    box.textContent = `New personal best. Previous: ${bestText({ best: previousBest }).replace('Best ', '')}. ${plays}.`;
  } else if (isBest) {
    box.textContent = `First result saved for this game. ${plays}.`;
  } else if (record.best) {
    box.textContent = `Your best: ${bestText(record).replace('Best ', '')}. ${plays}.`;
  } else {
    box.textContent = `No score saved this time. ${plays}.`;
  }
}

// "Practise missed flags" is a practice round of the flags you missed; "Play again" replays the whole game.
$('retry').onclick = () => { practice = true; startQuiz(shuffle(remaining().map(({ done, ...flag }) => flag))); };
$('again').onclick = () => startGame(game);
if ($('choose')) $('choose').onclick = () => { location.href = './'; }; // More Flags: the list of games

// The clock stops while the quiz is out of sight (another app, a call, a locked phone), so an
// interruption doesn't count against your time. It starts again when you come back.
let pausedWhileHidden = false;
document.addEventListener('visibilitychange', () => {
  if (current !== 'quiz') return;
  if (document.hidden) {
    if (runningSince) { pauseClock(); pausedWhileHidden = true; }
    saveProgress();
  } else if (pausedWhileHidden) {
    pausedWhileHidden = false;
    if (!dialog.open && remaining().length) resumeClock();
  }
});

// Escape during a quiz offers to give up (in the dialog, Escape closes it as usual).
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || current !== 'quiz' || dialog.open) return;
  e.preventDefault();
  openDialog(kept() ? 'leave' : 'giveup');
});

setUpPage();
renderGames();
applyTheme('flags');
addTopBar();
addAdvert();
addShare();
registerServiceWorker();
trackVisit();
