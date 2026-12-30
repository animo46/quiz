// Quizzes played one question at a time: Famous Artworks, in rounds, and the quizzes with five clues (five-clues.js), for as long as you like. (Wiki Guesser came first and has
// its own copy of the same screens; css/rounds.css is shared.) The page needs only a stub index.html: this builds
// the setup, quiz and results screens.
//
// A question can have stages: more of it is shown at each one, and a right answer is worth less. Guesses are
// submitted with Enter, as a guess can't be taken back. After each question comes the answer.
//
// startRounds({
//   title, intro, back, backLabel    the setup screen. credit: optional HTML under the button
//   featureTitle, featureText        the block with the start button (the text is optional)
//   learn: { href, text }            optional: a link to the quiz's learning page, under it
//   game, gameName, round            the id results are saved under, its name, and how many questions a round has
//   entries                          [{ id, title, forms, … }]: `forms` are the accepted answers
//   word, words                      'artwork', 'artworks'
//   results                          a store from createResults()
//   wiki: e => article title
//   stages                           how many stages a question has
//   worth: stage => points           what a right answer is worth at each (stage 0 is the first)
//   heading: (stage, e) => text      above the question
//   question(box, e, stage)          draws the question
//   more: stage => text              the button that moves on a stage; at the last, null leaves it out, and any text
//                                    is a button that shows the answer
//   keepGuessing: true               a wrong guess moves on a stage; otherwise it ends the question
//   ask: (e, typed) => text         optional: a question about a guess that's nearly there (which part?), which costs nothing
//   close: true                      a wrong guess can be counted as close enough, for half a point
//   skip: true                       a skip button beside the answer box
//   answer(box, e)                   draws what's under the answer's title
//   preload(e)                       optional: fetches the next question's pictures early
//   endless: true                    no rounds: one random question after another for as long as the player likes (`round`
//                                    is 1). The ones done are kept in this browser and don't come up again until they've
//                                    all been done, or the player starts again. Leaving needs no warning: the question
//                                    on screen is there on the way back
//   pick: (ids, n) => entries        optional: chooses a round's questions from the ids (the ones not asked lately come
//                                    first), for a quiz that makes each question up from its entry. Each needs a `key`,
//   entry: key => entry              which gets the same question back when a round is carried on
//   judge: (e, typed) => boolean     optional: whether a guess is right, instead of matching it with `forms`
//   second(e, typed)                 optional: a second question about the answer, with a choice of options, for another
//                                    point. Returns { title, about?, heading, options: [text], right: index, note, wiki, missed }:
//                                    `about` is a line under the title, `note` is shown once it's answered, and `missed` goes in
//                                    the results if it was wrong. `typed` is the right guess, or null
//   home                             optional: the page with this game's start button, for a mode of another quiz. There's
//                                    no setup screen then: the round starts straight away (?new starts a fresh one)
//   once: { saved(), keep(state) }   optional: a single question that can only be played once (a daily game). saved() gives
//                                    back what keep() was given, or null. Once it's done, the page shows how it went.
//                                    Leaving needs no warning. Goes with `home`, and:
//   slot                             the name an unfinished one is kept under, so each day has its own
//   bar                              what the bar at the top says, instead of "1 of 10"
//   doneTitle, again: { text, href } the results screen's heading, and its button instead of Play again
//   shareText()                      the text to share
//   tick: q => boolean               optional: which questions count towards an achievement, by their ids. `q` has `e`, `points`
//                                    and so on (see achievements.js)
//   named: true                      the share text gives the game's name as well as the quiz's
// })

import { MATCH, prepare, matchName } from './names.js';
import { ICONS, icon } from './icons.js';
import { learnLink } from './shell.js';
import { wikiUrl } from './wiki.js';
import { registerServiceWorker } from './pwa.js';
import { addShare } from './share.js';
import { addAdvert } from './advert.js';
import { trackVisit, trackStart } from './telemetry.js';
import { applyTheme, pageQuizId } from './theme.js';
import { wayBackHtml, coveredByWayBack } from './way-back.js';
import { addTopBar } from './account.js';
import { fitAboveKeyboard, watchViewport, holdPageStill } from './keyboard.js';
import { offerHomeScreen } from './home-screen.js';
import { createCarryOn, progressText, fillDialog, LEAVE } from './carry-on.js';
import { countItButton } from './count-it.js';
import { buzz } from './settings.js';

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ESC[c]);

// A phone or tablet: the keyboard stays shut until the answer box is tapped, leaving room for the question
const TOUCH = window.matchMedia('(pointer: coarse)').matches;

/** 7 → "7", 7.5 → "7½", 0.5 → "½" */
const half = n => (n % 1 ? `${Math.floor(n) || ''}½` : String(n));
const spoken = n => (n % 1 ? (n < 1 ? 'half' : `${Math.floor(n)} and a half`) : String(n));
const pointsText = n => (n === 0.5 ? 'half a point' : `${half(n)} ${n === 1 ? 'point' : 'points'}`);

const BIG = 'viewBox="3 3 18 18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false"';

function buildScreens(c) {
  document.body.dataset.screen = 'setup';
  document.body.insertAdjacentHTML('afterbegin', `
<main class="screen" id="setup">
  <header class="top">
    <a class="icon-btn" href="${esc(c.back)}" aria-label="${esc(c.backLabel)}">${ICONS.back}</a>
    <h1>${esc(c.title)}</h1>
  </header>
  <p class="intro">${esc(c.intro)}</p>
  <section class="feature" aria-labelledby="feature-title">
    <h2 id="feature-title">${esc(c.featureTitle)}</h2>
    ${c.featureText ? `<p>${esc(c.featureText)}</p>` : ''}
    <div class="feature-modes" id="feature-modes"></div>
  </section>
  ${learnLink(c.learn)}
  ${c.credit ? `<p class="credit muted">${c.credit}</p>` : ''}
  <p class="center-row"><button class="link-btn muted-link" type="button" id="clear-results" hidden>${c.endless ? 'Start again' : 'Clear saved results'}</button></p>
</main>

<main class="quiz" id="quiz" hidden>
  <header class="qbar">
    <button class="giveup" type="button" id="quit">${ICONS.close} Quit</button>
    <span class="progress" id="progress"></span>
    <span class="left" id="score-now"></span>
  </header>
  <section class="clues" id="clues" aria-labelledby="clues-title">
    <h2 class="clues-title" id="clues-title"></h2>
    <div class="question" id="question"></div>
  </section>
  <section class="reveal" id="reveal" aria-live="polite" hidden>
    <p class="verdict" id="verdict"></p>
    <h2 class="reveal-title" id="reveal-title"></h2>
    <div class="reveal-body" id="reveal-body"></div>
    <a class="wiki-link" id="wiki-link" target="_blank" rel="noopener">Read on Wikipedia${ICONS.external}<span class="sr-only"> (opens in a new tab)</span></a>
  </section>
  <div class="answer" id="answer-area">
    <p class="said" id="said" aria-live="polite"></p>
    <button class="btn more-btn" type="button" id="more"></button>
    <p class="enter-hint" id="enter-hint">Press Enter to submit your answer</p>
    <form id="form" class="entry-bar" autocomplete="off">
      ${c.skip ? `<button class="bar-btn skip" type="button" id="skip">Skip</button>` : ''}
      <input type="text" id="answer" placeholder="Type your answer"
             autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false"
             enterkeyhint="go" aria-autocomplete="none" aria-label="Your answer" aria-describedby="enter-hint"
             data-lpignore="true" data-1p-ignore data-form-type="other">
      <button class="bar-btn enter" type="submit" id="enter">Enter<svg class="icon" ${BIG}><path d="M19 6v7.5H6.5M11 9l-4.5 4.5 4.5 4.5"/></svg></button>
    </form>
  </div>
  <div class="answer next-row" id="next-area" hidden>
    <button class="btn close-btn" type="button" id="close" aria-pressed="false"></button>
    <button class="btn btn-primary" type="button" id="next"></button>
  </div>
</main>

<main class="screen" id="results" hidden>
  <header class="top"><h2 class="page-title">${c.endless ? `All ${c.entries.length} done` : esc(c.doneTitle || 'Round complete')}</h2></header>
  <p class="game-name" id="game-name"></p>
  <div class="stats">
    <div class="stat"><span class="stat-label muted">Score</span><span class="stat-value" id="score"></span></div>
  </div>
  ${c.endless ? `<div class="stats stats-small">
    <div class="stat"><span class="stat-label muted">Average</span><span class="stat-value" id="average"></span></div>
    <div class="stat"><span class="stat-label muted">Full marks</span><span class="stat-value" id="full-marks"></span></div>
    <div class="stat"><span class="stat-label muted">Missed</span><span class="stat-value" id="missed"></span></div>
  </div>` : `<div class="stats stats-small" aria-label="All your rounds">
    <div class="stat"><span class="stat-label muted">Top score</span><span class="stat-value" id="top-score"></span></div>
    <div class="stat"><span class="stat-label muted">Average</span><span class="stat-value" id="average"></span></div>
    <div class="stat"><span class="stat-label muted">Played</span><span class="stat-value" id="played"></span></div>
  </div>`}
  <p class="record" id="record" aria-live="polite"></p>
  <div class="startbar stack">
    ${c.again ? `<a class="btn btn-primary btn-block" id="again" href="${esc(c.again.href)}">${esc(c.again.text)}</a>`
    : `<button class="btn btn-primary btn-block" type="button" id="again">${c.endless ? 'Start again' : 'Play again'}</button>`}
    ${coveredByWayBack(c.back) || c.again?.href === c.back ? '' : `<a class="btn btn-block" href="${esc(c.back)}">${esc(c.backLabel)}</a>`}
    ${wayBackHtml()}
  </div>
  <ol class="summary" id="summary"></ol>
</main>

<dialog id="quit-dialog" aria-labelledby="dialog-title">
  <form method="dialog">
    <h2 id="dialog-title"></h2>
    <p class="muted" id="dialog-text"></p>
    <div class="dialog-actions">
      <button class="btn btn-primary" value="keep">Keep going</button>
      <button class="btn btn-danger" value="confirm" id="dialog-confirm">Quit</button>
    </div>
  </form>
</dialog>`);
}

export function startRounds(config) {
  buildScreens(config);
  const { entries, results, stages, worth, game, endless, once, slot = game } = config;
  const max = worth(0) + (config.second ? 1 : 0);
  const byId = new Map(entries.map(e => [e.id, { ...e, prepared: prepare(e.forms) }]));
  const carryOn = createCarryOn(pageQuizId());
  // Questions are kept by id, or by key in a quiz that makes them up
  const keyOf = e => e.key || e.id;
  const entryFor = key => (config.entry ? config.entry(key) : byId.get(key));

  /* ---------- Choosing questions ---------- */

  // Every question comes up before any of them comes round again: the ones asked so far are kept in this browser
  const SEEN = `quiz:${pageQuizId()}:seen`;
  const shuffle = list => {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };

  // Endless: { [id]: points } for every question done, kept in this browser
  const DONE = `quiz:${pageQuizId()}:done`;
  let done = {};
  function loadDone() {
    try { done = JSON.parse(localStorage.getItem(DONE)) || {}; } catch { /* storage blocked: only while the page is open */ }
  }
  function keepDone() {
    try { localStorage.setItem(DONE, JSON.stringify(done)); } catch { /* not kept */ }
  }
  const undone = () => [...byId.keys()].filter(id => !(id in done));
  const doneCount = () => byId.size - undone().length;

  function draw() {
    if (endless) return shuffle(undone()).slice(0, 1).map(entryFor);
    let seen = [];
    try { seen = JSON.parse(localStorage.getItem(SEEN)) || []; } catch { /* storage blocked: any will do */ }
    const fresh = shuffle([...byId.keys()].filter(id => !seen.includes(id)));
    const rest = shuffle([...byId.keys()].filter(id => seen.includes(id)));
    const order = [...fresh, ...rest];
    const entriesPicked = config.pick ? config.pick(order, config.round) : order.slice(0, config.round).map(entryFor);
    const picks = entriesPicked.map(e => e.id);
    // Once they've run out, start again from this round
    const now = fresh.length > config.round ? [...seen, ...picks] : picks;
    try { localStorage.setItem(SEEN, JSON.stringify(now)); } catch { /* not kept */ }
    return shuffle(entriesPicked);
  }

  /* ---------- Screens and history ---------- */

  let current = 'setup';
  let pushed = false; // true while we hold an extra history entry for the quiz
  let pendingScreen = null;

  function show(screen) {
    if (screen === 'setup' && config.home) { goHome(); return; }
    current = screen;
    document.body.dataset.screen = screen;
    for (const id of ['setup', 'quiz', 'results']) $(id).hidden = id !== screen;
    if (screen === 'setup') renderSetup();
    window.scrollTo(0, 0);
    if (screen === 'quiz') fit();
  }

  // Back to the quiz this is a mode of: the page before this one, if that's where the player came from
  function goHome() {
    const home = new URL(config.home, location.href);
    let from = '';
    try { from = document.referrer && new URL(document.referrer).href; } catch { /* opened directly */ }
    // (A page with a game each, such as a daily one, is at the same address as its list but for the query)
    if (from === home.href && history.length > 1) history.back();
    else location.replace(home);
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
    if (current === 'quiz' && !endless && !once) { history.pushState({ quiz: true }, ''); offerToLeave(); return; }
    pushed = false;
    show('setup');
  });

  /* ---------- Setup ---------- */

  function modeButton({ title, detail, best }, main, onclick) {
    const btn = el('button', main ? 'mode mode-main' : 'mode');
    btn.type = 'button';
    const text = el('span', 'game-text');
    text.append(el('span', 'game-title', title));
    if (detail) text.append(el('span', 'game-detail', detail));
    if (best) text.append(el('span', 'game-best', best));
    btn.append(text, icon('arrow', 'arrow'));
    btn.onclick = onclick;
    return btn;
  }

  function renderSetup() {
    if (endless) { renderEndlessSetup(); return; }
    const record = results.getRecord(game);
    const best = record?.best ? `Best ${half(record.best.found)}/${record.best.total}` : '';
    const saved = savedRound();
    $('feature-modes').replaceChildren(...(saved
      ? [modeButton({ title: 'Carry on', detail: progressText(saved), best }, true, () => startRound(saved)),
        modeButton({ title: 'Start again' }, false, () => startRound())]
      : [modeButton({ title: 'Play', best }, true, () => startRound())]));
    $('clear-results').hidden = !results.hasResults();
  }

  function renderEndlessSetup() {
    loadDone();
    const count = doneCount();
    const all = count === byId.size;
    $('feature-modes').replaceChildren(modeButton({
      title: all ? 'See your score' : count || savedRound() ? 'Carry on' : 'Play',
      detail: count ? `${count} of ${byId.size} done` : '',
    }, true, () => (all ? finishAll() : startRound(savedRound()))));
    $('clear-results').hidden = !count;
  }

  /* ---------- Quiz ---------- */

  let round = [];        // [{ e, stage, guesses, result, points }]; result: '' until answered, then right, close, wrong or skip
  let at = 0;            // the question on screen
  let startedAt = 0;     // for the time taken, which is saved but not shown
  let elapsedBefore = 0;

  const sum = list => list.reduce((n, points) => n + points, 0);
  const score = () => (endless ? sum(Object.values(done)) : sum(round.map(q => q.points)));
  const elapsed = () => elapsedBefore + performance.now() - startedAt;
  const isLast = q => q.stage >= stages - 1;
  // Answered, with the second question if there is one: q.second is that question, q.choice the option picked
  const isDone = q => Boolean(q.result) && (!q.second || q.choice !== undefined);
  const titleOf = q => q.second?.title || q.e.title;
  const wikiOf = q => q.second?.wiki || config.wiki(q.e);

  function startRound(saved) {
    if (saved) {
      const { state } = saved;
      round = state.questions.map(([id, stage, guesses, result, points, more]) => ({ e: entryFor(id), stage, guesses, result, points, ...more }));
      at = round.findIndex(q => !isDone(q));
      if (at < 0) at = round.length - 1;
    } else {
      carryOn.clear(slot);
      round = draw().map(e => ({ e, stage: 0, guesses: [], result: '', points: 0 }));
      at = 0;
      trackStart(game);
    }
    elapsedBefore = saved?.ms || 0;
    startedAt = performance.now();
    enterQuiz();
    if (once && round[at].result) { showReveal(); updateBar(); }
    else if (isDone(round[at])) finish(); else if (round[at].result) { showReveal(); updateBar(); } else showQuestion();
  }

  // The round as it was left, or null. Not if its questions have changed since.
  function savedRound() {
    const saved = carryOn.get(slot);
    return saved?.state.questions?.length === config.round && saved.state.questions.every(([id]) => entryFor(id) && !(id in done)) ? saved : null;
  }

  const packed = () => round.map(q => [keyOf(q.e), q.stage, q.guesses, q.result, q.points, ...(q.second ? [{ second: q.second, choice: q.choice }] : [])]);

  function saveProgress() {
    if (current !== 'quiz' || (once && round[0].result)) return;
    const answered = round.filter(isDone).length;
    if (endless ? answered : !round[0].result && !round[0].stage) return;
    carryOn.save(slot, {
      ms: elapsed(), done: answered, total: round.length,
      state: { questions: packed() },
    });
  }
  const kept = () => Boolean(carryOn.get(slot));

  function updateBar() {
    const number = endless ? doneCount() + (round[at].result ? 0 : 1) : at + 1;
    const of = endless ? byId.size : round.length;
    $('progress').textContent = config.bar || `${number} of ${of}`;
    if (!config.bar) $('progress').setAttribute('aria-label', `Question ${number} of ${of}`);
    $('score-now').hidden = Boolean(once); // it's all in the heading
    $('score-now').textContent = `Score ${half(score())}`;
    $('score-now').setAttribute('aria-label', `Score ${spoken(score())}`);
  }

  function showQuestion() {
    $('clues').hidden = $('answer-area').hidden = false;
    $('reveal').hidden = $('next-area').hidden = true;
    $('answer').value = '';
    $('said').textContent = '';
    showStage();
    updateBar();
    if (endless) saveProgress(); // the same question is there on the way back
    if (at + 1 < round.length) config.preload?.(round[at + 1].e);
    if (!TOUCH) $('answer').focus();
  }

  // The question as far as it's been shown
  function showStage() {
    const q = round[at];
    $('clues-title').textContent = config.heading(q.stage, q.e);
    config.question($('question'), q.e, q.stage);
    $('clues').scrollTop = q.stage ? $('clues').scrollHeight : 0;
    const more = config.more(q.stage);
    $('more').hidden = !more;
    $('more').textContent = more || '';
  }

  function nextStage() {
    round[at].stage++;
    showStage();
    saveProgress();
  }

  $('more').onclick = () => {
    $('said').textContent = '';
    if (isLast(round[at])) finishQuestion('skip'); else nextStage();
  };

  /** Right if it's one of the answer's forms, or a small slip from one that isn't another answer in the game. */
  function isRight(e, typed) {
    if (config.judge) return config.judge(e, typed);
    const match = matchName(e.prepared, typed);
    if (match !== MATCH.CLOSE) return match === MATCH.EXACT;
    return ![...byId.values()].some(other => other !== e && matchName(other.prepared, typed) === MATCH.EXACT);
  }

  // Enter (the key or the button): nothing is submitted until then
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const q = round[at];
    const typed = $('answer').value.trim();
    if (!typed || q.result) return;
    const right = isRight(q.e, typed);
    const ask = !right && config.ask?.(q.e, typed);
    if (ask) { $('said').textContent = ask; return; }
    q.guesses.push(typed);
    if (right) finishQuestion('right');
    else if (config.keepGuessing && !isLast(q)) {
      $('answer').value = '';
      $('said').textContent = `Not “${typed}”. Here’s another clue.`;
      buzz([20, 40, 20]);
      nextStage();
    } else finishQuestion('wrong');
  });
  if (config.skip) $('skip').onclick = () => finishQuestion('skip');
  for (const id of ['skip', 'enter', 'more']) $(id)?.addEventListener('mousedown', e => e.preventDefault()); // keep the keyboard as it is

  function finishQuestion(result) {
    const q = round[at];
    q.result = result;
    q.points = result === 'right' ? worth(q.stage) : 0;
    if (config.second) q.second = config.second(q.e, result === 'right' ? q.guesses.at(-1) : null);
    if (endless) recordQuestion(q);
    if (once) recordOnce(q);
    showReveal();
    updateBar();
    saveProgress();
    buzz(result === 'right' ? 25 : [20, 40, 20]);
  }

  function showReveal() {
    const q = round[at];
    renderVerdict();
    $('reveal-title').textContent = titleOf(q);
    if (q.second) renderSecond(); else config.answer($('reveal-body'), q.e);
    $('wiki-link').href = wikiUrl(wikiOf(q));
    $('clues').hidden = $('answer-area').hidden = true;
    $('reveal').hidden = false;
    $('wiki-link').hidden = $('next-area').hidden = !isDone(q);
    $('reveal').scrollTop = 0;
    $('next').textContent = endless && !undone().length ? 'See your score' : !endless && at === round.length - 1 ? 'See results' : `Next ${config.word}`;
    $('close').hidden = !config.close || q.result !== 'wrong';
    updateClose();
    // The keyboard closes so the answer can be read; Next takes focus for Enter
    $('answer').blur();
    (isDone(q) ? $('next') : $('second-title')).focus({ preventScroll: true });
  }

  // The second question, under the answer to the first: tap an option, and the right one is shown
  function renderSecond() {
    const q = round[at];
    const { about, heading, options, right, note } = q.second;
    const picked = q.choice !== undefined;
    const title = Object.assign(el('h3', 'second-title', heading), { id: 'second-title', tabIndex: -1 });
    const list = el('ul', 'options');
    list.append(...options.map((text, k) => {
      const li = el('li');
      const state = !picked ? '' : k === right ? ' is-correct' : k === q.choice ? ' is-wrong' : ' is-out';
      const btn = el('button', `option${state}`);
      btn.type = 'button';
      btn.disabled = picked;
      btn.append(el('span', 'option-text', text));
      if (picked && (k === right || k === q.choice)) {
        btn.append(Object.assign(el('span', 'option-mark', k === right ? '✓' : '✗'), { ariaHidden: 'true' }),
          el('span', 'sr-only', k === right ? (k === q.choice ? 'Your answer, correct' : 'The right answer') : 'Your answer, wrong'));
      }
      btn.onclick = () => choose(k);
      li.append(btn);
      return li;
    }));
    $('reveal-body').replaceChildren(...(about ? [el('p', 'muted', about)] : []), title, list, ...(picked && note ? [el('p', 'snippet', note)] : []));
  }

  function choose(k) {
    const q = round[at];
    if (q.choice !== undefined) return;
    q.choice = k;
    if (k === q.second.right) q.points += 1;
    const { scrollTop } = $('reveal');
    renderSecond();
    $('wiki-link').hidden = $('next-area').hidden = false;
    $('reveal').scrollTop = scrollTop;
    updateBar();
    saveProgress();
    buzz(k === q.second.right ? 25 : [20, 40, 20]);
    $('next').focus({ preventScroll: true });
  }

  // Endless: each question is saved as it's done
  function recordQuestion(q) {
    done[q.e.id] = q.points;
    keepDone();
    carryOn.clear(slot);
    results.saveResult(game, {
      found: q.points, total: max, ms: elapsed(),
      wrong: q.result === 'wrong' ? 1 : 0,
      items: [playItem(q)],
    });
  }

  // A game that can only be played once is saved as soon as it's answered, as there may be no going on to the results
  function recordOnce(q) {
    once.keep({ questions: packed() });
    carryOn.clear(slot);
    results.saveResult(game, {
      ticks: ticksOf([q]),
      found: q.points, total: max, ms: elapsed(),
      wrong: q.result === 'wrong' ? 1 : 0,
      items: [playItem(q)],
    });
  }

  function renderVerdict() {
    const q = round[at];
    const guess = q.guesses.at(-1);
    $('verdict').className = `verdict ${{ right: 'is-correct', close: 'is-close' }[q.result] || 'is-wrong'}`;
    $('verdict').textContent = q.result === 'right' ? (config.second || q.points === 1 ? 'Correct' : `Correct, for ${pointsText(q.points)}`)
      : q.result === 'close' ? `Close enough: half a point. You guessed “${guess}”`
      : q.result === 'wrong' ? `Not quite. You guessed “${guess}”`
      : config.skip ? 'Skipped' : 'No points this time';
  }

  function updateClose() {
    const on = round[at].result === 'close';
    $('close').setAttribute('aria-pressed', String(on));
    $('close').textContent = on ? '½ point added' : 'Close enough';
    $('close').setAttribute('aria-label', on ? 'Close enough: half a point added. Tap to take it back' : 'Close enough: add half a point');
  }

  $('close').onclick = () => {
    const q = round[at];
    if (q.result !== 'wrong' && q.result !== 'close') return;
    q.result = q.result === 'close' ? 'wrong' : 'close';
    q.points = q.result === 'close' ? 0.5 : 0;
    renderVerdict();
    updateClose();
    updateBar();
    saveProgress();
    if (q.points) buzz(15);
  };

  $('next').onclick = () => {
    if (endless) { if (undone().length) startRound(); else finishAll(); return; }
    if (at === round.length - 1) { finish(); return; }
    at++;
    showQuestion();
  };

  // Tapping the question closes the keyboard, so there's more room for it
  $('clues').addEventListener('click', () => { if (document.activeElement === $('answer')) $('answer').blur(); });

  const fit = () => {
    fitAboveKeyboard($('quiz'));
    // The latest clue stays in sight when the keyboard opens
    if (current === 'quiz' && round[at]?.stage) $('clues').scrollTop = $('clues').scrollHeight;
  };
  watchViewport(fit);
  holdPageStill($('quiz'), { scrollers: '.clues, .reveal', active: () => current === 'quiz' });

  /* ---------- Leaving ---------- */

  const dialog = $('quit-dialog');
  const DIALOGS = {
    quit: { title: 'Quit this round?', text: 'Your progress will be lost.', confirm: 'Quit' },
    leave: { ...LEAVE, title: 'Leave this round?' },
    clear: { title: 'Clear saved results?', text: 'Your best score will be deleted from this browser.', confirm: 'Clear' },
  };
  if (endless) DIALOGS.clear = { title: 'Start again?', text: 'The questions you’ve done can come up again.', confirm: 'Start again' };
  let dialogMode = 'quit';

  function openDialog(mode) {
    if (dialog.open) return;
    dialogMode = mode;
    fillDialog(dialog, DIALOGS[mode]);
    dialog.showModal();
  }
  const offerToLeave = () => (endless || once ? leaveTo('setup') : openDialog(kept() ? 'leave' : 'quit'));
  $('quit').onclick = offerToLeave;
  $('clear-results').onclick = () => openDialog('clear');

  dialog.addEventListener('close', () => {
    const { returnValue } = dialog;
    dialog.returnValue = '';
    if (returnValue === 'confirm') {
      if (dialogMode === 'clear' && endless) startAgain();
      else if (dialogMode === 'clear') { results.clearResults(); renderSetup(); }
      else if (dialogMode === 'leave') finish(true);
      else leaveTo('setup');
    } else if (returnValue === 'save') leaveTo('setup');
    else if (current === 'quiz') (isDone(round[at]) ? $('next') : round[at].result ? $('second-title') : TOUCH ? null : $('answer'))?.focus();
  });

  // Escape during a round offers to leave (in the dialog, Escape closes it as usual)
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || current !== 'quiz' || dialog.open) return;
    e.preventDefault();
    offerToLeave();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) saveProgress(); });

  /* ---------- Results ---------- */

  const OUTCOME = { right: 'r', close: 'c', wrong: 'w', skip: 's', '': 'm' };
  const playItem = q => [titleOf(q), OUTCOME[q.result], q.result === 'right' ? q.guesses.slice(0, -1) : q.guesses]; // for play counts

  const ticksOf = list => (config.tick ? list.filter(config.tick).map(q => q.e.id) : []);

  const EMPTY = { plays: 0, best: null, sum: { found: 0, total: 0 } }; // nothing saved: the storage is blocked
  function finish(gaveUp = false) {
    const found = score();
    const total = round.length * max;
    const ms = elapsed();
    carryOn.clear(slot);
    show('results');
    $('game-name').textContent = config.gameName;
    $('game-name').dataset.main = String(!config.named); // the share text leaves the only game's name out
    $('score').textContent = `${half(found)}/${total}`;

    const { record, isBest, previousBest, saved } = once ? { record: results.getRecord(game) || EMPTY, saved: true } : results.saveResult(game, {
      found, total, ms, gaveUp,
      wrong: round.filter(q => q.result === 'wrong').length,
      items: round.map(playItem),
      ticks: ticksOf(round),
    });
    offerHomeScreen();
    const box = $('record');
    box.className = 'record';
    box.textContent = !saved ? 'Results can’t be saved in this browser (it may be in private mode).'
      : isBest && previousBest && found > previousBest.found ? `New top score. Previous: ${half(previousBest.found)}/${previousBest.total}.` : '';
    box.classList.toggle('is-best', saved && Boolean(box.textContent));

    // Every round so far
    $('top-score').textContent = record.best ? `${half(record.best.found)}/${record.best.total}` : '–';
    $('average').textContent = record.sum.total ? `${(Math.round((record.sum.found / record.sum.total) * total * 10) / 10).toLocaleString('en-GB')}/${total}` : '–';
    $('played').textContent = record.plays.toLocaleString('en-GB');
    $('summary').replaceChildren(...round.map(summaryRow));
  }

  // Endless: every question has been done
  function finishAll() {
    // Questions without points were done before points were kept (null)
    const list = [...byId.values()].filter(e => Number.isFinite(done[e.id])).map(e => ({ e, points: done[e.id], result: done[e.id] ? 'right' : 'skip' }));
    show('results');
    $('game-name').textContent = config.gameName;
    $('game-name').dataset.main = 'true';
    $('score').textContent = `${half(score())}/${list.length * max}`;
    $('average').textContent = (list.length ? Math.round((score() / list.length) * 10) / 10 : 0).toLocaleString('en-GB');
    $('full-marks').textContent = list.filter(q => q.points === max).length;
    $('missed').textContent = list.filter(q => !q.points).length;
    $('record').textContent = '';
    $('summary').replaceChildren(...list.map(summaryRow));
    offerHomeScreen();
  }

  function startAgain() {
    done = {};
    keepDone();
    carryOn.clear(slot);
    renderSetup();
  }

  function summaryRow(q) {
    const li = el('li', (config.second ? q.points === max : q.result === 'right' && q.points >= 1) ? 'is-correct' : q.points ? 'is-close' : 'is-wrong');
    const mark = el('span', `mark${max > 1 ? ' points' : ''}`, max > 1 ? String(q.points) : q.points === 1 ? '✓' : q.points ? '½' : '✗');
    mark.setAttribute('role', 'img');
    mark.setAttribute('aria-label', q.points ? pointsText(q.points) : 'Missed');
    const text = el('span', 'summary-text');
    const link = Object.assign(el('a', 'summary-link', `${q.e.prefix || ''}${titleOf(q)}`), { href: wikiUrl(wikiOf(q)), target: '_blank', rel: 'noopener' });
    text.append(link);
    const guess = q.guesses?.at(-1);
    if (q.result !== 'right' && !endless) {
      text.append(el('span', 'summary-guess muted', !q.result ? 'Not answered' : guess ? `You guessed “${guess}”` : config.skip ? 'Skipped' : 'No guess'));
      const count = guess && q.result === 'wrong' ? countItButton({ game, name: q.e.title, typed: guess }) : null;
      if (count) text.append(count);
    }
    if (q.second && q.choice !== q.second.right && q.result) text.append(el('span', 'summary-guess muted', q.second.missed));
    li.append(mark, text);
    return li;
  }

  if (!config.again) $('again').onclick = () => { if (endless) startAgain(); startRound(); };

  if (!config.home) renderSetup();
  applyTheme(pageQuizId());
  if (!config.home) addTopBar(); // a mode of another quiz has no start screen
  addAdvert();
  addShare(config.shareText ? { text: config.shareText } : {});
  registerServiceWorker();
  trackVisit();

  // A mode of another quiz: its start button is on that quiz's page, so it's straight into the round
  if (config.home) {
    const url = new URL(location.href);
    const fresh = url.searchParams.has('new');
    url.searchParams.delete('new'); // or reloading would throw the round away
    history.replaceState(history.state, '', url);
    pushed = Boolean(history.state?.quiz); // reloaded during a round: the extra entry is already there
    const over = once?.saved();
    startRound(over ? { state: over } : fresh ? null : savedRound());
  }
}
