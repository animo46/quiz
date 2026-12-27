// Fetches the portraits for the Kings and Queens learning pages from Wikimedia Commons.
//
//   node tools/build-portraits.mjs      (needs internet access to Wikipedia, and ImageMagick)
//
// It runs in GitHub Actions (.github/workflows/build-portraits.yml) when this script or the lists change. For each
// monarch, and each wife of Henry VIII, it takes the main picture of their Wikipedia article (or the one named in
// FILES) and writes
//   images/portraits/<id>.webp   the portrait, up to 480px wide
//   learn/monarchs/portraits.js  the file, licence, author and source page of each one, shown under it
// Only public domain and Creative Commons pictures that may be shared and changed are used. One that's here with its
// credit isn't fetched again: delete the picture to fetch it afresh, from the same file.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MONARCHS } from '../quizzes/monarchs/data.js';
import { WIKI } from '../quizzes/monarchs/wiki.js';
import { WIVES } from '../learn/monarchs/wives.js';

// Where the article has no main picture, or not a good one: the Commons file to use instead
const FILES = {
  sweyn: 'Swein Forkbeard silver penning 995.png',
};
// Pictures to cut down first, as ImageMagick options
const CROPS = {
  sweyn: ['-gravity', 'West', '-crop', '50%x100%+0+0', '+repage', '-fuzz', '15%', '-trim', '+repage'], // one side of the coin
};

const OUT = 'images/portraits';
const CREDITS = 'learn/monarchs/portraits.js';
const HEADERS = { 'User-Agent': 'quiz-portrait-builder/1.0' };
const WIDTH = 480;
const FREE = /public domain|^cc0|^pd|^cc by(-sa)? \d/i;
const entities = { '&amp;': '&', '&quot;': '"', '&#039;': '’', '&#39;': '’', '&nbsp;': ' ' };
const plain = s => String(s || '').replace(/<style[^]*?<\/style>/g, '').replace(/<[^>]*>/g, ' ').replace(/&[#\w]+;/g, e => entities[e] ?? ' ').replace(/\s+/g, ' ').trim();
const pause = ms => new Promise(done => setTimeout(done, ms));

async function get(url, tries = 6) {
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return res;
    if (i === tries || (res.status !== 429 && res.status < 500)) throw new Error(`${res.status} for ${url}`);
    const wait = Number(res.headers.get('Retry-After')) || 5 * i; // Wikimedia says how long to wait
    console.log(`${res.status}, waiting ${wait}s`);
    await pause(wait * 1000);
  }
}
const api = async (site, params) => (await get(`https://${site}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', redirects: '1', ...params })}`)).json();
const follow = (query, title) => {
  for (const { from, to } of [...(query.normalized || []), ...(query.redirects || [])]) if (from === title) title = to;
  return query.pages.find(p => p.title === title);
};
const inFifties = async (list, run) => { for (let i = 0; i < list.length; i += 50) await run(list.slice(i, i + 50)); };

mkdirSync(OUT, { recursive: true });
const scratch = mkdtempSync(join(tmpdir(), 'portraits-'));
const people = [...MONARCHS.map(m => ({ id: m.id, wiki: WIKI[m.id] })), ...WIVES];
const before = existsSync(CREDITS) ? (await import(`../${CREDITS}`)).PORTRAITS : {};
const credits = new Map(Object.entries(before));
const picture = p => join(OUT, `${p.id}.webp`);
const todo = people.filter(p => !existsSync(picture(p)) || !credits.has(p.id) || (FILES[p.id] && credits.get(p.id).file !== FILES[p.id]));
const problems = [];

const credited = p => credits.get(p.id)?.file;
const fileOf = new Map(todo.map(p => [p, FILES[p.id] || credited(p)]).filter(([, file]) => file));
await inFifties(todo.filter(p => !fileOf.has(p)), async some => {
  const { query } = await api('en.wikipedia.org', { prop: 'pageimages', piprop: 'name', pilimit: '50', titles: some.map(p => p.wiki).join('|') });
  for (const p of some) {
    const name = follow(query, p.wiki)?.pageimage;
    if (name) fileOf.set(p, name.replace(/_/g, ' ')); else problems.push(`${p.id}: no main picture on "${p.wiki}"`);
  }
});
await inFifties([...fileOf], async some => {
  const { query } = await api('commons.wikimedia.org', { prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '960', titles: some.map(([, file]) => `File:${file}`).join('|') });
  for (const [p, file] of some) {
    try {
      const info = follow(query, `File:${file}`)?.imageinfo?.[0];
      if (!info) throw new Error(`no such file: ${file}`);
      const meta = info.extmetadata || {};
      const licence = plain(meta.LicenseShortName?.value);
      if (!FREE.test(licence)) throw new Error(`${file} is "${licence}"`);
      const source = join(scratch, `${p.id}.img`);
      writeFileSync(source, Buffer.from(await (await get(info.thumburl || info.url)).arrayBuffer()));
      execFileSync('convert', [`${source}[0]`, ...(CROPS[p.id] || []), '-resize', `${WIDTH}x>`, '-strip', '-colorspace', 'sRGB', '-define', 'webp:method=6', '-quality', '72', picture(p)]);
      if (file !== credited(p)) credits.set(p.id, { file, licence, by: plain(meta.Artist?.value).slice(0, 120), source: info.descriptionurl });
      console.log(`${p.id}: ${licence}, ${file}`);
      write(); // after each one, in case the rest run out of time
      await pause(1000);
    } catch (err) {
      problems.push(`${p.id}: ${err.message}`);
    }
  }
});
write();

function write() {
  const rows = people.filter(p => credits.has(p.id)).map(p => `  '${p.id}': ${JSON.stringify(credits.get(p.id))},`);
  writeFileSync(CREDITS, `// Generated by tools/build-portraits.mjs: where each portrait in images/portraits came from. Don't edit by hand.\nexport const PORTRAITS = {\n${rows.join('\n')}\n};\n`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
