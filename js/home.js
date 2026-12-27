import { QUIZZES } from './registry.js';
import { registerServiceWorker } from './shared/pwa.js';
import { trackVisit } from './shared/telemetry.js';
import { ICONS, icon } from './shared/icons.js';
import { shade, applyTheme } from './shared/theme.js';
import { bannerMonth, monthLabel } from '../quizzes/quiz-of-the-month/when.js';
import { isHomeScreenApp } from './shared/home-screen.js';
import { allResults } from './shared/scores.js';
import { setUpAccount } from './shared/account.js';
import { describePage } from './shared/describe.js';

// The landing screen lists quizzes and categories. A category's own list is the same page at ?c=<id>.
const list = document.getElementById('cards');
const categoryId = new URLSearchParams(location.search).get('c');
const category = QUIZZES.find(q => q.quizzes && q.id === categoryId);

// Home cards get their category's colour bar; a category's cards get shades of it, light to dark.
function card(entry, index) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.className = entry.quizzes ? 'card card-category' : 'card';
  a.href = entry.quizzes ? `?c=${entry.id}` : entry.href;

  a.style.setProperty('--edge', category ? shade(category.colour, index) : entry.colour);

  const title = document.createElement('span');
  title.className = 'card-title';
  title.textContent = entry.title;

  // An optional small label after the title, e.g. "Beta"
  if (entry.tag) {
    const tag = Object.assign(document.createElement('span'), { className: 'card-tag', textContent: entry.tag });
    title.append(tag);
  }

  a.append(title, icon('arrow', 'card-arrow'));
  li.append(a);
  return li;
}

setUpAccount();
if (category) {
  const names = category.quizzes.map(q => q.title);
  describePage(`${category.title} Quizzes`, `Free ${category.title} quizzes: ${names.slice(0, 4).join(', ')} and ${names.length - 4} more.`);
  const header = document.querySelector('.home header');
  // The wordmark, now a link home, and the account button stay above the title
  const bar = document.querySelector('.home-top');
  const home = Object.assign(document.createElement('a'), { className: 'home-link', href: './' });
  home.append(bar.querySelector('.wordmark'));
  bar.querySelector('h1').replaceWith(home);
  header.before(bar);
  header.classList.add('top');
  const back = Object.assign(document.createElement('a'), { className: 'icon-btn', href: './', innerHTML: ICONS.back });
  back.setAttribute('aria-label', 'All quizzes');
  const h1 = Object.assign(document.createElement('h1'), { textContent: category.title });
  header.replaceChildren(back, h1);
  list.replaceChildren(...category.quizzes.map(card));
  applyTheme(category.id, ['home']);
} else {
  list.replaceChildren(...QUIZZES.filter(q => !q.banner).map(card));
  // One-off quizzes (Quiz of the Year) go in a banner above the cards, in their own colour
  const banners = QUIZZES.filter(q => q.banner === true).map(banner);
  if (banners.length) list.before(...banners);
  showMonthBanner();
  // On an iPhone the Home Screen app starts with no scores of its own: say how to bring them from Safari
  if (navigator.standalone === true && isHomeScreenApp() && !Object.keys(allResults()).length) {
    const p = Object.assign(document.createElement('p'), { className: 'bring-scores', textContent: 'Played in Safari before? ' });
    p.append(Object.assign(document.createElement('a'), { href: 'move-scores.html', textContent: 'Bring your scores over' }));
    list.after(p);
  }
}

// Quiz of the Month's banner, at the turn of each month once that month's quiz has been written. It goes above
// any other banner. Once a visit has found it, later ones show it straight away, so it doesn't push the cards down.
async function showMonthBanner() {
  const KEY = 'quiz:month-banner';
  const entry = QUIZZES.find(q => q.banner === 'monthly');
  const month = bannerMonth();
  if (!entry || !month) return;
  const add = () => {
    const a = banner({ ...entry, title: `${entry.title}: ${monthLabel(month, { short: true })}`, href: `${entry.href}?m=${month}` });
    (document.querySelector('.banner') || list).before(a);
  };
  try { if (localStorage.getItem(KEY) === month) { add(); return; } } catch { /* private mode: look each time */ }
  try {
    const res = await fetch('quizzes/quiz-of-the-month/data/index.json', { cache: 'no-cache' });
    if (!(await res.json()).months?.includes(month)) return;
  } catch { return; }
  try { localStorage.setItem(KEY, month); } catch { /* not remembered */ }
  add();
}

function banner(entry) {
  const a = Object.assign(document.createElement('a'), { className: 'banner', href: entry.href });
  a.style.setProperty('--edge', entry.colour);
  const title = Object.assign(document.createElement('span'), { className: 'banner-title', textContent: entry.title });
  a.append(title, icon('arrow', 'card-arrow'));
  return a;
}

registerServiceWorker();
trackVisit();
