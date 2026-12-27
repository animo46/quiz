// Fetches the photos for the quizzes that name something from one (Name the Bird, Name the Fish, Name the Plant) from
// Wikimedia Commons, and cuts the close-ups.
//
//   node tools/build-photos.mjs [birds] [fish] [plants]     (needs internet access to Wikipedia, and ImageMagick)
//
// It runs in GitHub Actions (.github/workflows/build-photos.yml) when a list changes. For each entry it writes
//   images/<quiz>/<id>.webp          the whole photo, up to 1000px
//   images/<quiz>/<id>-detail.webp   the close-up the quiz opens on, cut from a larger copy (`crop` in data.js)
//   quizzes/<quiz>/photos.js        who took each photo, its licence and where it came from, shown with the answer
// It only fetches what's missing: delete a photo to fetch or cut it again, from the file its credit names (take out its credit too for the article's main picture now). An entry with no crop yet gets only the whole
// photo, to choose one from. It turns down a photo whose licence isn't public domain, CC0, CC BY or CC BY-SA.
// With PHOTO_SOURCES set to a folder, the larger copies are kept there, so a close-up can be cut without fetching again.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { BIRDS } from '../quizzes/birds/data.js';
import { FISH } from '../quizzes/fish/data.js';
import { PLANTS } from '../quizzes/plants/data.js';

const LISTS = { birds: ['Name the Bird', BIRDS], fish: ['Name the Fish', FISH], plants: ['Name the Plant', PLANTS] };
const HEADERS = { 'User-Agent': 'quiz-photo-builder/1.0' };
const PACE_MS = 6000; // between photos, as Wikimedia limits how fast they can be fetched
const WHOLE_PX = 1000, DETAIL_PX = 800;
const sourcePx = b => (b.crop && b.crop[2] * 1920 < DETAIL_PX ? 3840 : 1920); // a larger copy to cut a small close-up from
const ENTITIES = { amp: '&', quot: '"', '#39': "'", '#039': "'", nbsp: ' ', lt: '<', gt: '>' };
const plain = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&(#?\w+);/g, (all, name) => ENTITIES[name] ?? all).replace(/\s+/g, ' ').trim();
const pause = ms => new Promise(done => setTimeout(done, ms));

async function get(url, tries = 5) {
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return res;
    if (i === tries || (res.status !== 429 && res.status < 500)) throw new Error(`${res.status} for ${url}`);
    const wait = Math.max(Number(res.headers.get('Retry-After')) || 0, 15 * i); // Wikimedia says how long to wait, but asking again after a second only makes it longer
    console.log(`${res.status}, waiting ${wait}s: ${url.slice(0, 120)}`);
    await pause(wait * 1000);
  }
}
const api = async (site, params) => (await get(`https://${site}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', redirects: '1', ...params })}`)).json();
/** Follows what the answer says about a title: tidied up, or a redirect. */
const follow = (query, title) => {
  for (const { from, to } of [...(query.normalized || []), ...(query.redirects || [])]) if (from === title) title = to;
  return query.pages.find(p => p.title === title);
};
const inFifties = async (list, run) => { for (let i = 0; i < list.length; i += 50) await run(list.slice(i, i + 50)); };

const SOURCES = process.env.PHOTO_SOURCES || mkdtempSync(join(tmpdir(), 'photos-'));
mkdirSync(SOURCES, { recursive: true });
const problems = [];
const problem = text => { problems.push(text); console.log(`Problem: ${text}`); };

const chosen = process.argv.slice(2);
for (const quiz of chosen.length ? chosen : Object.keys(LISTS)) await build(quiz, ...LISTS[quiz]);

async function build(quiz, title, LIST) {
  const OUT = `images/${quiz}`, CREDITS = `quizzes/${quiz}/photos.js`;
  mkdirSync(OUT, { recursive: true });

  // The credits as they were. One that's here with its photo is left as it is.
  const credits = existsSync(CREDITS) ? { ...(await import(`../${CREDITS}`)).PHOTOS } : {};
  const files = b => [`${b.id}.webp`, ...(b.crop ? [`${b.id}-detail.webp`] : [])];
  const hasFiles = b => files(b).every(f => existsSync(join(OUT, f)));
  const todo = LIST.filter(b => !hasFiles(b) || !credits[b.id]);

  // The file its credit names, so that fetching a photo again never swaps it for another
  const credited = b => {
    const source = credits[b.id]?.source.split('/wiki/File:')[1];
    return source && decodeURIComponent(source).replace(/_/g, ' ');
  };
  const fileOf = new Map(todo.map(b => [b, b.file || credited(b)]).filter(([, file]) => file));
  await inFifties(todo.filter(b => !fileOf.has(b)), async some => {
    const { query } = await api('en.wikipedia.org', { prop: 'pageimages', piprop: 'name', pilimit: '50', titles: some.map(b => b.wiki).join('|') });
    for (const b of some) {
      const page = follow(query, b.wiki);
      if (page?.pageimage) fileOf.set(b, page.pageimage.replace(/_/g, ' '));
      else problem(`${quiz}: ${b.id}: no main picture on "${b.wiki}"`);
    }
  });
  const infoOf = new Map();
  for (const px of [1920, 3840]) await inFifties([...fileOf].filter(([b]) => sourcePx(b) === px), async some => {
    const { query } = await api('commons.wikimedia.org', { prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: String(px), titles: some.map(([, file]) => `File:${file}`).join('|') });
    for (const [b, file] of some) {
      const info = follow(query, `File:${file}`)?.imageinfo?.[0];
      if (info) infoOf.set(b, info); else problem(`${quiz}: ${b.id}: no such file: ${file}`);
    }
  });

  for (const [b, info] of infoOf) {
    try {
      const meta = info.extmetadata || {};
      const licence = plain(meta.LicenseShortName?.value);
      if (!/^(public domain|cc0|pd\b|cc by(-sa)? \d)/i.test(licence)) throw new Error(`${fileOf.get(b)} is "${licence}"`);
      if (!hasFiles(b)) await fetchPhoto(b, info);
      const link = plain(meta.LicenseUrl?.value).replace(/^http:/, 'https:');
      if (fileOf.get(b).replace(/_/g, ' ') !== credited(b)) credits[b.id] = { by: (plain(meta.Attribution?.value) || plain(meta.Artist?.value) || 'Unknown').slice(0, 120), licence, ...(link && { link }), source: info.descriptionurl };
      writeCredits(); // after each one, in case the rest run out of time
    } catch (err) {
      problem(`${quiz}: ${b.id}: ${err.message}`);
    }
  }

  async function fetchPhoto(b, info) {
    const source = join(SOURCES, `${quiz}-${b.id}-${createHash('md5').update(fileOf.get(b)).digest('hex').slice(0, 8)}${sourcePx(b) > 1920 ? '-large' : ''}.img`);
    const kept = existsSync(source);
    if (!kept) writeFileSync(source, Buffer.from(await (await get(info.thumburl || info.url)).arrayBuffer()));
    const [w, h] = execFileSync('identify', ['-format', '%w %h ', `${source}[0]`]).toString().trim().split(' ').map(Number);
    const webp = ['-strip', '-colorspace', 'sRGB', '-define', 'webp:method=6', '-quality', '70'];
    execFileSync('convert', [`${source}[0]`, '-resize', `${WHOLE_PX}x${WHOLE_PX}>`, ...webp, join(OUT, `${b.id}.webp`)]);
    if (b.crop) {
      const [x, y, cw, ch] = b.crop;
      const box = `${Math.round(cw * w)}x${Math.round(ch * h)}+${Math.round(x * w)}+${Math.round(y * h)}`;
      execFileSync('convert', [`${source}[0]`, '-crop', box, '+repage', '-resize', `${DETAIL_PX}x${DETAIL_PX}>`, ...webp, join(OUT, `${b.id}-detail.webp`)]);
    }
    console.log(`${b.id}: ${w} x ${h}, ${fileOf.get(b)}`);
    if (!kept) await pause(PACE_MS);
  }

  function writeCredits() {
    const lines = LIST.filter(b => credits[b.id]).map(b => `  '${b.id}': ${JSON.stringify(credits[b.id])},`);
    writeFileSync(CREDITS, `// Who took each photo in ${title}. Written by tools/build-photos.mjs, which leaves the ones already here as they are.\nexport const PHOTOS = {\n${lines.join('\n')}\n};\n`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
