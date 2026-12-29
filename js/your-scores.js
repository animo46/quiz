// Your Scores: the best score in every game finished in this browser, by category.
import { SECTIONS } from './shared/all-games.js';
import { QUIZZES } from './registry.js';
import { allResults } from './shared/scores.js';
import { COUNTED } from './shared/achievements.js';
import { formatDuration } from './shared/time.js';
import { registerServiceWorker } from './shared/pwa.js';
import { trackVisit } from './shared/telemetry.js';
import { monthLabel } from '../quizzes/quiz-of-the-month/when.js';

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

const FIVE_CLUES = ['five-clues', 'shakespeare', 'best-pictures', 'novels', 'films', 'tv-shows'];
const UNTIMED = new Set(['artworks', 'birds', 'fish', 'plants', ...FIVE_CLUES, 'overland', 'wiki-guesser', 'quiz-of-the-year', 'quiz-of-the-month']); // the score is all that counts

// No best score in COUNTED: Overland counts the routes that were the shortest, and the quizzes with five clues add up their points
const bestOf = (quiz, r) => (COUNTED.has(quiz) ? r.sum : r.best);
const isPerfect = (quiz, r) => !COUNTED.has(quiz) && Boolean(r.best) && r.best.found === r.best.total;

const half = n => (n % 1 ? `${Math.floor(n) || ''}½` : String(n)); // Close enough answers are worth half a point

// A perfect round shows its time, the only thing left to beat
function scoreOf(quiz, { found, total, ms }) {
  if (found === total && !UNTIMED.has(quiz)) return formatDuration(ms);
  return `${half(found)}/${total}`;
}

function row({ quiz, title, href }, best) {
  const perfect = best && !COUNTED.has(quiz) && best.found === best.total;
  const li = el('li');
  const a = Object.assign(el('a'), { href });
  const score = el('b', perfect ? 'is-perfect' : '', best ? scoreOf(quiz, best) : '–');
  if (perfect) score.setAttribute('aria-label', `Perfect, ${score.textContent}`);
  a.append(el('span', '', title), score);
  li.append(a);
  return li;
}

function section({ title, colour }, count, rows) {
  const box = el('section', 'score-list');
  const head = el('h2');
  head.style.setProperty('--edge', colour);
  head.append(el('span', '', title));
  if (count) head.append(el('small', '', count));
  const ul = el('ul');
  ul.append(...rows);
  box.append(head, ul);
  return box;
}

function render() {
  const results = allResults();
  const record = g => results[g.quiz]?.[g.game];
  const lists = [];
  let tried = 0;
  let perfect = 0;
  let total = 0;
  for (const s of SECTIONS) {
    const played = s.games.filter(g => record(g)?.plays);
    total += s.games.length;
    tried += played.length;
    perfect += played.filter(g => isPerfect(g.quiz, record(g))).length;
    if (played.length) lists.push(section(s, `${played.length} of ${s.games.length}`, played.map(g => row(g, bestOf(g.quiz, record(g))))));
  }
  // The news quizzes, once played: not among the games to try, since each comes and goes
  for (const quiz of QUIZZES.filter(q => q.banner)) {
    const games = Object.entries(results[quiz.id] || {}).filter(([, r]) => r.plays).sort(([a], [b]) => b.localeCompare(a));
    if (!games.length) continue;
    lists.push(section({ ...quiz, title: quiz.title.replace(/ \d{4}$/, '') }, '', games.map(([id, r]) => {
      const month = id.match(/^month-(\d{4}-\d{2})$/)?.[1];
      return row({
        quiz: quiz.id,
        title: month ? monthLabel(month) : id.replace(/^year-/, ''),
        href: month ? `${quiz.href}?m=${month}` : quiz.href,
      }, r.best);
    })));
  }
  $('tried').textContent = `${tried} of ${total}`;
  $('perfect').textContent = perfect;
  $('totals').hidden = !lists.length;
  $('empty').hidden = lists.length > 0;
  $('lists').replaceChildren(...lists);
}

render();
window.addEventListener('pageshow', e => { if (e.persisted) render(); }); // back from a game: the new best
registerServiceWorker();
trackVisit();
