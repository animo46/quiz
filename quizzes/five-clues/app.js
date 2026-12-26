// The Daily Five: one game a day, with five clues each (js/shared/five-clues.js). The page is today's game and a calendar of
// the ones before; with ?d=2026-12-26 it's that day's game.
import { KINDS } from './data.js';
import { FIRST_DAY, addDays, dayLabel, isDay, today } from './schedule.js';
import { knownGames, latestGames } from './games.js';
import { startFiveClues } from '../../js/shared/five-clues.js';
import { createCarryOn } from '../../js/shared/carry-on.js';
import { ICONS, icon } from '../../js/shared/icons.js';
import { applyTheme } from '../../js/shared/theme.js';
import { addTopBar } from '../../js/shared/account.js';
import { registerServiceWorker } from '../../js/shared/pwa.js';
import { trackVisit } from '../../js/shared/telemetry.js';
import { SITE } from '../../js/shared/share.js';

const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const carryOn = createCarryOn('five-clues');

// The games done in this browser: { [day]: { questions: [[day, stage, guesses, result, points]] } } (js/shared/rounds.js)
const DAYS = 'quiz:five-clues:days';
function daysDone() {
  try { return JSON.parse(localStorage.getItem(DAYS)) || {}; } catch { return {}; } // storage blocked
}
const pointsFor = state => state?.questions?.[0]?.[4];

/* ---------- One day's game ---------- */

function play(day, game) {
  startFiveClues({
    title: 'The Daily Five',
    back: '../../', backLabel: 'All quizzes',
    home: './',
    entries: [{ ...game, id: day }],
    kind: e => KINDS[e.kind],
    endless: false,
    slot: day,
    gameName: dayLabel(day),
    bar: dayLabel(day, { short: true }),
    doneTitle: 'The Daily Five',
    again: { text: 'More games', href: './' },
    tick: () => day === today(), // played on the day: days in a row count towards an achievement
    once: {
      saved: () => daysDone()[day] || null,
      keep(state) {
        try { localStorage.setItem(DAYS, JSON.stringify({ ...daysDone(), [day]: state })); } catch { /* not kept */ }
      },
    },
    // The link is to the same day's game, whenever it's opened
    shareText: () => [
      `Triv-ia: The Daily Five, ${dayLabel(day, { short: true })}`,
      `I scored ${document.getElementById('score').textContent}`,
      'Can you beat me?',
      `${SITE}/quizzes/five-clues/?d=${day}`,
    ].join('\n'),
  });
}

/* ---------- Today's game and the calendar ---------- */

const monthOf = day => day.slice(0, 7);
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function showGames() {
  document.body.dataset.screen = 'setup';
  document.body.insertAdjacentHTML('afterbegin', `
<main class="screen" id="setup">
  <header class="top">
    <a class="icon-btn" href="../../" aria-label="All quizzes">${ICONS.back}</a>
    <h1>The Daily Five</h1>
  </header>
  <p class="intro">Five clues, one answer, every day. The hardest clue comes first, and a wrong guess costs you one.</p>
  <section class="feature" aria-labelledby="feature-title">
    <h2 id="feature-title">Today’s Game</h2>
    <p id="feature-day"></p>
    <div class="feature-modes" id="feature-modes"></div>
  </section>
  <section class="calendar" aria-labelledby="month">
    <header>
      <button class="icon-btn" type="button" id="earlier" aria-label="Earlier month">${ICONS.back}</button>
      <h2 id="month" aria-live="polite"></h2>
      <button class="icon-btn is-later" type="button" id="later" aria-label="Later month">${ICONS.back}</button>
    </header>
    <table><thead><tr>${WEEK.map(d => `<th scope="col" abbr="${d}">${d[0]}</th>`).join('')}</tr></thead><tbody id="weeks"></tbody></table>
  </section>
</main>`);
  const $ = id => document.getElementById(id);
  let games = knownGames();
  let month = monthOf(today());

  function renderToday() {
    const now = today();
    const points = pointsFor(daysDone()[now]);
    $('feature-day').textContent = dayLabel(now);
    if (!games.has(now)) {
      $('feature-modes').replaceChildren(el('p', '', 'There’s no game today. You can still play the ones before.'));
      return;
    }
    const a = Object.assign(el('a', 'mode mode-main'), { href: `?d=${now}` });
    const text = el('span', 'game-text');
    text.append(el('span', 'game-title', points !== undefined ? 'See your answer' : carryOn.get(now) ? 'Carry on' : 'Play'));
    if (points !== undefined) text.append(el('span', 'game-best', `You scored ${points}/5`));
    a.append(text, icon('arrow', 'arrow'));
    $('feature-modes').replaceChildren(a);
  }

  function cell(day, done) {
    const td = el('td');
    if (!games.has(day)) { td.append(el('span', 'day is-none', Number(day.slice(8)))); return td; }
    const points = pointsFor(done[day]);
    const started = points === undefined && carryOn.get(day);
    const a = Object.assign(el('a', `day${points === undefined ? '' : points ? ' is-done' : ' is-missed'}`), { href: `?d=${day}` });
    if (day === today()) a.setAttribute('aria-current', 'date');
    a.append(el('b', '', Number(day.slice(8))), el('small', '', points !== undefined ? `${points}/5` : started ? '…' : ''));
    a.setAttribute('aria-label', `${dayLabel(day)}, ${points !== undefined ? `${points} out of 5` : started ? 'started' : 'not played'}`);
    td.append(a);
    return td;
  }

  function renderMonth() {
    const first = `${month}-01`;
    $('month').textContent = new Date(`${first}T12:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    $('earlier').disabled = month <= monthOf(FIRST_DAY);
    $('later').disabled = month >= monthOf(today());
    const done = daysDone();
    const weeks = [];
    let day = addDays(first, -((new Date(first).getUTCDay() + 6) % 7)); // the Monday of the first week
    while (monthOf(day) <= month) {
      const tr = el('tr');
      let any = false; // weeks with no games, before the first or after today, are left out
      for (let i = 0; i < 7; i++, day = addDays(day, 1)) {
        const here = monthOf(day) === month;
        any ||= here && games.has(day);
        tr.append(here ? cell(day, done) : el('td'));
      }
      if (any) weeks.push(tr);
    }
    $('weeks').replaceChildren(...weeks);
  }

  const render = () => { renderToday(); renderMonth(); };
  const turn = n => { month = monthOf(addDays(`${month}-15`, n * 30)); renderMonth(); };
  $('earlier').onclick = () => turn(-1);
  $('later').onclick = () => turn(1);
  render();
  const refresh = () => latestGames().then(latest => { games = latest; render(); });
  refresh();
  // Back from a game, or back to the page on another day
  let shown = today();
  const again = () => {
    if (today() !== shown) { shown = today(); month = monthOf(shown); refresh(); }
    games = knownGames();
    render();
  };
  window.addEventListener('pageshow', e => { if (e.persisted) again(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) again(); });

  applyTheme('five-clues', ['setup']);
  addTopBar();
  registerServiceWorker();
  trackVisit();
}

const wanted = new URLSearchParams(location.search).get('d');
const game = isDay(wanted) && wanted <= today() ? (await latestGames()).get(wanted) : null;
if (game) play(wanted, game); else showGames();
