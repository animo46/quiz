// Checks every Quiz of the Month (quizzes/quiz-of-the-month/data/<month>.js, listed in data/index.json): the checks
// shared with Quiz of the Year (tools/news-check.mjs), 15 questions, each dated in its month.
// Run: npm run check-month

import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { quizProblems } from './news-check.mjs';

const DATA = fileURLToPath(new URL('../quizzes/quiz-of-the-month/data/', import.meta.url));
const { months } = JSON.parse(await readFile(`${DATA}index.json`, 'utf8'));
const files = (await readdir(DATA)).filter(f => /^\d{4}-\d{2}\.js$/.test(f)).map(f => f.slice(0, 7));
const problems = [];
for (const m of files) if (!months.includes(m)) problems.push(`${m}.js isn't listed in index.json`);
for (const month of months) {
  if (!files.includes(month)) { problems.push(`${month} is listed in index.json but has no ${month}.js`); continue; }
  const { QUESTIONS, MONTH } = await import(pathToFileURL(`${DATA}${month}.js`));
  if (MONTH !== month) problems.push(`${month}.js: MONTH is ${MONTH}`);
  const own = quizProblems(QUESTIONS, { min: 15, max: 15 });
  for (const q of QUESTIONS) if (!q.d.startsWith(`${month}-`)) own.push(`${q.answer}: dated ${q.d}, not in ${month}`);
  problems.push(...own.map(p => `${month}: ${p}`));
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Quiz of the Month: ${months.length} ${months.length === 1 ? 'month' : 'months'} OK`);
