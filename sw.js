// Offline support. Bump VERSION when you change cached files and want clients to drop old copies.
const VERSION = 'v15';
const CACHE = `quiz-${VERSION}`;

const SHELL = [
  './',
  'index.html',
  'css/base.css',
  'css/home.css',
  'css/quiz.css',
  'fonts/figtree-latin.woff2',
  'js/registry.js',
  'js/home.js',
  'js/shared/pwa.js',
  'js/shared/random.js',
  'js/shared/text.js',
  'js/shared/time.js',
  'quizzes/flags/',
  'quizzes/flags/index.html',
  'quizzes/flags/flags.css',
  'quizzes/flags/data.js',
  'quizzes/flags/app.js',
  'quizzes/flags/results.js',
  'quizzes/monarchs/',
  'quizzes/monarchs/index.html',
  'quizzes/monarchs/monarchs.css',
  'quizzes/monarchs/data.js',
  'quizzes/monarchs/match.js',
  'quizzes/monarchs/app.js',
  'quizzes/monarchs/results.js',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(SHELL.map(url => cache.add(url).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('quiz-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Stale-while-revalidate for same-origin GETs: instant loads, refreshed in the background.
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async cache => {
      const cached = await cache.match(request);
      const network = fetch(request)
        .then(response => {
          if (response.status === 200) cache.put(request, response.clone());
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
