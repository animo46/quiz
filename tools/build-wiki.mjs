// Builds the Wiki Guesser data from Wikipedia, one folder per list:
//   - hard: the Vital Articles (Level 4), about 10,000 of the most important articles, chosen by Wikipedia's editors
//   - science and sport: the better-known vital articles (Level 4, and Level 5 for sport) in those sections,
//     ranked by page views over the last 12 months, with a cap on any one heading (see topicTitles)
//   - news: distinct topics in the news over the last 12 months, from two sources:
//       1. the articles bolded in the Main Page's "In the news" box, less people and dated events (elections,
//          disasters, attacks, ceremonies...), each kept with its headline from the box
//       2. trending topics: vital articles (Level 4, not people or countries) whose monthly page views jumped
//          well above their usual level, kept with the month they peaked
//     News-box topics are all kept; trending topics fill the rest, up to TREND_MAX.
// For each article it keeps:
//   - every category shown on the page (hidden maintenance ones aren't shown, so aren't kept), except one
//     that names the page or one of its answers and so gives it away ("History of Antioch" on Antioch,
//     "Right to privacy" on Privacy), with very similar categories grouped together ("German physicists",
//     "Swiss physicists")
//   - the answers it accepts: the title, its redirects (other names Wikipedia sends to the page), its
//     English label and aliases on Wikidata, and short forms people use ("Relativity", "Dreyfus"; answers.js)
//   - the opening sentences of the article, shown after each guess with a link to the page
// Articles with too few categories to be guessable are left out (isGuessable in categories.js).
//
// Writes quizzes/wiki-guesser/data/<list>/index.js (every title, for checking near misses) and
// data/<list>/<n>.js, ten articles each, so a round only downloads the ten it needs.
//
// Needs internet access to Wikipedia. Runs in GitHub Actions (.github/workflows/build-wiki.yml); locally:
//   node tools/build-wiki.mjs            every list (add --limit 300 for a quick trial on 300 articles each)
//   node tools/build-wiki.mjs --list news   one list, or several separated by commas

import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { giveawayNames, groupCategories, isGuessable, isMaintenance, keyOf, namesPage } from '../quizzes/wiki-guesser/categories.js';
import { shortForms } from '../quizzes/wiki-guesser/answers.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DATA = `${ROOT}quizzes/wiki-guesser/data/`;
const API = 'https://en.wikipedia.org/w/api.php';
const WIKIDATA = 'https://www.wikidata.org/w/api.php';
const USER_AGENT = 'KnowledgeGen-quiz-builder/1.0 (https://github.com/animo46/quiz)';

export const PER_FILE = 10;
const MAX_FORMS = 120;       // accepted answers kept per page (big pages have hundreds of redirects)
const SNIPPET_SENTENCES = 2;
const CONCURRENCY = 3;

const args = process.argv.slice(2);
const LIMIT = args.includes('--limit') ? Number(args[args.indexOf('--limit') + 1]) : Infinity;
const NEWS_DAYS = 365;
// Trending: a month in the last 12 must have at least TREND_RATIO times the usual views (the median month of
// the 12 before, or the same month a year earlier if higher, so Christmas doesn't trend every December) and
// TREND_EXTRA more views than usual. The strongest TREND_MAX are kept.
const PAGEVIEWS = 'https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/';
const TREND_RATIO = 2.5;
const TREND_EXTRA = 40000;
const TREND_MAX = 200;
// true: a trending page is only kept when a reason is found for it. false keeps it, with just the month.
const TREND_NEEDS_REASON = false;

/** Each list: where its titles come from, and how many to expect (a build far outside that has gone wrong). */
const LISTS = {
  hard: { titles: () => vitalTitles(4), min: 8000, max: 13000 },
  // Science and Sport: the better-known vital articles on the topic (see topicTitles), people included
  science: {
    titles: () => topicTitles({
      levels: [4],
      match: /^(Biology and health sciences|Physical sciences|Mathematics)\b|^People\b.*\b(scien|mathemat|physic|chemist|biolog|astronom|invent|naturalist|medic)/i,
      skip: /Philosophers, historians/i,
      // Pages Andrew asked to leave out (Suicide, Vagina), and others like them
      leaveOut: ['Suicide', 'Vagina', 'Clitoris', 'Penis', 'Testicle', 'Semen', 'Sperm'],
      keep: 700,
      cap: 120,
    }),
    min: 400, max: 800,
  },
  sport: {
    titles: () => topicTitles({
      levels: [4, 5],
      // A heading with the word sport ("Sports figures", not "Transport"), less games, toys and pastimes
      match: /\bsports?\b|athlet|olympi/i,
      skip: /e-?sports?|video game| > (Entertainment|Games|Toys|Recreation|Tabletop)\b/i,
      keep: 700,
      // At most 50 from any one sport ("People/Sports figures > Team sports > Baseball"), so the American ones
      // don't crowd out the rest
      cap: 50,
      capDepth: 3,
    }),
    min: 300, max: 800,
  },
  news: { titles: () => newsAndTrending(), min: 150, max: 1500 },
};
const chosen = args.includes('--list') ? args[args.indexOf('--list') + 1].split(',') : Object.keys(LISTS);
for (const name of chosen) if (!LISTS[name]) throw new Error(`Unknown list "${name}": use ${Object.keys(LISTS).join(', ')}`);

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
async function pool(items, fn, label, workers_ = CONCURRENCY, every = 50) {
  let next = 0;
  let done = 0;
  const workers = Array.from({ length: workers_ }, async () => {
    while (next < items.length) {
      const item = items[next++];
      await fn(item);
      if (++done % every === 0 || done === items.length) log(`${label}: ${done}/${items.length}`);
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

/* ---------- 1. The lists ---------- */

const NAMESPACES = /^(file|image|category|wikipedia|wp|template|help|portal|special|talk|user|draft|mos|module|w|wikt|d|s|commons|meta|m|q|n|b|v|voy|species|wikisource|wiktionary|wikiquote|wikibooks|wikivoyage|wikinews|en|simple|media):/i;

/** Every page in namespace 4 (Wikipedia:) whose name starts with `prefix`. */
async function allPages(prefix, extra = {}) {
  const pages = [];
  let cont = {};
  for (;;) {
    const data = await call(API, { action: 'query', list: 'allpages', apnamespace: '4', apprefix: prefix, aplimit: 'max', ...extra, ...cont });
    pages.push(...data.query.allpages.map(p => p.title));
    if (!data.continue) return pages;
    cont = data.continue;
  }
}

/** The Vital Articles at a level (3 or 4): title -> section (People, History...). */
async function vitalTitles(level) {
  // The lists have lived at "Level/4/People" and "Level 4/People", and Level 3 on one page or several:
  // gather every page at either address, then follow redirects to where the lists are now
  const pages = [...await allPages(`Vital articles/Level/${level}`), ...await allPages(`Vital articles/Level ${level}`)];
  const targets = new Set();
  for (const group of chunk(pages, 50)) {
    const data = await call(API, { action: 'query', titles: group.join('|'), redirects: '1' });
    for (const p of data.query.pages || []) if (!p.missing) targets.add(p.title);
  }
  // ...and pick up every list page at the new address too
  const at = new RegExp(`^Wikipedia:(Vital articles/(?:Level/${level}|Level ${level}))(?:/|$)`);
  for (const prefix of new Set([...targets].map(t => t.match(at)?.[1]).filter(Boolean))) {
    for (const t of await allPages(prefix, { apfilterredir: 'nonredirects' })) targets.add(t);
  }
  log(`List pages after following redirects: ${[...targets].join(' | ')}`);
  const strip = new RegExp(`^Wikipedia:Vital articles/(Level/${level}|Level ${level})/?`);
  const name = t => t.replace(strip, '');
  let lists = [...targets].filter(t => strip.test(t) && !/candidates|alerts|sandbox|archive|removed|draft|statistic|header|footer|nav|template|test|old|proposal|backlog/i.test(name(t)));
  // Level 4 is split by section, so its front page only links to the lists; Level 3 may be one page
  const sections = lists.filter(t => name(t));
  if (sections.length) lists = sections;
  log(`${lists.length} list pages: ${lists.map(t => name(t) || '(front page)').join(', ')}`);

  const titles = new Map();
  const paths = new Map();
  for (const group of chunk(lists, 20)) {
    await queryAll({ prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: group.join('|') }, page => {
      const text = page.revisions?.[0]?.slots?.main?.content || '';
      const section = name(page.title).split('/')[0];
      let n = 0;
      let heading = '';
      // The headings above each line, for picking a topic (Science, Sport): "People > Sports figures > Cricket"
      const heads = [];
      for (const line of text.split('\n')) {
        const h = line.match(/^(==+)\s*([^=]+?)\s*==+/);
        if (h) {
          const label = h[2].replace(/\s*\(\d[\d,]*\s*articles?\)\s*$/i, '').replace(/\[\[[^\]|]*\|?([^\]]*)\]\]/g, '$1').replace(/\{\{[^{}]*\}\}/g, '').trim();
          heads.length = Math.max(0, h[1].length - 2);
          heads[h[1].length - 2] = label;
          if (h[1].length === 2) heading = label;
        }
        // "# {{Icon|FA}} [[Albert Einstein]]": a list line's first link is the article
        const m = line.match(/^[#*:]+\s*(?:\{\{[^{}]*\}\}\s*)*(?:'{2,3})?\[\[([^\]|#]+)/);
        if (!m) continue;
        const title = m[1].trim().replace(/_/g, ' ');
        if (!title || NAMESPACES.test(title)) continue;
        const proper = title[0].toUpperCase() + title.slice(1);
        if (!titles.has(proper)) { titles.set(proper, section || heading); paths.set(proper, [name(page.title), ...heads].filter(Boolean).join(' > ')); n++; }
      }
      log(`  ${name(page.title) || '(front page)'}: ${n}`);
      if (!n) log(`    (nothing found; it starts: ${JSON.stringify(text.slice(0, 300))} … lines like: ${JSON.stringify(text.split('\n').filter(l => l.includes('[[')).slice(5, 9))})`);
    });
  }
  vitalPaths.set(level, paths);
  return titles;
}
const vitalPaths = new Map(); // level -> title -> "Section > heading > subheading", filled by vitalTitles

/**
 * A topic list (Science, Sport): the vital articles at `levels` whose section and headings match `match`, the
 * best known first (most page views over the last 12 months), less any titles in `leaveOut`, at most `cap` from any one heading (its
 * first `capDepth` levels) so no one sport or field takes over, `keep` in all. Leaving out the obscure ones keeps it fun rather than Hard.
 */
async function topicTitles({ levels, match, skip, leaveOut = [], keep, cap, capDepth = Infinity }) {
  const paths = new Map();
  for (const level of levels) {
    await vitalTitles(level);
    for (const [t, path] of vitalPaths.get(level)) if (!paths.has(t) && match.test(path) && !(skip && skip.test(path)) && !leaveOut.includes(t)) paths.set(t, path);
  }
  const count = new Map();
  for (const p of paths.values()) count.set(p, (count.get(p) || 0) + 1);
  log(`${paths.size} candidates under ${count.size} headings: ${[...count].sort((a, b) => b[1] - a[1]).map(([p, n]) => `${p}: ${n}`).join(' | ')}`);
  const now = new Date();
  const from = monthOf(now, 12);
  const scored = [];
  await pool([...paths.keys()].slice(0, LIMIT), async title => {
    const views = await monthlyViews(title, from, monthOf(now));
    scored.push({ title, views: [...views.values()].reduce((a, b) => a + b, 0) });
  }, 'page views', 8, 500);
  scored.sort((a, b) => b.views - a.views || a.title.localeCompare(b.title));
  const out = new Map();
  const used = new Map();
  const capped = [];
  for (const s of scored) {
    if (out.size >= keep) break;
    const path = paths.get(s.title).split(' > ').slice(0, capDepth).join(' > ');
    if ((used.get(path) || 0) >= cap) { capped.push(s.title); continue; }
    used.set(path, (used.get(path) || 0) + 1);
    out.set(s.title, path);
  }
  const fmt = s => `${s.title} (${Math.round(s.views / 1000)}k)`;
  const last = scored.findIndex(s => s.title === [...out.keys()].pop());
  log(`Kept the ${out.size} best known. Top: ${scored.slice(0, 30).map(fmt).join(' | ')}`);
  log(`Around the cut: ${scored.slice(Math.max(0, last - 15), last + 15).map(fmt).join(' | ')}`);
  const under = p => [...count].filter(([q]) => q === p || q.startsWith(`${p} > `)).reduce((a, [, n]) => a + n, 0);
  log(`Kept per heading: ${[...used].sort((a, b) => b[1] - a[1]).map(([p, n]) => `${p}: ${n}/${under(p)}`).join(' | ')}`);
  log(`Left out by the heading cap (${capped.length}): ${capped.slice(0, 40).join(' | ')}`);
  return out;
}

/**
 * A news-box line as plain text: "* In motorsport, [[Lando Norris]] ''(pictured)'' wins '''[[2025 F1|the
 * championship]]'''." -> "In motorsport, Lando Norris wins the championship."
 */
export function blurbText(line) {
  let t = line.replace(/<!--.*?-->/g, '').replace(/<ref[^>]*\/>|<ref[^>]*>.*?<\/ref>/g, '').replace(/^[*#:\s]+/, '');
  t = t.replace(/\s*''\s*\((?:[^()]|\([^()]*\))*\)\s*''/g, '');             // ''(pictured)'', ''(featured)''
  for (let i = 0; i < 3; i++) t = t.replace(/\{\{\s*(?:nowrap|nobr|no ?wrap|em|small|lang\|[^|}]*)\s*\|([^{}]*)\}\}/gi, '$1');
  t = t.replace(/\{\{[^{}]*\}\}/g, '');
  t = t.replace(/\[(?:https?:)?\/\/[^\]]*\]/g, '');                               // [https://… (Reuters)] sources
  t = t.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/'{2,}/g, '').replace(/<[^>]+>/g, '');
  return t.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/\s+([,.;:])/g, '$1').trim();
}

/**
 * The articles in bold in the Main Page's "In the news" box (Template:In the news) over the last NEWS_DAYS days:
 * title -> { d: the month it was first there ("2026-03"), h: its headline then }. The box is read as it stood twice a day, which catches
 * every story, as each stays for a few days. The ongoing and recent-deaths lines come from other templates,
 * so only the blurbs are counted.
 */
async function newsTitles() {
  const titles = new Map();
  const now = Date.now();
  const times = [];
  for (let h = NEWS_DAYS * 24; h >= 0; h -= 12) times.push(new Date(now - h * 3600e3).toISOString().slice(0, 19) + 'Z');
  const seen = new Map(); // revision id -> its bolded titles and their lines
  const found = new Map(); // time -> titles
  const sample = [];
  await pool(times, async time => {
    const data = await call(API, { action: 'query', prop: 'revisions', titles: 'Template:In the news', rvlimit: '1', rvdir: 'older', rvstart: time, rvprop: 'ids|content', rvslots: 'main' });
    const rev = data.query.pages?.[0]?.revisions?.[0];
    if (!rev) return;
    if (!seen.has(rev.revid)) {
      const text = rev.slots?.main?.content || '';
      const bold = [];
      for (const line of text.split('\n')) {
        if (!/^\*/.test(line)) continue;
        const clean = line.replace(/<!--.*?-->/g, '');
        // '''[[Article]]''', '''[[Article|text]]''' and [[Article|'''text''']]
        for (const m of clean.matchAll(/'''\s*\[\[([^\]|#]+)[^\]]*\]\]\s*'''|\[\[([^\]|#]+)\|\s*'''[^\]]*'''\s*\]\]/g)) bold.push({ t: (m[1] || m[2]).trim().replace(/_/g, ' '), h: blurbText(clean) });
        if (sample.length < 12 && bold.length) sample.push(clean.slice(0, 160));
      }
      seen.set(rev.revid, bold.filter(b => b.t && !NAMESPACES.test(b.t)).map(b => ({ t: b.t[0].toUpperCase() + b.t.slice(1), h: b.h })));
    }
    found.set(time, seen.get(rev.revid));
  }, 'news box');
  for (const time of times) for (const { t, h } of found.get(time) || []) if (!titles.has(t)) titles.set(t, { d: time.slice(0, 7), h, from: 'news' });
  log(`News box: ${seen.size} versions read, ${titles.size} stories. Lines like: ${sample.slice(0, 6).join(' | ')}`);
  return titles;
}

/** A month as "2026-03", `back` months before the month of `date`. */
const monthOf = (date, back = 0) => { const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - back, 1)); return d.toISOString().slice(0, 7); };

/** Monthly page views (people, not bots) of one article: "2026-03" -> views. Empty if it has none. */
async function monthlyViews(title, from, to) {
  const url = `${PAGEVIEWS}${encodeURIComponent(title.replace(/ /g, '_'))}/monthly/${from.replace('-', '')}0100/${to.replace('-', '')}0100`;
  for (let attempt = 1; ; attempt++) {
    requests++;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, 'Api-User-Agent': USER_AGENT } });
      if (res.status === 404) return new Map();
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return new Map((data.items || []).map(i => [`${i.timestamp.slice(0, 4)}-${i.timestamp.slice(4, 6)}`, i.views]));
    } catch (err) {
      if (attempt >= 6) { log(`  page views failed for ${title}: ${err.message}`); return new Map(); }
      await sleep(Math.min(30000, 1000 * 2 ** attempt));
    }
  }
}

/**
 * Trending topics: vital articles (Level 4, less the People section) whose views in some month of the last
 * 12 jumped well above usual (see TREND_RATIO). title -> { d: the month they peaked, from: 'trend' }.
 */
async function trendingTitles() {
  const vital = await vitalTitles(4);
  const candidates = [...vital].filter(([, section]) => !/^people/i.test(section)).map(([t]) => t).slice(0, LIMIT);
  const now = new Date();
  const recent = Array.from({ length: 12 }, (_, i) => monthOf(now, i + 1));     // last 12 full months
  const before = Array.from({ length: 12 }, (_, i) => monthOf(now, i + 13));    // the 12 before them
  const scored = [];
  await pool(candidates, async title => {
    const views = await monthlyViews(title, before[11], monthOf(now)) // the end is exclusive, so up to this month's 1st;
    const base = before.map(m => views.get(m)).filter(v => v !== undefined).sort((a, b) => a - b);
    if (base.length < 6) return; // too new to know its usual level
    const usual = Math.max(1, base[base.length >> 1]);
    let best = null;
    for (const [i, m] of recent.entries()) {
      const v = views.get(m) || 0;
      const norm = Math.max(usual, views.get(before[i]) || 0); // the same month a year earlier
      if (!best || v / norm > best.ratio) best = { ratio: v / norm, views: v, usual: norm, month: m };
    }
    if (best) scored.push({ title, ...best });
  }, 'page views', 8, 500);
  const trending = scored.filter(s => s.ratio >= TREND_RATIO && s.views - s.usual >= TREND_EXTRA).sort((a, b) => b.ratio - a.ratio);
  const fmt = s => `${s.title} (${s.month}: ${Math.round(s.views / 1000)}k, ${s.ratio.toFixed(1)}× usual ${Math.round(s.usual / 1000)}k)`;
  log(`Trending: ${trending.length} of ${scored.length} with page views pass; keeping up to ${TREND_MAX}. Top: ${trending.slice(0, 60).map(fmt).join(' | ')}`);
  log(`Just outside the bar: ${scored.filter(s => !trending.includes(s)).sort((a, b) => b.ratio - a.ratio).slice(0, 20).map(fmt).join(' | ')}`);
  return new Map(trending.slice(0, TREND_MAX).map(s => [s.title, { d: s.month, from: 'trend' }]));
}

/**
 * Why each trending page trended, from Wikipedia's weekly Top 25 Report (the most-read articles of each week,
 * with a note on why), or else a line from its daily Current events pages (Portal:Current events/
 * 2026 March 5) in the month it peaked, or else the month before, that links to the page or one of its
 * redirects. A line that's only a topic heading ("* [[2026 Iran war]]") gives way to the first story under it.
 * Sets page.reason; pages with no such line keep none.
 */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
async function trendReasons(trending) {
  const months = new Set();
  for (const p of trending) { months.add(p.section.d); months.add(monthOf(new Date(`${p.section.d}-15T00:00:00Z`), 1)); }
  await top25Reasons(trending, months);
  const days = [];
  for (const m of months) {
    const [y, mm] = m.split('-').map(Number);
    const count = new Date(Date.UTC(y, mm, 0)).getUTCDate();
    for (let d = 1; d <= count; d++) days.push({ month: m, title: `Portal:Current events/${y} ${MONTHS[mm - 1]} ${d}` });
  }
  const byTitle = new Map(days.map(d => [d.title, d]));
  // month -> [{ links: Set of linked titles, text }], in date order
  const lines = new Map();
  const texts = new Map();
  await pool(chunk(days.map(d => d.title), 20), group => queryAll({ prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: group.join('|') }, page => {
    const text = page.revisions?.[0]?.slots?.main?.content;
    if (text) texts.set(page.title, text);
  }), 'current events', CONCURRENCY, 5);
  const key = t => t.trim().replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());
  for (const d of days) {
    const text = texts.get(d.title);
    if (!text) continue;
    if (!lines.has(d.month)) lines.set(d.month, []);
    const list = text.split('\n').filter(l => /^\*/.test(l));
    for (const [i, line] of list.entries()) {
      const depth = line.match(/^\*+/)[0].length;
      const links = new Set([...line.matchAll(/\[\[([^\]|#]+)/g)].map(m => key(m[1])));
      let said = blurbText(line);
      // A heading line: use the first story under it
      if (said.split(' ').length < 6) {
        const next = list[i + 1];
        if (next && next.match(/^\*+/)[0].length > depth) said = blurbText(next);
      }
      if (said.split(' ').length >= 6 && /[a-z]/.test(said)) lines.get(d.month).push({ links, said });
    }
  }
  let found = 0;
  for (const page of trending) {
    if (page.reason) continue;
    const names = new Set([page.title, ...page.redirects].map(key));
    const peak = page.section.d;
    const before = monthOf(new Date(`${peak}-15T00:00:00Z`), 1);
    for (const m of [peak, before]) {
      // Prefer a story that links the page itself over one that only names it under a heading
      const hit = (lines.get(m) || []).find(l => [...l.links].some(t => names.has(t)) && namesIt(page, l.said));
      if (hit) { page.reason = hit.said; found++; break; }
    }
  }
  for (const page of trending) if (!page.reason && page.weakReason) { page.reason = page.weakReason; found++; }
  await articleReasons(trending.filter(p => !p.reason));
  log(`Current events: ${texts.size} days read; with them and notes linking the page, a reason for ${found} more of ${trending.length} trending pages. Without one: ${trending.filter(p => !p.reason).map(p => p.title).join(' | ')}`);
  log(`Reasons like: ${trending.filter(p => p.reason).slice(0, 12).map(p => `${p.title}: ${p.reason}`).join(' | ')}`);
}

/**
 * Whether a reason names the page in its text (its title or a redirect, at least 4 letters), so that a line
 * that only links it in passing ("anti-piracy operations", a film note that links the novel) isn't used.
 */
const namesIt = (page, text) => [page.title, ...page.redirects].map(n => n.replace(/\s*\([^)]*\)$/, '').toLowerCase())
  .some(n => n.length >= 4 && text.toLowerCase().includes(n));

/**
 * Reasons from the Top 25 Report: each week's report ("Wikipedia:Top 25 Report/November 30 to December 6,
 * 2025") is a table, a row per article, with a note on why it was read. A row for the page itself is used
 * first; else a row whose note links the page (Wuthering Heights the novel, under the new film). The note's
 * opening sentences become the reason.
 */
const MONTH_NUM = new Map(MONTHS.map((m, i) => [m, String(i + 1).padStart(2, '0')]));
export function top25Rows(text) {
  const rows = [];
  // Cells start "| text" or "| rowspan=2 | text"
  const cellText = c => c.trim().replace(/^[|!]\s*/, '').replace(/^[a-z]+\s*=\s*("[^"]*"|\S+)(\s+[a-z]+\s*=\s*("[^"]*"|\S+))*\s*\|(?!\|)/i, '').trim();
  for (const row of text.split(/\n\|-[^\n]*\n/).slice(1)) {
    const cells = row.split(/\n[|!]|\|\|/).map(cellText).filter(Boolean);
    const links = c => [...c.matchAll(/\[\[([^\]|#]+)/g)].map(m => m[1].trim().replace(/_/g, ' ')).filter(t => !/^(file|image|category):/i.test(t)).map(t => t[0].toUpperCase() + t.slice(1));
    const head = cells.find(c => links(c).length);
    if (!head) continue;
    const note = cells.filter(c => c !== head).sort((a, b) => b.length - a.length)[0] || '';
    const said = blurbText(note.replace(/\[\[(?:file|image):[^\]]*\]\]/gi, ''));
    if (said.split(' ').length < 8 || /^["“']/.test(said)) continue; // a quotation, not a reason
    // The opening sentences, about two lines' worth
    const sentences = said.match(/[^.!?]+[.!?]+(?:["”’)]+)?(\s|$)/g) || [said];
    let out = '';
    for (const x of sentences) { if (out && out.length + x.length > 260) break; out += x; if (out.length > 120) break; }
    const rank = Number(cells.find(c => /^\d{1,2}$/.test(c)));
    rows.push({ rank, article: links(head)[0], links: new Set(links(note)), said: out.trim() });
  }
  // Notes point at other rows by rank ("the death (#7) of #1"): name them instead
  const byRank = new Map(rows.filter(r => r.rank).map(r => [r.rank, r.article.replace(/\s*\([^)]*\)$/, '')]));
  for (const r of rows) {
    r.said = r.said.replace(/\s*\(#(\d{1,2})\)/g, '').replace(/#(\d{1,2})\b/g, (m, n) => byRank.get(Number(n)) || m)
      .replace(/^(\d{1,2}) (?=[a-z])/, (m, n) => byRank.has(Number(n)) ? `${byRank.get(Number(n))} ` : m);
  }
  return rows;
}
async function top25Reasons(trending, months) {
  const pages = (await allPages('Top 25 Report/')).filter(t => {
    const m = t.match(/\/(?:\w+ \d+(?:, \d{4})?) to (?:(\w+) )?(\d+), (\d{4})$/) ;
    if (!m) return false;
    const start = t.match(/\/(\w+) \d+/)?.[1];
    const month = `${m[3]}-${MONTH_NUM.get(m[1] || start) || '00'}`;
    return months.has(month);
  });
  const rowsByMonth = new Map();
  await pool(chunk(pages, 20), group => queryAll({ prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: group.join('|') }, page => {
    const text = page.revisions?.[0]?.slots?.main?.content;
    const m = page.title.match(/\/(\w+) \d+(?:, \d{4})? to (?:(\w+) )?\d+, (\d{4})$/);
    if (!text || !m) return;
    const month = `${m[3]}-${MONTH_NUM.get(m[2] || m[1]) || '00'}`;
    if (!rowsByMonth.has(month)) rowsByMonth.set(month, []);
    rowsByMonth.get(month).push(...top25Rows(text));
  }), 'top 25 reports', CONCURRENCY, 5);
  const key = t => t.trim().replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());
  let found = 0;
  for (const page of trending) {
    const names = new Set([page.title, ...page.redirects].map(key));
    for (const m of [page.section.d, monthOf(new Date(`${page.section.d}-15T00:00:00Z`), 1)]) {
      const rows = rowsByMonth.get(m) || [];
      const own = rows.find(r => names.has(key(r.article)));
      const linked = rows.find(r => [...r.links].some(t => names.has(key(t))) && namesIt(page, r.said));
      // A row about the page itself is used now; a note that only links it is kept in case the news has nothing
      if (own) { page.reason = own.said; found++; break; }
      if (linked && !page.weakReason) page.weakReason = linked.said;
    }
  }
  const rows = [...rowsByMonth.values()].reduce((n, r) => n + r.length, 0);
  log(`Top 25 Report: ${pages.length} weeks, ${rows} rows read; a reason for ${found} of ${trending.length} trending pages. Like: ${trending.filter(p => p.reason).slice(0, 10).map(p => `${p.title}: ${p.reason}`).join(' | ')}`);
}

/**
 * Last resort: the article itself, which often gains a line about the news ("In March 2026, …"). The first
 * sentence naming the month it peaked, or else the month before, becomes the reason.
 */
async function articleReasons(pages) {
  let found = 0;
  await pool(pages, async page => {
    const data = await call(API, { action: 'query', prop: 'extracts', explaintext: '1', titles: page.title });
    const text = (data.query.pages?.[0]?.extract || '').replace(/\n=+[^=\n]+=+\n/g, '\n');
    const sentences = text.split(/\n+/).flatMap(p => p.match(/[^.!?]+[.!?]+(?=\s|$)/g) || []).map(x => x.trim());
    for (const m of [page.section.d, monthOf(new Date(`${page.section.d}-15T00:00:00Z`), 1)]) {
      const [y, mm] = m.split('-');
      const when = new RegExp(`\\b${MONTHS[Number(mm) - 1]}( \\d{1,2},?)? ${y}\\b|\\b\\d{1,2} ${MONTHS[Number(mm) - 1]} ${y}\\b`);
      const hit = sentences.find(x => when.test(x) && x.length >= 40 && x.length <= 300);
      if (hit) { page.reason = tidy(hit); found++; return; }
    }
  }, 'article text', CONCURRENCY, 25);
  log(`Article text: a reason for ${found} of ${pages.length} trending pages still without one. Like: ${pages.filter(p => p.reason).slice(0, 10).map(p => `${p.title}: ${p.reason}`).join(' | ')}`);
}

/** The news list's sources, news-box stories first so a page in both keeps its headline. */
async function newsAndTrending() {
  const titles = await newsTitles();
  for (const [t, info] of await trendingTitles()) if (!titles.has(t)) titles.set(t, info);
  return titles;
}

/*
 * A news page that's a distinct topic rather than a person or a dated event. Dated events have a year or an
 * ordinal in the title ("2026 Chilean wildfires", "46th Chess Olympiad"), a point in time on Wikidata (Super
 * Bowl LX), or a word that marks an event. Trending pages are vital articles, so only people and countries
 * are left out of those.
 */
const EVENT_WORDS = /\b(elections?|referendum|by-election|primar(y|ies)|caucus|inauguration|coronation|attacks?|bombings?|shootings?|stabbings?|massacres?|assassination|murders?|killings?|kidnapping|hostage|war|offensives?|invasion|intervention|conflict|clashes|battle|siege|campaign|ceasefire|coup|uprising|revolution|unrest|riots?|protests?|demonstrations?|strikes?|crisis|scandal|affair|trial|case|arrests?|indictment|impeachment|resignation|vote|no confidence|earthquakes?|tsunami|floods?|flooding|wildfires?|fires?|storms?|cyclone|hurricane|typhoon|tornado(es)?|heat ?waves?|landslides?|eruption|explosions?|collapses?|crash|derailment|disaster|sinking|shipwreck|capsizing|accident|outbreak|epidemic|pandemic|death|funeral|ceremony|awards|final|finals|championships?|tournament|grand prix|cup|olympics|paralympics|games|summit|congress|conference|visit|acquisition|merger|buyout|takeover|initial public offering|bankruptcy|launch|landing|flight \d+|timeline)\b/i;
const HUMAN = 'Q5';
const COUNTRY = new Set(['Q6256', 'Q3624078', 'Q3024240']); // country, sovereign state, historical country
function newsVerdict(page) {
  const person = page.p31?.includes(HUMAN) || page.cats.some(c => /^\d{3,4}s? births$|^Living people$/.test(c));
  if (person) return 'a person';
  if (page.section?.from === 'trend') return page.p31?.some(id => COUNTRY.has(id)) ? 'a country' : '';
  if (/\b(1[0-9]|20)\d\d\b|\b\d+(st|nd|rd|th)\b/.test(page.title)) return 'a dated event';
  if (page.dated) return 'a dated event';
  if (EVENT_WORDS.test(page.title.replace(/\s*\([^)]*\)$/, ''))) return 'an event';
  return '';
}

/* ---------- 2. Each article: canonical title, Wikidata item, categories, redirects, snippet ---------- */

async function build(list) {
  const { titles: source, min, max } = LISTS[list];
  const OUT = `${DATA}${list}/`;
  log(`===== ${list} =====`);
  const vital = await source();
  log(`${vital.size} articles listed`);
  if (vital.size < min || vital.size > max) throw new Error(`Expected ${min} to ${max} articles in the ${list} list, found ${vital.size}`);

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
  // The news list also reads what each item is (instance of) and whether it has a point in time, to leave
  // out people and dated events; claims are big, so fewer items a request
  const claims = list === 'news';
  await pool(chunk([...byItem.keys()], claims ? 10 : 50), async group => {
    const data = await call(WIKIDATA, { action: 'wbgetentities', ids: group.join('|'), props: claims ? 'labels|aliases|claims' : 'labels|aliases', languages: 'en' });
    for (const [id, entity] of Object.entries(data.entities || {})) {
      const page = byItem.get(id);
      if (!page) continue;
      if (entity.labels?.en) { page.label = entity.labels.en.value; page.aliases.push(page.label); }
      for (const a of entity.aliases?.en || []) page.aliases.push(a.value);
      if (claims) {
        page.p31 = (entity.claims?.P31 || []).map(c => c.mainsnak?.datavalue?.value?.id).filter(Boolean);
        page.dated = Boolean(entity.claims?.P585?.length);
      }
    }
  }, 'wikidata');

  if (list === 'news') {
    const out = new Map();
    for (const page of pages.values()) {
      const why = newsVerdict(page);
      if (!why) continue;
      if (!out.has(why)) out.set(why, []);
      out.get(why).push(page.title);
      pages.delete(page.title);
    }
    for (const [why, list_] of out) log(`Left out as ${why}: ${list_.length}. ${list_.slice(0, 40).join(' | ')}`);
    const from = n => [...pages.values()].filter(p => p.section?.from === n).length;
    log(`Topics left: ${from('news')} from the news box, ${from('trend')} trending`);
    await trendReasons([...pages.values()].filter(p => p.section?.from === 'trend'));
    if (TREND_NEEDS_REASON) {
      const none = [...pages.values()].filter(p => p.section?.from === 'trend' && !p.reason);
      for (const p of none) pages.delete(p.title);
      log(`Left out as trending with no reason found: ${none.length}`);
    }
  }

  /* ---------- 3. Accepted answers, categories, and what's left out ---------- */

  // A page mustn't accept another page's name: Wikidata gives Ancient Rome the alias "Rome", which is its own page.
  const stripped = t => keyOf(t.replace(/\s*\([^)]*\)\s*$/, ''));
  const titleKeys = new Map();
  for (const t of titles) if (pages.has(t)) titleKeys.set(stripped(t), (titleKeys.get(stripped(t)) || 0) + 1);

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
    // A news topic keeps the month it was in the news and, from the news box, its headline; a trending one
    // is marked k: 'trend'. Both are shown with the answer.
    const news = list === 'news' ? { d: page.section.d, ...(page.section.h ? { h: page.section.h } : {}), ...(page.reason ? { h: page.reason } : {}), ...(page.section.from === 'trend' ? { k: 'trend' } : {}) } : {};
    entries.push({ t: page.title, a: forms, c: groups, s: page.snippet, ...news });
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
  log(`Wrote ${files.length} files; ${requests} requests so far`);
  log('Samples:');
  for (const e of entries.slice(0, 8)) {
    log(`  ${e.t} | ${e.c.map(g => (g.length > 1 ? `${g[0]} (+${g.length - 1}: ${g.slice(1).join(' / ')})` : g[0])).join(' · ')} | answers: ${e.a.slice(0, 12).join(', ')}`);
  }
}

async function buildAll() {
  for (const list of chosen) await build(list);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) buildAll().catch(err => { console.error(err); process.exit(1); });
