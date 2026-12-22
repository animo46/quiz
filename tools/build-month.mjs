// Gathers what's needed to write Quiz of the Month: fifteen clue questions on a month's news, in the style of Quiz of
// the Year (quizzes/quiz-of-the-month/data/<month>.js). The questions themselves are written and checked by hand,
// following tools/month-guide.md. This script does the two jobs that need Wikipedia, both free and with no key:
//
//   1. Sources: the month's news from every day's Current events page, the Main Page's "In the news" box (read
//      twice a day) and the weekly Top 25 Report (the most-read articles and why), as one text file. In GitHub
//      Actions (.github/workflows/build-month.yml) it goes on the `quiz-sources` branch, off the live site.
//   2. --fill: looks up each question's Wikipedia page and adds its opening ("s"), shown after the guess, to every
//      question that has none. A page that doesn't exist, or is a disambiguation page, is left empty, so
//      check-month fails until it's fixed. In GitHub Actions (.github/workflows/fill-month.yml) it runs on the
//      branch a new quiz is written on.
//
// The sources are only gathered from two days before a quiz goes live (when.js), and never for December (Quiz of
// the Year).
//
//   node tools/build-month.mjs --out news.txt                  the month due today, if any
//   node tools/build-month.mjs --out news.txt --month 2026-11  a given month
//   node tools/build-month.mjs --fill                          add the missing openings to every quiz

import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { blurbText, tidy, top25Rows } from './build-wiki.mjs';
import { buildMonth, liveFrom, londonDate, monthLabel } from '../quizzes/quiz-of-the-month/when.js';

const DATA = fileURLToPath(new URL('../quizzes/quiz-of-the-month/data/', import.meta.url));
const API = 'https://en.wikipedia.org/w/api.php';
const USER_AGENT = 'Triv-ia-quiz-builder/1.0 (https://github.com/animo46/quiz)';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const args = process.argv.slice(2);
const arg = name => (args.includes(name) ? args[args.indexOf(name) + 1] : null);

const log = (...parts) => console.log(new Date().toISOString().slice(11, 19), ...parts);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const chunk = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n));
const pad = n => String(n).padStart(2, '0');

/* ---------- Wikipedia ---------- */

async function wiki(params) {
  const url = new URL(API);
  for (const [k, v] of Object.entries({ format: 'json', formatversion: '2', maxlag: '5', ...params })) url.searchParams.set(k, v);
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, 'Api-User-Agent': USER_AGENT } });
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(`${data.error.code}: ${data.error.info}`);
      return data;
    } catch (err) {
      if (attempt >= 6) throw new Error(`${err.message} for ${url}`);
      await sleep(Math.min(30000, 1000 * 2 ** attempt));
    }
  }
}

/** Page wikitext for many titles: title -> text. */
async function wikitexts(titles) {
  const out = new Map();
  for (const group of chunk(titles, 20)) {
    let cont = {};
    for (;;) {
      const data = await wiki({ action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: group.join('|'), ...cont });
      for (const page of data.query?.pages || []) {
        const text = page.revisions?.[0]?.slots?.main?.content;
        if (text) out.set(page.title, text);
      }
      if (!data.continue) break;
      cont = data.continue;
    }
  }
  return out;
}

const linksIn = line => [...new Set([...line.matchAll(/\[\[([^\]|#]+)/g)]
  .map(m => m[1].trim().replace(/_/g, ' ')).filter(t => !/^(file|image|category|wikt?):/i.test(t))
  .map(t => t[0].toUpperCase() + t.slice(1)))];

/**
 * Every story on the month's Current events pages, one line each:
 * "2026-11-14 | Arts and culture | Topic: what happened [pages: A; B]". Nested items keep their topic.
 */
async function currentEvents(month, lastDay) {
  const [y, m] = month.split('-').map(Number);
  const days = Array.from({ length: lastDay }, (_, i) => ({ date: `${month}-${pad(i + 1)}`, title: `Portal:Current events/${y} ${MONTHS[m - 1]} ${i + 1}` }));
  const texts = await wikitexts(days.map(d => d.title));
  const lines = [];
  for (const day of days) {
    const text = texts.get(day.title);
    if (!text) continue;
    let section = '';
    const topics = []; // the topic at each depth above this line
    for (const raw of text.split('\n')) {
      const line = raw.replace(/<!--.*?-->/g, '').trim();
      const heading = line.match(/^(?:'''(.+?)'''|;\s*(.+))$/);
      if (heading) { section = blurbText(heading[1] || heading[2]); topics.length = 0; continue; }
      const stars = line.match(/^\*+/);
      if (!stars) continue;
      const depth = stars[0].length;
      const said = blurbText(line).replace(/\s*\(\s*\)/g, '');
      topics.length = depth - 1;
      topics[depth - 1] = said;
      // A line without a full stop is a topic heading for the stories under it ("Gaza war")
      if (!/[.!?]["”’)]*$/.test(said) || said.split(' ').length < 4) continue;
      const context = topics.slice(0, depth - 1).filter(Boolean).join(' / ');
      const links = linksIn(line).slice(0, 8);
      lines.push(`${day.date} | ${section || 'News'} | ${context ? `${context}: ` : ''}${said}${links.length ? ` [pages: ${links.join('; ')}]` : ''}`);
    }
  }
  log(`Current events: ${texts.size} of ${days.length} days read, ${lines.length} stories.`);
  return lines;
}

/** The Main Page's "In the news" box over the month, read twice a day: "2026-11-03 | headline [bold: page]". */
async function inTheNews(month, lastDay) {
  const seen = new Map(); // headline -> line
  const revs = new Set();
  for (let d = 1; d <= lastDay; d++) {
    for (const hour of ['06', '18']) {
      const time = `${month}-${pad(d)}T${hour}:00:00Z`;
      if (new Date(time) > new Date()) continue;
      const data = await wiki({ action: 'query', prop: 'revisions', titles: 'Template:In the news', rvlimit: '1', rvdir: 'older', rvstart: time, rvprop: 'ids|content', rvslots: 'main' });
      const rev = data.query?.pages?.[0]?.revisions?.[0];
      if (!rev || revs.has(rev.revid)) continue;
      revs.add(rev.revid);
      for (const line of (rev.slots?.main?.content || '').split('\n')) {
        if (!/^\*/.test(line)) continue;
        const clean = line.replace(/<!--.*?-->/g, '');
        const bold = [...clean.matchAll(/'''\s*\[\[([^\]|#]+)[^\]]*\]\]\s*'''|\[\[([^\]|#]+)\|\s*'''[^\]]*'''\s*\]\]/g)].map(m => (m[1] || m[2]).trim());
        const headline = blurbText(clean);
        if (!bold.length || seen.has(headline)) continue;
        seen.set(headline, `${month}-${pad(d)} | ${headline} [bold: ${bold.join('; ')}]`);
      }
    }
  }
  log(`In the news: ${revs.size} versions of the box read, ${seen.size} headlines.`);
  return [...seen.values()];
}

/** The weekly Top 25 Reports that overlap the month: "week | Article: why it was read". */
async function top25(month) {
  const [y, m] = month.split('-').map(Number);
  const titles = [];
  let cont = {};
  for (;;) {
    const data = await wiki({ action: 'query', list: 'allpages', apnamespace: '4', apprefix: `Top 25 Report/`, aplimit: 'max', ...cont });
    titles.push(...(data.query?.allpages || []).map(p => p.title));
    if (!data.continue) break;
    cont = data.continue;
  }
  const name = MONTHS[m - 1];
  // "Top 25 Report/November 2 to 8, 2026" or "Top 25 Report/October 26 to November 1, 2026"
  const weeks = titles.filter(t => new RegExp(`/(\\w+ \\d+(, \\d{4})? to )?.*\\b${name}\\b.*, ${y}$`).test(t) && /\bto\b/.test(t));
  const texts = await wikitexts(weeks);
  const lines = [];
  for (const [title, text] of texts) {
    const week = title.split('/').pop();
    for (const row of top25Rows(text)) lines.push(`${week} | ${row.article}: ${row.said}`);
  }
  log(`Top 25 Report: ${weeks.length} weeks (${weeks.map(t => t.split('/').pop()).join('; ')}), ${lines.length} rows.`);
  return lines;
}

/** Wikipedia's page for each title, after redirects: title -> { title, s: its opening, disambiguation } or null. */
async function pages(titles) {
  const out = new Map();
  for (const group of chunk([...new Set(titles)], 20)) {
    const data = await wiki({ action: 'query', titles: group.join('|'), redirects: '1', prop: 'extracts|pageprops', ppprop: 'disambiguation', exintro: '1', explaintext: '1', exsentences: '2', exlimit: '20' });
    const norm = new Map();
    for (const n of [...(data.query?.normalized || []), ...(data.query?.redirects || [])]) norm.set(n.from, n.to);
    const found = new Map((data.query?.pages || []).map(p => [p.title, p]));
    for (const t of group) {
      let to = t;
      for (let i = 0; i < 3 && norm.has(to); i++) to = norm.get(to);
      const p = found.get(to);
      out.set(t, !p || p.missing || p.invalid ? null
        : { title: p.title, s: tidy(p.extract || ''), disambiguation: Boolean(p.pageprops && 'disambiguation' in p.pageprops) });
    }
  }
  return out;
}

/* ---------- The two jobs ---------- */

/** The month's news as one text: each source under its heading, a line per story. */
async function sources(month) {
  const [y, m] = month.split('-').map(Number);
  const today = londonDate();
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const lastDay = today.y === y && today.m === m ? Math.min(today.d, daysInMonth) : daysInMonth;
  const events = await currentEvents(month, lastDay);
  const news = await inTheNews(month, lastDay);
  const trending = await top25(month);
  if (events.length < 100) throw new Error(`Only ${events.length} stories found on the Current events pages: something has gone wrong reading them`);
  return `The news of ${monthLabel(month)}, 1 to ${lastDay} ${MONTHS[m - 1]}, for Quiz of the Month (live from ${liveFrom(month)}).
From Wikipedia, CC BY-SA 4.0.

CURRENT EVENTS (the daily news pages: date | section | story [linked pages])
${events.join('\n')}

IN THE NEWS (the Main Page's news box: date | headline [main page])
${news.join('\n')}

TOP 25 REPORT (the most-read articles: week | article: why it was read)
${trending.join('\n')}
`;
}

/** Adds the missing Wikipedia openings to every quiz's questions, one JSON object to a line. */
async function fill() {
  for (const name of (await readdir(DATA)).filter(f => /^\d{4}-\d{2}\.js$/.test(f)).sort()) {
    const lines = (await readFile(DATA + name, 'utf8')).split('\n');
    const missing = []; // [line number, question]
    lines.forEach((line, i) => {
      if (!/^\s*\{.*\},?\s*$/.test(line)) return;
      const q = JSON.parse(line.trim().replace(/,$/, ''));
      if (q.page && !q.s) missing.push([i, q]);
    });
    if (!missing.length) continue;
    const found = await pages(missing.map(([, q]) => q.page));
    let filled = 0;
    for (const [i, q] of missing) {
      const p = found.get(q.page);
      if (!p?.s || p.disambiguation) { log(`${name}: no Wikipedia page "${q.page}" for ${q.answer}${p?.disambiguation ? ' (a disambiguation page)' : ''}`); continue; }
      lines[i] = `  ${JSON.stringify({ ...q, page: p.title, s: p.s })},`;
      filled++;
    }
    if (filled) await writeFile(DATA + name, lines.join('\n'));
    log(`${name}: ${filled} of ${missing.length} openings added.`);
  }
}

async function main() {
  if (args.includes('--fill')) { await fill(); return; }
  const month = arg('--month') || buildMonth();
  if (!month) { console.log('No Quiz of the Month is due today.'); return; }
  if (!/^\d{4}-\d{2}$/.test(month)) throw new Error(`--month should be YYYY-MM, not ${month}`);
  const out = arg('--out');
  if (!out) throw new Error('Say where to write the news: --out news.txt');
  await writeFile(out, await sources(month));
  log(`${monthLabel(month)}: written to ${out}.`);
  // For the workflow: the month gathered
  if (process.env.GITHUB_OUTPUT) await writeFile(process.env.GITHUB_OUTPUT, `month=${month}\n`, { flag: 'a' });
}

main().catch(err => { console.error(err); process.exit(1); });
