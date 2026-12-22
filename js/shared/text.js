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

/** How long to wait after a short answer that a longer one starts with, before taking it as it stands. */
export const PAUSE_MS = 800;

/**
 * True if what's typed is a short form that a longer accepted one carries on from ("Trinidad" → "Trinidad and
 * Tobago"). Taken at once, the rest would be typed into the next question, so the quiz waits for a pause
 * (PAUSE_MS) first. The answer's own `name` never waits.
 */
export function maybeUnfinished(accepted, input, name) {
  const typed = normalise(input);
  return !acceptedForms([name]).has(typed) && [...accepted].some(f => f.startsWith(`${typed} `));
}

const tolerance = f => (f.length >= 12 ? 2 : f.length >= 6 ? 1 : 0);

/** The normalised accepted forms of every other answer in the game: what a near miss mustn't be. */
export const rivalForms = (items, except) =>
  [...new Set(items.filter(item => item !== except).flatMap(item => [...acceptedForms(item.forms)]))];

/**
 * Compare typed input with the accepted forms of an answer.
 * EXACT = matches a form; CLOSE = within a small typo tolerance.
 * `rivals` (from rivalForms) are the other answers in the game: a near miss that is another answer
 * ("Iceland" for Ireland, "North Dakota" for South Dakota), or at least as close to one, isn't accepted.
 */
export function matchAnswer(forms, input, rivals = []) {
  const typed = normalise(input);
  if (!typed) return MATCH.NONE;
  const accepted = acceptedForms(forms);
  if (accepted.has(typed)) return MATCH.EXACT;
  let best = Infinity;
  for (const f of accepted) {
    const d = levenshtein(f, typed);
    if (d <= tolerance(f) && d < best) best = d;
  }
  if (best === Infinity) return MATCH.NONE;
  for (const r of rivals) if (!accepted.has(r) && levenshtein(r, typed) <= best) return MATCH.NONE;
  return MATCH.CLOSE;
}
