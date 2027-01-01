// Everything about the pages that search engines and slow connections need, worked out from the site itself:
//   - sitemap.xml: every page worth finding, and the lists, game pages and learning pages that share one address (?c=, ?s=, ?g=, ?of=)
//   - the scripts each page needs, listed in its <head> (rel="modulepreload"). There's no bundler, so without the list
//     a browser finds them one step at a time: app.js, then what that imports, then what those import. They're low
//     priority so that the page's own text and styles still come first
//   - blocking="render" on the page's script: the screen before stays up until the script has built this page, instead of
//     the bare page showing for a moment and then jumping as the top bar, colours and lists go in
//   - for search engines that don't run scripts, a heading, a description and links inside <noscript>
//     on the pages whose content is built by a script
//   - on the learning pages, also the name and summary of every entry, from the page's data.js, so that readers that
//     don't run scripts (search engines, Google's advert reviewers) see the page's writing, not only a heading
// Run it after adding a page, or adding or removing an import: npm run build-pages
// npm run check-pages checks all that, and that each page has one title, one description and one h1 of its own.

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_QUIZZES, QUIZZES } from '../js/registry.js';
import { GAMES, SECTIONS } from '../quizzes/map/games.js';
import { REGIONS } from '../quizzes/map/data.js';
import { CATEGORIES as FLAG_SETS } from '../quizzes/flags/data.js';
import { GAMES as BONES } from '../quizzes/bones/games.js';
import { DESCRIPTIONS } from './descriptions.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://triv-ia.app/';
// Pages about the player's own scores and settings: nothing in them for a search engine
const OWN = ['move-scores.html', 'your-scores.html', 'settings.html', 'achievements.html'];
// These load more once they've started (a flag set, a map), so holding them would only show an empty page first
const NOT_HELD = ['countries', 'flags', 'places', 'bones'].map(id => `learn/${id}/index.html`);

const read = file => readFileSync(join(ROOT, file), 'utf8');
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pages = readdirSync(ROOT, { recursive: true }).map(f => f.replaceAll('\\', '/'))
  .filter(f => f.endsWith('.html') && !/^(\.|telemetry\/|node_modules\/)/.test(f)).sort();

/* ---------- The scripts a page needs ---------- */

const imports = new Map();
function importsOf(file) {
  if (!imports.has(file)) {
    const code = read(file);
    const found = [...code.matchAll(/^(?:import|export)\s(?:[^'";]*?\sfrom\s*)?['"](\.[^'"]+)['"]/gm)].map(m => join(dirname(file), m[1]));
    imports.set(file, found);
  }
  return imports.get(file);
}

function scriptsFor(entry) {
  const all = new Set([entry]);
  for (const file of all) for (const next of importsOf(file)) all.add(next);
  all.delete(entry); // it's already in the page
  return [...all];
}

function withScripts(html, page) {
  const bare = html.replace(/<link rel="modulepreload"[^>]*>\n/g, '');
  return bare.replace(/<script type="module"(?: blocking="render")? src="([^"]+)"><\/script>\n/, (_, src) => {
    const here = dirname(page);
    const hold = NOT_HELD.includes(page) ? '' : ' blocking="render"';
    return `<script type="module"${hold} src="${src}"></script>\n` + scriptsFor(join(here, src)).map(f => `<link rel="modulepreload" fetchpriority="low" href="${relative(here, f)}">\n`).join('');
  });
}

/* ---------- The page's main address ---------- */

// <link rel="canonical">: tells search engines which address is the page itself, so that /quizzes/flags/index.html,
// /quizzes/flags/?ref=x and so on count as the same page. Pages that show different things at different addresses
// (?c=, ?s=, ?g=, ?of=) change it to their own as they open (js/shared/describe.js).
const addressOf = page => SITE + page.replace(/(^|\/)index\.html$/, '$1');
function withCanonical(html, page) {
  const bare = html.replace(/<link rel="canonical"[^>]*>\n/g, '');
  return bare.replace(/(<meta name="description"[^>]*>\n)/, `$1<link rel="canonical" href="${addressOf(page)}">\n`);
}

/* ---------- Pages without scripts ---------- */

// A learning page's entries: its data.js has one object of entries by id, each with a `text` summary. Their names come
// from the quiz data that the page's app.js imports (anything with an id or code and a name, title or answer).
function namesIn(value, names, depth = 0) {
  if (!value || typeof value !== 'object' || depth > 6) return;
  if (Array.isArray(value)) { for (const v of value) namesIn(v, names, depth + 1); return; }
  const id = value.id ?? value.code, name = value.name ?? value.title ?? value.answer;
  if (id != null && typeof name === 'string' && !names.has(String(id))) names.set(String(id), name);
  for (const v of Object.values(value)) namesIn(v, names, depth + 1);
}
const learnText = new Map();
for (const page of pages.filter(p => /^learn\/[^/]+\/index\.html$/.test(p))) {
  const dir = dirname(page);
  if (!existsSync(join(ROOT, dir, 'data.js'))) continue;
  const names = new Map();
  for (const file of importsOf(join(dir, 'app.js')).filter(f => f.startsWith('quizzes/'))) {
    namesIn(await import(new URL(file, `file://${ROOT}`).href), names);
  }
  const data = await import(new URL(join(dir, 'data.js'), `file://${ROOT}`).href);
  const entries = Object.values(data).filter(v => v && !Array.isArray(v) && typeof v === 'object')
    .flatMap(v => Object.entries(v)).filter(([id, e]) => typeof e?.text === 'string' && names.has(id));
  if (entries.length) learnText.set(page, entries.map(([id, e]) => `<h2>${escape(names.get(id))}</h2>\n<p>${escape(e.text)}</p>`).join('\n'));
}

const NOSCRIPT = /<noscript>[\s\S]*?<\/noscript>/;
const titleOf = html => html.match(/<title>(.*?)<\/title>/)[1].replace(/ – Triv-ia$/, '');

function withoutScripts(html, page) {
  if (page === 'index.html') {
    const links = ALL_QUIZZES.map(q => `<li><a href="${q.href}">${escape(q.title)}</a></li>`).join('\n    ');
    return html.replace(NOSCRIPT, `<noscript>\n  <ul>\n    ${links}\n  </ul>\n  </noscript>`);
  }
  const bare = html.replace(/<noscript>[\s\S]*?<\/noscript>\n/, '');
  // Learning pages written by hand (monarchs, rivers) have their heading already: only the entries go in
  if (/<h1/.test(bare)) return learnText.has(page) ? bare.replace(/<body[^>]*>\n/, tag => `${tag}<noscript>\n${learnText.get(page)}\n</noscript>\n`) : bare;
  const up = '../'.repeat(page.split('/').length - 1);
  return bare.replace(/<body[^>]*>\n/, tag => `${tag}<noscript>
<h1>${titleOf(html)}</h1>
<p>${escape(DESCRIPTIONS[page])}</p>
${learnText.has(page) ? `${learnText.get(page)}\n` : ''}<p><a href="${up}">All quizzes</a></p>
</noscript>\n`);
}

/* ---------- The sitemap ---------- */

function sitemap() {
  const learnPlaces = new Set(GAMES.map(g => g.learn?.match(/learn\/places\/\?of=(.+)/)?.[1]).filter(Boolean));
  const addresses = [
    ...pages.filter(p => !OWN.includes(p)).map(p => p.replace(/index\.html$/, '')),
    ...QUIZZES.filter(q => q.quizzes).map(q => `?c=${q.id}`),
    ...SECTIONS.map(s => `quizzes/map/?s=${s.id}`),
    // Each game's own page, in Flags and World Geography
    ...FLAG_SETS.map(s => `quizzes/flags/?g=${s.id}`),
    ...GAMES.map(g => `quizzes/map/?g=${g.id}`),
    // Each learning page shows one of these when its address doesn't say which, so that one is left out
    ...['world', ...REGIONS.map(r => r.id)].filter(id => id !== 'europe').map(id => `learn/countries/?of=${id}`),
    ...FLAG_SETS.map(s => s.id).filter(id => id !== 'sov').map(id => `learn/flags/?of=${id}`),
    ...BONES.slice(1).map(g => `learn/bones/?of=${g.id}`),
    ...[...learnPlaces].filter(id => id !== 'world-every-rivers').map(id => `learn/places/?of=${id}`),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map(a => `  <url><loc>${SITE}${escape(a)}</loc></url>`).join('\n')}
</urlset>\n`;
}

/* ---------- */

const built = page => withCanonical(withoutScripts(withScripts(read(page), page), page), page);

if (process.argv.includes('--check')) {
  const problems = [];
  const titles = new Map(), descriptions = new Map();
  const once = (map, value, page, what) => {
    if (map.has(value)) problems.push(`${page}: the same ${what} as ${map.get(value)}`);
    map.set(value, page);
  };
  for (const page of pages) {
    const html = read(page);
    const [title, ...others] = [...html.matchAll(/<title>(.*?)<\/title>/g)].map(m => m[1]);
    if (!title || others.length) problems.push(`${page}: needs one title`);
    once(titles, title, page, 'title');
    const description = DESCRIPTIONS[page];
    if (!description) problems.push(`${page}: no description in tools/descriptions.mjs`);
    else {
      if (description.length < 70 || description.length > 160) problems.push(`${page}: its description is ${description.length} characters, not 70 to 160`);
      if (!html.includes(`<meta name="description" content="${description}">`)) problems.push(`${page}: description out of date (npm run build-cards)`);
      once(descriptions, description, page, 'description');
    }
    const h1s = html.match(/<h1[\s>]/g)?.length || 0;
    if (h1s !== 1) problems.push(`${page}: ${h1s} h1 headings, not one`);
    for (const img of html.match(/<img[^>]*>/g) || []) if (!/\salt="/.test(img)) problems.push(`${page}: a picture without alt text`);
    if (html.includes('entry-bar') && !html.includes('css/rounds.css')) problems.push(`${page}: has the answer bar but not its styles (css/rounds.css)`);
    if (/<meta name="robots"[^>]*noindex/.test(html)) problems.push(`${page}: hidden from search engines (noindex)`);
    if (built(page) !== html) problems.push(`${page}: script list, <noscript> or canonical address out of date (npm run build-pages)`);
  }
  if (!existsSync(join(ROOT, 'sitemap.xml')) || read('sitemap.xml') !== sitemap()) problems.push('sitemap.xml is out of date (npm run build-pages)');
  if (!existsSync(join(ROOT, 'robots.txt')) || /^Disallow: \/\s*$/m.test(read('robots.txt'))) problems.push('robots.txt is missing, or shuts search engines out');
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`Pages: ${pages.length} OK, ${sitemap().match(/<url>/g).length} addresses in the sitemap`);
} else {
  for (const page of pages) writeFileSync(join(ROOT, page), built(page));
  writeFileSync(join(ROOT, 'sitemap.xml'), sitemap());
  console.log(`Pages: ${pages.length} written`);
}
