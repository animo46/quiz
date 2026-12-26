// Timeline quizzes: name everyone in a chronology (monarchs, prime ministers) from the dates and a
// clue, one guess each. The chronology is split into pages (a royal house, an era); the full line is
// the main game and each page can be played on its own.
//
// Each quiz's app.js calls startTimeline() with its data and wording. The page markup (ids below)
// lives in the quiz's index.html; styles are in css/timeline.css.
//
// config:
//   pages        [{ id, title, years, colour, about?, entries: [entry | gap] }]
//   prepare      forms → prepared forms, done once per entry
//   match        (prepared, input) → MATCH.*
//   MATCH        the MATCH constants the matcher returns
//   results      a store from createResults()
//   words        { item: 'monarch', items: 'monarchs', page: 'house' }
//   mainName     name of the full game on the results screen, e.g. 'The full line'
//   featureCount text under the feature heading, e.g. '59 monarchs, from AD 871 to present day.'
//   dates(e)     the dates shown as the clue
//   sub(e, page) the line under the dates (house, party), or ''
//   subInList    false to leave sub() off the boxes and show it only in the results (default true)
//   mode         'list' for an any-order list: each page is a set of blank boxes (the teams in a division),
//                any of the page's answers can go in any box, and a wrong guess costs nothing but is
//                counted. In the full game an answer that belongs on another page is filled in there.
//   miss         list mode: the hint after a guess that isn't on the list, e.g. 'Not a Premier League club'
//   clue         'wide' when the clue is a phrase ('God of the sea') rather than dates: wider clue column
//   shell        wording for pages without their own markup (see shell.js)
//   wiki(e)      the English Wikipedia title for an entry, or nothing: missed entries in the results
//                link to it (each quiz keeps its titles in wiki.js)
//   layout       'continuous' to play the whole chronology as one scrolling list, with a heading for each
//                page (house, era) instead of swiping between pages. There is then just the one game:
//                pages can't be played on their own.
//                'tabs' for a quiz with groups: one tab per group (AFC, NFC) at the top of the quiz, each a
//                continuous list with a heading per page (division). Only the full game: no games for one
//                group or one page.
//                'board' for a list quiz: one answer box at the bottom, and every page (division) on one
//                screen, in a column per group (AFC, NFC). A right answer drops into its division as soon as
//                it's typed; Enter also takes near-miss spellings and counts a wrong guess. Only the full game.
//   drawBoard    board layout: (el, { entries, isFound, last }) → draws the quiz's own board in `el` instead of the
//                columns of divisions (the periodic table). Called at the start and after each answer.
//   drawResults  (el, { entries, isFound }) → draws something of the quiz's own on the results screen, above the list
//                of missed answers (the periodic table with the missed elements in red).
//   hard         { title, detail } to add a hard mode of the full game, chosen above the main button (Normal or Hard): the same
//                chronology with only the dates, so no sub() line under the dates and no page `about`
//                lines while playing (the results still show them). Saved under the game id 'hard'.
//   veryHard     { title, detail, game, href, start } to add a third choice, Very Hard: a game with a page of
//                its own (href), whose results are saved under `game`. `start` is what its button says.
//   tabLabel     tabs and board layouts: (group) → a shorter name for its tab or column ('Eastern Conference' → 'Eastern')
//
// A page can have `group` ('AFC'): the setup screen then lists the pages under one heading per group,
// each with a game for the whole group. A quiz with one page has just the one game.

import { formatDuration } from './time.js';
import { PAUSE_MS } from './text.js';
import { wikiUrl } from './wiki.js';
import { registerServiceWorker } from './pwa.js';
import { addShare } from './share.js';
import { addAdvert } from './advert.js';
import { trackVisit, trackStart } from './telemetry.js';
import { countItButton } from './count-it.js';
import { showComparison } from './compare.js';
import { createCarryOn, progressText, fillDialog, LEAVE } from './carry-on.js';
import { buildShell } from './shell.js';
import { ICONS, icon, playTag } from './icons.js';
import { applyTheme, pageQuizId } from './theme.js';
import { addTopBar } from './account.js';
import { fitAboveKeyboard, watchViewport, holdPageStill } from './keyboard.js';
import { buzz, getSettings, setSetting } from './settings.js';
import { offerHomeScreen } from './home-screen.js';

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? '' });
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const capitalise = s => s.charAt(0).toUpperCase() + s.slice(1);

export function startTimeline(config) {
  if (!$('setup')) buildShell(config.shell);
  const { pages: PAGES, prepare, match, MATCH, words, dates, sub } = config;
  const LIST = config.mode === 'list';
  const TABS = config.layout === 'tabs';
  const BOARD = config.layout === 'board' && LIST;
  const CONTINUOUS = config.layout === 'continuous' || TABS || BOARD;
  document.body.classList.toggle('board-layout', BOARD);
  document.body.classList.toggle('list-mode', LIST);
  document.body.classList.toggle('continuous', CONTINUOUS);
  document.body.classList.toggle('wide-clue', config.clue === 'wide');
  const { getRecord, hasResults, saveResult, clearResults } = config.results;
  const subInList = config.subInList !== false;
  const carryOn = createCarryOn(pageQuizId());

  /* ---------- Games ---------- */

  // `id` is stable: use it as the key when saving scores.
  const itemsOn = page => page.entries.filter(e => !e.gap);
  const TOTAL = PAGES.reduce((n, p) => n + itemsOn(p).length, 0);

  const countOn = pages => pages.reduce((n, p) => n + itemsOn(p).length, 0);
  const GROUPS = [...new Set(PAGES.map(p => p.group).filter(Boolean))];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const pageGame = p => ({ id: p.id, title: p.title, detail: p.years, name: p.title, pages: [p], colour: p.colour });

  const GAMES = [
    { id: 'all', title: `Play all ${TOTAL}`, name: config.mainName, pages: PAGES, main: true },
    ...(config.hard ? [{ id: 'hard', title: config.hard.title, detail: config.hard.detail, name: config.hard.title, pages: PAGES, main: true, hard: true }] : []),
    ...(PAGES.length > 1 && !CONTINUOUS ? PAGES.map(pageGame) : []),
  ];
  // One game for each group as a whole (all of the AFC), listed at the top of its section.
  const GROUP_GAMES = CONTINUOUS ? [] : GROUPS.map(group => {
    const pages = PAGES.filter(p => p.group === group);
    return { id: `group-${slug(group)}`, title: `All of the ${group}`, detail: plural(countOn(pages), words.item, words.items), name: group, pages, group: true };
  });
  GAMES.push(...GROUP_GAMES);

  const PREPARED = new Map(PAGES.flatMap(p => itemsOn(p).map(m => [m.id, prepare(m.forms)])));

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
    if (g.detail) text.append(el('span', 'game-detail', g.detail));
    if (best) text.append(el('span', 'game-best', best));
    btn.append(text, isMode ? icon('arrow', 'arrow') : playTag());
    if (!isMode) {
      const n = countOn(g.pages);
      btn.setAttribute('aria-label', `Play ${g.title}, ${g.detail}, ${plural(n, words.item, words.items)}${best ? `. ${best}` : ''}`);
    }
    btn.onclick = () => startGame(g);
    return btn;
  }

  // A game that's been started: "Carry on" where it was, with "Start again" under it.
  function modeButtons(g) {
    const saved = savedGame(g);
    if (!saved) return [gameButton({ ...g, title: GAMES[0].title, detail: '' }, 'mode mode-main')];
    const carry = gameButton({ ...g, title: 'Carry on', detail: progressText(saved) }, 'mode mode-main');
    carry.onclick = () => resumeGame(g);
    const again = gameButton({ ...g, title: 'Start again', detail: '' }, 'mode');
    again.querySelector('.game-best')?.remove(); // on the button above
    again.onclick = () => startGame(g);
    return [carry, again];
  }

  // How hard to play it, for a quiz with a Hard Mode: Normal, Hard, and Very Hard if there is one (on a page of its
  // own). One choice, so one picker. It stays as it was left, in the player's settings.
  const HARD = GAMES.find(g => g.hard);
  const VERY = config.veryHard;
  const LEVELS = [
    { id: '', title: 'Normal', detail: 'Dates and clues' },
    ...(HARD ? [{ id: 'hard', title: 'Hard', detail: HARD.detail }] : []),
    ...(VERY ? [{ id: 'veryHard', title: 'Very Hard', detail: VERY.detail }] : []),
  ];
  const chosenFor = id => (getSettings()[id] || []).includes(pageQuizId());
  let level = LEVELS.slice(1).reverse().find(l => chosenFor(l.id)) || LEVELS[0];

  // Each setting lists the quizzes that it's chosen for
  function chooseLevel(chosen) {
    level = chosen;
    for (const { id } of LEVELS.slice(1)) {
      const others = (getSettings()[id] || []).filter(quiz => quiz !== pageQuizId());
      const list = id === level.id ? [...others, pageQuizId()] : others;
      setSetting(id, list.length ? list : undefined);
    }
  }

  function levelPicker() {
    if (!HARD) return [];
    const picker = el('fieldset', 'levels');
    const choices = el('div', 'choices');
    const detail = Object.assign(el('p', 'levels-detail', level.detail), { id: 'level-detail' });
    detail.setAttribute('aria-live', 'polite');
    choices.append(...LEVELS.map(l => {
      const label = el('label');
      const radio = Object.assign(el('input'), { type: 'radio', name: 'level', value: l.id, checked: l === level });
      radio.onchange = () => {
        chooseLevel(l);
        detail.textContent = l.detail;
        renderModes();
      };
      label.append(radio, el('span', '', l.title));
      return label;
    }));
    picker.setAttribute('aria-label', 'Difficulty');
    picker.append(choices, detail);
    return [picker];
  }

  // Very Hard Mode's buttons go to its page. ?new starts again there.
  function veryButtons() {
    const saved = carryOn.get(VERY.game);
    const g = { id: VERY.game, title: saved ? 'Carry on' : VERY.start, detail: saved ? progressText(saved) : '' };
    const main = gameButton(g, 'mode mode-main');
    main.onclick = () => { location.href = VERY.href; };
    if (!saved) return [main];
    const again = gameButton({ ...g, title: 'Start again', detail: '' }, 'mode');
    again.querySelector('.game-best')?.remove();
    again.onclick = () => { location.href = `${VERY.href}?new`; };
    return [main, again];
  }

  // The main game's buttons, for the level chosen. The picker itself is left alone, so it keeps its focus.
  function renderModes() {
    const modes = $('feature-modes');
    modes.querySelectorAll('.mode').forEach(btn => btn.remove());
    modes.append(...(level.id === 'veryHard' ? veryButtons() : modeButtons(level.id === 'hard' ? HARD : GAMES[0])));
  }

  // Rebuilt whenever the setup screen is shown, so best scores are current.
  function renderGames() {
    $('feature-count').textContent = config.featureCount;
    $('feature-modes').replaceChildren(...levelPicker());
    renderModes();
    $('clear-results').hidden = !hasResults();
    if (GROUPS.length && CONTINUOUS) {
      // Pages aren't games of their own: just one game per group.
      $('group-sections').replaceChildren();
      if (!$('more')) return; // continuous and tabs layouts have no group games
      $('more').hidden = !GROUP_GAMES.length;
      $('games').replaceChildren(...GROUP_GAMES.map(g => gameButton(g, 'game')));
      return;
    }
    if (GROUPS.length) {
      // One section per group: the whole group first, then its pages.
      if ($('more')) $('more').hidden = true;
      $('group-sections').replaceChildren(...GROUPS.map((group, k) => {
        const section = el('section', 'group');
        section.setAttribute('aria-labelledby', `group-${k}`);
        const h = el('h2', '', group);
        h.id = `group-${k}`;
        const list = el('div', 'games');
        list.append(gameButton(GROUP_GAMES[k], 'game game-group'),
          ...PAGES.filter(p => p.group === group).map(p => gameButton(GAMES.find(g => g.id === p.id), 'game')));
        section.append(h, list);
        return section;
      }));
      return;
    }
    const more = GAMES.filter(g => !g.main && !g.group);
    if (!$('more')) return; // a page with no games for single pages (continuous layout)
    $('more').hidden = !more.length;
    $('games').replaceChildren(...more.map(g => gameButton(g, 'game')));
  }

  // Back from Very Hard Mode's page, with this one still in memory
  window.addEventListener('pageshow', e => { if (e.persisted && current === 'setup') renderGames(); });

  function startGame(g) {
    game = g;
    carryOn.clear(g.id);
    trackStart(g.id);
    startQuiz();
  }

  function resumeGame(g) {
    const saved = savedGame(g);
    if (!saved) { startGame(g); return; }
    game = g;
    startQuiz(saved);
  }

  /* Unfinished games (carry-on.js) */

  // The game as it was left, or null. Not if the quiz's answers have changed since.
  function savedGame(g) {
    const saved = carryOn.get(g.id);
    if (!saved) return null;
    const ids = new Set(g.pages.flatMap(itemsOn).map(m => m.id));
    const boxes = new Set(g.pages.flatMap(boxKeys));
    const { answers: given = [], filled: boxed = [] } = saved.state;
    const fits = saved.total === ids.size && given.every(([id]) => ids.has(id)) && boxed.every(([key, id]) => boxes.has(key) && ids.has(id));
    return fits ? saved : null;
  }

  // Kept after every answer, and as the player leaves the page (for the clock)
  function saveProgress() {
    if (current !== 'quiz' || !game) return;
    const given = [...answers].filter(([, a]) => a.status !== 'open').map(([id, a]) => [id, a.status, a.guess]);
    if (!given.length && !wrongGuesses) return;
    carryOn.save(game.id, {
      ms: elapsed(), done: given.length, total: answers.size,
      state: { answers: given, filled: [...filled], wrongGuesses, missed, tabIndex },
    });
  }

  // True once this game is being kept (not before the first answer, or if the browser won't store it)
  const kept = () => Boolean(carryOn.get(game.id));

  /* ---------- Quiz ---------- */

  // Each monarch gets one guess, typed into its box. A wrong guess is shown struck through next to the right name.
  let answers = new Map();  // monarch id → { status: 'open' | 'right' | 'wrong', guess }
  // List mode: boxes aren't tied to an answer. A box's key is "<page id>#<n>"; `filled` maps a box to
  // the answer typed into it. Wrong guesses don't use up a box; they're counted.
  let filled = new Map();
  let wrongGuesses = 0;
  let missed = [];          // list mode: wrong guesses as typed, for play counts
  let pageIndex = 0;        // the page on screen, within game.pages
  let tabIndex = 0;         // tabs layout: the group on screen, within tabs()
  let selected = null;      // id of the selected box
  let locked = false;       // true while feedback is showing
  let waiting = [];         // boxes sent with Enter while feedback was showing: checked as soon as it's over
  let advanceTimer = 0;
  let revealTimer = 0;
  let pauseTimer = 0;       // board layout: a short name waiting to see if more is typed
  let gaveUp = false;

  const RIGHT_MS = 800;   // pause after a right answer, so the feedback is seen
  const WRONG_MS = 2000;  // longer after a wrong one, so the right name can be read
  const REVEAL_MS = 650;  // how long the wrong guess stays in the box before the right name replaces it
  const SWIPE_PX = 48;

  const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cancelTimers = () => { clearTimeout(advanceTimer); clearTimeout(revealTimer); clearTimeout(pauseTimer); advanceTimer = revealTimer = 0; };
  const page = () => game.pages[pageIndex];
  const findEntry = id => game.pages.flatMap(itemsOn).find(m => m.id === id);
  // Boxes are what the player types into: one per entry, keyed by entry id (or by position in list mode).
  const boxKeys = p => (LIST ? itemsOn(p).map((_, k) => `${p.id}#${k}`) : itemsOn(p).map(m => m.id));
  const isOpen = key => (LIST ? !filled.has(key) : answers.get(key).status === 'open');
  const openOn = p => boxKeys(p).filter(isOpen);
  const unansweredOn = p => itemsOn(p).filter(m => answers.get(m.id).status === 'open');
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
  function startClock(from = 0) { pauseClock(); elapsedBefore = from; resumeClock(); }

  function startQuiz(saved) {
    cancelTimers();
    answers = new Map(game.pages.flatMap(itemsOn).map(m => [m.id, { status: 'open', guess: '' }]));
    filled = new Map();
    wrongGuesses = 0;
    missed = [];
    waiting = [];
    pageIndex = 0;
    tabIndex = 0;
    locked = false;
    gaveUp = false;
    selected = null;
    $('quiz').classList.toggle('single', game.pages.length === 1);
    document.body.classList.toggle('wide-clue', config.clue === 'wide' && !game.hard); // hard mode: dates only
    if (saved) {
      const { state } = saved;
      for (const [id, status, guess] of state.answers) answers.set(id, { status, guess });
      filled = new Map(state.filled);
      wrongGuesses = state.wrongGuesses || 0;
      missed = state.missed || [];
      tabIndex = Math.min(state.tabIndex || 0, Math.max(0, tabs().length - 1));
    }
    enterQuiz();
    startClock(saved?.ms);
    if (saved && !openCount()) { finish(); return; } // left in the moment after the last answer
    showPage(0);
    // Back where they were: the first box still to answer, with a little of what's before it
    if (saved && CONTINUOUS && !BOARD) {
      const next = shownPages().flatMap(openOn)[0];
      const li = next && slotItemFor(next);
      if (li) $('slots').scrollTop += li.getBoundingClientRect().top - $('slots').getBoundingClientRect().top - 120;
    }
  }

  /* Rendering a page of boxes */

  // Open boxes are text fields: tap one and type the answer straight into it. Every open box is a
  // real field, so moving to the next one hands the focus over and the phone keyboard stays open.
  const INPUT_ATTRS = {
    type: 'text', placeholder: '?', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'sentences',
    spellcheck: 'false', 'aria-autocomplete': 'none', enterkeyhint: 'go', 'data-lpignore': 'true', 'data-1p-ignore': '', 'data-form-type': 'other',
  };

  function openBox(key, label) {
    const form = el('form', 'box is-open');
    form.autocomplete = 'off';
    const input = el('input', 'box-input');
    for (const [k, v] of Object.entries(INPUT_ATTRS)) input.setAttribute(k, v);
    input.setAttribute('aria-label', label);
    input.addEventListener('focus', () => select(key));
    input.addEventListener('input', () => { input.classList.remove('is-wrong'); clearHint(input); });
    input.addEventListener('blur', () => clearHint(input)); // a note belongs to the box being typed in, not one left behind
    const go = el('button', 'go');
    go.innerHTML = ICONS.arrow;
    go.type = 'submit';
    go.setAttribute('aria-label', 'Submit');
    go.addEventListener('mousedown', e => e.preventDefault()); // keep the focus (and keyboard) in the field
    form.append(input, go);
    form.addEventListener('submit', e => { e.preventDefault(); submit(key, input); });
    return form;
  }

  // A short note shown in an empty box (where the ? usually is) until the player types again.
  function showHint(input, text, kind) {
    input.value = '';
    input.placeholder = text;
    input.classList.add('hint', `hint-${kind}`);
  }
  function clearHint(input) {
    if (!input.classList.contains('hint')) return;
    input.placeholder = input.dataset.placeholder || '?';
    input.classList.remove('hint', 'hint-good', 'hint-bad', 'hint-same');
  }

  function answeredBox(m) {
    const a = answers.get(m.id);
    const box = el('div', `box is-${a.status}`);
    const parts = [el('span', 'box-name', m.name)];
    if (a.status === 'wrong') parts.push(el('s', 'box-guess', a.guess)); // the guess, struck through
    parts.push(Object.assign(el('span', 'badge', a.status === 'right' ? '✓' : '✕'), { ariaHidden: 'true' }));
    box.append(...parts);
    box.setAttribute('role', 'note');
    box.setAttribute('aria-label', LIST ? `${m.name}, named` : a.status === 'right'
      ? `${dates(m)}: ${m.name}, answered correctly`
      : `${dates(m)}: ${m.name}. Your guess, ${a.guess}, was wrong`);
    return box;
  }

  function slotItem(entry, p = page()) {
    if (entry.gap) {
      const li = el('li', 'gap');
      const text = el('div', 'gap-text');
      text.append(el('strong', '', entry.title), el('span', '', entry.text));
      li.append(el('span', 'dates', dates(entry)), text);
      return li;
    }
    const li = el('li', 'slot');
    li.dataset.id = entry.id;
    const when = el('span', 'dates', dates(entry));
    const note = subInList && !game.hard ? sub(entry, p) : '';
    if (note) when.append(el('small', '', note));
    li.append(when, isOpen(entry.id) ? openBox(entry.id, `Answer for ${dates(entry)}`) : answeredBox(entry));
    return li;
  }

  // Continuous layout: one section per page (house, era), its heading first. The heading sticks to the
  // top of the list while its own section is in view, and the next section's heading pushes it out
  // (it's sticky inside the section, so headings never pile up). The line on what it's about scrolls away.
  function section(p, items) {
    const li = el('li', 'section');
    li.dataset.page = p.id;
    const head = el('div', `section-head c-${p.colour}`);
    head.append(el('h3', '', p.title), el('span', '', p.years));
    li.append(head);
    if (p.about && !game.hard) li.append(el('p', 'section-about', p.about));
    const list = el('ol', 'section-list');
    list.append(...items);
    li.append(list);
    return li;
  }

  // List mode: numbered boxes, empty or holding an answer already found.
  function listItem(key, k, p) {
    const li = el('li', 'slot');
    li.dataset.id = key;
    const n = itemsOn(p).length;
    li.append(el('span', 'dates', String(k + 1)),
      isOpen(key) ? openBox(key, `${p.title}, answer ${k + 1} of ${n}`) : answeredBox(findEntry(filled.get(key))));
    return li;
  }

  const slotItemFor = id => $('slots').querySelector(`[data-id="${id}"]`);
  const inputFor = id => slotItemFor(id)?.querySelector('.box-input');

  function renderStrip() {
    $('strip').replaceChildren(...game.pages.map((p, k) => {
      const all = itemsOn(p).length;
      const open = unansweredOn(p).length;
      const seg = el('i', open === 0 ? 'done' : open < all ? 'part' : '');
      if (open > 0 && open < all) seg.style.setProperty('--fill', `${((all - open) / all) * 100}%`);
      if (k === pageIndex) seg.classList.add('cur');
      return seg;
    }));
  }

  function updateStatus() {
    $('remaining').textContent = `${openCount()} left`;
    $('prev').disabled = locked || pageIndex === 0;
    $('next').disabled = locked || pageIndex === game.pages.length - 1;
    renderStrip();
    if (TABS) renderTabs();
    saveProgress();
  }

  // The boxes are about to be redrawn: park the focus in a hidden field so the keyboard stays open.
  function holdKeyboard() {
    if ($('quiz').contains(document.activeElement) && document.activeElement.tagName === 'INPUT') {
      $('keep-keyboard').value = '';
      $('keep-keyboard').focus({ preventScroll: true });
    }
  }

  // Tabs layout: the groups in this game (both conferences, or just the one).
  const tabs = () => (TABS ? [...new Set(game.pages.map(p => p.group))] : []);
  // The pages in the list on screen: the current tab's, or every page.
  const shownPages = () => (tabs().length > 1 ? game.pages.filter(p => p.group === tabs()[tabIndex]) : game.pages);

  // A bar of tabs above the list, one per group, each with how many are left in it.
  function renderTabs() {
    let bar = $('tabs');
    if (!bar) {
      bar = el('div', 'tabs');
      bar.id = 'tabs';
      bar.setAttribute('role', 'tablist');
      $('strip').before(bar);
    }
    const names = tabs();
    bar.hidden = names.length < 2;
    if (bar.hidden) return;
    bar.replaceChildren(...names.map((name, k) => {
      const btn = el('button', 'tab');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(k === tabIndex));
      const left = game.pages.filter(p => p.group === name).reduce((n, p) => n + unansweredOn(p).length, 0);
      btn.append(el('span', 'tab-name', config.tabLabel ? config.tabLabel(name) : name), el('span', 'tab-left', left ? `${left} left` : 'Done'));
      btn.addEventListener('mousedown', e => e.preventDefault()); // keep the keyboard open
      btn.onclick = () => showTab(k);
      return btn;
    }));
  }

  function showTab(k) {
    if (locked || k === tabIndex || k < 0 || k >= tabs().length) return;
    tabIndex = k;
    showAll();
  }

  // Continuous layout: every page (of the current tab) in one list, each under its own heading.
  function showAll() {
    selected = null;
    const pages = shownPages();
    $('slots').replaceChildren(...pages.map(p => section(p,
      LIST ? boxKeys(p).map((key, k) => listItem(key, k, p)) : p.entries.map(e => slotItem(e, p)))));
    $('slots').scrollTop = 0;
    releaseKeyboard(); // nothing selected: the player taps the box they want to answer
    updateStatus();
  }

  /* Board layout: one answer box, all the pages on one screen */

  let boardInput = null;
  // The board and its answer box, made once: the box is never redrawn, so the keyboard stays open.
  function boardBox() {
    if (boardInput) return boardInput;
    $('quiz').querySelector('.slots').before(Object.assign(el('div', 'board'), { id: 'board' }));
    const form = el('form', 'box is-open board-box');
    form.autocomplete = 'off';
    const input = el('input', 'box-input');
    for (const [k, v] of Object.entries(INPUT_ATTRS)) input.setAttribute(k, v);
    input.placeholder = input.dataset.placeholder = 'Type your answer';
    input.setAttribute('aria-label', 'Your answer');
    const go = el('button', 'go');
    go.innerHTML = ICONS.arrow;
    go.type = 'submit';
    go.setAttribute('aria-label', 'Submit');
    go.addEventListener('mousedown', e => e.preventDefault()); // keep the focus (and keyboard) in the field
    form.append(input, go);
    // Auto-submit: as soon as what's typed is a team still to find. Exact matches only, so a half-typed
    // name is never taken for another; Enter also takes a near miss, and counts a wrong guess. "Buffalo" is
    // enough for the Buffalo Bills, but waits for a pause in case the rest of the name is on its way.
    input.addEventListener('input', () => {
      input.classList.remove('is-wrong');
      clearHint(input);
      clearTimeout(pauseTimer);
      if (!locked) boardTry(input.value, false);
    });
    form.addEventListener('submit', e => { e.preventDefault(); clearTimeout(pauseTimer); if (!locked && input.value.trim()) boardTry(input.value, true); });
    $('feedback').before(form);
    boardInput = input;
    return input;
  }

  // What's left to find: each group's pages, with a slot per answer.
  function renderBoard(justKey, last = null) {
    if (config.drawBoard) {
      config.drawBoard($('board'), { entries: game.pages.flatMap(itemsOn), isFound: m => answers.get(m.id).status === 'right', last });
      return;
    }
    const groups = GROUPS.length ? GROUPS.filter(g => game.pages.some(p => p.group === g)) : [null];
    $('board').style.setProperty('--cols', groups.length);
    $('board').replaceChildren(...groups.map(g => {
      const col = el('section', 'board-col');
      if (g) col.append(el('h2', 'board-group', config.tabLabel ? config.tabLabel(g) : g));
      for (const p of game.pages.filter(pg => !g || pg.group === g)) {
        const n = itemsOn(p).length;
        const head = el('div', `board-head c-${p.colour}`);
        const title = g && p.title.startsWith(`${g} `) ? p.title.slice(g.length + 1) : p.title; // "East" under AFC
        head.append(el('span', '', title), el('span', 'board-count', `${n - unansweredOn(p).length}/${n}`));
        const list = el('ol', 'board-slots');
        list.append(...boxKeys(p).map(key => {
          const li = el('li', filled.has(key) ? 'is-filled' : '');
          if (filled.has(key)) li.append(el('span', '', findEntry(filled.get(key)).name));
          if (key === justKey) li.classList.add('just');
          return li;
        }));
        const div = el('div', 'board-div');
        div.setAttribute('aria-label', `${p.title}: ${n - unansweredOn(p).length} of ${n} found`);
        div.append(head, list);
        col.append(div);
      }
      return col;
    }));
  }

  function showBoard() {
    const input = boardBox();
    input.value = '';
    clearHint(input);
    renderBoard();
    updateStatus();
    input.focus({ preventScroll: true });
  }

  // True if the typed text is the start of a longer accepted form of one of these entries.
  function startsAnother(entries, value) {
    const typed = prepare([value])[0];
    if (!typed || typed.letters === undefined) return false;
    return entries.some(m => PREPARED.get(m.id).some(f => f.digits === typed.digits
      && f.letters.length > typed.letters.length && f.letters.startsWith(typed.letters)));
  }

  function boardTry(value, enter, paused = false) {
    const input = boardInput;
    const open = game.pages.flatMap(unansweredOn);
    let exact = open.find(m => match(PREPARED.get(m.id), value) === MATCH.EXACT);
    // Typing "Red Sox" passes through "Red S", which is the Reds: wait while what's typed is still the
    // start of another team's name. Enter takes it as it stands.
    if (exact && !enter && startsAnother(open.filter(m => m !== exact), value)) exact = null;
    if (exact && !enter && !paused && startsAnother([exact], value)) {
      pauseTimer = setTimeout(() => {
        if (current === 'quiz' && !locked && !dialog.open && input.value === value) boardTry(value, false, true);
      }, PAUSE_MS);
      return;
    }
    const m = exact || (enter ? pick(open, value) : null);
    if (m) {
      const p = pageOf(m);
      const key = openOn(p)[0];
      answers.set(m.id, { status: 'right', guess: value });
      filled.set(key, m.id);
      input.value = '';
      showHint(input, config.drawBoard ? `✓ ${m.name}` : `✓ ${m.name} · ${p.title}`, 'good');
      $('feedback').textContent = `Correct: ${m.name}, ${p.title}.`;
      buzz(25);
      renderBoard(key, m);
      updateStatus();
      if (!openCount()) { pauseClock(); locked = true; advanceTimer = setTimeout(finish, RIGHT_MS); }
      return;
    }
    if (!enter) return;
    const named = pick(game.pages.flatMap(itemsOn).filter(e => answers.get(e.id).status === 'right'), value);
    if (named) {
      input.value = '';
      $('feedback').textContent = `${named.name}: already named.`;
      showHint(input, `Already named: ${named.name}`, 'same');
      return;
    }
    missList(input, config.miss || 'Not on the list', value);
  }

  function showPage(dir = 0) {
    if (BOARD) { showBoard(); return; }
    if (CONTINUOUS) { showAll(); return; }
    const p = page();
    $('house-title').textContent = p.title;
    const n = itemsOn(p).length;
    $('house-detail').textContent = game.pages.length > 1
      ? `${p.years} · ${words.page} ${pageIndex + 1} of ${game.pages.length}`
      : `${p.years} · ${plural(n, words.item, words.items)}`;
    $('house-title').parentElement.title = `${p.title} · ${$('house-detail').textContent}`;
    const about = game.hard ? '' : p.about || '';
    $('house-about').textContent = about;
    $('house-about').hidden = !about;
    $('house-nav').className = `house-nav c-${p.colour}`;
    selected = null;
    $('slots').replaceChildren(...(LIST ? boxKeys(p).map((key, k) => listItem(key, k, p)) : p.entries.map(slotItem)));
    $('slots').scrollTop = 0;
    releaseKeyboard(); // nothing selected: the player taps the box they want to answer
    updateStatus();
    if (dir && !prefersReducedMotion()) {
      $('slots').animate(
        [{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }],
        { duration: 160, easing: 'ease-out' },
      );
    }
  }

  function focusBox(id) {
    const input = inputFor(id);
    if (!input) return;
    input.focus({ preventScroll: true });
    select(id); // focus normally does this; repeated in case the browser didn't move the focus
  }

  // The selected box: the one being typed in. Shown with a blue frame, a blue date and the submit button.
  function select(id) {
    if (selected === id) return;
    if (selected) slotItemFor(selected)?.classList.remove('is-selected');
    selected = id;
    const li = slotItemFor(id);
    if (!li) return;
    if (CONTINUOUS) {
      // The progress strip marks the section being answered.
      const i = game.pages.findIndex(p => boxKeys(p).includes(id));
      if (i >= 0 && i !== pageIndex) { pageIndex = i; renderStrip(); }
    }
    li.classList.add('is-selected');
    li.scrollIntoView({ block: 'nearest' }); // only scrolls the list, and only if the box is out of sight
  }

  /* Moving between houses */

  function go(dir) {
    if (TABS) { showTab(tabIndex + dir); return; } // swipes change tab
    if (locked || CONTINUOUS) return;
    const i = pageIndex + dir;
    if (i < 0 || i >= game.pages.length) return;
    pageIndex = i;
    showPage(dir);
  }

  // After an answer, nothing is selected: players answer in their own order, tapping the box they want
  // next. If they've already tapped another open box during the pause, stay there.
  function advance(fromId) {
    locked = false;
    updateStatus();
    if (sendWaiting()) return;
    if (selected && selected !== fromId && isOpen(selected) && inputFor(selected)) {
      focusBox(selected);
      return;
    }
    releaseKeyboard();
  }

  // No box selected, and the keyboard closes so more of the list is in view.
  function releaseKeyboard() {
    if (selected) slotItemFor(selected)?.classList.remove('is-selected');
    selected = null;
    if (document.activeElement?.tagName === 'INPUT') document.activeElement.blur();
  }

  /* Answering */

  function submit(key, input) {
    if (!isOpen(key)) return;
    const value = input.value.trim();
    if (!value) return;
    if (locked) { if (!input.readOnly && !waiting.includes(key)) waiting.push(key); return; }
    if (LIST) { submitToList(key, input, value); return; }
    const m = findEntry(key);
    const result = match(PREPARED.get(m.id), value);
    answer(m, result === MATCH.NONE ? 'wrong' : 'right', value, input);
  }

  // Check the answers sent while the last one's feedback was showing. True if one is now showing its own.
  function sendWaiting() {
    while (!locked && waiting.length) {
      const key = waiting.shift();
      const input = isOpen(key) && inputFor(key);
      if (input) submit(key, input);
    }
    return locked;
  }

  /* List mode */

  // The entry a guess names: an exact match first, else a near miss if only one entry is that close.
  function pick(entries, value) {
    const close = [];
    for (const m of entries) {
      const r = match(PREPARED.get(m.id), value);
      if (r === MATCH.EXACT) return m;
      if (r !== MATCH.NONE) close.push(m);
    }
    return close.length === 1 ? close[0] : null;
  }
  const pageOf = m => PAGES.find(p => itemsOn(p).includes(m));

  function submitToList(key, input, value) {
    const here = page();
    const mine = pick(unansweredOn(here), value);
    if (mine) { fillBox(key, mine); return; }

    // Right, but it belongs on another page of this game: fill it in there and stay put.
    const elsewhere = pick(game.pages.filter(p => p !== here).flatMap(unansweredOn), value);
    if (elsewhere) {
      const p = pageOf(elsewhere);
      answers.set(elsewhere.id, { status: 'right', guess: value });
      const box = openOn(p)[0];
      filled.set(box, elsewhere.id);
      settle(box); // on screen too when it's in the same list (continuous layout)
      $('feedback').textContent = `Correct: ${elsewhere.name}, filled in under ${p.title}.`;
      buzz(25);
      showHint(input, `✓ ${elsewhere.name} · ${p.title}`, 'good');
      updateStatus();
      if (!openCount()) { pauseClock(); locked = true; advanceTimer = setTimeout(finish, RIGHT_MS); }
      return;
    }

    const named = pick(game.pages.flatMap(itemsOn).filter(m => answers.get(m.id).status === 'right'), value);
    if (named) {
      $('feedback').textContent = `${named.name}: already named.`;
      showHint(input, `Already named: ${named.name}`, 'same');
      return;
    }

    // Wrong. Say where it does belong, if it's on another page outside this game.
    const outside = pick(PAGES.filter(p => !game.pages.includes(p)).flatMap(itemsOn), value);
    missList(input, outside ? `${outside.name} · ${pageOf(outside).title}` : (config.miss || 'Not on the list'), value);
  }

  function fillBox(key, m) {
    locked = true;
    answers.set(m.id, { status: 'right', guess: '' });
    filled.set(key, m.id);
    const done = openCount() === 0;
    if (done) pauseClock();
    updateStatus();
    $('feedback').textContent = `Correct: ${m.name}`;
    buzz(25);
    settle(key);
    advanceTimer = setTimeout(() => {
      advanceTimer = 0;
      if (current !== 'quiz') return;
      if (done) { finish(); return; }
      advance(key);
    }, RIGHT_MS);
  }

  // A wrong guess shakes in red, then clears with a note; the box stays open.
  function missList(input, text, value) {
    locked = true;
    wrongGuesses++;
    missed.push(value);
    saveProgress();
    $('feedback').textContent = `Not quite. ${text}.`;
    buzz([20, 40, 20]);
    input.readOnly = true;
    input.classList.add('is-wrong');
    const box = input.closest('.box');
    box.classList.add('is-guess-wrong');
    if (!prefersReducedMotion()) {
      box.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }],
        { duration: 220 },
      );
    }
    revealTimer = setTimeout(() => {
      revealTimer = 0;
      locked = false;
      input.readOnly = false;
      input.classList.remove('is-wrong');
      box.classList.remove('is-guess-wrong');
      showHint(input, text, 'bad');
      sendWaiting();
    }, REVEAL_MS + 250);
  }

  // Swap a box from a field to its answered state, keeping the keyboard open.
  function settle(key) {
    const m = LIST ? findEntry(filled.get(key)) : findEntry(key);
    const li = slotItemFor(key);
    if (!li) return;
    if (li.contains(document.activeElement)) holdKeyboard();
    li.classList.remove('is-selected'); // answered: no longer the box being typed in
    const box = answeredBox(m);
    box.classList.add('just');
    li.querySelector('.box').replaceWith(box);
  }

  function answer(m, status, guess, input) {
    locked = true;
    answers.set(m.id, { status, guess });
    const done = openCount() === 0;
    if (done) pauseClock(); // the clock stops on the final answer, not after the pause
    updateStatus();
    if (status === 'right') {
      $('feedback').textContent = `Correct: ${m.name}`;
      buzz(25);
      settle(m.id);
    } else {
      // The guess shakes in red, then the right name replaces it and the guess stays, struck through.
      $('feedback').textContent = `Not quite. It was ${m.name}.`;
      buzz([20, 40, 20]);
      input.readOnly = true; // not disabled, so the keyboard stays open
      input.classList.add('is-wrong');
      input.closest('.box').classList.add('is-guess-wrong');
      if (!prefersReducedMotion()) {
        input.closest('.box').animate(
          [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }],
          { duration: 220 },
        );
      }
      revealTimer = setTimeout(() => settle(m.id), REVEAL_MS);
    }
    const move = () => {
      advanceTimer = 0;
      if (current !== 'quiz') return;
      if (dialog.open) { advanceTimer = setTimeout(move, 250); return; } // wait until the dialog is closed
      if (done) return finish();
      advance(m.id);
    };
    advanceTimer = setTimeout(move, status === 'right' ? RIGHT_MS : WRONG_MS);
  }

  $('prev').onclick = () => go(-1);
  $('next').onclick = () => go(1);

  // Swipe the list left/right to change house. Taps outside the fields and on buttons must not
  // steal focus, or the mobile keyboard closes.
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
  slots.addEventListener('mousedown', e => { if (!e.target.closest('.box-input')) e.preventDefault(); });

  // Tapping a box on a phone: focus it ourselves without scrolling. Left to itself, iOS scrolls the
  // page to "reveal" the field and the quiz snaps back, which makes the screen jump on every tap.
  // A tap anywhere on an open row (its dates too) selects that box.
  let tap = null;
  slots.addEventListener('touchstart', e => {
    const t = e.touches[0];
    tap = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, li: e.target.closest('.slot') } : null;
  }, { passive: true });
  slots.addEventListener('touchcancel', () => { tap = null; });
  slots.addEventListener('touchend', e => {
    if (!tap) return;
    const t = e.changedTouches[0];
    const moved = Math.hypot(t.clientX - tap.x, t.clientY - tap.y) > 10;
    const { li } = tap;
    tap = null;
    if (moved || !li || e.target.closest('.go')) return; // scrolls, swipes and the submit button behave as normal
    const input = li.querySelector('.box-input');
    if (!input || document.activeElement === input) return; // already typing here: let the caret move
    e.preventDefault();
    input.focus({ preventScroll: true });
    select(li.dataset.id);
  }, { passive: false });
  for (const node of [$('prev'), $('next'), $('giveup')]) {
    node.addEventListener('mousedown', e => e.preventDefault());
  }

  // With the keyboard open the heading shrinks to one line and a long title is cut short ("Jackson to
  // the…"). Tap or click it to show the whole title, wrapped; tap again to shrink it. The tap mustn't
  // take the focus, or the keyboard closes. With a mouse, hovering shows it too (the title attribute).
  const houseName = $('house-title').parentElement;
  const toggleTitle = () => houseName.classList.toggle('expanded');
  houseName.addEventListener('mousedown', e => e.preventDefault());
  houseName.addEventListener('touchend', e => { e.preventDefault(); toggleTitle(); }, { passive: false });
  houseName.addEventListener('click', toggleTitle);

  /* ---------- Keep the quiz above the on-screen keyboard (as in the flag quiz) ---------- */

  function fitToVisibleArea() {
    if (fitAboveKeyboard($('quiz')) === null) return;
    // Keep the selected box in sight once the list has its new height (after the keyboard opens).
    if (selected && current === 'quiz') {
      requestAnimationFrame(() => slotItemFor(selected)?.scrollIntoView({ block: 'nearest' }));
    }
  }
  watchViewport(fitToVisibleArea);
  holdPageStill($('quiz'), { scrollers: '.slots' });

  /* ---------- Quit and give-up dialog ---------- */

  const dialog = $('quit-dialog');
  const DIALOGS = {
    quit: { title: 'Quit this quiz?', text: 'Your progress will be lost.', confirm: 'Quit' },
    leave: LEAVE,
    giveup: { title: 'Give up?', text: 'You’ll see your results now, and the ones you missed.', confirm: 'Give up' },
    clear: { title: 'Clear saved results?', text: 'Your best scores for every game will be deleted from this browser.', confirm: 'Clear' },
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
  $('clear-results').onclick = () => openDialog('clear');

  dialog.addEventListener('close', () => {
    const confirmed = dialog.returnValue === 'confirm';
    const saveAndLeave = dialog.returnValue === 'save';
    dialog.returnValue = '';
    if (confirmed) {
      if (dialogMode === 'giveup' || dialogMode === 'leave') { gaveUp = true; finish(); }
      else if (dialogMode === 'clear') { clearResults(); renderGames(); }
      else { cancelTimers(); leaveTo('setup'); }
      return;
    }
    if (saveAndLeave) { cancelTimers(); leaveTo('setup'); return; }
    if (current !== 'quiz') return;
    if (openCount()) resumeClock();
    if (BOARD) boardInput?.focus({ preventScroll: true });
    else if (selected && isOpen(selected)) focusBox(selected);
  });

  /* ---------- Results ---------- */

  function finish() {
    cancelTimers();
    pauseClock();
    document.activeElement?.blur(); // close the keyboard
    locked = false;
    carryOn.clear(game.id);
    show('results');
    $('game-name').textContent = game.name;
    $('game-name').dataset.main = game.main && !game.hard ? 'true' : ''; // the share text leaves the main game's name out
    const all = game.pages.flatMap(itemsOn);
    const total = all.length;
    const found = all.filter(m => answers.get(m.id).status === 'right').length;
    const wrong = LIST ? wrongGuesses : all.filter(m => answers.get(m.id).status === 'wrong').length;
    const unanswered = LIST ? total - found : total - found - wrong;
    renderRecord(found, wrong, total);
    $('time').textContent = formatDuration(elapsed());
    $('score').textContent = `${found}/${total}`;
    const detail = [LIST ? plural(wrong, 'wrong guess', 'wrong guesses') : `${wrong} wrong`];
    if (unanswered) detail.push(`${unanswered} not ${LIST ? 'named' : 'answered'}`);
    $('score-detail').textContent = detail.join(' · ');
    if (LIST) {
      $('note').textContent = found < total ? `${capitalise(words.items)} you missed:`
        : wrong ? `Every ${words.item} named.` : `Every ${words.item} named, without a wrong guess.`;
    } else {
      $('note').textContent = found === total ? `Every ${words.item} right first time.` : `${capitalise(words.items)} you missed:`;
    }

    if (config.drawResults) {
      if (!$('results-board')) $('note').before(Object.assign(el('div', 'results-board'), { id: 'results-board' }));
      config.drawResults($('results-board'), { entries: all, isFound: m => answers.get(m.id).status === 'right' });
    }

    $('missed').replaceChildren(...game.pages.flatMap(p => itemsOn(p)
      .filter(m => answers.get(m.id).status !== 'right')
      .map(m => {
        const a = answers.get(m.id);
        const li = el('li', '');
        const parts = [];
        const body = el('span', 'missed-body');
        if (LIST) {
          body.append(el('strong', '', m.name), el('span', 'muted', ` · ${p.title}`));
        } else {
          parts.push(el('span', 'missed-dates', dates(m)));
          body.append(el('strong', '', m.name), el('span', 'muted', ` · ${sub(m, p) || p.title}`));
          const said = el('small', 'missed-said');
          if (a.status === 'wrong') said.append('You said ', el('s', '', a.guess));
          else said.textContent = 'Not answered';
          body.append(said);
        }
        parts.push(body);
        const url = wikiUrl(config.wiki?.(m));
        // Think that guess should have counted? (List quizzes don't tie a wrong guess to an answer.)
        const count = a.status === 'wrong' && !LIST ? countItButton({ game: game.id, name: m.name, typed: a.guess }) : null;
        if (!url) { li.append(...[...parts, count].filter(Boolean)); return li; }
        const link = Object.assign(el('a', 'wiki-link'), { href: url, target: '_blank', rel: 'noopener' });
        link.append(...parts, icon('external', 'wiki-icon'));
        link.setAttribute('aria-label', `${m.name}. Read more on Wikipedia`);
        li.append(link);
        if (count) li.append(count);
        return li;
      })));
    if (config.wiki && found < total) $('note').textContent = $('note').textContent.replace(/:$/, '. Tap one to read more on Wikipedia.');
  }

  // Save the round and say how it compares with the player's best.
  function renderRecord(found, wrong, total) {
    const box = $('record');
    box.className = 'record';
    // How each went, for play counts: right, a wrong guess (one per box), or not answered
    const items = game.pages.flatMap(itemsOn).map(m => {
      const { status, guess } = answers.get(m.id);
      return [m.name, status === 'right' ? 'r' : status === 'wrong' ? 'w' : 'm', status === 'wrong' ? [guess] : []];
    });
    const { record, isBest, previousBest, saved } = saveResult(game.id, { found, wrong, total, ms: elapsed(), gaveUp, items, misses: missed });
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

  $('again').onclick = () => startGame(game);
  $('choose').onclick = () => leaveTo('setup');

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
      if (!dialog.open && openCount()) resumeClock();
    }
  });

  // Escape during a quiz offers to give up (in the dialog, Escape closes it as usual).
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || current !== 'quiz' || dialog.open) return;
    e.preventDefault();
    openDialog(kept() ? 'leave' : 'giveup');
  });

  renderGames();
  applyTheme(pageQuizId());
  addTopBar();
  addAdvert();
  addShare();
  registerServiceWorker();
  trackVisit();
}
