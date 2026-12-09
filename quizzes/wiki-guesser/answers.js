// Short forms of a page's name that Wiki Guesser also accepts, the way people usually say them:
// "Relativity" for General relativity, "Doppler" for Doppler effect, "Ming" for Ming dynasty, and a news story
// without its year ("Myanmar earthquake" for 2025 Myanmar earthquake).
// Used by tools/build-wiki.mjs, which adds them to a page's answers unless they're another page's name or
// answer. Not loaded by the game itself.

import { normalise } from '../../js/shared/text.js';

// A leading word that only narrows the subject down: "General relativity" is what people mean by "relativity"
const LEADING = /^(general|theory of|principle of)\s+(.+)$/i;

// A trailing word that only says what kind of thing a named subject is: "Doppler effect", "Ming dynasty".
// Dropped only when what's left is one word that is a proper name (see isProperName).
const TRAILING = /^(.+?)\s+(affair|conjecture|crisis|disaster|disease|dynasty|effect|equations?|expedition|explosion|family|hypothesis|incident|languages?|massacre|paradox|peoples?|principle|programm?e?|rebellion|scandal|shogunate|syndrome|theorem|uprising)$/i;

// A leading year or season: "2025 Myanmar earthquake", "2025–26 UEFA Champions League"
const YEAR = /^\d{4}(?:[–-]\d{2}(?:\d{2})?)?\s+(.+)$/;

const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * True if `name` reads as a proper name in the page's opening: it appears there after the start of a
 * sentence, and every time it appears it's capitalised. "Doppler" and "Ming" are; "greenhouse" and
 * "heart" aren't.
 */
export function isProperName(name, snippet = '') {
  const word = new RegExp(`(^|[^\\p{L}])(${escape(name)})(?![\\p{L}])`, 'giu');
  let midSentence = false;
  for (const m of snippet.matchAll(word)) {
    const found = m[2];
    if (found[0] !== found[0].toUpperCase()) return false;
    const before = snippet.slice(0, m.index + m[1].length).trimEnd();
    if (before && !/[.!?]$/.test(before)) midSentence = true;
  }
  return midSentence;
}

/** The short forms worth accepting for a page, before checking that no other page has them. */
export function shortForms(title, snippet) {
  const base = title.replace(/\s*\([^)]*\)\s*$/, '');
  const forms = [];
  // What's left must be two words or more, so "1984" stays as it is and "2025 Bangkok" wouldn't become "Bangkok"
  const year = base.match(YEAR);
  if (year && /\s/.test(year[1].trim())) forms.push(year[1].trim());
  const lead = base.match(LEADING);
  // Only a plain term is left ("relativity"), not a name ("General Motors")
  if (lead && lead[2] === lead[2].toLowerCase()) forms.push(lead[2]);
  // One word of five letters or more is left, so "Down" (Down syndrome) and "Fermat's Last" don't count.
  // "Laplace's equation" gives "Laplace's" and "Laplace".
  const trail = base.match(TRAILING);
  if (trail && !/\s/.test(trail[1]) && normalise(trail[1]).length >= 5 && isProperName(trail[1], snippet)) {
    forms.push(trail[1]);
    const plain = trail[1].replace(/['’]s$/, '');
    if (plain !== trail[1]) forms.push(plain);
  }
  return forms;
}
