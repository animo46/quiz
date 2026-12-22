// Offline support. Bump VERSION when you change cached files and want clients to drop old copies.
const VERSION = 'v113';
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
  'images/icons/favicon.svg',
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
  'js/shared/wiki.js',
  'js/shared/timeline.js',
  'css/timeline.css',
  'js/shared/shell.js',
  'js/shared/names.js',
  'js/shared/teams.js',
  'js/shared/clues.js',
  'js/shared/icons.js',
  'js/shared/theme.js',
  'js/shared/more-below.js',
  'js/shared/keyboard.js',
  'js/shared/telemetry.js',
  'js/shared/share.js',
  'privacy.html',
  'js/privacy.js',
  'quizzes/us-presidents/',
  'quizzes/us-presidents/index.html',
  'quizzes/us-presidents/data.js',
  'quizzes/us-presidents/wiki.js',
  'quizzes/us-presidents/app.js',
  'quizzes/scottish-monarchs/',
  'quizzes/scottish-monarchs/index.html',
  'quizzes/scottish-monarchs/data.js',
  'quizzes/scottish-monarchs/wiki.js',
  'quizzes/scottish-monarchs/app.js',
  'quizzes/french-monarchs/',
  'quizzes/french-monarchs/index.html',
  'quizzes/french-monarchs/data.js',
  'quizzes/french-monarchs/wiki.js',
  'quizzes/french-monarchs/app.js',
  'quizzes/roman-emperors/',
  'quizzes/roman-emperors/index.html',
  'quizzes/roman-emperors/data.js',
  'quizzes/roman-emperors/wiki.js',
  'quizzes/roman-emperors/app.js',
  'quizzes/chinese-dynasties/',
  'quizzes/chinese-dynasties/index.html',
  'quizzes/chinese-dynasties/data.js',
  'quizzes/chinese-dynasties/wiki.js',
  'quizzes/chinese-dynasties/app.js',
  'quizzes/nfl/',
  'quizzes/nfl/index.html',
  'quizzes/nfl/data.js',
  'quizzes/nfl/wiki.js',
  'quizzes/nfl/app.js',
  'quizzes/nba/',
  'quizzes/nba/index.html',
  'quizzes/nba/data.js',
  'quizzes/nba/wiki.js',
  'quizzes/nba/app.js',
  'quizzes/nhl/',
  'quizzes/nhl/index.html',
  'quizzes/nhl/data.js',
  'quizzes/nhl/wiki.js',
  'quizzes/nhl/app.js',
  'quizzes/mlb/',
  'quizzes/mlb/index.html',
  'quizzes/mlb/data.js',
  'quizzes/mlb/wiki.js',
  'quizzes/mlb/app.js',
  'quizzes/premier-league/',
  'quizzes/premier-league/index.html',
  'quizzes/premier-league/data.js',
  'quizzes/premier-league/wiki.js',
  'quizzes/premier-league/app.js',
  'quizzes/world-cup/',
  'quizzes/world-cup/index.html',
  'quizzes/world-cup/data.js',
  'quizzes/world-cup/wiki.js',
  'quizzes/world-cup/app.js',
  'quizzes/greek-gods/',
  'quizzes/greek-gods/index.html',
  'quizzes/greek-gods/data.js',
  'quizzes/greek-gods/wiki.js',
  'quizzes/greek-gods/app.js',
  'quizzes/roman-gods/',
  'quizzes/roman-gods/index.html',
  'quizzes/roman-gods/data.js',
  'quizzes/roman-gods/wiki.js',
  'quizzes/roman-gods/app.js',
  'quizzes/greek-myths/',
  'quizzes/greek-myths/index.html',
  'quizzes/greek-myths/data.js',
  'quizzes/greek-myths/wiki.js',
  'quizzes/greek-myths/app.js',
  'quizzes/bible-books/',
  'quizzes/bible-books/index.html',
  'quizzes/bible-books/data.js',
  'quizzes/bible-books/wiki.js',
  'quizzes/bible-books/app.js',
  'quizzes/norse-gods/',
  'quizzes/norse-gods/index.html',
  'quizzes/norse-gods/data.js',
  'quizzes/norse-gods/wiki.js',
  'quizzes/norse-gods/app.js',
  'quizzes/egyptian-gods/',
  'quizzes/egyptian-gods/index.html',
  'quizzes/egyptian-gods/data.js',
  'quizzes/egyptian-gods/wiki.js',
  'quizzes/egyptian-gods/app.js',
  'quizzes/periodic-table/',
  'quizzes/periodic-table/index.html',
  'quizzes/periodic-table/data.js',
  'quizzes/periodic-table/wiki.js',
  'quizzes/periodic-table/app.js',
  'quizzes/periodic-table/table.css',
  'quizzes/planets-and-moons/',
  'quizzes/planets-and-moons/index.html',
  'quizzes/planets-and-moons/data.js',
  'quizzes/planets-and-moons/wiki.js',
  'quizzes/planets-and-moons/app.js',
  'quizzes/bones/',
  'quizzes/bones/index.html',
  'quizzes/bones/data.js',
  'quizzes/bones/wiki.js',
  'quizzes/bones/app.js',
  'quizzes/discoveries/',
  'quizzes/discoveries/index.html',
  'quizzes/discoveries/data.js',
  'quizzes/discoveries/wiki.js',
  'quizzes/discoveries/app.js',
  'quizzes/space-missions/',
  'quizzes/space-missions/index.html',
  'quizzes/space-missions/data.js',
  'quizzes/space-missions/wiki.js',
  'quizzes/space-missions/app.js',
  'quizzes/units/',
  'quizzes/units/index.html',
  'quizzes/units/data.js',
  'quizzes/units/wiki.js',
  'quizzes/units/app.js',
  'quizzes/quiz-of-the-year/',
  'quizzes/quiz-of-the-year/index.html',
  'quizzes/quiz-of-the-year/year.css',
  'quizzes/quiz-of-the-year/app.js',
  'quizzes/quiz-of-the-year/data.js',
  'js/shared/news-match.js',
  'js/shared/news-quiz.js',
  'quizzes/quiz-of-the-month/',
  'quizzes/quiz-of-the-month/index.html',
  'quizzes/quiz-of-the-month/app.js',
  'quizzes/quiz-of-the-month/when.js',
  'quizzes/quiz-of-the-month/data/index.json',
  'quizzes/wiki-guesser/',
  'quizzes/wiki-guesser/index.html',
  'quizzes/wiki-guesser/wiki.css',
  'quizzes/wiki-guesser/app.js',
  'quizzes/wiki-guesser/data/science/index.js',
  'quizzes/wiki-guesser/data/sport/index.js',
  'quizzes/wiki-guesser/data/news/index.js',
  'quizzes/wiki-guesser/data/hard/index.js',
  'quizzes/flags/',
  'quizzes/flags/index.html',
  'quizzes/flags/flags.css',
  'quizzes/flags/data.js',
  'quizzes/flags/app.js',
  'quizzes/flags/results.js',
  'quizzes/monarchs/',
  'quizzes/monarchs/index.html',
  'quizzes/monarchs/data.js',
  'quizzes/monarchs/wiki.js',
  'quizzes/monarchs/match.js',
  'quizzes/monarchs/app.js',
  'quizzes/pms/',
  'quizzes/pms/index.html',
  'quizzes/pms/data.js',
  'quizzes/pms/wiki.js',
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
  'quizzes/map/topics/wiki.js',
  'quizzes/map/app.js',
  'quizzes/map/maps/world.js',
  'quizzes/map/maps/outlines.js',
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
      // cache: 'reload' skips the browser's own HTTP cache (GitHub Pages lets it keep files for 10 minutes),
      // so a new version gets every file fresh, never an old script next to a new stylesheet.
      .then(cache => Promise.all(SHELL.map(url => cache.add(new Request(url, { cache: 'reload' })).catch(() => {}))))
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

// Quiz of the Month's questions, and Wiki Guesser's In the News list, are written each month without a new VERSION,
// so they come from the network first, and from the cache only when offline. (An old list with new pages wouldn't match.)
const FRESH = /\/quizzes\/(quiz-of-the-month\/data\/|wiki-guesser\/data\/news\/index\.js$)/;

// Stale-while-revalidate for same-origin GETs: instant loads, refreshed in the background.
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (FRESH.test(new URL(request.url).pathname)) {
    event.respondWith(caches.open(CACHE).then(cache => fetch(request)
      .then(response => {
        if (response.status === 200) cache.put(request, response.clone());
        return response;
      })
      .catch(async () => (await cache.match(request, { ignoreSearch: true })) || Response.error())));
    return;
  }
  event.respondWith(
    caches.open(CACHE).then(async cache => {
      // A page is cached once, whatever its query: the landing screen and its category lists (?c=sport)
      // are the same file.
      const url = new URL(request.url);
      const key = request.mode === 'navigate' ? url.origin + url.pathname : request;
      const cached = await cache.match(key);
      const network = fetch(request)
        .then(response => {
          if (response.status === 200) cache.put(key, response.clone());
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
