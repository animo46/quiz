import { QUIZZES } from './registry.js';
import { registerServiceWorker } from './shared/pwa.js';

// The landing screen lists quizzes and categories. A category's own list is the same page at ?c=<id>.
const list = document.getElementById('cards');
const categoryId = new URLSearchParams(location.search).get('c');
const category = QUIZZES.find(q => q.quizzes && q.id === categoryId);

function card(entry) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.className = entry.quizzes ? 'card card-category' : 'card';
  a.href = entry.quizzes ? `?c=${entry.id}` : entry.href;

  const icon = document.createElement('span');
  icon.className = 'card-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = entry.icon;

  const body = document.createElement('span');
  body.className = 'card-body';
  const title = document.createElement('span');
  title.className = 'card-title';
  title.textContent = entry.title;
  const desc = document.createElement('span');
  desc.className = 'card-desc';
  desc.textContent = entry.description;
  body.append(title, desc);
  if (entry.quizzes) {
    const count = document.createElement('span');
    count.className = 'card-count';
    count.textContent = `${entry.quizzes.length} quizzes`;
    body.append(count);
  }

  a.append(icon, body);
  if (entry.quizzes) {
    const arrow = document.createElement('span');
    arrow.className = 'card-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    a.append(arrow);
  }
  li.append(a);
  return li;
}

if (category) {
  document.title = category.title;
  const header = document.querySelector('.home header');
  header.classList.add('top');
  const back = Object.assign(document.createElement('a'), { className: 'icon-btn', href: './', textContent: '‹' });
  back.setAttribute('aria-label', 'All quizzes');
  const h1 = Object.assign(document.createElement('h1'), { textContent: category.title });
  header.replaceChildren(back, h1);
  list.replaceChildren(...category.quizzes.map(card));
} else {
  list.replaceChildren(...QUIZZES.map(card));
}

registerServiceWorker();
