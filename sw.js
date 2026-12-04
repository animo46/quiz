// Offline support. Bump VERSION when you change cached files and want clients to drop old copies.
const VERSION = 'v32';
const CACHE = `quiz-${VERSION}`;

const SHELL = [
  './',
  'index.html',
  'css/base.css',
  'css/home.css',
  'css/quiz.css',
  'fonts/figtree-latin.woff2',
  'manifest.webmanifest',
  'images/icons/icon.svg',
  'images/icons/favicon-32.png',
  'images/icons/apple-touch-icon.png',
  'images/icons/icon-192.png',
  'images/icons/icon-512.png',
  'images/icons/icon-maskable-512.png',
  'js/registry.js',
  'js/home.js',
  'js/shared/pwa.js',
  'js/shared/random.js',
  'js/shared/results.js',
  'js/shared/text.js',
  'js/shared/time.js',
  'js/shared/timeline.js',
  'css/timeline.css',
  'quizzes/flags/',
  'quizzes/flags/index.html',
  'quizzes/flags/flags.css',
  'quizzes/flags/data.js',
  'quizzes/flags/app.js',
  'quizzes/flags/results.js',
  'quizzes/monarchs/',
  'quizzes/monarchs/index.html',
  'quizzes/monarchs/data.js',
  'quizzes/monarchs/match.js',
  'quizzes/monarchs/app.js',
  'quizzes/pms/',
  'quizzes/pms/index.html',
  'quizzes/pms/data.js',
  'quizzes/pms/match.js',
  'quizzes/pms/app.js',
  'quizzes/map/',
  'quizzes/map/index.html',
  'quizzes/map/map.css',
  'quizzes/map/data.js',
  'quizzes/map/games.js',
  'quizzes/map/topics/rivers.js',
  'quizzes/map/topics/ranges.js',
  'quizzes/map/topics/lakes.js',
  'quizzes/map/topics/heritage.js',
  'quizzes/map/topics/subdivisions.js',
  'quizzes/map/topics/seas.js',
  'quizzes/map/app.js',
  'quizzes/map/maps/world.js',
  'quizzes/map/maps/europe.js',
  'quizzes/map/maps/africa.js',
  'quizzes/map/maps/north-america.js',
  'quizzes/map/maps/south-america.js',
  'quizzes/map/maps/asia.js',
  'quizzes/map/maps/oceania.js',
  'quizzes/map/maps/world-features.js',
  'quizzes/map/maps/europe-features.js',
  'quizzes/map/maps/africa-features.js',
  'quizzes/map/maps/north-america-features.js',
  'quizzes/map/maps/south-america-features.js',
  'quizzes/map/maps/asia-features.js',
  'quizzes/map/maps/oceania-features.js',
  'quizzes/map/maps/uk.js',
  'quizzes/map/maps/germany.js',
  'quizzes/map/maps/us.js',
  'quizzes/map/maps/canada.js',
  'quizzes/map/maps/australia.js',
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
