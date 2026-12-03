// Checks the monarch data: ids are unique, every monarch accepts its own name,
// and no accepted answer for one monarch would be marked right (or nearly right) for another.
// Run: npm run check-monarchs
import { PAGES, MONARCHS } from '../quizzes/monarchs/data.js';
import { MATCH, prepare, matchMonarch } from '../quizzes/monarchs/match.js';

const problems = [];
const ids = new Set();
for (const page of PAGES) {
  for (const e of page.entries) {
    if (ids.has(e.id)) problems.push(`Duplicate id: ${e.id}`);
    ids.add(e.id);
  }
}

const prepared = new Map(MONARCHS.map(m => [m.id, prepare(m.forms)]));
for (const m of MONARCHS) {
  const own = prepared.get(m.id);
  const shortName = m.name.replace(/\s*\(.*\)$/, '');
  if (!m.forms.length) problems.push(`${m.id}: no accepted answers`);
  if (matchMonarch(own, m.forms[0]) !== MATCH.EXACT) problems.push(`${m.id}: doesn't accept "${m.forms[0]}"`);
  if (matchMonarch(own, shortName) !== MATCH.EXACT) problems.push(`${m.id}: doesn't accept its shown name "${shortName}"`);
  for (const other of MONARCHS) {
    if (other === m) continue;
    for (const form of m.forms) {
      const r = matchMonarch(prepared.get(other.id), form);
      if (r !== MATCH.NONE) problems.push(`"${form}" (${m.id}) would be ${r === MATCH.EXACT ? 'accepted' : 'nearly accepted'} for ${other.id}`);
    }
  }
}

// Spot checks of the rules players rely on
const byId = id => prepared.get(id);
const expect = (id, input, want) => {
  const got = matchMonarch(byId(id), input);
  if (got !== want) problems.push(`Spot check: "${input}" for ${id} gave ${got}, expected ${want}`);
};
expect('edward-3', 'Edward 3', MATCH.EXACT);
expect('edward-3', 'edward iii', MATCH.EXACT);
expect('edward-1', 'Edward II', MATCH.NONE);
expect('edward-2', 'Edward III', MATCH.NONE);
expect('henry-8', 'Hnery VIII', MATCH.CLOSE);
expect('henry-8', 'Henry', MATCH.NONE);
expect('aethelred-2', 'Aethelred the Unready', MATCH.EXACT);
expect('aethelred-2', 'Ethelred 2', MATCH.EXACT);
expect('james-1', 'James VI & I', MATCH.EXACT);
expect('stephen', 'Stephen', MATCH.EXACT);
expect('edward-confessor', 'Edward Confessor', MATCH.EXACT);
expect('edward-confessor', 'Edward the Confessor', MATCH.EXACT);
expect('alfred', 'Alfred Great', MATCH.EXACT);
expect('aethelred-2', 'Ethelred Unready', MATCH.EXACT);
expect('edward-elder', 'Edward Martyr', MATCH.NONE);

console.log(`${MONARCHS.length} monarchs on ${PAGES.length} pages.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
