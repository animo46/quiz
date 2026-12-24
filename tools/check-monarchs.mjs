// Checks the monarch data: ids are unique, every monarch accepts its own name,
// and no accepted answer for one monarch would be marked right (or nearly right) for another.
// Run: npm run check-monarchs
import { PAGES, MONARCHS } from '../quizzes/monarchs/data.js';
import { MATCH, prepare, matchMonarch } from '../quizzes/monarchs/match.js';
import { normalise } from '../js/shared/text.js';
import { FACTS, APART } from '../quizzes/monarchs/very-hard/facts.js';
import { entry, pick, askable, reigningIn, named, which, neighbours, knownFor } from '../quizzes/monarchs/very-hard/years.js';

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

// Very Hard Mode: everyone can be asked, everyone has facts, and no fact names its monarch or appears twice
const facts = new Set();
for (const m of MONARCHS) {
  if (!askable(m).length) problems.push(`very hard: no year to ask for ${m.id}`);
  if (!FACTS[m.id]?.length) { problems.push(`very hard: no facts for ${m.id}`); continue; }
  for (const fact of FACTS[m.id]) {
    if (facts.has(fact)) problems.push(`very hard: "${fact}" is there twice`);
    facts.add(fact);
    if (fact.length > 75) problems.push(`very hard: long (${fact.length}): "${fact}"`);
    if (/\b(he|she|his|her|hers|him|wife|husband|widow|son|daughter|emperor|empress|governor|marry|marrying|prince|princess)\b/i.test(fact)) problems.push(`very hard: "${fact}" says whether it's a man or a woman`);
    for (const f of m.forms) if (` ${normalise(fact)} `.includes(` ${normalise(f)} `)) problems.push(`very hard: "${fact}" names ${m.id}`);
  }
  if (neighbours(m).length < 3) problems.push(`very hard: too few wrong options for ${m.id}`);
}
for (const id of [...Object.keys(FACTS), ...APART.flat()]) if (!MONARCHS.some(m => m.id === id)) problems.push(`very hard: no monarch "${id}"`);
// Rounds of ten: no year or monarch twice, and every accepted name for each year is right
for (let n = 0; n < 2000; n++) {
  const ids = MONARCHS.map(m => m.id).sort(() => Math.random() - 0.5);
  const round = pick(ids, 10);
  const right = round.flatMap(e => reigningIn(e.year).map(m => m.id));
  if (round.length !== 10 || new Set(right).size !== right.length) { problems.push(`very hard: a bad round: ${round.map(e => e.key)}`); break; }
  for (const e of round) {
    if (entry(e.key)?.year !== e.year) problems.push(`very hard: ${e.key} can't be carried on`);
    for (const m of reigningIn(e.year)) if (named(e.year, m.forms[0]) !== MONARCHS.find(o => o.id === m.id)) problems.push(`very hard: ${m.forms[0]} isn't right for ${e.year}`);
    const q = knownFor(e, null);
    if (q.options.length !== 4 || new Set(q.options).size !== 4 || !FACTS[e.id].includes(q.options[q.right])) problems.push(`very hard: bad options for ${e.key}`);
  }
}
for (const [year, typed, want] of [
  [1066, 'Harold II', 'harold-2'], [1066, 'William the Conqueror', 'william-1'], [1066, 'Edward the Confessor', 'edward-confessor'], [1066, 'Henry I', null],
  [1692, 'William and Mary', 'william-3'], [1692, 'Mary 2', 'mary-2'], [1698, 'William and Mary', null], [1171, 'Henry III', null], [1171, 'Hnery 2', 'henry-2'],
  [1280, 'Edward', null], [1850, 'Victoria', 'victoria'], [1605, 'James VI and I', 'james-1'], [980, 'Ethelred', 'aethelred-2'],
]) if ((named(year, typed)?.id ?? null) !== want) problems.push(`very hard: "${typed}" in ${year} gave ${named(year, typed)?.id}, expected ${want}`);
for (const [typed, want] of [['Edward', 'Which Edward?'], ['henry', 'Which Henry?'], ['Victoria', ''], ['Edward II', ''], ['Stephen', '']]) {
  if (which(typed) !== want) problems.push(`very hard: "${typed}" asked "${which(typed)}"`);
}

console.log(`${MONARCHS.length} monarchs on ${PAGES.length} pages.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All good.');
