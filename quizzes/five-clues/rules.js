// What a Five Clues game needs. The admin page checks a change with this before keeping it, and the quiz before
// playing it.

import { normalise } from '../../js/shared/text.js';
import { MATCH, prepare, matchName } from '../../js/shared/names.js';
import { KINDS } from './data.js';

export const MAX_CLUE = 110;
const text = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;

/** What's wrong with a game { kind, title, clues, forms, wiki }, in plain words; [] if nothing is. */
export function problemsWith(game) {
  if (!game || typeof game !== 'object') return ['There’s nothing here.'];
  const { kind, title, clues, forms, wiki } = game;
  const problems = [];
  if (!Object.hasOwn(KINDS, kind)) problems.push('Choose what kind of thing it is.');
  if (!text(title, 80)) problems.push('The answer is missing, or longer than 80 characters.');
  if (!text(wiki, 120) || /[#|[\]{}_]|^https?:/i.test(wiki)) problems.push('The Wikipedia article should be its title, such as Great Wall of China.');
  const formsOk = Array.isArray(forms) && forms.length >= 1 && forms.length <= 30 && forms.every(f => text(f, 80));
  if (!formsOk) problems.push('Accepted answers should be a short list, one to a line, up to 30.');
  else if (typeof title === 'string' && matchName(prepare(forms), title) !== MATCH.EXACT) problems.push('The answer isn’t accepted for itself.');
  if (!Array.isArray(clues) || clues.length !== 5) return [...problems, 'It needs five clues.'];
  clues.forEach((clue, i) => {
    const name = `The clue for ${5 - i}`;
    if (typeof clue !== 'string' || !clue.trim()) { problems.push(`${name} is empty.`); return; }
    if (clue.length > MAX_CLUE) problems.push(`${name} is too long: ${clue.length} characters, and ${MAX_CLUE} is the most.`);
    if (clues.indexOf(clue) !== i) problems.push(`${name} is there twice.`);
    const given = formsOk && forms.find(f => normalise(f) && ` ${normalise(clue)} `.includes(` ${normalise(f)} `));
    if (given) problems.push(`${name} gives away the answer (“${given.replace(/^=/, '')}”).`);
  });
  return problems;
}

/** A game as typed on the admin page, tidied: spaces trimmed, straight quotes curled, the answer accepted for itself. */
export function tidyGame(raw) {
  const one = v => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');
  const curl = v => one(v).replace(/(^|[\s(\[“])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“])'/g, '$1‘').replace(/'/g, '’');
  const title = curl(raw?.title);
  const list = (Array.isArray(raw?.forms) ? raw.forms : []).map(one).filter(Boolean);
  const forms = [...new Set(list.some(f => f.replace(/^=/, '') === title) ? list : [title, ...list])];
  return { kind: raw?.kind, title, clues: (Array.isArray(raw?.clues) ? raw.clues : []).map(curl), forms, wiki: one(raw?.wiki) || title.replace(/’/g, '\'') };
}
