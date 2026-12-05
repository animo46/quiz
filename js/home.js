import { QUIZZES } from './registry.js';
import { registerServiceWorker } from './shared/pwa.js';
import { ICONS, icon } from './shared/icons.js';

// The landing screen lists quizzes and categories. A category's own list is the same page at ?c=<id>.
const list = document.getElementById('cards');
const categoryId = new URLSearchParams(location.search).get('c');
const category = QUIZZES.find(q => q.quizzes && q.id === categoryId);

function card(entry) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.className = entry.quizzes ? 'card card-category' : 'card';
  a.href = entry.quizzes ? `?c=${entry.id}` : entry.href;

  const iconEl = document.createElement('span');
  iconEl.className = 'card-icon';
  iconEl.setAttribute('aria-hidden', 'true');
  iconEl.textContent = entry.icon;

  const title = document.createElement('span');
  title.className = 'card-title';
  title.textContent = entry.title;

  a.append(iconEl, title, icon('arrow', 'card-arrow'));
  li.append(a);
  return li;
}

if (category) {
  document.title = `${category.title} – KnowledgeGen`;
  const header = document.querySelector('.home header');
  header.classList.add('top');
  const back = Object.assign(document.createElement('a'), { className: 'icon-btn', href: './', innerHTML: ICONS.back });
  back.setAttribute('aria-label', 'All quizzes');
  const h1 = Object.assign(document.createElement('h1'), { textContent: category.title });
  header.replaceChildren(back, h1);
  list.replaceChildren(...category.quizzes.map(card));
} else {
  list.replaceChildren(...QUIZZES.map(card));
}

registerServiceWorker();
