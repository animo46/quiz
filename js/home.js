import { QUIZZES } from './registry.js';
import { registerServiceWorker } from './shared/pwa.js';

const list = document.getElementById('cards');

for (const quiz of QUIZZES) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.className = 'card';
  a.href = quiz.href;

  const icon = document.createElement('span');
  icon.className = 'card-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = quiz.icon;

  const body = document.createElement('span');
  body.className = 'card-body';
  const title = document.createElement('span');
  title.className = 'card-title';
  title.textContent = quiz.title;
  const desc = document.createElement('span');
  desc.className = 'card-desc';
  desc.textContent = quiz.description;
  body.append(title, desc);

  a.append(icon, body);
  li.append(a);
  list.append(li);
}

registerServiceWorker();
