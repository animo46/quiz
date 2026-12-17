// The news quizzes (Quiz of the Year, Quiz of the Month): clues on stories in the news, one at a time, one guess
// each, sent with Enter as in Wiki Guesser, within the time allowed (30 seconds, or a minute in Quiz of the Year): when the time runs out, whatever is typed is sent.
// A close spelling or another name for the answer counts (news-match.js), and a wrong guess the player thinks they
// had can be marked "Close enough" for half a point. After each guess the answer is shown with the story's
// Wikipedia page.
//
// One go per device: the play is kept in this browser (playKey) from the first question, so a reload carries on
// where it stopped (the question that was showing counts as out of time) and a finished quiz can't be played
// again. At the end the player can add their score to the leaderboard (leaderboard.js), once, and can come back
// to see the board as often as they like.
//
// runNewsQuiz({
//   questions,  [{ d: '2026-03' or '2026-03-14', q: clue, answer, also: [other forms], page: Wikipedia title, s: its opening }]
//   id,         the quiz's id: its colour (theme.js) and where its results are saved
//   game,       the game id for results, play counts and the leaderboard ('year-2026', 'month-2026-11')
//   playKey,    where this device's play is kept
//   shareTitle, the share text's title ('Quiz of the Year 2026')
// })

import { prepareAll, isRight } from './news-match.js';
import { createResults } from './results.js';
import { registerServiceWorker } from './pwa.js';
import { addShare, SITE } from './share.js';
import { trackVisit, trackStart } from './telemetry.js';
import { applyTheme } from './theme.js';
import { fitAboveKeyboard, watchViewport, holdPageStill } from './keyboard.js';
import { hintMoreBelow } from './more-below.js';
import { wikiUrl } from './wiki.js';
import { icon } from './icons.js';
import { getBoard, submitScore } from './leaderboard.js';

/** "2026-03" -> "March"; "2026-03-14" -> "14 March" */
export const dateLabel = d => new Date(`${d.length === 7 ? `${d}-01` : d}T12:00:00Z`)
  .toLocaleDateString('en-GB', d.length === 7 ? { month: 'long', timeZone: 'UTC' } : { day: 'numeric', month: 'long', timeZone: 'UTC' });

export function runNewsQuiz({ questions: QUESTIONS, id, game: GAME, playKey: PLAY_KEY, shareTitle, seconds: SECONDS = 30 }) {

  const $ = id => document.getElementById(id);
  const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

  // A phone or tablet: the keyboard stays shut until the answer box is tapped, leaving room to read the question
  const TOUCH = window.matchMedia('(pointer: coarse)').matches;
  const results = createResults(`quiz:${id}:results`);
  const prepared = prepareAll(QUESTIONS);

  /* ---------- This device's one play, kept in the browser ---------- */

  // { v: 1, status: 'playing' | 'done', at, answered, startedAt, endedAt, rounds: [{ guess, correct, skipped, close, timeUp, ms }], sent }
  // A round's ms is the time spent on that question (at most the time allowed); their sum is the time shown and the
  // leaderboard's tiebreak, so time away between questions doesn't count.
  let play = null;

  function loadPlay() {
    try {
      const p = JSON.parse(localStorage.getItem(PLAY_KEY));
      if (p?.v === 1 && Array.isArray(p.rounds) && p.rounds.length === QUESTIONS.length) return p;
    } catch { /* storage blocked or corrupt */ }
    return null;
  }
  function savePlay() {
    try { localStorage.setItem(PLAY_KEY, JSON.stringify(play)); } catch { /* private mode: the play lasts this visit */ }
  }

  /* ---------- Screens and history ---------- */

  let current = 'setup';
  let pushed = false; // true while we hold an extra history entry for the quiz or results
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
  function enter(screen) {
    if (!pushed) { history.pushState({ quiz: true }, ''); pushed = true; }
    show(screen);
  }

  function leaveTo(screen) {
    if (pushed) { pushed = false; pendingScreen = screen; history.back(); }
    else show(screen);
  }

  window.addEventListener('popstate', () => {
    if (pendingScreen) { const s = pendingScreen; pendingScreen = null; show(s); return; }
    if (!pushed) return;
    if (current === 'quiz') { history.pushState({ quiz: true }, ''); openDialog(); return; }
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

  function modeButton(title, detail, label, onclick) {
    const btn = el('button', 'mode mode-main');
    btn.type = 'button';
    const text = el('span', 'game-text');
    text.append(el('span', 'game-title', title));
    if (detail) text.append(el('span', 'game-best', detail));
    btn.append(text, icon('arrow', 'arrow'));
    btn.setAttribute('aria-label', label);
    btn.onclick = onclick;
    return btn;
  }

  // Play, Carry on, or (once played) the score and the way to the leaderboard
  function renderSetup() {
    play = loadPlay() || play;
    let btn;
    if (!play) {
      btn = modeButton('Play', '', `Play, ${QUESTIONS.length} questions, ${SECONDS} seconds each`, start);
      const count = el('span', 'game-detail', String(QUESTIONS.length));
      count.setAttribute('aria-hidden', 'true');
      btn.querySelector('.arrow').before(count);
    } else if (play.status === 'playing') {
      btn = modeButton('Carry on', `Question ${play.at + 1} of ${QUESTIONS.length}`, `Carry on from question ${play.at + 1}`, resume);
    } else {
      const s = scoreOf(play.rounds);
      btn = modeButton('Leaderboard', `You scored ${points(s)}/${QUESTIONS.length}`, `See the leaderboard. You scored ${pointsLabel(s)} out of ${QUESTIONS.length}`, () => { renderResults(); enter('results'); });
    }
    $('feature-modes').replaceChildren(btn);
  }

  function start() {
    play = {
      v: 1, status: 'playing', at: 0, answered: false, startedAt: Date.now(), endedAt: null, sent: false,
      rounds: QUESTIONS.map(() => ({ guess: '', correct: false, skipped: false, close: false, timeUp: false })),
    };
    savePlay();
    trackStart(GAME);
    enter('quiz');
    showQuestion();
  }

  // After a reload: the question that was showing has had its time
  function resume() {
    enter('quiz');
    if (play.answered) return showReveal();
    showQuestion({ timedOut: true });
  }

  /* ---------- Quiz ---------- */

  const scoreOf = rounds => rounds.reduce((n, r) => n + (r.correct ? 1 : r.close ? 0.5 : 0), 0);
  const score = () => scoreOf(play.rounds);
  // Time on the questions: a question answered before this was recorded counts as the full time
  const LIMIT_MS = SECONDS * 1000;
  const questionMs = () => play.rounds.reduce((t, r, i) =>
    t + (r.ms ?? (i < play.at || (i === play.at && play.answered) ? LIMIT_MS : 0)), 0);


  function updateBar() {
    $('progress').textContent = `${play.at + 1} of ${QUESTIONS.length}`;
    $('progress').setAttribute('aria-label', `Question ${play.at + 1} of ${QUESTIONS.length}`);
    $('score-now').textContent = `Score ${points(score())}`;
    $('score-now').setAttribute('aria-label', `Score ${pointsLabel(score())}`);
  }

  function showQuestion({ timedOut = false } = {}) {
    const q = QUESTIONS[play.at];
    play.answered = false;
    savePlay();
    $('clues-title').textContent = dateLabel(q.d);
    $('question').textContent = q.q;
    $('clues').hidden = false;
    $('clues').scrollTop = 0;
    $('reveal').hidden = true;
    $('answer-area').hidden = false;
    $('next-area').hidden = true;
    $('timer-bar').hidden = false;
    $('answer').value = '';
    $('answer').readOnly = false;
    $('feedback').textContent = '';
    updateBar();
    if (timedOut) return answer('time');
    startTimer();
    if (!TOUCH) $('answer').focus();
  }

  /* The time allowed: a bar that empties and the seconds left, red for the last ten */
  let deadline = 0;
  let shownAt = 0;
  let ticker = null;
  function startTimer() {
    stopTimer();
    shownAt = performance.now();
    deadline = shownAt + SECONDS * 1000;
    tick();
    ticker = setInterval(tick, 200);
  }
  function stopTimer() { clearInterval(ticker); ticker = null; $('quiz').classList.remove('is-low'); }
  // Time spent on the question showing; a timed-out one (or one left by a reload) counts as the full time
  const spentMs = timeUp => timeUp ? LIMIT_MS : Math.min(LIMIT_MS, Math.round(performance.now() - shownAt));
  function tick() {
    const left = Math.max(0, deadline - performance.now());
    const secs = Math.ceil(left / 1000);
    $('time-left').textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    $('time-left').setAttribute('aria-label', `${secs} seconds left`);
    $('timer-fill').style.transform = `scaleX(${left / (SECONDS * 1000)})`;
    const low = secs <= 10;
    $('timer-bar').classList.toggle('is-low', low);
    $('time-left').classList.toggle('is-low', low);
    $('quiz').classList.toggle('is-low', low);
    // A spoken warning at ten seconds for screen readers
    if (secs === 10 && $('feedback').textContent === '') $('feedback').textContent = '10 seconds left';
    if (left <= 0) {
      stopTimer();
      // Time's up: whatever is typed is the guess
      const value = $('answer').value;
      answer(value.trim() ? (isRight(prepared, play.at, value) ? 'correct' : 'wrong') : 'time', { timeUp: true });
    }
  }

  function answer(kind, { timeUp = kind === 'time' } = {}) {
    if (play.answered) return;
    stopTimer();
    const r = play.rounds[play.at];
    r.guess = $('answer').value.trim();
    r.correct = kind === 'correct';
    r.skipped = kind === 'skip';
    r.timeUp = timeUp && !r.correct;
    r.ms = spentMs(timeUp);
    play.answered = true;
    savePlay();
    navigator.vibrate?.(r.correct ? 25 : [20, 40, 20]);
    showReveal();
  }

  function showReveal() {
    const q = QUESTIONS[play.at];
    const r = play.rounds[play.at];
    const last = play.at === QUESTIONS.length - 1;
    renderVerdict();
    $('reveal-title').textContent = q.answer;
    $('asked').textContent = q.q;
    $('snippet').textContent = q.s;
    $('wiki-link').href = wikiUrl(q.page);
    $('clues').hidden = true;
    $('timer-bar').hidden = true;
    $('reveal').hidden = false;
    $('reveal').scrollTop = 0;
    $('answer-area').hidden = true;
    $('next-area').hidden = false;
    $('next').textContent = last ? 'See results' : 'Next question';
    // A wrong guess can be counted as close enough, for half a point, if the player thinks they had it
    $('close').hidden = r.correct || r.skipped || !r.guess;
    updateClose();
    updateBar();
    // The keyboard closes so the answer can be read; Next takes focus for Enter
    $('answer').blur();
    $('next').focus({ preventScroll: true });
  }

  function renderVerdict() {
    const r = play.rounds[play.at];
    $('verdict').className = `verdict ${r.correct ? 'is-correct' : r.close ? 'is-close' : 'is-wrong'}`;
    $('verdict').textContent = r.correct ? `Correct. Score ${points(score())}`
      : r.skipped ? 'Skipped'
      : !r.guess ? 'Time’s up'
      : r.close ? `Close enough: half a point. You guessed “${r.guess}”`
      : `${r.timeUp ? 'Time’s up. ' : 'Not quite. '}You guessed “${r.guess}”`;
  }

  function updateClose() {
    const on = play.rounds[play.at].close;
    $('close').setAttribute('aria-pressed', String(on));
    $('close-text').textContent = on ? '½ point added' : 'Close enough';
    $('close').setAttribute('aria-label', on ? 'Close enough: half a point added. Tap to take it back' : 'Close enough: add half a point');
  }

  $('close').onclick = () => {
    const r = play.rounds[play.at];
    if (!play.answered || r.correct || r.skipped || !r.guess) return;
    r.close = !r.close;
    savePlay();
    renderVerdict();
    updateClose();
    updateBar();
    navigator.vibrate?.(r.close ? 15 : 0);
  };

  // Enter (the key or the button) is the one guess: nothing is submitted until then, or until time runs out
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    if (play.answered) return;
    const value = $('answer').value;
    if (!value.trim()) return;
    answer(isRight(prepared, play.at, value) ? 'correct' : 'wrong');
  });

  $('skip').onclick = () => answer('skip');
  for (const id of ['skip', 'enter']) $(id).addEventListener('mousedown', e => e.preventDefault());

  $('next').onclick = () => {
    if (play.at === QUESTIONS.length - 1) return finish();
    play.at++;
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

  /* ---------- Ending early ---------- */

  // One go only, so quitting ends the quiz: the score so far is final. The clock keeps running meanwhile.
  const dialog = $('quit-dialog');
  function openDialog() { if (!dialog.open) dialog.showModal(); }
  $('quit').onclick = openDialog;
  $('quit').addEventListener('mousedown', e => e.preventDefault());

  dialog.addEventListener('close', () => {
    const confirmed = dialog.returnValue === 'confirm';
    dialog.returnValue = '';
    if (current !== 'quiz') return;
    if (confirmed) {
      if (!play.answered) {
        stopTimer();
        const r = play.rounds[play.at];
        r.guess = '';
        r.skipped = true;
        r.ms = spentMs(false);
      }
      for (let i = play.at + 1; i < QUESTIONS.length; i++) play.rounds[i].skipped = true;
      return finish();
    }
    (play.answered ? $('next') : TOUCH ? null : $('answer'))?.focus();
  });

  // Escape during the quiz offers to end it (in the dialog, Escape closes it as usual)
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || current !== 'quiz' || dialog.open) return;
    e.preventDefault();
    openDialog();
  });

  /* ---------- Results and the leaderboard ---------- */

  function finish() {
    stopTimer();
    const found = score();
    const total = QUESTIONS.length;
    play.status = 'done';
    play.endedAt = Date.now();
    savePlay();
    const wrong = play.rounds.filter(r => !r.correct && !r.skipped && !r.close).length;
    // How each question went, for play counts. Ending early marks the rest skipped; those never shown have no time.
    const items = play.rounds.map((r, i) => [QUESTIONS[i].answer,
      r.correct ? 'r' : r.close ? 'c' : r.skipped ? (r.ms == null ? 'm' : 's') : r.guess ? 'w' : r.timeUp ? 't' : 'm',
      r.guess && (!r.correct || r.guess.toLowerCase() !== QUESTIONS[i].answer.toLowerCase()) ? [r.guess] : []]); // wrong, or a near-miss spelling
    results.saveResult(GAME, { found, wrong, total, ms: questionMs(), items });
    renderResults();
    // Back from the results goes to the start screen
    show('results');
  }

  const timeText = ms => {
    const s = Math.round(ms / 1000);
    return s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  function renderResults() {
    const total = QUESTIONS.length;
    $('score').textContent = `${points(score())}/${total}`;
    $('final-note').textContent = 'You’ve had your go on this device. You can come back to see the leaderboard any time.';

    // Every question, with the answer linking to its story on Wikipedia
    $('summary').replaceChildren(...play.rounds.map((r, i) => {
      const q = QUESTIONS[i];
      const li = el('li', r.correct ? 'is-correct' : r.close ? 'is-close' : 'is-wrong');
      const mark = el('span', 'mark', r.correct ? '✓' : r.close ? '½' : '✗');
      mark.setAttribute('aria-label', r.correct ? 'Correct' : r.close ? 'Close enough, half a point' : 'Missed');
      const text = el('span', 'summary-text');
      const link = el('a', 'summary-link', q.answer);
      link.href = wikiUrl(q.page);
      link.target = '_blank';
      link.rel = 'noopener';
      text.append(el('span', 'summary-month muted', dateLabel(q.d)), link);
      if (!r.correct) text.append(el('span', 'summary-guess muted', r.guess ? `You guessed “${r.guess}”` : r.timeUp ? 'Time’s up' : 'Skipped'));
      li.append(mark, text);
      return li;
    }));
    loadBoard();
  }

  /* ---------- Share: the score, leaderboard place and a square per question ---------- */

  let board = null; // the leaderboard as last loaded, for the player's place in the share text
  // Green right, yellow close enough, red a wrong guess, white skipped or out of time with nothing typed
  const SQUARES = r => r.correct ? '🟩' : r.close ? '🟨' : r.guess && !r.skipped ? '🟥' : '⬜';
  function shareText() {
    const rank = board?.mine?.rank ? ` | #${board.mine.rank} of ${board.players.toLocaleString('en-GB')}` : '';
    const rows = [];
    for (let i = 0; i < play.rounds.length; i += 10) rows.push(play.rounds.slice(i, i + 10).map(SQUARES).join(''));
    return [`${SITE} | ${shareTitle}`, `${points(score())}/${QUESTIONS.length}${rank}`, '', ...rows].join('\n');
  }
  const share = addShare({ text: shareText, inline: true });

  async function loadBoard() {
    $('board-form').hidden = Boolean(play.sent);
    $('board-status').textContent = 'Loading the leaderboard…';
    $('board-refresh').hidden = true;
    try {
      showBoard(await getBoard(GAME));
    } catch (err) {
      console.warn('Leaderboard failed to load', err);
      $('board-status').textContent = 'The leaderboard couldn’t be loaded. Check your connection and try again.';
      $('board-refresh').hidden = false;
    }
  }

  function showBoard(data) {
    board = data;
    share.refresh();
    // The server knows this browser has already sent a score (say, from before a reload)
    if (data.mine?.name) { play.sent = true; savePlay(); }
    $('board-form').hidden = Boolean(play.sent);
    $('board-refresh').hidden = false;
    const n = data.players;
    $('board-status').textContent = !n ? 'No scores yet. Be the first on the board.'
      : `${n.toLocaleString('en-GB')} ${n === 1 ? 'player' : 'players'}${data.mine?.rank ? `. You’re number ${data.mine.rank}` : ''}.`;
    const row = (rank, e) => {
      const li = el('li', e.me ? 'is-me' : '');
      li.append(el('span', 'board-rank', String(rank)), el('span', 'board-who', e.name), el('span', 'board-score', `${points(e.halves / 2)}/${e.total}`), el('span', 'board-time muted', timeText(e.ms)));
      li.setAttribute('aria-label', `${rank}. ${e.name}${e.me ? ' (you)' : ''}: ${pointsLabel(e.halves / 2)} out of ${e.total}, in ${timeText(e.ms)}`);
      return li;
    };
    const items = data.top.map((e, i) => row(i + 1, e));
    // Below the top 50: this player's own place
    if (data.mine?.rank && !data.top.some(e => e.me)) {
      items.push(el('li', 'board-gap', '…'), row(data.mine.rank, { ...data.mine, me: true }));
    }
    $('board-list').replaceChildren(...items);
  }

  $('board-refresh').onclick = loadBoard;

  $('board-form').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('lb-tag').value.replace(/\s+/g, ' ').trim();
    const error = $('board-error');
    error.hidden = true;
    if (!name) { error.textContent = 'Type something to show on the board.'; error.hidden = false; return; }
    $('board-send').disabled = true;
    try {
      const data = await submitScore(GAME, { name, found: score(), total: QUESTIONS.length, ms: questionMs() });
      play.sent = true;
      savePlay();
      $('lb-tag').blur();
      showBoard(data);
    } catch (err) {
      if (err.status === 409) { play.sent = true; savePlay(); loadBoard(); return; }
      error.textContent = err.status === 422
        ? 'That can’t go on the board. Use up to 20 letters, numbers and spaces, with no links, and keep it friendly.'
        : 'Your score couldn’t be sent. Check your connection and try again.';
      error.hidden = false;
    } finally {
      $('board-send').disabled = false;
    }
  });

  /* ---------- Start ---------- */

  play = loadPlay();
  renderSetup();
  applyTheme(id);
  hintMoreBelow(document.getElementById('results'));
  registerServiceWorker();
  trackVisit();
}
