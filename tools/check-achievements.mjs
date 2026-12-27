// Checks the achievements (js/shared/achievements.js): every one leads to a real game, has a drawing, can be earned, and
// its progress adds up.
//
//   npm run check-achievements

import { ACHIEVEMENTS, longestRun, progress } from '../js/shared/achievements.js';
import { SECTIONS } from '../js/shared/all-games.js';
import { BADGES } from '../js/shared/icons.js';
import { QUIZZES } from '../js/registry.js';
import { BIRDS } from '../quizzes/birds/data.js';
import { FISH } from '../quizzes/fish/data.js';
import { PLANTS } from '../quizzes/plants/data.js';
import { ARTWORKS } from '../quizzes/artworks/data.js';

const problems = [];
const check = (ok, text) => { if (!ok) problems.push(text); };
const games = new Set(SECTIONS.flatMap(s => s.games).map(g => `${g.quiz}/${g.game}`));
const LISTS = { birds: BIRDS, fish: FISH, plants: PLANTS, artworks: ARTWORKS };

check(new Set(ACHIEVEMENTS.map(a => a.id)).size === ACHIEVEMENTS.length, 'Two achievements share an id');
for (const a of ACHIEVEMENTS) {
  check(BADGES[a.icon], `${a.title}: no drawing called ${a.icon}`);
  const needed = a.ticks ? [[a.ticks.quiz, a.ticks.game]] : a.games || [];
  for (const [quiz, game] of needed) check(games.has(`${quiz}/${game}`), `${a.title}: no game ${quiz}/${game}`);
  for (const id of a.categories || []) check(QUIZZES.some(q => q.id === id), `${a.title}: no category ${id}`);
  if (LISTS[a.ticks?.quiz]) check(LISTS[a.ticks.quiz].length >= a.ticks.need, `${a.title}: needs ${a.ticks.need}, more than there are`);

  check(progress(a, {}).pct === 0, `${a.title}: not 0% before anything is played`);
  // One short of perfect in every game is never 100%; perfect in every game always is
  const played = found => {
    const all = {};
    for (const g of SECTIONS.flatMap(s => s.games)) (all[g.quiz] ||= {})[g.game] = { best: { found, total: 1000 } };
    return all;
  };
  if (!a.ticks) {
    check(progress(a, played(999)).pct < 100, `${a.title}: earned without a perfect round`);
    check(progress(a, played(1000)).pct === 100, `${a.title}: not earned by perfect rounds`);
  }
}
check(longestRun(['2026-12-31', '2026-12-30', '2027-01-01', '2027-01-03', '2027-01-01']) === 3, 'Days in a row are counted wrongly');
check(longestRun([]) === 0, 'No days is not a run of none');

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${ACHIEVEMENTS.length} achievements OK`);
