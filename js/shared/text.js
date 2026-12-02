/** Answer matching shared by any quiz that takes typed answers. */

export const MATCH = Object.freeze({ NONE: 0, EXACT: 1, CLOSE: 2 });

export const normalise = s =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^the /, '')
    .replace(/\bst\b/g, 'saint');

export function levenshtein(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, x) => [x]);
  for (let y = 1; y <= b.length; y++) d[0][y] = y;
  for (let x = 1; x <= a.length; x++) {
    for (let y = 1; y <= b.length; y++) {
      d[x][y] = Math.min(
        d[x - 1][y] + 1,
        d[x][y - 1] + 1,
        d[x - 1][y - 1] + (a[x - 1] === b[y - 1] ? 0 : 1),
      );
    }
  }
  return d[a.length][b.length];
}

/** Normalised accepted answers as a Set, built once per question. */
export const acceptedForms = forms =>
  new Set(forms.flatMap(f => [f, f.replace(/\s*\([^)]*\)/, '')]).map(normalise));

/** Cheap exact test (one normalise + one Set lookup), safe to run on every keystroke. */
export const isExact = (accepted, input) => accepted.has(normalise(input));

/**
 * Compare typed input with the accepted forms of an answer.
 * EXACT = matches a form; CLOSE = within a small typo tolerance.
 */
export function matchAnswer(forms, input) {
  const typed = normalise(input);
  if (!typed) return MATCH.NONE;
  const accepted = acceptedForms(forms);
  if (accepted.has(typed)) return MATCH.EXACT;
  const close = [...accepted].some(f => levenshtein(f, typed) <= (f.length >= 12 ? 2 : f.length >= 6 ? 1 : 0));
  return close ? MATCH.CLOSE : MATCH.NONE;
}
