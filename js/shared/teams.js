// Builders for the team lists (NFL, NBA, NHL, MLB, Premier League): any-order list quizzes where each
// page is a division (or a region) and its boxes take its teams in any order.

/**
 * A team. Accepted: its full name, its nickname, and any extras (a city where only one team in the
 * league plays, short names, former names).
 *   team('Buffalo Bills', 'Bills', ['Buffalo'])
 */
export function team(name, nickname, extras = []) {
  const id = name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return { id, name, forms: [name, nickname, ...extras].filter(Boolean) };
}

const COLOURS = ['blue', 'red', 'teal', 'yellow', 'pink', 'orange', 'lilac', 'mint', 'sand', 'slate', 'green'];

/** Pages from [{ title, group?, teams }], with ids, colours and a count ("4 teams") as the detail. */
export function pagesOf(divisions, word = 'teams') {
  return divisions.map((d, k) => ({
    id: d.id || d.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    title: d.title,
    group: d.group,
    years: `${d.teams.length} ${word}`,
    about: d.about,
    colour: d.colour || COLOURS[k % COLOURS.length],
    entries: d.teams,
  }));
}
