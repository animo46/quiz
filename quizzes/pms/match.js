// Answer matching for prime ministers. Builds on the shared matcher, and also makes titles optional:
// "Earl of Liverpool", "Lord Liverpool" and "Liverpool" are the same answer, as are
// "Sir Robert Peel" and "Robert Peel". A small spelling slip is accepted ("Gladstnoe").

import { MATCH, normalise } from '../../js/shared/text.js';

export { MATCH };

const TITLES = /\b(sir|dame|lord|lady|baroness|baron|earl|duke|marquess|marquis|viscount|count|of|the|mr|mrs|ms|1st|2nd|3rd|4th|5th)\b/g;

/** Lower-case, accents and punctuation gone, titles and "the" dropped: "Pitt the Younger" → "pitt younger". */
export const simplify = input =>
  normalise(String(input)).replace(TITLES, ' ').replace(/\s+/g, ' ').trim();

/** Edit distance counting a swap of two neighbouring letters ("galdstone") as one slip. */
function distance(a, b) {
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

const tolerance = name => (name.length >= 12 ? 2 : name.length >= 5 ? 1 : 0);

/** Precomputes the accepted forms of one prime minister. Spaces are ignored ("Mac Donald"). */
export const prepare = forms => [...new Set(forms.map(simplify))].map(f => f.replace(/ /g, ''));

/** EXACT = an accepted form; CLOSE = a small slip in one; NONE otherwise. */
export function matchPM(prepared, input) {
  const typed = simplify(input).replace(/ /g, '');
  if (!typed) return MATCH.NONE;
  let best = MATCH.NONE;
  for (const form of prepared) {
    if (form === typed) return MATCH.EXACT;
    if (distance(form, typed) <= tolerance(form)) best = MATCH.CLOSE;
  }
  return best;
}
