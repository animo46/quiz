// Fetches the pictures for Famous Artworks from Wikimedia Commons and cuts the details.
//
//   node tools/build-art.mjs            (needs internet access to Wikipedia, and ImageMagick)
//
// It runs in GitHub Actions (.github/workflows/build-art.yml) when the list changes. For each artwork it writes
//   images/art/<id>.jpg          the whole picture, up to 1100px
//   images/art/<id>-detail.jpg   the detail the quiz opens on, cut from a larger copy (`crop` in data.js)
//   images/art/CREDITS.txt       where each picture came from, its licence and its author
// It stops if a picture's licence isn't public domain (or CC0), as Commons gives it.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ARTWORKS } from '../quizzes/artworks/data.js';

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
    await pause((Number(res.headers.get('Retry-After')) || 5 * i) * 1000); // Wikimedia says how long to wait
  }
}
const api = async (site, params) => (await get(`https://${site}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', redirects: '1', ...params })}`)).json();

mkdirSync(OUT, { recursive: true });
const scratch = mkdtempSync(join(tmpdir(), 'art-'));
const credits = [], problems = [];
// The credits as they were, by picture. One that's here with its credit isn't fetched again: delete the picture to fetch
// or cut it afresh. One that can't be fetched keeps what it had.
const CREDITS = join(OUT, 'CREDITS.txt');
const before = new Map(existsSync(CREDITS) ? readFileSync(CREDITS, 'utf8').split('\n\n').map(entry => [entry.split('\n')[0], `${entry.trimEnd()}\n`]) : []);

for (const a of ARTWORKS) {
  const files = [`${a.id}.jpg`, ...(a.crop ? [`${a.id}-detail.jpg`] : [])];
  if (before.has(files[0]) && files.every(f => existsSync(join(OUT, f)))) { credits.push(before.get(files[0])); continue; }
  try {
    let { file } = a;
    if (!file) {
      const page = (await api('en.wikipedia.org', { prop: 'pageimages', piprop: 'name', titles: a.wiki })).query.pages[0];
      if (!page.pageimage) throw new Error(`no main picture on "${a.wiki}"`);
      file = page.pageimage.replace(/_/g, ' ');
    }
    const [info] = (await api('commons.wikimedia.org', { prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '3840', titles: `File:${file}` })).query.pages[0].imageinfo || [];
    if (!info) throw new Error(`no such file: ${file}`);
    const meta = info.extmetadata || {};
    const licence = plain(meta.LicenseShortName?.value);
    if (!/public domain|^cc0|^pd/i.test(licence)) throw new Error(`${file} is "${licence}"`);
    const source = join(scratch, `${a.id}.img`);
    writeFileSync(source, Buffer.from(await (await get(info.thumburl || info.url)).arrayBuffer()));
    const [w, h] = execFileSync('identify', ['-format', '%w %h ', `${source}[0]`]).toString().trim().split(' ').map(Number);
    const jpeg = ['-strip', '-colorspace', 'sRGB', '-interlace', 'Plane', '-sampling-factor', '4:2:0', '-quality'];
    execFileSync('convert', [`${source}[0]`, '-resize', `${FULL_PX}x${FULL_PX}>`, ...jpeg, '78', join(OUT, `${a.id}.jpg`)]);
    if (a.crop) {
      const [x, y, cw, ch] = a.crop;
      const box = `${Math.round(cw * w)}x${Math.round(ch * h)}+${Math.round(x * w)}+${Math.round(y * h)}`;
      execFileSync('convert', [`${source}[0]`, '-crop', box, '+repage', '-resize', `${DETAIL_PX}x${DETAIL_PX}>`, ...jpeg, '76', join(OUT, `${a.id}-detail.jpg`)]);
    }
    credits.push(`${a.id}.jpg\n  ${a.title}, ${a.artist}\n  Source: ${info.descriptionurl}\n  Licence: ${licence}\n  Credit: ${plain(meta.Credit?.value).slice(0, 200) || 'see source page'}\n`);
    console.log(`${a.id}: ${w} x ${h}, ${licence}, ${file}`);
  } catch (err) {
    problems.push(`${a.id}: ${err.message}`);
    if (before.has(`${a.id}.jpg`)) credits.push(before.get(`${a.id}.jpg`));
  }
  await pause(500);
}

writeFileSync(CREDITS, `FAMOUS ARTWORKS - PICTURE SOURCES\n=================================\n\nPhotographs of works that are out of copyright, from Wikimedia Commons, which lists each as public\ndomain. The files ending in -detail.jpg are cut from the same pictures.\n\n${credits.join('\n')}`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
