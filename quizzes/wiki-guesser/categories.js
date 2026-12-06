// How Wiki Guesser treats a page's Wikipedia categories. Used by tools/build-wiki.mjs when it builds the
// data, and by tools/check-wiki.mjs. Not loaded by the game itself.

import { normalise } from '../../js/shared/text.js';

/** "Ancient Rome" → "ancient rome": case, accents and punctuation removed (and a leading "the"). */
export const keyOf = s => normalise(String(s));

/** Housekeeping categories that aren't about the subject, should any slip past the API's hidden filter. */
export const isMaintenance = c =>
  /^(wikipedia|articles?\b|all articles|all pages|pages?\b|cs1|webarchive|use |commons|good articles|featured articles|short description|coordinates|redirects|vital articles|wikidata|template|engvar|harv|infobox|accuracy disputes|npov|copied and pasted)/i.test(c);

const SUFFIXES = new Set(['jr', 'sr', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x']);
const isPerson = cats => cats.some(c => /\b(births|deaths)$/i.test(c) || c === 'Living people');

/** The words a category mustn't contain, as whole words: the name, with plurals. */
function phrases(name) {
  const key = keyOf(name.replace(/\s*\([^)]*\)\s*$/, ''));
  if (!key) return [];
  const out = [];
  // Also run together, as categories sometimes write it: Gun dog → "Gundogs"
  for (const k of new Set([key, key.replace(/ /g, '')])) {
    out.push(k, `${k}s`, `${k}es`);
    if (k.endsWith('y')) out.push(`${k.slice(0, -1)}ies`);
  }
  return out;
}

/** A word that starts with the stem and isn't much longer: Germany → German, Japan → Japanese, Darwin → Darwinism. */
function stemmed(word, words) {
  if (word.length < 5) return false;
  const stem = word.length > 5 ? word.slice(0, -1) : word;
  return words.some(w => w.startsWith(stem) && w.length <= stem.length + 4);
}

/**
 * True if a category gives the answer away: it names the page ("People from Paris" on Paris), or for a
 * person their surname ("Darwin–Wedgwood family" on Charles Darwin), or for a one-word title a word
 * formed from it ("German-speaking countries" on Germany).
 * `names` are the page's own names (title and Wikidata label); `cats` all its categories; `rare` the
 * distinctive words of its title (see distinctiveWords), so "Potemkin mutiny" goes on Battleship Potemkin.
 */
export function isGiveaway(category, title, names, cats, rare = []) {
  const text = ` ${keyOf(category)} `;
  const words = text.trim().split(' ');
  if (rare.some(w => words.includes(w) || stemmed(w, words))) return true;
  for (const name of new Set([title, ...names])) {
    if (phrases(name).some(p => text.includes(` ${p} `))) return true;
  }
  const titleWords = keyOf(title.replace(/\s*\([^)]*\)\s*$/, '')).split(' ').filter(Boolean);
  if (titleWords.length === 1 && stemmed(titleWords[0], words)) return true;
  if (titleWords.length > 1 && isPerson(cats)) {
    const surname = [...titleWords].reverse().find(w => !SUFFIXES.has(w));
    if (surname && surname.length >= 4 && (words.includes(surname) || stemmed(surname, words))) return true;
  }
  return false;
}

/**
 * The words of a title that are all but unique to it: at least five letters, and found in the categories of
 * no more than `max` pages (`pagesWith` maps a word to that count). "Potemkin" in Battleship Potemkin is;
 * "Korea" in Three Kingdoms of Korea isn't, as many pages have Korean categories.
 */
export function distinctiveWords(title, pagesWith, max = 3) {
  const words = keyOf(title.replace(/\s*\([^)]*\)\s*$/, '')).split(' ');
  if (words.length < 2) return [];
  return words.filter(w => w.length >= 5 && !STOP.has(w) && (pagesWith.get(w) || 0) <= max);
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
