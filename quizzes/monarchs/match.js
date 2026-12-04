// Answer matching for monarchs. Builds on the shared matcher, with one difference: regnal numbers
// must match exactly. "Edward II" is one letter from "Edward III", so the usual spelling tolerance
// would accept the wrong king. Spelling tolerance applies to the name only.
// The first of a name can leave the number off: "William" is right for William I (but not for
// William II), "Elizabeth" for Elizabeth I.

import { MATCH, normalise } from '../../js/shared/text.js';

export { MATCH };

const ROMAN = { i: 1, v: 5, x: 10 };

function romanToNumber(s) {
  let total = 0;
  for (let k = 0; k < s.length; k++) {
    const v = ROMAN[s[k]];
    const next = ROMAN[s[k + 1]] || 0;
    total += v < next ? -v : v;
  }
  return total;
}

const toNumber = s => (/\d/.test(s) ? Number(s) : romanToNumber(s));
const NUM = '([ivx]+|\\d+)';
const DOUBLE = new RegExp(`^(.*\\S)\\s+${NUM}\\s+and\\s+${NUM}$`);
const SINGLE = new RegExp(`^(.*\\S)\\s+${NUM}$`);

/**
 * Splits a typed or accepted name into { name, number }: "Edward 3" → { name: "edward", number: "3" }.
 * Double numbers are kept together: "James VI and I" → { name: "james", number: "6+1" }.
 */
export function parse(input) {
  // "the" is optional anywhere: "Edward Confessor" = "Edward the Confessor".
  const s = normalise(String(input).replace(/æ/gi, 'ae')).replace(/\bthe\b/g, ' ').replace(/\s+/g, ' ').trim();
  const d = s.match(DOUBLE);
  if (d) return { name: d[1], number: `${toNumber(d[2])}+${toNumber(d[3])}` };
  const m = s.match(SINGLE);
  if (m) return { name: m[1], number: String(toNumber(m[2])) };
  return { name: s, number: '' };
}

/** Edit distance counting a swap of two neighbouring letters ("hnery") as one slip. */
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

/**
 * Precomputes the accepted forms of one monarch. A form numbered I also accepts the name alone,
 * since the first of a name was simply "William" or "Elizabeth" in their own day.
 */
export const prepare = forms => forms.map(parse).flatMap(f => (f.number === '1' ? [f, { name: f.name, number: '' }] : [f]));

/**
 * Compares a guess with a monarch's prepared forms.
 * EXACT = an accepted form; CLOSE = the right number with a small slip in the name; NONE otherwise.
 */
export function matchMonarch(prepared, input) {
  const typed = parse(input);
  if (!typed.name) return MATCH.NONE;
  let best = MATCH.NONE;
  for (const form of prepared) {
    if (form.number !== typed.number) continue;
    if (form.name === typed.name) return MATCH.EXACT;
    if (distance(form.name, typed.name) <= tolerance(form.name)) best = MATCH.CLOSE;
  }
  return best;
}
