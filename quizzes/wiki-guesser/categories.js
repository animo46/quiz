// How Wiki Guesser treats a page's Wikipedia categories: every visible category is kept except one that
// names the page (and so gives the answer away), and very similar ones are grouped. Used by tools/build-wiki.mjs
// when it builds the data, and by tools/check-wiki.mjs. Not loaded by the game itself.

import { normalise } from '../../js/shared/text.js';

/** "Ancient Rome" → "ancient rome": case, accents and punctuation removed (and a leading "the"). */
export const keyOf = s => normalise(String(s));

/** Housekeeping categories that aren't about the subject, should any slip past the API's hidden filter. */
export const isMaintenance = c =>
  /^(wikipedia|articles?\b|all articles|all pages|pages?\b|cs1|webarchive|use |commons|good articles|featured articles|short description|coordinates|redirects|vital articles|wikidata|template|engvar|harv|infobox|accuracy disputes|npov|copied and pasted)/i.test(c);

// "Universities" → "university", "Granaries" → "granary", "Mosques" → "mosque": so a plural category gives away a
// singular page name too
const singular = w => w.replace(/ies$/, 'y').replace(/(ch|sh|ss|x)es$/, '$1').replace(/([^s])s$/, '$1');
const wordsOf = s => keyOf(s).split(' ').filter(Boolean).map(singular);

/** The names a category mustn't contain: the title, and any other accepted answer of five letters or more. */
export const giveawayNames = (title, answers = []) => [
  title,
  title.replace(/\s*\([^)]*\)\s*$/, ''),
  ...answers.filter(a => keyOf(a).replace(/ /g, '').length >= 5),
];

/**
 * True if a category gives the answer away by naming the page: "History of Antioch" on Antioch, "Right to
 * privacy" on Privacy, "Variable stars" on Variable star, "Paintings by Titian" on Titian. `names` is
 * from giveawayNames. Whole words only, so "Iron Age" stays on Ion; case, accents, punctuation, plurals and a
 * leading "the" don't count.
 */
export function namesPage(category, names) {
  const c = wordsOf(category);
  return names.some(name => {
    const n = wordsOf(name);
    if (!n.length || n.length > c.length) return false;
    for (let i = 0; i + n.length <= c.length; i++) if (n.every((w, j) => c[i + j] === w)) return true;
    return false;
  });
}

/**
 * Enough to go on: at least three categories, and either three groups of them or five in all
 * (Vietnamese language's ten "Languages of…" categories make few groups but plenty of clues).
 */
export const isGuessable = groups => {
  const total = groups.reduce((n, g) => n + g.length, 0);
  return total >= 3 && (groups.length >= 3 || total >= 5);
};

/* ---------- Grouping very similar categories ---------- */

const STOP = new Set(['the', 'a', 'an', 'and', 'of', 'in', 'from', 'by', 'to', 'for', 'at', 'on', 'with', 'about', 'during', 'under', 'between', 'into', 'as']);
const PREPOSITIONS = new Set(['of', 'in', 'from', 'by', 'to', 'for', 'at', 'on', 'with', 'about', 'during', 'under', 'between', 'into', 'as']);

function shape(category) {
  const words = keyOf(category).split(' ').filter(Boolean);
  const cut = words.findIndex(w => PREPOSITIONS.has(w));
  const before = (cut > 0 ? words.slice(0, cut) : words).filter(w => !STOP.has(w));
  const content = words.filter(w => !STOP.has(w));
  // The head noun: "physicists" in "German physicists", "staff" in "Academic staff of ETH Zurich"
  return { head: before[before.length - 1] || content[content.length - 1] || '', content: new Set(content) };
}

/**
 * Two categories are very similar when they're about the same kind of thing (the same head noun) and
 * either both are short ("German physicists", "Swiss physicists") or they share at least two words
 * ("Academic staff of ETH Zurich", "Academic staff of the University of Bern").
 */
export function similar(a, b) {
  const x = typeof a === 'string' ? shape(a) : a;
  const y = typeof b === 'string' ? shape(b) : b;
  if (!x.head || x.head !== y.head) return false;
  if (x.content.size <= 3 && y.content.size <= 3) return true;
  let shared = 0;
  for (const w of x.content) if (y.content.has(w)) shared++;
  return shared >= 2;
}

/**
 * Groups very similar categories. Returns [[shown, ...similar], ...] in the order the groups first
 * appear; the category shown for a group is its most detailed one (the most words).
 */
export function groupCategories(cats) {
  const shapes = cats.map(shape);
  const parent = cats.map((_, i) => i);
  const find = i => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  for (let i = 0; i < cats.length; i++) {
    for (let j = i + 1; j < cats.length; j++) if (similar(shapes[i], shapes[j])) parent[find(j)] = find(i);
  }
  const groups = new Map();
  cats.forEach((c, i) => {
    const root = find(i);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(c);
  });
  return [...groups.values()].map(group => {
    const shown = group.reduce((best, c) => (shape(c).content.size > shape(best).content.size ? c : best));
    return [shown, ...group.filter(c => c !== shown)];
  });
}
