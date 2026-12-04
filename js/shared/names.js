// Answer matching for names: teams, gods, books, dynasties. Builds on the shared normalise():
//   - case, accents, punctuation and spaces don't matter ("Ra" = "Re", "Tampa Bay" = "tampabay")
//   - little words are optional: the, of, and, FC, AFC ("Anne of Cleves" = "Anne Cleves")
//   - a leading First/Second/Third or I/II/III is a number, and numbers must match exactly
//     ("1 Kings" = "First Kings" = "I Kings", but never "2 Kings")
//   - a small spelling slip in the letters is accepted ("Posiedon"), except in a form written with a
//     leading "=", which must be typed exactly ('=Freyr', so that "Freya" isn't taken for Freyr)

import { MATCH, normalise } from './text.js';

export { MATCH };

const LEADING = { first: '1', second: '2', third: '3', i: '1', ii: '2', iii: '3' };

/** "The First Book of Kings" → "1bookkings". */
export function simplify(input) {
  let s = normalise(String(input)).replace(/\b(the|of|and|fc|afc)\b/g, ' ').replace(/\s+/g, ' ').trim();
  s = s.replace(/^(first|second|third|iii|ii|i) (?=\S)/, (_, w) => `${LEADING[w]} `);
  s = s.replace(/\b(\d+)(st|nd|rd|th)\b/g, '$1');
  return s.replace(/ /g, '');
}

/** Edit distance counting a swap of two neighbouring letters as one slip. */
export function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, x) => [x]);
  for (let y = 1; y <= b.length; y++) d[0][y] = y;
  for (let x = 1; x <= a.length; x++) {
    for (let y = 1; y <= b.length; y++) {
      const cost = a[x - 1] === b[y - 1] ? 0 : 1;
      d[x][y] = Math.min(d[x - 1][y] + 1, d[x][y - 1] + 1, d[x - 1][y - 1] + cost);
      if (x > 1 && y > 1 && a[x - 1] === b[y - 2] && a[x - 2] === b[y - 1]) d[x][y] = Math.min(d[x][y], d[x - 2][y - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

const tolerance = word => (word.length >= 12 ? 2 : word.length >= 5 ? 1 : 0);
const split = s => ({ digits: s.replace(/\D/g, ''), letters: s.replace(/\d/g, '') });

/** Precomputes the accepted forms of one answer. */
export const prepare = forms => forms
  .map(f => ({ ...split(simplify(f.replace(/^=/, ''))), strict: f.startsWith('=') }))
  .filter(f => f.letters || f.digits);

/** EXACT = an accepted form; CLOSE = the same numbers and a small slip in the letters; NONE otherwise. */
export function matchName(prepared, input) {
  const typed = split(simplify(input));
  if (!typed.letters && !typed.digits) return MATCH.NONE;
  let best = MATCH.NONE;
  for (const form of prepared) {
    if (form.digits !== typed.digits) continue;
    if (form.letters === typed.letters) return MATCH.EXACT;
    if (!form.strict && distance(form.letters, typed.letters) <= tolerance(form.letters)) best = MATCH.CLOSE;
  }
  return best;
}
