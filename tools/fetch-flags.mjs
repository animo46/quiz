// Fetches flag pictures from Wikimedia Commons into images/flags/ for the sets whose flags aren't in flag-icons.
//
//   node tools/fetch-flags.mjs      (needs internet access to Wikimedia Commons)
//
// It runs in GitHub Actions (.github/workflows/fetch-flags.yml) when this list changes on a branch, and only fetches
// files that aren't there yet: delete one to fetch it again. A PNG is wrapped in an SVG so every flag is <code>.svg.
// Add each new file's source, licence and author to LICENCES.txt.

import { existsSync, writeFileSync } from 'node:fs';

// code: the file on Commons, or on English Wikipedia if it starts with en:
const FILES = {
  // International Organisations
  'org-un': 'Flag of the United Nations.svg',
  'org-eu': 'Flag of Europe.svg',
  'org-nato': 'Flag of NATO.svg',
  'org-commonwealth': 'en:Commonwealth Flag 2013.svg',
  'org-au': 'Flag of the African Union.svg',
  'org-arab-league': 'Flag of the Arab League.svg',
  'org-asean': 'en:ASEAN Flag.svg',
  'org-caricom': 'Flag of CARICOM.svg',
  'org-oas': 'Flag of the Organization of American States.svg',
  'org-gcc': 'Flag of the Cooperation Council for the Arab States of the Gulf.svg',
  'org-mercosur': 'Flag of Mercosur.svg',
  'org-francophonie': 'Flag of La Francophonie.svg',
  'org-oic': 'OIC Logo since 2011.svg',
  'org-cis': 'Flag of the CIS.svg',
  'org-osce': 'OSCE flag.svg',
  'org-nordic-council': 'Flag of the Nordic Council 2016.svg',
  'org-ecowas': 'ECOWAS Flag.png',
  'org-unesco': 'Flag of UNESCO.svg',
  'org-icc': 'Flag of the International Criminal Court.svg',
  'org-olympics': 'Olympic flag.svg',
  'org-paralympics': 'Paralympic flag (2019).svg',
  'org-fifa': 'Flag of FIFA.svg',
  'org-commonwealth-games': 'Commonwealth Games Federation symbol (2019- Till Date).svg',
  'org-red-cross': 'Flag of the Red Cross.svg',
  'org-red-crescent': 'Flag of the Red Crescent.svg',
  'org-league-of-nations': 'Flag of the League of Nations (1939).svg',
  'org-oau': 'Flag of the Organization of African Unity (1970–2002); Flag of the African Union (2004–2010).svg',
  'org-seato': 'Flag of SEATO.svg',
  'org-comecon': 'Flag of Comecon.svg',
};

const HEADERS = { 'User-Agent': 'quiz-flag-fetcher/1.0' };
const pause = ms => new Promise(done => setTimeout(done, ms));

async function get(url, tries = 5) {
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return res;
    if (i === tries || (res.status !== 429 && res.status < 500)) throw new Error(`${res.status} for ${url}`);
    const wait = Math.max(Number(res.headers.get('Retry-After')) || 0, 15 * i);
    console.log(`${res.status}, waiting ${wait}s`);
    await pause(wait * 1000);
  }
}

let failed = 0;
for (const [code, file] of Object.entries(FILES)) {
  const out = new URL(`../images/flags/${code}.svg`, import.meta.url);
  if (existsSync(out)) continue;
  try {
    const [site, name] = file.startsWith('en:') ? ['en.wikipedia.org', file.slice(3)] : ['commons.wikimedia.org', file];
    const url = `https://${site}/wiki/Special:FilePath/${encodeURIComponent(name.replace(/ /g, '_'))}`;
    const body = Buffer.from(await (await get(url)).arrayBuffer());
    if (file.endsWith('.svg')) writeFileSync(out, body);
    else {
      const w = body.readUInt32BE(16), h = body.readUInt32BE(20); // PNG header
      writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><image width="${w}" height="${h}" href="data:image/png;base64,${body.toString('base64')}"/></svg>\n`);
    }
    console.log(`${code}: ${file}`);
  } catch (e) {
    failed++;
    console.log(`Problem: ${code}: ${e.message}`);
  }
  await pause(3000);
}
process.exitCode = failed ? 1 : 0;
