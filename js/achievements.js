// Achievements: a wall of badges that fill with colour. Tap one for what it takes and how far along it is.
import { SECTIONS } from './shared/all-games.js';
import { QUIZZES } from './registry.js';
import { checkAchievements, markSeen } from './shared/achievements.js';
import { ICONS, BADGES } from './shared/icons.js';
import { registerServiceWorker } from './shared/pwa.js';
import { trackVisit } from './shared/telemetry.js';

const $ = id => document.getElementById(id);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });
const GAMES = new Map(SECTIONS.flatMap(s => s.games).map(g => [`${g.quiz}/${g.game}`, g]));
const day = at => new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const NUMBERS = ['', '', 'both', 'all three', 'all four'];

function howTo(a) {
  if (a.text || a.ticks) return a.text || a.ticks.text;
  if (a.categories) return 'Get 100% in any quiz in each of these';
  return a.parts.length === 1 ? 'Get 100% to earn it' : `Get 100% in ${NUMBERS[a.parts.length]} to earn it`;
}

function badge(a) {
  const isNew = a.earned && !a.earned.seen;
  const pct = a.earned ? 100 : a.pct;
  const li = el('li');
  const btn = Object.assign(el('button', 'badge'), { type: 'button' });
  btn.style.setProperty('--colour', a.colour);
  btn.style.setProperty('--full', `${pct}%`);
  const art = el('span', 'badge-art');
  art.setAttribute('aria-hidden', 'true');
  // Drawn twice: in the text colour on the empty part, and in black on the coloured part
  art.innerHTML = `${BADGES[a.icon]}<span class="badge-fill">${BADGES[a.icon]}</span>`;
  if (pct && pct < 100) art.append(el('span', 'badge-level'));
  if (a.earned) art.append(Object.assign(el('span', 'badge-tick'), { innerHTML: ICONS.check }));
  btn.append(art, el('span', 'badge-title', a.title), el('span', 'badge-note', isNew ? 'New' : a.earned ? 'Earned' : `${pct}%`));
  if (isNew) btn.classList.add('is-new');
  btn.onclick = () => open(a);
  li.append(btn);
  return li;
}

function part(a, p) {
  const game = GAMES.get(`${p.quiz}/${p.game}`);
  const category = QUIZZES.find(q => q.id === p.category);
  const title = p.title || category?.title || game.title;
  const href = category ? (category.quizzes ? `./?c=${category.id}` : category.href) : game.href;
  const li = el('li');
  const text = el('div', 'part-text');
  const line = el('p');
  line.append(el('span', '', title), el('b', '', p.count || `${p.pct}%`));
  const bar = el('span', 'part-bar');
  bar.setAttribute('aria-hidden', 'true');
  bar.append(el('span'));
  bar.firstChild.style.cssText = `width: ${p.pct}%; background: ${a.colour}`;
  text.append(line, bar);
  const play = Object.assign(el('a', 'btn btn-primary', category ? 'Choose' : 'Play'), { href });
  play.setAttribute('aria-label', `${play.textContent}: ${title}`);
  li.append(text, play);
  return li;
}

function open(a) {
  const dialog = Object.assign(el('dialog', 'sheet badge-sheet'), { id: 'badge-sheet' });
  dialog.setAttribute('aria-labelledby', 'badge-sheet-title');
  const close = Object.assign(el('button', 'icon-btn'), { type: 'button', innerHTML: ICONS.close });
  close.setAttribute('aria-label', 'Close');
  close.onclick = () => dialog.close();
  const head = el('div', 'badge-head');
  const words = el('div');
  words.append(Object.assign(el('h2', '', a.title), { id: 'badge-sheet-title' }));
  if (a.earned) words.append(el('p', 'badge-when', `Earned ${day(a.earned.at)}`));
  if (!a.earned || a.text || a.ticks || a.categories) words.append(el('p', 'muted', howTo(a)));
  head.append(words, close);
  const list = el('ul', 'parts');
  list.append(...a.parts.map(p => part(a, p)));
  dialog.append(head, list);
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // a tap outside it
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}

function render() {
  const all = checkAchievements();
  const earned = all.filter(a => a.earned).sort((a, b) => b.earned.at - a.earned.at);
  const rest = all.filter(a => !a.earned).sort((a, b) => b.pct - a.pct); // the closest first
  $('count').textContent = `${earned.length} of ${all.length} earned`;
  $('badges').replaceChildren(...[...earned, ...rest].map(badge));
  markSeen();
}

render();
window.addEventListener('pageshow', e => { // back from a game
  if (!e.persisted) return;
  $('badge-sheet')?.close();
  render();
});
registerServiceWorker();
trackVisit();
