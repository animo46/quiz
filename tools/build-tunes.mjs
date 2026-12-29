// Fetches the recordings for Name the Tune from Wikimedia Commons and cuts the clips.
//
//   node tools/build-tunes.mjs     (needs internet access to Wikipedia, and ffmpeg)
//
// It runs in GitHub Actions (.github/workflows/build-tunes.yml) when the list changes. For each tune it writes
//   audio/tunes/<id>.mp3          the 30 seconds from `start` (quizzes/tunes/data.js), faded in and out, at an even loudness
//   quizzes/tunes/recordings.js   who made each recording, its licence and where it came from, shown with the answer
// It only fetches what's missing: delete a clip to fetch and cut it again (after changing its start, say). It turns down
// a recording whose licence isn't public domain, CC0, CC BY or CC BY-SA.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { TUNES } from '../quizzes/tunes/data.js';

const OUT = 'audio/tunes', CREDITS = 'quizzes/tunes/recordings.js';
const CLIP_S = 30, FADE_S = 2;
const HEADERS = { 'User-Agent': 'quiz-tune-builder/1.0' };
const PACE_MS = 6000; // between recordings, as Wikimedia limits how fast they can be fetched
const ENTITIES = { amp: '&', quot: '"', '#39': "'", '#039': "'", nbsp: ' ', lt: '<', gt: '>' };
const plain = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&(#?\w+);/g, (all, name) => ENTITIES[name] ?? all).replace(/\s+/g, ' ').trim();
const pause = ms => new Promise(done => setTimeout(done, ms));

async function get(url, tries = 5) {
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return res;
    if (i === tries || (res.status !== 429 && res.status < 500)) throw new Error(`${res.status} for ${url}`);
    const wait = Math.max(Number(res.headers.get('Retry-After')) || 0, 15 * i);
    console.log(`${res.status}, waiting ${wait}s: ${url.slice(0, 120)}`);
    await pause(wait * 1000);
  }
}
const api = async params => (await get(`https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params })}`)).json();

const problems = [];
const problem = text => { problems.push(text); console.log(`Problem: ${text}`); };
const SOURCES = mkdtempSync(join(tmpdir(), 'tunes-'));
mkdirSync(OUT, { recursive: true });

// The credits as they were. One that's here with its clip is left as it is.
const credits = existsSync(CREDITS) ? { ...(await import(`../${CREDITS}`)).RECORDINGS } : {};
const clip = t => join(OUT, `${t.id}.mp3`);
const todo = TUNES.filter(t => !existsSync(clip(t)) || !credits[t.id]);

const infoOf = new Map();
for (let i = 0; i < todo.length; i += 50) {
  const some = todo.slice(i, i + 50);
  const { query } = await api({ prop: 'imageinfo', iiprop: 'url|extmetadata', titles: some.map(t => `File:${t.file}`).join('|') });
  const named = new Map((query.normalized || []).map(({ from, to }) => [to, from]));
  for (const page of query.pages) {
    const t = some.find(x => `File:${x.file}` === (named.get(page.title) || page.title));
    if (t && page.imageinfo?.[0]) infoOf.set(t, page.imageinfo[0]);
  }
  for (const t of some) if (!infoOf.has(t)) problem(`${t.id}: no such file: ${t.file}`);
}

for (const [t, info] of infoOf) {
  try {
    const meta = info.extmetadata || {};
    const licence = plain(meta.LicenseShortName?.value);
    if (!/^(public domain|cc0|pd\b|cc by(-sa)? \d)/i.test(licence)) throw new Error(`${t.file} is "${licence}"`);
    if (!existsSync(clip(t))) await cut(t, info);
    const link = plain(meta.LicenseUrl?.value).replace(/^http:/, 'https:');
    credits[t.id] = { by: (plain(meta.Attribution?.value) || plain(meta.Artist?.value) || 'Unknown').slice(0, 120), licence, ...(link && { link }), source: info.descriptionurl };
    writeCredits(); // after each one, in case the rest run out of time
  } catch (err) {
    problem(`${t.id}: ${err.message}`);
  }
}

async function cut(t, info) {
  const source = join(SOURCES, `${t.id}${t.file.match(/\.\w+$/)[0]}`);
  writeFileSync(source, Buffer.from(await (await get(info.url)).arrayBuffer()));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(t.start), '-t', String(CLIP_S), '-i', source,
    '-af', `afade=t=in:d=0.3,afade=t=out:st=${CLIP_S - FADE_S}:d=${FADE_S},loudnorm=I=-16:TP=-1.5`,
    '-ar', '44100', '-ac', '2', '-codec:a', 'libmp3lame', '-b:a', '112k', '-map_metadata', '-1', clip(t)]);
  console.log(`${t.id}: from ${t.start}s, ${t.file}`);
  await pause(PACE_MS);
}

function writeCredits() {
  const lines = TUNES.filter(t => credits[t.id]).map(t => `  '${t.id}': ${JSON.stringify(credits[t.id])},`);
  writeFileSync(CREDITS, `// Who made each recording in Name the Tune. Written by tools/build-tunes.mjs.\nexport const RECORDINGS = {\n${lines.join('\n')}\n};\n`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
