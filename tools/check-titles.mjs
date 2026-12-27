// Looks up every Wikipedia title in js/shared/place-titles.js (Flags, and the country, capital and region map
// games) and in each quiz's wiki.js, and lists the ones that are missing, redirect elsewhere or land on a disambiguation page.
// Needs to reach en.wikipedia.org. Run: npm run check-titles
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CATEGORIES } from '../quizzes/flags/data.js';
import { ARTWORKS } from '../quizzes/artworks/data.js';
import { BIRDS } from '../quizzes/birds/data.js';
import { FISH } from '../quizzes/fish/data.js';
import { PLANTS } from '../quizzes/plants/data.js';
import { QUESTIONS } from '../quizzes/five-clues/data.js';
import { DISCOVERIES } from '../quizzes/discoveries/data.js';
import { GAMES as BATTLES } from '../quizzes/battles/games.js';
import { GAMES as BONES } from '../quizzes/bones/games.js';
import { GAMES } from '../quizzes/map/games.js';
import { placeTitle } from '../js/shared/place-titles.js';

const titles = new Set();
for (const c of CATEGORIES) for (const f of c.items) titles.add(placeTitle(c.id, f.name));
for (const g of GAMES.filter(x => ['countries', 'states'].includes(x.section))) {
  const kind = /-(countries|shapes)$/.test(g.id) ? 'country' : g.id.endsWith('-capitals') ? 'capital' : g.id;
  for (const item of g.items) titles.add(placeTitle(kind, item.name));
}

// The article for each answer in the quizzes that keep a list of them (quizzes/<id>/wiki.js)
const ROOT = fileURLToPath(new URL('../quizzes/', import.meta.url));
for (const quiz of readdirSync(ROOT)) {
  if (existsSync(`${ROOT}${quiz}/wiki.js`)) for (const t of Object.values((await import(`${ROOT}${quiz}/wiki.js`)).WIKI)) titles.add(t);
}
for (const a of [...ARTWORKS, ...BIRDS, ...FISH, ...PLANTS, ...QUESTIONS, ...DISCOVERIES, ...[...BATTLES, ...BONES].flatMap(g => g.items)]) titles.add(a.wiki);

const all = [...titles];
const problems = [];
for (let i = 0; i < all.length; i += 50) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.search = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', redirects: '1',
    prop: 'pageprops|description', ppprop: 'disambiguation', titles: all.slice(i, i + 50).join('|'),
  });
  let res;
  // Wikipedia limits how fast it can be asked: wait and try again when it says so
  for (let tries = 0; tries < 6; tries++) {
    res = await fetch(url, { headers: { 'User-Agent': 'quiz-title-check/1.0' } });
    if (res.status !== 429) break;
    await new Promise(done => setTimeout(done, (Number(res.headers.get('Retry-After')) || 10) * 1000));
  }
  if (!res.ok) throw new Error(`Wikipedia answered ${res.status}`);
  const { query } = await res.json();
  for (const r of query.redirects || []) problems.push(`redirect: ${r.from} → ${r.to}`);
  for (const p of query.pages) {
    if (p.missing) problems.push(`missing: ${p.title}`);
    else if (p.pageprops && 'disambiguation' in p.pageprops) problems.push(`disambiguation: ${p.title}`);
    if (process.argv.includes('--list')) console.log(`${p.title}: ${p.description || ''}`);
  }
}

console.log(`${all.length} titles.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
