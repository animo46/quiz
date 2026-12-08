// Builds the Wiki Guesser data from Wikipedia's Vital Articles (Level 4): about 10,000 of the most important
// articles, chosen by Wikipedia's editors. For each article it keeps:
//   - every category shown on the page (hidden maintenance ones aren't shown, so aren't kept), except one
//     that names the page or one of its answers and so gives it away ("History of Antioch" on Antioch,
//     "Right to privacy" on Privacy), with very similar categories grouped together ("German physicists",
//     "Swiss physicists")
//   - the answers it accepts: the title, its redirects (other names Wikipedia sends to the page), its
//     English label and aliases on Wikidata, and short forms people use ("Relativity", "Dreyfus"; answers.js)
//   - the opening sentences of the article, shown after each guess with a link to the page
// Articles with too few categories to be guessable are left out (isGuessable in categories.js).
//
// Writes quizzes/wiki-guesser/data/index.js (every title, for checking near misses) and quizzes/wiki-guesser/data/<n>.js,
// ten articles each, so a round only downloads the ten it needs.
//
// Needs internet access to Wikipedia. Runs in GitHub Actions (.github/workflows/build-wiki.yml); locally:
//   node tools/build-wiki.mjs            (add --limit 300 for a quick trial on the first 300 articles)

import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { giveawayNames, groupCategories, isGuessable, isMaintenance, keyOf, namesPage } from '../quizzes/wiki-guesser/categories.js';
import { shortForms } from '../quizzes/wiki-guesser/answers.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = `${ROOT}quizzes/wiki-guesser/data/`;
const API = 'https://en.wikipedia.org/w/api.php';
const WIKIDATA = 'https://www.wikidata.org/w/api.php';
const USER_AGENT = 'KnowledgeGen-quiz-builder/1.0 (https://github.com/animo46/quiz)';

export const PER_FILE = 10;
const MAX_FORMS = 120;       // accepted answers kept per page (big pages have hundreds of redirects)
const SNIPPET_SENTENCES = 2;
const CONCURRENCY = 3;

const args = process.argv.slice(2);
const LIMIT = args.includes('--limit') ? Number(args[args.indexOf('--limit') + 1]) : Infinity;

const log = (...parts) => console.log(new Date().toISOString().slice(11, 19), ...parts);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const chunk = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n));

/* ---------- Polite API access: a user agent, maxlag, retries with backoff ---------- */

let requests = 0;
async function call(base, params) {
  const url = new URL(base);
  // maxlag asks to back off when the servers are busy; Wikidata is often lagged, and these are only reads
  const lag = base === WIKIDATA ? {} : { maxlag: '5' };
  for (const [k, v] of Object.entries({ format: 'json', formatversion: '2', ...lag, ...params })) url.searchParams.set(k, v);
  for (let attempt = 1; ; attempt++) {
    requests++;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, 'Api-User-Agent': USER_AGENT } });
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.error?.code === 'maxlag') throw new Error('maxlag');
      if (data.error) throw new Error(`${data.error.code}: ${data.error.info}`);
      return data;
    } catch (err) {
      if (attempt >= 8) throw new Error(`${err.message} for ${url}`);
      await sleep(Math.min(60000, 1000 * 2 ** attempt));
    }
  }
}

/** Runs `fn` over `items` with a few requests in flight at once. */
async function pool(items, fn, label) {
  let next = 0;
  let done = 0;
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (next < items.length) {
      const item = items[next++];
      await fn(item);
      if (++done % 50 === 0 || done === items.length) log(`${label}: ${done}/${items.length}`);
    }
  });
  await Promise.all(workers);
}

/** A query over some titles, following `continue` until every page's results are in. */
async function queryAll(params, onPage) {
  let cont = {};
  for (;;) {
    const data = await call(API, { action: 'query', ...params, ...cont });
    for (const page of data.query?.pages || []) onPage(page);
    if (!data.continue) return data;
    cont = data.continue;
  }
}

/**
 * The opening sentences without the clutter in brackets: pronunciations, other scripts and lists of
 * spellings ("Huineng (traditional Chinese: 惠能; pinyin: Huìnéng) was…" → "Huineng was…").
 * Brackets with plain dates or a short note ("(1879–1955)") stay.
 */
export function tidy(text) {
  let out = '';
  let depth = 0;
  let group = '';
  for (const ch of text.replace(/\s+/g, ' ')) {
    if (ch === '(') { if (depth++ === 0) { group = ''; continue; } }
    if (ch === ')' && depth > 0) {
      if (--depth === 0) {
        const clutter = /[;:\/]|ⓘ|listen|pronounced|\bIPA\b|[^\u0000-\u024f\u1e00-\u1eff\u2000-\u206f]/i.test(group);
        if (!clutter) out += `(${group})`;
        continue;
      }
    }
    if (depth > 0) group += ch; else out += ch;
  }
  // A bracket left open where the extract was cut ("… king (r.") is dropped, and the cut marked
  if (depth > 0) out = `${out.trimEnd().replace(/[,;:]$/, '')}…`;
  return out.replace(/\s+([,.;:])/g, '$1').replace(/\s{2,}/g, ' ').replace(/\(\s*\)/g, '').trim();
}

/* ---------- 1. The Vital Articles (Level 4) list ---------- */

const NAMESPACES = /^(file|image|category|wikipedia|wp|template|help|portal|special|talk|user|draft|mos|module|w|wikt|d|s|commons|meta|m|q|n|b|v|voy|species|wikisource|wiktionary|wikiquote|wikibooks|wikivoyage|wikinews|en|simple|media):/i;

async function vitalTitles() {
  const pages = [];
  let cont = {};
  for (;;) {
    const data = await call(API, { action: 'query', list: 'allpages', apnamespace: '4', apprefix: 'Vital articles/Level/4/', aplimit: 'max', ...cont });
    pages.push(...data.query.allpages.map(p => p.title));
    if (!data.continue) break;
    cont = data.continue;
  }
  // Some list pages have moved and left redirects: follow them to where the lists are now
  const targets = new Set();
  for (const group of chunk(pages, 50)) {
    const data = await call(API, { action: 'query', titles: group.join('|'), redirects: '1' });
    for (const p of data.query.pages || []) if (!p.missing) targets.add(p.title);
  }
  // ...and pick up every list page at the new address too
  for (const prefix of new Set([...targets].map(t => t.match(/^Wikipedia:(Vital articles\/(?:Level\/4|Level 4)\/)/)?.[1]).filter(Boolean))) {
    let more = {};
    for (;;) {
      const data = await call(API, { action: 'query', list: 'allpages', apnamespace: '4', apprefix: prefix, apfilterredir: 'nonredirects', aplimit: 'max', ...more });
      for (const p of data.query.allpages) targets.add(p.title);
      if (!data.continue) break;
      more = data.continue;
    }
  }
  log(`List pages after following redirects: ${[...targets].join(' | ')}`);
  const name = t => t.replace(/^Wikipedia:Vital articles\/(Level\/4|Level 4)\/?/, '');
  const lists = [...targets].filter(t => /Vital articles\/(Level\/4|Level 4)\/./.test(t) && !/candidates|alerts|sandbox|archive|removed|draft|statistic|header|footer|nav|template|test|old|proposal|backlog/i.test(name(t)));
  log(`${lists.length} list pages: ${lists.map(name).join(', ')}`);

  const titles = new Map(); // title -> section (People, History...)
  for (const group of chunk(lists, 20)) {
    await queryAll({ prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: group.join('|') }, page => {
      const text = page.revisions?.[0]?.slots?.main?.content || '';
      const section = name(page.title).split('/')[0];
      let n = 0;
      for (const line of text.split('\n')) {
        // "# {{Icon|FA}} [[Albert Einstein]]": a list line's first link is the article
        const m = line.match(/^[#*:]+\s*(?:\{\{[^{}]*\}\}\s*)*(?:'{2,3})?\[\[([^\]|#]+)/);
        if (!m) continue;
        const title = m[1].trim().replace(/_/g, ' ');
        if (!title || NAMESPACES.test(title)) continue;
        const proper = title[0].toUpperCase() + title.slice(1);
        if (!titles.has(proper)) { titles.set(proper, section); n++; }
      }
      log(`  ${name(page.title)}: ${n}`);
      if (!n) log(`    (nothing found; it starts: ${JSON.stringify(text.slice(0, 300))} … lines like: ${JSON.stringify(text.split('\n').filter(l => l.includes('[[')).slice(5, 9))})`);
    });
  }
  return titles;
}

/* ---------- 2. Each article: canonical title, Wikidata item, categories, redirects, snippet ---------- */

async function build() {
  const vital = await vitalTitles();
  log(`${vital.size} articles listed`);
  if (vital.size < 8000 || vital.size > 13000) throw new Error(`Expected about 10,000 vital articles, found ${vital.size}`);

  const listed = [...vital.keys()].slice(0, LIMIT);
  const pages = new Map(); // canonical title -> { title, section, item, cats, redirects, aliases, snippet }

  // Canonical titles (following redirects) and Wikidata ids
  await pool(chunk(listed, 50), async group => {
    const data = await call(API, { action: 'query', titles: group.join('|'), redirects: '1', prop: 'pageprops', ppprop: 'wikibase_item|disambiguation' });
    const to = new Map();
    for (const n of data.query.normalized || []) to.set(n.from, n.to);
    for (const r of data.query.redirects || []) to.set(r.from, r.to);
    const resolve = t => { let x = t; for (let i = 0; i < 4 && to.has(x); i++) x = to.get(x); return x; };
    const byTitle = new Map((data.query.pages || []).map(p => [p.title, p]));
    for (const t of group) {
      const p = byTitle.get(resolve(t));
      if (!p || p.missing || p.invalid || p.ns !== 0 || p.pageprops?.disambiguation !== undefined) continue;
      if (!pages.has(p.title)) pages.set(p.title, { title: p.title, section: vital.get(t), item: p.pageprops?.wikibase_item || null, cats: [], redirects: [], aliases: [], snippet: '' });
    }
  }, 'titles');
  log(`${pages.size} articles found`);
  const titles = [...pages.keys()];

  // Categories (hidden ones left out by the API)
  await pool(chunk(titles, 50), group => queryAll({ titles: group.join('|'), prop: 'categories', clshow: '!hidden', cllimit: 'max' }, p => {
    const page = pages.get(p.title);
    if (page) for (const c of p.categories || []) page.cats.push(c.title.replace(/^Category:/, ''));
  }), 'categories');

  // Redirects to the whole page (not to one of its sections)
  await pool(chunk(titles, 50), group => queryAll({ titles: group.join('|'), prop: 'redirects', rdprop: 'title|fragment', rdnamespace: '0', rdlimit: 'max' }, p => {
    const page = pages.get(p.title);
    if (page) for (const r of p.redirects || []) if (!r.fragment) page.redirects.push(r.title);
  }), 'redirects');

  // Opening sentences (the extracts API returns at most 20 intros per request)
  await pool(chunk(titles, 20), group => queryAll({ titles: group.join('|'), prop: 'extracts', exintro: '1', explaintext: '1', exsentences: String(SNIPPET_SENTENCES), exlimit: '20' }, p => {
    const page = pages.get(p.title);
    if (page && p.extract) page.snippet = tidy(p.extract);
  }), 'snippets');

  // English label and aliases from Wikidata
  const byItem = new Map([...pages.values()].filter(p => p.item).map(p => [p.item, p]));
  await pool(chunk([...byItem.keys()], 50), async group => {
    const data = await call(WIKIDATA, { action: 'wbgetentities', ids: group.join('|'), props: 'labels|aliases', languages: 'en' });
    for (const [id, entity] of Object.entries(data.entities || {})) {
      const page = byItem.get(id);
      if (!page) continue;
      if (entity.labels?.en) { page.label = entity.labels.en.value; page.aliases.push(page.label); }
      for (const a of entity.aliases?.en || []) page.aliases.push(a.value);
    }
  }, 'wikidata');

  /* ---------- 3. Accepted answers, categories, and what's left out ---------- */

  // A page mustn't accept another page's name: Wikidata gives Ancient Rome the alias "Rome", which is its own page.
  const stripped = t => keyOf(t.replace(/\s*\([^)]*\)\s*$/, ''));
  const titleKeys = new Map();
  for (const t of titles) titleKeys.set(stripped(t), (titleKeys.get(stripped(t)) || 0) + 1);

  // Who already accepts what, so a short form is only added where it's no other page's answer
  // A page's own answers: its redirects and Wikidata names, less any that are another page's title
  const baseForms = page => {
    const seen = new Set([stripped(page.title), keyOf(page.title)]);
    const forms = [];
    for (const f of [...page.aliases, ...page.redirects]) {
      const key = stripped(f);
      if (!key || seen.has(key) || titleKeys.has(key) || key.length < 2 || f.includes(':')) continue;
      seen.add(key);
      forms.push(f);
    }
    forms.length = Math.min(forms.length, MAX_FORMS);
    return forms;
  };
  const playable = (page, forms) => {
    const names = giveawayNames(page.title, forms);
    return Boolean(page.snippet) && isGuessable(groupCategories(page.cats.filter(c => !isMaintenance(c) && !namesPage(c, names))));
  };

  // Who accepts what among the pages that will be in the game, so a short form is only added where it's no
  // other page's answer. Pages left out don't count: "Relativity" goes to General relativity because
  // Theory of relativity has too few categories to play.
  const formsOf = new Map();
  const answerOwners = new Map();
  for (const page of pages.values()) {
    const forms = baseForms(page);
    formsOf.set(page.title, forms);
    if (!playable(page, forms)) continue;
    for (const f of [page.title, ...forms]) {
      const key = stripped(f);
      if (!answerOwners.has(key)) answerOwners.set(key, new Set());
      answerOwners.get(key).add(page.title);
    }
  }

  const skipped = { fewCategories: [], noSnippet: [] };
  const fewByCount = new Map(); // groups -> [examples]
  const entries = [];
  let dropped = 0;
  let shortAdded = 0;
  for (const page of pages.values()) {
    const forms = formsOf.get(page.title);
    const seen = new Set([stripped(page.title), keyOf(page.title), ...forms.map(stripped)]);
    for (const f of shortForms(page.title, page.snippet)) {
      const key = stripped(f);
      if (seen.has(key) || titleKeys.has(key) || [...(answerOwners.get(key) || [])].some(t => t !== page.title)) continue;
      seen.add(key);
      forms.unshift(f);
      shortAdded++;
    }

    const shown = page.cats.filter(c => !isMaintenance(c));
    const names = giveawayNames(page.title, forms);
    const kept = shown.filter(c => !namesPage(c, names));
    dropped += shown.length - kept.length;
    const groups = groupCategories(kept);
    if (!isGuessable(groups)) {
      skipped.fewCategories.push(page.title);
      if (!fewByCount.has(groups.length)) fewByCount.set(groups.length, []);
      fewByCount.get(groups.length).push(`${page.title} [${kept.join(' · ')}]`);
      continue;
    }
    if (!page.snippet) { skipped.noSnippet.push(page.title); continue; }
    entries.push({ t: page.title, a: forms, c: groups, s: page.snippet });
  }
  log(`${entries.length} pages kept; ${dropped} categories naming the page dropped; ${shortAdded} short forms added; skipped ${skipped.fewCategories.length} with too few categories and ${skipped.noSnippet.length} without an intro`);
  for (const [n, list] of [...fewByCount].sort((a, b) => b[0] - a[0])) {
    log(`Skipped with ${n} groups: ${list.length}. For example: ${list.filter((_, i) => i % Math.max(1, Math.floor(list.length / 25)) === 0).slice(0, 25).join(' | ')}`);
  }

  /* ---------- 4. Write: shuffled (the same order every build), ten pages a file ---------- */

  const hash = s => { let h = 2166136261; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  entries.sort((a, b) => hash(a.t) - hash(b.t) || a.t.localeCompare(b.t));

  await mkdir(OUT, { recursive: true });
  for (const f of await readdir(OUT)) if (/^\d+\.js$|^index\.js$/.test(f)) await rm(OUT + f);
  const header = '// Generated by tools/build-wiki.mjs from Wikipedia (CC BY-SA 4.0) and Wikidata (CC0). Don\'t edit by hand.\n';
  const files = chunk(entries, PER_FILE);
  for (const [i, group] of files.entries()) {
    await writeFile(`${OUT}${i}.js`, `${header}export default ${JSON.stringify(group)};\n`);
  }
  await writeFile(`${OUT}index.js`, `${header}// Every title in order: entry i is in ${PER_FILE === 10 ? 'file Math.floor(i / 10)' : 'its file'}.\nexport const PER_FILE = ${PER_FILE};\nexport const BUILT = ${JSON.stringify(new Date().toISOString().slice(0, 10))};\nexport const TITLES = ${JSON.stringify(entries.map(e => e.t))};\n`);

  const sizes = entries.map(e => e.c.length).sort((a, b) => a - b);
  log(`Groups per page: median ${sizes[sizes.length >> 1]}, max ${sizes[sizes.length - 1]}`);
  log(`Wrote ${files.length} files; ${requests} requests`);
  log('Samples:');
  for (const e of entries.slice(0, 8)) {
    log(`  ${e.t} | ${e.c.map(g => (g.length > 1 ? `${g[0]} (+${g.length - 1}: ${g.slice(1).join(' / ')})` : g[0])).join(' · ')} | answers: ${e.a.slice(0, 12).join(', ')}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) build().catch(err => { console.error(err); process.exit(1); });
