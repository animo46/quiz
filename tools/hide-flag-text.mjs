// Makes a copy of each flag whose writing gives its answer away, with the writing covered by dark bars, for the
// quiz to show (images/flags/<code>-hidden.svg). The learning pages and the results show the real flag.
//
//   node tools/hide-flag-text.mjs
//
// Each bar is [left, top, width, height] as shares of the flag. Run it again after changing a bar or a flag.

import { readFileSync, writeFileSync } from 'node:fs';

export const HIDE = {
  'org-fifa': [[0.25, 0.33, 0.56, 0.31]],
  'org-osce': [[0.08, 0.33, 0.84, 0.34]],
  'org-unesco': [[0.33, 0.39, 0.34, 0.27]],
  'org-mercosur': [[0.04, 0.745, 0.92, 0.19]],
  'org-ecowas': [[0.34, 0.18, 0.32, 0.15], [0.34, 0.65, 0.32, 0.18]],
  'org-league-of-nations': [[0.2, 0.11, 0.6, 0.24], [0.2, 0.66, 0.6, 0.25]],
};

const dir = new URL('../images/flags/', import.meta.url);
if (import.meta.url === `file://${process.argv[1]}`) {
  for (const [code, bars] of Object.entries(HIDE)) {
    let svg = readFileSync(new URL(`${code}.svg`, dir), 'utf8')
      .replace(/<\?xml[^>]*\?>/, '').replace(/<!DOCTYPE[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '').trim();
    // The flag's own size: its viewBox, or else its width and height
    const open = svg.match(/<svg\b[^>]*>/)[0];
    const attr = name => open.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
    const [W, H] = attr('viewBox') ? attr('viewBox').trim().split(/[\s,]+/).slice(2).map(Number) : [parseFloat(attr('width')), parseFloat(attr('height'))];
    if (!attr('viewBox')) svg = svg.replace(/<svg\b/, `<svg viewBox="0 0 ${W} ${H}"`);
    svg = svg.replace(/<svg\b[^>]*>/, tag => tag.replace(/\s(width|height)="[^"]*"/g, '').replace(/>$/, ` width="${W}" height="${H}">`));
    const rects = bars.map(([x, y, w, h]) => `<rect x="${x * W}" y="${y * H}" width="${w * W}" height="${h * H}" rx="${H / 100}" fill="#111"/>`).join('');
    writeFileSync(new URL(`${code}-hidden.svg`, dir), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}">${svg}${rects}</svg>\n`);
    console.log(`${code}-hidden.svg`);
  }
}
