// Fetches the pictures for Famous Artworks from Wikimedia Commons and cuts the details.
//
//   node tools/build-art.mjs            (needs internet access to Wikipedia, and ImageMagick)
//
// It runs in GitHub Actions (.github/workflows/build-art.yml) when the list changes. For each artwork it writes
//   images/art/<id>.webp          the whole picture, up to 1100px
//   images/art/<id>-detail.webp   the detail the quiz opens on, cut from a larger copy (`crop` in data.js)
//   images/art/<id>-small.webp    a small one for the learning page (learn/artworks/), made from the whole picture
//   images/art/sizes.js          how big each whole picture is, so the learning page can leave the right room for it
//   images/art/CREDITS.txt       where each picture came from, its licence and its author
// A picture that's been fetched before is fetched from the same file on Commons, and keeps its credit.
// It stops if a picture's licence isn't public domain (or CC0), as Commons gives it.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ARTWORKS } from '../quizzes/artworks/data.js';
import { pictureSize } from './picture-size.mjs';

const OUT = 'images/art';
const HEADERS = { 'User-Agent': 'quiz-art-builder/1.0' };
const FULL_PX = 1100, DETAIL_PX = 900;
const plain = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&quot;/g, "'").replace(/\s+/g, ' ').trim();
const pause = ms => new Promise(done => setTimeout(done, ms));

async function get(url, tries = 5) {
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return res;
    if (i === tries || (res.status !== 429 && res.status < 500)) throw new Error(`${res.status} for ${url}`);
    const wait = Number(res.headers.get('Retry-After')) || 5 * i; // Wikimedia says how long to wait
    console.log(`${res.status}, waiting ${wait}s: ${url.slice(0, 120)}`);
    await pause(wait * 1000);
  }
}
const api = async (site, params) => (await get(`https://${site}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', redirects: '1', ...params })}`)).json();

mkdirSync(OUT, { recursive: true });
const scratch = mkdtempSync(join(tmpdir(), 'art-'));
const problems = [];
const problem = text => { problems.push(text); console.log(`Problem: ${text}`); };
// The credits as they were, by picture. One that's here with its credit isn't fetched again: delete the picture to fetch
// or cut it afresh, from the file its credit names (or take out its credit too, for the article's main picture now). One that can't be fetched keeps what it had.
const CREDITS = join(OUT, 'CREDITS.txt');
const before = new Map(existsSync(CREDITS) ? readFileSync(CREDITS, 'utf8').replace(/^(\S+)\.jpg$/gm, '$1.webp').split('\n\n').map(entry => [entry.split('\n')[0], `${entry.trimEnd()}\n`]) : []);

// What still needs doing: a picture is fetched if a file is missing, and looked up if its credit is
const files = a => [`${a.id}.webp`, ...(a.crop ? [`${a.id}-detail.webp`] : [])];
const hasFiles = a => files(a).every(f => existsSync(join(OUT, f)));
const todo = ARTWORKS.filter(a => !hasFiles(a) || !before.has(`${a.id}.webp`));

// Wikimedia limits how fast it can be asked, so the looking up is done fifty at a time
const inFifties = async (list, run) => { for (let i = 0; i < list.length; i += 50) await run(list.slice(i, i + 50)); };
const spaces = title => title.replace(/_/g, ' ');
/** Follows what the answer says about a title: tidied up, or a redirect. */
const follow = (query, title) => {
  for (const { from, to } of [...(query.normalized || []), ...(query.redirects || [])]) if (from === title) title = to;
  return query.pages.find(p => p.title === title);
};

const credited = a => {
  const source = before.get(`${a.id}.webp`)?.match(/Source: \S+\/wiki\/File:(\S+)/)?.[1];
  return source && spaces(decodeURIComponent(source));
};
const fileOf = new Map(todo.map(a => [a, a.file || credited(a)]).filter(([, file]) => file));
await inFifties(todo.filter(a => !fileOf.has(a)), async some => {
  const { query } = await api('en.wikipedia.org', { prop: 'pageimages', piprop: 'name', pilimit: '50', titles: some.map(a => a.wiki).join('|') });
  for (const a of some) {
    const page = follow(query, a.wiki);
    if (page?.pageimage) fileOf.set(a, spaces(page.pageimage));
    else problem(`${a.id}: no main picture on "${a.wiki}"`);
  }
});
const infoOf = new Map();
await inFifties([...fileOf], async some => {
  const { query } = await api('commons.wikimedia.org', { prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '3840', titles: some.map(([, file]) => `File:${file}`).join('|') });
  for (const [a, file] of some) {
    const info = follow(query, `File:${file}`)?.imageinfo?.[0];
    if (info) infoOf.set(a, info); else problem(`${a.id}: no such file: ${file}`);
  }
});

for (const [a, info] of infoOf) {
  try {
    const meta = info.extmetadata || {};
    const licence = plain(meta.LicenseShortName?.value);
    if (!/public domain|^cc0|^pd/i.test(licence)) throw new Error(`${fileOf.get(a)} is "${licence}"`);
    if (!hasFiles(a)) await fetchPicture(a, info, licence);
    if (spaces(fileOf.get(a)) !== credited(a)) before.set(`${a.id}.webp`, `${a.id}.webp\n  ${a.title}, ${a.artist}\n  Source: ${info.descriptionurl}\n  Licence: ${licence}\n  Credit: ${plain(meta.Credit?.value).slice(0, 200) || 'see source page'}\n`);
    writeCredits(); // after each one, in case the rest run out of time
  } catch (err) {
    problem(`${a.id}: ${err.message}`);
  }
}
writeCredits();

for (const a of ARTWORKS) {
  const whole = join(OUT, `${a.id}.webp`), small = join(OUT, `${a.id}-small.webp`);
  if (existsSync(whole) && !existsSync(small)) execFileSync('convert', [whole, '-resize', '120x160^', '-gravity', 'center', '-extent', '120x160', '-strip', '-quality', '72', small]);
}

const sizes = ARTWORKS.filter(a => existsSync(join(OUT, `${a.id}.webp`))).map(a => `  '${a.id}': [${pictureSize(join(OUT, `${a.id}.webp`)).join(', ')}],\n`);
writeFileSync(join(OUT, 'sizes.js'), `// The width and height of each whole picture. Written by tools/build-art.mjs\nexport const SIZES = {\n${sizes.join('')}};\n`);

async function fetchPicture(a, info, licence) {
  const source = join(scratch, `${a.id}.img`);
  writeFileSync(source, Buffer.from(await (await get(info.thumburl || info.url)).arrayBuffer()));
  const [w, h] = execFileSync('identify', ['-format', '%w %h ', `${source}[0]`]).toString().trim().split(' ').map(Number);
  const webp = ['-strip', '-colorspace', 'sRGB', '-define', 'webp:method=6', '-quality'];
  execFileSync('convert', [`${source}[0]`, '-resize', `${FULL_PX}x${FULL_PX}>`, ...webp, '72', join(OUT, `${a.id}.webp`)]);
  if (a.crop) {
    const [x, y, cw, ch] = a.crop;
    const box = `${Math.round(cw * w)}x${Math.round(ch * h)}+${Math.round(x * w)}+${Math.round(y * h)}`;
    execFileSync('convert', [`${source}[0]`, '-crop', box, '+repage', '-resize', `${DETAIL_PX}x${DETAIL_PX}>`, ...webp, '70', join(OUT, `${a.id}-detail.webp`)]);
  }
  console.log(`${a.id}: ${w} x ${h}, ${licence}, ${fileOf.get(a)}`);
  await pause(1000);
}

function writeCredits() {
  const credits = ARTWORKS.map(a => before.get(`${a.id}.webp`)).filter(Boolean);
  writeFileSync(CREDITS, `FAMOUS ARTWORKS - PICTURE SOURCES\n=================================\n\nPhotographs of works that are out of copyright, from Wikimedia Commons, which lists each as public\ndomain. The files ending in -detail.webp are cut from the same pictures.\n\n${credits.join('\n')}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
