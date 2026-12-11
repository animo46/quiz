// Answer matching for Quiz of the Year, built on js/shared/names.js: case, accents, spaces, punctuation and little
// words (the, of, and) don't matter, numbers must match ("GTA 6", not "GTA 5"), and a small slip in the letters
// counts ("Tehrn", "Wuthering Hieghts"). A slip that's another question's answer doesn't count.

import { MATCH, matchName, prepare } from '../../js/shared/names.js';

export { MATCH };

/** Every question's accepted forms, prepared once. */
export const prepareAll = questions => questions.map(q => prepare([q.answer, ...q.also]));

/** True if `typed` is question `i`'s answer, or a small slip from it that isn't exactly another question's answer. */
export function isRight(prepared, i, typed) {
  const m = matchName(prepared[i], typed);
  if (m === MATCH.EXACT) return true;
  if (m === MATCH.NONE) return false;
  return !prepared.some((p, j) => j !== i && matchName(p, typed) === MATCH.EXACT);
}
