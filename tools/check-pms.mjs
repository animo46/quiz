// Checks the prime ministers data: ids are unique, every term accepts its own name, and no accepted
// answer for one prime minister would be marked right (or nearly right) for another.
// Run: npm run check-pms
import { PAGES, TERMS, PEOPLE_COUNT } from '../quizzes/pms/data.js';
import { MATCH, prepare, matchPM, simplify } from '../quizzes/pms/match.js';

const problems = [];
const ids = new Set();
for (const t of TERMS) {
  if (ids.has(t.id)) problems.push(`Duplicate id: ${t.id}`);
  ids.add(t.id);
}

// Names two different people really share: both Pitts were William Pitt, and there were two Grenvilles.
const SHARED = new Set(['william pitt', 'pitt', 'grenville']);

const people = [...new Map(TERMS.map(t => [t.person, t])).values()];
for (const p of people) {
  const own = prepare(p.forms);
  if (matchPM(own, p.name) !== MATCH.EXACT) problems.push(`${p.person}: doesn't accept its shown name "${p.name}"`);
  for (const other of people) {
    if (other === p) continue;
    const theirs = prepare(other.forms);
    for (const form of p.forms) {
      if (SHARED.has(simplify(form))) continue;
      const r = matchPM(theirs, form);
      if (r !== MATCH.NONE) problems.push(`"${form}" (${p.person}) would be ${r === MATCH.EXACT ? 'accepted' : 'nearly accepted'} for ${other.person}`);
    }
  }
}

const expect = (person, input, want) => {
  const t = TERMS.find(x => x.person === person);
  const got = matchPM(prepare(t.forms), input);
  if (got !== want) problems.push(`Spot check: "${input}" for ${person} gave ${got}, expected ${want}`);
};
expect('liverpool', 'Lord Liverpool', MATCH.EXACT);
expect('peel', 'Sir Robert Peel', MATCH.EXACT);
expect('pitt', 'the younger pitt', MATCH.EXACT);
expect('chatham', 'Pitt the Younger', MATCH.NONE);
expect('douglas-home', 'Sir Alec Douglas Home', MATCH.EXACT);
expect('lloyd-george', 'Lloyd-George', MATCH.EXACT);
expect('macdonald', 'Mac Donald', MATCH.EXACT);
expect('gladstone', 'Gladstnoe', MATCH.CLOSE);
expect('perceval', 'Percival', MATCH.CLOSE);
expect('attlee', 'Atlee', MATCH.CLOSE);
expect('grey', 'Gray', MATCH.NONE);
expect('may', 'Major', MATCH.NONE);
expect('asquith', 'H.H. Asquith', MATCH.EXACT);

console.log(`${TERMS.length} terms, ${PEOPLE_COUNT} prime ministers, on ${PAGES.length} pages.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
