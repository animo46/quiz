// Builder for clue quizzes (gods, heroes, books): one box per answer, with a clue phrase in place of dates.

const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * One answer: item('Poseidon', 'The sea, earthquakes and horses', 'Trident', ['Poseidon of the Sea']).
 * `name` is shown once answered and is always accepted; `forms` are other accepted spellings.
 * A form starting with "=" must be typed exactly (see js/shared/names.js).
 */
export const item = (name, clue, sub = '', forms = []) => ({
  id: slug(name),
  name,
  clue,
  sub,
  forms: forms.some(f => f.replace(/^=/, '') === name) ? forms : [name, ...forms],
});

/** One answer with a list of clues, the hardest first, for js/shared/five-clues.js. */
export const withClues = (name, clues, sub, forms) => ({ ...item(name, '', sub, forms), clues });

/** The entries for startFiveClues from a quiz's pages (data.js) and its Wikipedia articles (wiki.js). */
export const entriesFrom = (pages, wiki) => pages.flatMap(p => p.entries.map(e => ({ ...e, title: e.name, wiki: wiki[e.id] })));

/** Number of answers across pages. */
export const countOf = pages => pages.reduce((n, p) => n + p.entries.filter(e => !e.gap).length, 0);
