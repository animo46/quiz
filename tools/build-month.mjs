// Writes Quiz of the Month: fifteen clue questions on a month's news, in the style of Quiz of the Year, into
// quizzes/quiz-of-the-month/data/<month>.js, and adds the month to data/index.json.
//
//   1. The month's news, from Wikipedia: every day's Current events page, the Main Page's "In the news" box (read
//      twice a day) and the weekly Top 25 Report (the most-read articles and why).
//   2. Claude (the Anthropic API) searches the web for the month's news around the world (BBC, Reuters, AP, Al
//      Jazeera, ABC, CBC, NHK, France 24, DW...), for stories Wikipedia's pages may miss.
//   3. Claude picks about 25 distinct, surprising stories from all of that and writes a clue for each,
//      with an answer, other names to accept and the Wikipedia page for it. Quiz of the Year's questions are the
//      examples of the style; elections, routine politics and the like are left out.
//   4. Each page is looked up on Wikipedia: a page that doesn't exist, or is a disambiguation page, drops the
//      question, and the page's opening is kept to show after the guess.
//   5. Claude checks every question against its article and the news line it came from (is it right, is the answer
//      the only one that fits, does the clue give it away), fixes or drops it, scores how interesting it is, and
//      picks the best 15 with a good spread of subjects.
//   6. The same checks as Quiz of the Year (tools/news-check.mjs): no clue gives its answer away, no answer is
//      accepted for two questions. Questions that fail are dropped; with fewer than 15 left, nothing is written
//      and the run fails (the workflow tries again the next day).
//
// A report of each run is written to data/<month>.log beside the quiz: the sources read, every candidate and what
// happened to it. The quiz is written REVIEW_DAYS before it goes live (when.js); in GitHub Actions the workflow then
// opens an issue for Andrew with the questions, a preview link, an edit link and the runners-up to swap in.
//
// Needs internet access to Wikipedia and the API key in ANTHROPIC_API_KEY, so it runs in GitHub Actions
// (.github/workflows/build-month.yml), every day: it only writes a quiz two days before it goes live (when.js), or
// on the days after should that fail, and never for December (Quiz of the Year).
//
//   node tools/build-month.mjs                  the month due today, if any and not already written
//   node tools/build-month.mjs --month 2026-11  a given month (--force to write it again)
//   node tools/build-month.mjs --month 2026-11 --sources-only   just read and report the sources (no API key needed)

import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { blurbText, tidy, top25Rows } from './build-wiki.mjs';
import { questionProblems, quizProblems } from './news-check.mjs';
import { QUESTIONS as YEAR_QUESTIONS } from '../quizzes/quiz-of-the-year/data.js';
import { buildMonth, liveFrom, londonDate, monthLabel, SKIP } from '../quizzes/quiz-of-the-month/when.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DATA = `${ROOT}quizzes/quiz-of-the-month/data/`;
const API = 'https://en.wikipedia.org/w/api.php';
const USER_AGENT = 'Triv-ia-quiz-builder/1.0 (https://github.com/animo46/quiz)';

export const COUNT = 15;        // questions in a quiz
const CANDIDATES = 26;          // stories drafted, so that some can be dropped
const WORLD_STORIES = 40;       // stories asked for from the web search
const MODEL = 'claude-opus-5-5';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const args = process.argv.slice(2);
const arg = name => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const FORCE = args.includes('--force');
const SOURCES_ONLY = args.includes('--sources-only');

const report = [];
const log = (...parts) => {
  const line = parts.join(' ');
  report.push(line);
  console.log(new Date().toISOString().slice(11, 19), line);
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const chunk = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n));
const pad = n => String(n).padStart(2, '0');
const exists = path => access(path).then(() => true, () => false);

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

/** The parts of an article that matter for checking a question: its opening and paragraphs about the month. */
async function articleText(title, month) {
  const data = await wiki({ action: 'query', titles: title, prop: 'extracts', explaintext: '1', exlimit: '1' });
  const text = data.query?.pages?.[0]?.extract || '';
  const [y, m] = month.split('-').map(Number);
  const when = new RegExp(`\\b(${MONTHS[m - 1]}|${MONTHS[m % 12]}|${MONTHS[(m + 10) % 12]})\\b[^.]{0,20}\\b${y}\\b|\\b${y}\\b`);
  const paragraphs = text.split(/\n+/).filter(p => p.length > 40 && !/^=+/.test(p));
  const keep = [...paragraphs.slice(0, 3), ...paragraphs.slice(3).filter(p => when.test(p))];
  let out = '';
  for (const p of keep) { if (out.length + p.length > 6000) break; out += `${p}\n`; }
  return out.trim();
}

/* ---------- Claude ---------- */

const STYLE = `You write questions for Triv-ia's Quiz of the Month: fifteen clues on the month's news, played by a general
audience (mostly in the UK, so not US-centric, but with stories from around the world). Each clue is one or two
sentences describing a story from the month, and the player types a short answer within a minute.

What makes a good question here:
- Distinct, surprising, memorable stories that people talk about: records and firsts in sport, science and space
  discoveries, remarkable places, animals and nature, technology, culture (films, books, music, art, TV), odd and
  quirky news, landmark moments. The best answers make players say "oh, I know this!".
- The answer is a specific, short, nameable thing: a place, a person, a work, an object, an animal, an
  organisation, a term. Never a number, a date or a vague phrase.
- Fair and gettable for someone who follows the news, with enough detail in the clue to pin down one answer, and
  a hint for those who missed the story (e.g. a well-known fact about the answer).
- The clue never contains the answer or any of its other names, or a giveaway word from them.
- One question per story, and a spread of subjects: no more than two on war, conflict or disasters, and no more
  than three on any one subject. Not every answer a person: mix places, things, works and people.

Avoid:
- Election results, who won an election or vote, who became president/prime minister/leader, appointments,
  resignations, routine politics and legislation, court cases about politicians.
- Deaths (obituaries) as the story, and death tolls; disasters are only OK where the answer is an interesting place
  or thing and the clue is respectful.
- Stories that are only "X happened again" (another strike, another summit) or only local interest.
- Anything you are unsure of: every fact in the clue must come from the news lines given or the Wikipedia article.

Write in British English, plainly: no puns in the clue, no "this week". The clue can end with a question ("Which
territory?") when that makes the ask clearer.`;

const EXAMPLES = YEAR_QUESTIONS.map(q => `- Clue: ${q.q}\n  Answer: ${q.answer}${q.also.length ? ` (also accepted: ${q.also.join(', ')})` : ''}`).join('\n');

const DRAFT_SCHEMA = {
  type: 'object',
  properties: {
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          date: { type: 'string', description: 'The story\'s date, YYYY-MM-DD' },
          clue: { type: 'string' },
          answer: { type: 'string', description: 'The answer as it should be shown' },
          also: { type: 'array', items: { type: 'string' }, description: 'Other names and spellings to accept' },
          page: { type: 'string', description: 'Exact title of the English Wikipedia article about the answer' },
          source: { type: 'string', description: 'The news line(s) the story came from, copied' },
          subject: { type: 'string', description: 'One or two words: sport, science, culture, nature...' },
        },
        required: ['date', 'clue', 'answer', 'also', 'page', 'source', 'subject'],
        additionalProperties: false,
      },
    },
  },
  required: ['questions'],
  additionalProperties: false,
};

const CHECK_SCHEMA = {
  type: 'object',
  properties: {
    verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          keep: { type: 'boolean', description: 'false if wrong, unsupported, ambiguous, dull or against the guidelines' },
          clue: { type: 'string', description: 'The clue, corrected if needed (else as it was)' },
          answer: { type: 'string', description: 'The answer, corrected if needed' },
          also: { type: 'array', items: { type: 'string' } },
          interest: { type: 'integer', description: '1 (dull) to 10 (a great quiz question)' },
          note: { type: 'string', description: 'What was wrong or changed, briefly' },
        },
        required: ['id', 'keep', 'clue', 'answer', 'also', 'interest', 'note'],
        additionalProperties: false,
      },
    },
    chosen: { type: 'array', items: { type: 'integer' }, description: `The ids of the best ${COUNT} kept questions, with a good spread of subjects` },
  },
  required: ['verdicts', 'chosen'],
  additionalProperties: false,
};

let client;
const usage = { input: 0, output: 0, searches: 0 };
/** One request to Claude, streamed; returns the whole message. */
async function send(params) {
  if (!client) {
    const { default: Anthropic } = await import('@anthropic-ai/sdk');
    client = new Anthropic();
  }
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 64000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default', // if the model declines, the API retries on another model
    thinking: { type: 'adaptive' },
    ...params,
  });
  const message = await stream.finalMessage();
  usage.input += message.usage.input_tokens;
  usage.output += message.usage.output_tokens;
  usage.searches += message.usage.server_tool_use?.web_search_requests || 0;
  if (message.stop_reason === 'refusal') throw new Error(`The model declined: ${message.stop_details?.explanation || 'no reason given'}`);
  if (message.stop_reason === 'max_tokens') throw new Error('The answer was cut off (max_tokens)');
  return message;
}
const textOf = message => message.content.filter(b => b.type === 'text').map(b => b.text).join('');

/** A question to Claude whose answer must fit `schema`. */
async function ask(system, content, schema) {
  const message = await send({ output_config: { effort: 'high', format: { type: 'json_schema', schema } }, system, messages: [{ role: 'user', content }] });
  return JSON.parse(textOf(message));
}

/**
 * The month's news from around the world, found by Claude with web search: a line per story, with its date, the
 * facts and the outlet and address it came from. A long search can pause (pause_turn); it's resumed a few times.
 */
async function worldNews(month, lastDay) {
  const [, m] = month.split('-').map(Number);
  const name = monthLabel(month);
  const messages = [{ role: 'user', content: `Search the web for the news of ${name} (1 to ${lastDay} ${MONTHS[m - 1]}) from around the world, the way a quiz writer would: major news outlets in many countries (for example BBC, Reuters, AP, Al Jazeera, The Guardian, ABC Australia, CBC, NHK World, France 24, DW, the Times of India, El País) and their science, culture, sport, technology and offbeat sections. Look for stories that would make good questions under the guidelines, especially ones a reader of only the big political headlines might have missed. Then list about ${WORLD_STORIES} stories, one per line, as: YYYY-MM-DD | the story in one or two sentences, with the key names and facts | outlet, URL. Only stories that happened in ${name}, and only facts the sources state.` }];
  let container;
  let message;
  for (let turn = 0; turn < 6; turn++) {
    message = await send({
      output_config: { effort: 'high' },
      system: STYLE,
      tools: [{ type: 'web_search_20260318', name: 'web_search', max_uses: 40 }],
      messages,
      ...(container ? { container } : {}),
    });
    container = message.container?.id || container;
    if (message.stop_reason !== 'pause_turn') break;
    messages.push({ role: 'assistant', content: message.content });
  }
  const lines = textOf(message).split('\n').map(l => l.trim().replace(/^[-*\d.]+\s+/, '')).filter(l => /^\d{4}-\d{2}-\d{2}\s*\|/.test(l));
  log(`World news (web search): ${lines.length} stories, ${usage.searches} searches.`);
  for (const l of lines) log(`  ${l}`);
  return lines;
}

/* ---------- The month ---------- */

async function build(month) {
  const [y, m] = month.split('-').map(Number);
  const name = monthLabel(month);
  const today = londonDate();
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const lastDay = today.y === y && today.m === m ? Math.min(today.d, daysInMonth) : daysInMonth;
  log(`Quiz of the Month: ${name}, news from 1 to ${lastDay} ${MONTHS[m - 1]}.`);

  const [events, news, trending] = [await currentEvents(month, lastDay), await inTheNews(month, lastDay), await top25(month)];
  log('Samples:', events.slice(0, 5).join(' || '), '||', news.slice(0, 3).join(' || '), '||', trending.slice(0, 3).join(' || '));
  if (events.length < 100) throw new Error(`Only ${events.length} stories found on the Current events pages: something has gone wrong reading them`);
  if (SOURCES_ONLY) return null;
  if (!process.env.ANTHROPIC_API_KEY) throw new Error('No ANTHROPIC_API_KEY: add it as a repository secret (see README, Quiz of the Month)');

  // 2. The world's news, from the web
  const world = await worldNews(month, lastDay);

  // 3. Draft
  const material = [
    `WORLD NEWS (found on news sites around the world: date | story | outlet, address)\n${world.join('\n')}`,
    `CURRENT EVENTS (Wikipedia's daily news pages: date | section | story [linked pages])\n${events.join('\n')}`,
    `IN THE NEWS (the Main Page's news box: date | headline [main page])\n${news.join('\n')}`,
    `TOP 25 REPORT (the month's most-read articles and why)\n${trending.join('\n')}`,
  ].join('\n\n');
  const draft = await ask(STYLE, [
    { type: 'text', text: `Examples of the style, from Quiz of the Year:\n${EXAMPLES}` },
    { type: 'text', text: `The news of ${name}:\n\n${material}` },
    { type: 'text', text: `Choose ${CANDIDATES} of the best stories of ${name} for the quiz and write a question for each. Use only stories from ${name}. For "page", give the exact title of the English Wikipedia article about the answer (one of the linked pages where possible). For "also", be generous: list other names, spellings, short forms and combined forms people might type ("Falklands", "Malvinas", "Falklands/Malvinas"; a surname alone for a person), but nothing that could be another question's answer or a general word.` },
  ], DRAFT_SCHEMA);
  let candidates = draft.questions.filter(q => q.date.startsWith(month));
  log(`Drafted ${draft.questions.length} questions, ${candidates.length} dated in ${name}.`);

  // 4. Wikipedia pages
  const found = await pages(candidates.map(q => q.page));
  candidates = candidates.filter(q => {
    const p = found.get(q.page);
    if (!p || p.disambiguation || !p.s) { log(`  Dropped (no Wikipedia page "${q.page}"): ${q.answer}`); return false; }
    q.page = p.title;
    q.s = p.s;
    return true;
  });
  for (const q of candidates) q.article = await articleText(q.page, month);

  // 5. Check
  const listing = candidates.map((q, id) => [
    `#${id} (${q.date}, ${q.subject})`, `Clue: ${q.clue}`, `Answer: ${q.answer}`, `Also accepted: ${q.also.join(', ') || '(none)'}`,
    `News source: ${q.source}`, `Wikipedia article "${q.page}":\n${q.article}`,
  ].join('\n')).join('\n\n---\n\n');
  const check = await ask(STYLE, [
    { type: 'text', text: `Examples of the style, from Quiz of the Year:\n${EXAMPLES}` },
    { type: 'text', text: `Draft questions for the ${name} quiz, each with the news line it came from and its Wikipedia article:\n\n${listing}` },
    { type: 'text', text: `Check each question as a careful quiz editor. Keep it only if every fact in the clue is supported by its news source or article, the answer is right and is the only sensible answer, the clue doesn't give the answer away, and it follows the guidelines. Fix small problems (wording, a wrong detail, a missing other name, an "also" form that is too general) rather than dropping. Score how good a quiz question it is. Then choose the best ${COUNT} kept questions, with a good spread of subjects and through the month.` },
  ], CHECK_SCHEMA);

  const byId = new Map(check.verdicts.map(v => [v.id, v]));
  for (const [id, q] of candidates.entries()) {
    const v = byId.get(id);
    log(`  #${id} ${v?.keep ? 'kept' : 'dropped'} (${v?.interest ?? '?'}/10) ${q.answer}: ${v?.note || ''}`);
  }
  // The chosen ones first, then the rest of those kept by score, in case any fail the last checks
  const order = [...new Set([...check.chosen, ...check.verdicts.filter(v => v.keep).sort((a, b) => b.interest - a.interest).map(v => v.id)])];
  const picked = [];
  const spares = []; // kept but not chosen: offered in the review issue, to swap in
  for (const id of order) {
    const v = byId.get(id);
    const q = candidates[id];
    if (!v?.keep || !q) continue;
    const question = { d: q.date, q: v.clue.trim(), answer: v.answer.trim(), also: [...new Set(v.also.map(a => a.trim()).filter(a => a && a !== v.answer.trim()))], page: q.page, s: q.s };
    if (picked.length >= COUNT) { if (!questionProblems(question).length) spares.push(question); continue; }
    // 6. The same checks as Quiz of the Year
    const trial = [...picked, question].sort((a, b) => a.d.localeCompare(b.d));
    const problems = quizProblems(trial);
    if (problems.length) { log(`  Left out ${question.answer}: ${problems.join('; ')}`); continue; }
    picked.push(question);
  }
  picked.sort((a, b) => a.d.localeCompare(b.d));
  log(`API use: ${usage.input.toLocaleString('en-GB')} tokens in, ${usage.output.toLocaleString('en-GB')} out, ${usage.searches} web searches.`);
  if (picked.length < COUNT) throw new Error(`Only ${picked.length} questions passed the checks, ${COUNT} needed`);
  return { questions: picked, spares: spares.slice(0, 6) };
}

/** The review issue's text: when it goes live, links to preview and edit, every question, and spares to swap in. */
function reviewText(month, questions, spares) {
  const repo = process.env.GITHUB_REPOSITORY || 'animo46/quiz';
  const live = new Date(`${liveFrom(month)}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  const path = `quizzes/quiz-of-the-month/data/${month}.js`;
  const row = (q, i) => `${i + 1}. **${q.answer}**${q.also.length ? ` _(also: ${q.also.join(', ')})_` : ''}  \n   ${Number(q.d.slice(8))} ${MONTHS[Number(q.d.slice(5, 7)) - 1]}: ${q.q}`;
  return `Quiz of the Month for ${monthLabel(month)} is written. It goes live at **midnight (UK time) at the start of ${live}**, when its banner comes up. Until then only you can see it, with the preview link.

- **Preview and play it:** https://triv-ia.app/quizzes/quiz-of-the-month/?m=${month}&preview
- **Edit it:** https://github.com/${repo}/edit/main/${path} (one question per line: change the clue \`"q"\`, the \`"answer"\` or the other accepted forms in \`"also"\`, keeping the quotes and commas, then Commit changes). A check runs after every edit, and GitHub emails you if a line is broken.
- **How it was chosen:** https://github.com/${repo}/blob/main/quizzes/quiz-of-the-month/data/${month}.log

## The questions

${questions.map(row).join('\n')}

## Spares

Kept by the checks but not chosen. To swap one in, replace a whole line in the file with its line below (the quiz needs exactly ${COUNT}, in date order).

${spares.map(row).join('\n')}

\`\`\`js
${spares.map(q => `  ${JSON.stringify(q)},`).join('\n')}
\`\`\`
`;
}

async function main() {
  const month = arg('--month') || buildMonth();
  if (!month) { console.log('No Quiz of the Month is due today.'); return; }
  if (!/^\d{4}-\d{2}$/.test(month)) throw new Error(`--month should be YYYY-MM, not ${month}`);
  if (SKIP.has(month.slice(5)) && !arg('--month')) { console.log(`No Quiz of the Month for ${monthLabel(month)}.`); return; }
  const file = `${DATA}${month}.js`;
  if (!FORCE && !SOURCES_ONLY && await exists(file)) { console.log(`${monthLabel(month)} is already written: ${file}`); return; }

  await mkdir(DATA, { recursive: true });
  let built;
  try {
    built = await build(month);
  } finally {
    await writeFile(`${DATA}${month}.log`, `${report.join('\n')}\n`);
  }
  if (!built) return;
  const { questions, spares } = built;

  const when = new Date().toISOString().slice(0, 10);
  const body = questions.map(q => `  ${JSON.stringify(q)},`).join('\n');
  await writeFile(file, `// Quiz of the Month: ${monthLabel(month)}. Written on ${when} by tools/build-month.mjs, with ${MODEL}, from Wikipedia's news
// pages for the month (Current events, In the news, Top 25 Report) and a web search of news sites. Each question has its date, the clue, the answer
// and any other forms to accept, the Wikipedia page linked after the guess and its opening (Wikipedia, CC BY-SA 4.0).
// Fine to edit by hand: then run npm run check-month.
export const MONTH = '${month}';

export const QUESTIONS = [
${body}
];
`);
  const indexFile = `${DATA}index.json`;
  const index = JSON.parse(await readFile(indexFile, 'utf8').catch(() => '{"months":[]}'));
  index.months = [...new Set([...(index.months || []), month])].sort();
  await writeFile(indexFile, `${JSON.stringify(index, null, 2)}\n`);
  log(`Wrote ${questions.length} questions to ${file}.`);
  await writeFile(`${DATA}${month}.log`, `${report.join('\n')}\n`);
  // For the workflow: the month written and the review issue's text
  if (process.env.REVIEW_FILE) await writeFile(process.env.REVIEW_FILE, reviewText(month, questions, spares));
  if (process.env.GITHUB_OUTPUT) await writeFile(process.env.GITHUB_OUTPUT, `month=${month}\nlabel=${monthLabel(month)}\n`, { flag: 'a' });
}

main().catch(err => { console.error(err); process.exit(1); });
