// Link previews: the picture and text a messaging app shows when someone shares a link to the site.
//   - draws a card for the home page and every quiz (images/cards/<id>.png, 1200 x 630): the wordmark, the quiz's
//     name and a one-line challenge, under a bar of its category's colour
//   - writes the description (from descriptions.mjs) and preview tags into every page's <head>, after its <title>. They have to be in the
//     HTML itself, with full addresses, as messaging apps don't run a page's scripts
// Run it after adding or renaming a quiz: npm run build-cards. Drawing needs Playwright with Chromium, which isn't
// part of the site: npm install --no-save playwright (or set PLAYWRIGHT to where it's installed).
// npm run build-cards -- --tags writes the tags without drawing the cards, and needs nothing.
// npm run check-cards only checks that every page has its tags and every card exists, and needs nothing.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { ALL_QUIZZES, QUIZZES } from '../js/registry.js';
import { themeFor } from '../js/shared/theme.js';
import { DESCRIPTIONS } from './descriptions.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://triv-ia.app/';
const TAGLINE = 'General knowledge trivia games and challenges';
const SIZE = { width: 1200, height: 630 };

// The line under each quiz's name. No answers in it, and no totals that change (a new prime minister, a promoted
// club), as they're part of the picture
const CHALLENGES = {
  flags: 'How many can you name?',
  map: 'How many places can you name?',
  monarchs: 'Can you name all 59?',
  pms: 'Can you name every one since 1721?',
  'us-presidents': 'Can you name every one since 1789?',
  'scottish-monarchs': 'Can you name every one from 843 to 1603?',
  'french-monarchs': 'Can you name all 38?',
  'roman-emperors': 'Can you name all 26?',
  'chinese-dynasties': 'Can you name all 17?',
  nfl: 'Can you name all 32?',
  'premier-league': 'Can you name every one since 1992?',
  nba: 'Can you name all 30?',
  nhl: 'Can you name all 32?',
  mlb: 'Can you name all 30?',
  'world-cup': 'Can you name every one since 1930?',
  'greek-gods': 'Can you name all 43?',
  'roman-gods': 'Can you name all 31?',
  'greek-myths': 'Can you name all 44?',
  'bible-books': 'Can you name all 66?',
  'norse-gods': 'Can you name all 37?',
  'egyptian-gods': 'Can you name all 29?',
  battles: 'Can you name each one from where it was?',
  'periodic-table': 'Can you name all 118 elements?',
  'planets-and-moons': 'How many worlds can you name?',
  bones: 'How many can you name, from head to toe?',
  birds: 'Can you name it from a close-up?',
  fish: 'Can you name it from an eye or a fin?',
  plants: 'Can you name it from a petal or a leaf?',
  discoveries: 'Can you name each one from its story?',
  'space-missions': 'Can you name each one from what it did?',
  units: 'Can you name each one from what it measures?',
  shakespeare: 'How few clues do you need to name all 38?',
  artworks: 'Can you name it from one small detail?',
  'best-pictures': 'How few clues do you need?',
  novels: 'How few clues do you need to name each one?',
  albums: 'Can you name who made each one?',
  instruments: 'Can you name every one in the orchestra?',
  tunes: 'Can you name it from a short clip?',
  operas: 'How few clues do you need to name each one?',
  composers: 'Can you name each one from their music?',
  films: 'How few clues do you need?',
  'tv-shows': 'How few clues do you need?',
  directors: 'Can you name each one from three films?',
  roles: 'Who played them?',
  'bond-films': 'Can you name them all, in order?',
  'first-lines': 'Can you name it from its opening line?',
  'collective-nouns': 'A murder of what? Can you name every group?',
  ologies: 'Can you name each one from what it studies?',
  'latin-phrases': 'Can you name each one from what it means?',
  'word-origins': 'Can you name each word from where it came from?',
  philosophers: 'Can you name each one from their big idea?',
  economists: 'Can you name each one from their big idea?',
  'political-thinkers': 'Can you name each one from their big idea?',
  isms: 'Can you name each one from what it holds?',
  overland: 'Can you find the shortest way across?',
  'five-clues': 'How few clues do you need?',
  'quiz-of-the-year': 'Forty questions on the year’s biggest stories',
  'quiz-of-the-month': 'Fifteen questions on the month’s news',
  'wiki-guesser': 'Can you guess the page from its categories?',
};

export const PAGES = [
  { file: 'index.html', card: 'home' },
  { file: 'about.html', card: 'home' },
  { file: 'privacy.html', card: 'home' },
  { file: 'feedback.html', card: 'home' },
  { file: 'move-scores.html', card: 'home' },
  { file: 'your-scores.html', card: 'home' },
  { file: 'settings.html', card: 'home' },
  { file: 'achievements.html', card: 'home' },
  ...ALL_QUIZZES.map(q => ({ file: `${q.href}index.html`, card: q.id })),
  { file: 'quizzes/monarchs/very-hard/index.html', card: 'monarchs' },
  { file: 'learn/uk-rivers/index.html', card: 'map' },
  { file: 'learn/monarchs/index.html', card: 'monarchs' },
  { file: 'learn/countries/index.html', card: 'map' },
  { file: 'learn/places/index.html', card: 'map' },
  { file: 'learn/flags/index.html', card: 'flags' },
  ...[
    'battles', 'pms', 'planets-and-moons', 'periodic-table', 'greek-gods', 'shakespeare', 'artworks',
    'us-presidents', 'scottish-monarchs', 'french-monarchs', 'roman-emperors', 'chinese-dynasties', 'nfl', 'nba',
    'nhl', 'mlb', 'premier-league', 'world-cup', 'roman-gods', 'norse-gods', 'egyptian-gods', 'greek-myths',
    'bible-books', 'units', 'space-missions', 'best-pictures', 'novels', 'composers', 'discoveries', 'bones',
  ]
    .map(id => ({ file: `learn/${id}/index.html`, card: id })),
];

/* ---------- The tags ---------- */

function tags(title, card, description) {
  const image = `${SITE}images/cards/${card}.png`;
  const alt = card === 'home' ? `Triv-ia: ${TAGLINE}` : `${title.replace(/ – Triv-ia$/, '')}: ${CHALLENGES[card]}`;
  return `<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Triv-ia">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="${SIZE.width}">
<meta property="og:image:height" content="${SIZE.height}">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">`;
}

/** The page with its tags put in, replacing any it had. */
function withTags(html, card, file) {
  const bare = html.replace(/<meta (name="(description|twitter:[^"]*)"|property="og:[^"]*") [^>]*>\n/g, '');
  return bare.replace(/<title>(.*?)<\/title>\n/, (line, title) => `${line}${tags(title, card, DESCRIPTIONS[file])}\n`);
}

/* ---------- The cards ---------- */

const wordmark = readFileSync(`${ROOT}images/wordmark.svg`, 'utf8');
const font = readFileSync(`${ROOT}fonts/figtree-latin.woff2`).toString('base64');

function cardHtml(card) {
  const quiz = ALL_QUIZZES.find(q => q.id === card);
  // The home card has every category's colour, like the app icon; a quiz has its category's
  const colours = quiz ? [themeFor(card).colour] : QUIZZES.filter(q => !q.banner).map(q => q.colour);
  return `<!DOCTYPE html><meta charset="utf-8"><style>
@font-face { font-family: Figtree; font-weight: 300 900; src: url(data:font/woff2;base64,${font}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: ${SIZE.width}px; height: ${SIZE.height}px; display: flex; flex-direction: column; background: #fff; color: #000; font-family: Figtree; }
.bar { display: flex; height: 84px; border-bottom: 9px solid #000; }
.bar i { flex: 1; }
main { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 0 80px 12px; }
svg { display: block; width: ${quiz ? 270 : 720}px; margin-bottom: ${quiz ? 44 : 52}px; }
h1 { font-size: 124px; font-weight: 900; line-height: 1; letter-spacing: -0.03em; text-wrap: balance; }
p { font-size: ${quiz ? 50 : 46}px; font-weight: 700; line-height: 1.2; margin-top: ${quiz ? 34 : 0}px; }
</style><div class="bar">${colours.map(c => `<i style="background:${c}"></i>`).join('')}</div>
<main>${wordmark}${quiz ? `<h1>${quiz.title}</h1>` : ''}<p>${quiz ? CHALLENGES[card] : TAGLINE}</p></main>`;
}

async function draw() {
  const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
  mkdirSync(`${ROOT}images/cards`, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: SIZE });
  for (const card of new Set(PAGES.map(p => p.card))) {
    await page.setContent(cardHtml(card));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${ROOT}images/cards/${card}.png` });
  }
  await browser.close();
}

/* ---------- */

const missing = [
  ...ALL_QUIZZES.filter(q => !CHALLENGES[q.id]).map(q => `${q.id}: no line in CHALLENGES (tools/build-cards.mjs)`),
  ...PAGES.filter(p => !DESCRIPTIONS[p.file]).map(p => `${p.file}: no description in tools/descriptions.mjs`),
];
if (process.argv.includes('--check')) {
  const problems = [...missing];
  for (const { file, card } of PAGES) {
    const html = readFileSync(ROOT + file, 'utf8');
    if (withTags(html, card, file) !== html) problems.push(`${file}: preview tags missing or out of date (npm run build-cards)`);
    if (!existsSync(`${ROOT}images/cards/${card}.png`)) problems.push(`images/cards/${card}.png is missing (npm run build-cards)`);
  }
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`Link previews: ${PAGES.length} pages OK`);
} else {
  if (missing.length) { console.error(missing.join('\n')); process.exit(1); }
  if (!process.argv.includes('--tags')) await draw(); // --tags: only the wording, so no need for Playwright
  for (const { file, card } of PAGES) writeFileSync(ROOT + file, withTags(readFileSync(ROOT + file, 'utf8'), card, file));
  console.log(`Link previews: ${PAGES.length} pages written`);
}
